import 'dotenv/config';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import serverEntry from './dist/server/server.js';

const host = process.env.HOST || '0.0.0.0';
const port = Number(process.env.PORT || 3000);

const MIME = {
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.map': 'application/json; charset=utf-8',
};

function safePath(base, urlPath) {
    const clean = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, '');
    return join(base, clean);
}

async function tryStatic(urlPath, res) {
    const candidates = [
        safePath('dist/client', urlPath), // hashed assets + built client files
        safePath('public', urlPath), // public files
    ];

    for (const filePath of candidates) {
        if (!existsSync(filePath)) continue;
        const data = await readFile(filePath);
        const type = MIME[extname(filePath).toLowerCase()] || 'application/octet-stream';
        res.statusCode = 200;
        res.setHeader('content-type', type);
        if (urlPath.startsWith('/assets/')) {
            res.setHeader('cache-control', 'public, max-age=31536000, immutable');
        }
        res.end(data);
        return true;
    }
    return false;
}

createServer(async (req, res) => {
    try {
        const origin = `http://${req.headers.host || `${host}:${port}`}`;
        const url = new URL(req.url || '/', origin);

        // Serve static first
        if (
            url.pathname.startsWith('/assets/') ||
            url.pathname.startsWith('/favicon') ||
            url.pathname.includes('.') // image/font/css/js/etc
        ) {
            const served = await tryStatic(url.pathname, res);
            if (served) return;
        }

        // SSR fallback
        const request = new Request(url, {
            method: req.method,
            headers: req.headers,
            body: ['GET', 'HEAD'].includes(req.method || '') ? undefined : req,
            duplex: 'half',
        });

        const response = await serverEntry.fetch(request);
        res.statusCode = response.status;
        response.headers.forEach((v, k) => res.setHeader(k, v));

        if (!response.body) return res.end();
        const reader = response.body.getReader();
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            res.write(Buffer.from(value));
        }
        res.end();
    } catch (e) {
        console.error(e);
        res.statusCode = 500;
        res.end('Internal Server Error');
    }
}).listen(port, host, () => {
    console.log(`Listening on http://${host}:${port}`);
});
