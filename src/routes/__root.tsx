import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

import { ColorSchemeScript, mantineHtmlProps, MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { TanStackDevtools } from '@tanstack/react-devtools';
import { formDevtoolsPlugin } from '@tanstack/react-form-devtools';
import type { QueryClient } from '@tanstack/react-query';
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools';
import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';
import { Provider } from 'jotai';
import { useHydrateAtoms } from 'jotai/utils';

import { GenericErrorComponent } from '~/components/generic-error-component.component';
import { NotFoundComponent } from '~/components/not-found.component';
import { authUserAtom } from '~/state/auth.atoms';

import appCss from '../styles.css?url';

interface RouterContext {
    queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
    beforeLoad: async ({ context: _context }) => {
        return { username: 'demo-user' };
    },
    head: () => ({
        meta: [
            { charSet: 'utf8' },
            {
                name: 'viewport',
                content: 'width=device-width, initial-scale=1',
            },
            { title: 'TanStack Start Starter' },
        ],
        links: [{ rel: 'stylesheet', href: appCss }],
    }),
    component: RootComponent,
    errorComponent: GenericErrorComponent,
    notFoundComponent: NotFoundComponent,
});

function RootComponent() {
    const { username } = Route.useRouteContext();

    return (
        <Provider>
            <HydrateAtoms initialValues={[[authUserAtom, username]]}>
                <RootDocument>
                    <MantineProvider defaultColorScheme="auto">
                        <Notifications />
                        <Outlet />
                    </MantineProvider>
                </RootDocument>
            </HydrateAtoms>
        </Provider>
    );
}

function HydrateAtoms({
    initialValues,
    children,
}: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    initialValues: [any, any][];
    children: React.ReactNode;
}) {
    useHydrateAtoms(initialValues);
    return children;
}

function RootDocument({ children }: { children: React.ReactNode }) {
    return (
        <html {...mantineHtmlProps}>
            <head>
                <HeadContent />
                <ColorSchemeScript defaultColorScheme="auto" />
            </head>
            <body>
                {children}
                <TanStackDevtools
                    config={{ position: 'bottom-right' }}
                    plugins={[
                        {
                            name: 'Tanstack Router',
                            render: <TanStackRouterDevtoolsPanel />,
                        },
                        {
                            name: 'TanStack Query',
                            render: <ReactQueryDevtoolsPanel />,
                        },
                        formDevtoolsPlugin(),
                    ]}
                />
                <Scripts />
            </body>
        </html>
    );
}
