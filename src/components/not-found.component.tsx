import { Container, Stack, Text, Title } from '@mantine/core';

export function NotFoundComponent() {
    return (
        <Container size={420} my={80}>
            <Stack align="center">
                <Title>404</Title>
                <Text>
                    Sorry, the page you’re looking for doesn’t exist or has been moved. Please check
                    the URL or return to the homepage.
                </Text>
            </Stack>
        </Container>
    );
}
