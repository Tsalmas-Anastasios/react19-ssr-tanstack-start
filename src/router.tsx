import { createRouter } from '@tanstack/react-router';
import { setupRouterSsrQueryIntegration } from '@tanstack/react-router-ssr-query';

import { queryClient } from '~/queries/query-client';
import { routeTree } from '~/routeTree.gen';

// Create a new router instance
export const getRouter = () => {
    const router = createRouter({
        routeTree,
        context: { queryClient },
        scrollRestoration: true,
        defaultPreloadStaleTime: 0,
    });

    setupRouterSsrQueryIntegration({
        router,
        queryClient,
    });

    return router;
};
