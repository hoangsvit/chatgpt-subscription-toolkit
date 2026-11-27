import { Button, Group, Paper, Stack, Text } from "@mantine/core";
import { CopyLinkButton } from "./CopyLinkButton";
const OFFICIAL_URL="https://chatgpt.com/";
export function CheckoutLinkCard(){
 return <Paper withBorder p="md"><Stack gap="xs"><Text fw={500}>Manage your plan on the official website</Text><Text size="sm" c="dimmed">Sign in, check offer eligibility and complete payment directly on ChatGPT.</Text><Group><Button component="a" href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">Open ChatGPT</Button><CopyLinkButton url={OFFICIAL_URL}/></Group></Stack></Paper>;
}
