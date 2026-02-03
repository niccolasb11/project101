import { Box, Button, HStack, Wrap, WrapItem } from '@chakra-ui/react';
import { FamilyIcon } from '../assets/icons';
import { FAMILY_MEMBERS } from '../theme';

export function FamilyLegend({ visibleMembers, onToggleMember }) {
  return (
    <HStack role="group" aria-label="Family members" align="flex-start" spacing={3}>
      <Box color="text.muted">
        <FamilyIcon width="24" height="24" aria-hidden />
      </Box>
      <Wrap spacing="8px">
        {FAMILY_MEMBERS.map((member) => {
          const isVisible = visibleMembers.has(member.id);
          return (
            <WrapItem key={member.id}>
              <Button
                size="sm"
                variant={isVisible ? 'solid' : 'outline'}
                bg={isVisible ? member.bg : 'transparent'}
                color={isVisible ? member.color : 'text.muted'}
                borderColor={isVisible ? member.color : 'border.subtle'}
                fontWeight="600"
                onClick={() => onToggleMember(member.id)}
                aria-pressed={isVisible}
                leftIcon={
                  <Box
                    boxSize="10px"
                    borderRadius="full"
                    bg={isVisible ? member.color : 'text.muted'}
                    aria-hidden
                  />
                }
                _hover={{
                  bg: isVisible ? member.bg : 'border.subtle',
                  color: 'text.primary',
                }}
                _active={{ transform: 'translateY(1px)' }}
                borderRadius="full"
                px={4}
              >
                {member.name}
              </Button>
            </WrapItem>
          );
        })}
      </Wrap>
    </HStack>
  );
}
