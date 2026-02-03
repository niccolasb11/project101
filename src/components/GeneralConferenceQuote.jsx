import { Box, Text } from '@chakra-ui/react';
import { getDailyQuote } from '../data/generalConferenceQuotes';

export function GeneralConferenceQuote() {
  const { quote, speaker, source } = getDailyQuote();

  return (
    <Box
      px={4}
      py={3}
      bg="surface.base"
      borderWidth="1px"
      borderColor="border.subtle"
      borderRadius="md"
      boxShadow="soft"
    >
      <Text fontSize="sm" fontStyle="italic" color="text.primary" lineHeight="tall">
        &ldquo;{quote}&rdquo;
      </Text>
      <Text fontSize="xs" color="text.muted" mt={2}>
        — {speaker}, {source}
      </Text>
    </Box>
  );
}
