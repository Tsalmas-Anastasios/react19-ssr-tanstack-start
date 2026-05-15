import { Container, Stack, Text, Title } from '@mantine/core';

export function GenericErrorComponent() {
    return (
        <Container size={420} my={80}>
            <Stack align="center">
                <Title>Something went wrong!</Title>
                <Text>We ran into an unexpected issue. Refresh the page and try again.</Text>
            </Stack>
        </Container>
    );
}
