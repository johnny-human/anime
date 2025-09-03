import { Container, Stack, Title, Text, Paper, Group } from '@mantine/core'

import { AnimatedFocus } from './components/AnimatedFocus';


export default function App() {
	return (
		<Container size="xs" my="lg">
			<Paper withBorder p="xl" radius="lg">
				<Stack align="center" gap="md">
					
					
						<AnimatedFocus centerHeightPct={20} centerWidthPct={85} mr={100}></AnimatedFocus>
					
				</Stack>
			</Paper>
		</Container>
	);
}