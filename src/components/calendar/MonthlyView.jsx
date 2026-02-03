import { Box, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { getMonthGrid, startOfMonth, isSameMonth, isSameDay } from '../../utils/dateUtils';
import { getEventsInRange } from '../../data/mockEvents';
import { getEventEmoji } from '../../utils/eventEmoji';
import { FAMILY_MEMBERS } from '../../theme';

const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MEMBER_MAP = new Map(FAMILY_MEMBERS.map((member) => [member.id, member]));

export function MonthlyView({ date, visibleMembers }) {
  const monthStart = startOfMonth(date);
  const monthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0, 23, 59, 59, 999);
  const memberIds = visibleMembers.size ? Array.from(visibleMembers) : null;
  const events = getEventsInRange(monthStart, monthEnd, memberIds).filter((ev) =>
    visibleMembers.has(ev.memberId),
  );
  const gridDays = getMonthGrid(date);

  function eventsForDay(day) {
    const start = new Date(day);
    start.setHours(0, 0, 0, 0);
    const end = new Date(day);
    end.setHours(23, 59, 59, 999);
    return events.filter((ev) => {
      const s = new Date(ev.start).getTime();
      const e = new Date(ev.end).getTime();
      return e >= start.getTime() && s <= end.getTime();
    });
  }

  return (
    <Box id="panel-monthly" role="tabpanel" aria-labelledby="tab-monthly">
      <SimpleGrid columns={7} borderBottom="1px solid" borderColor="border.subtle" mb={2}>
        {WEEKDAY_LABELS.map((label) => (
          <Box
            key={label}
            py={2}
            textAlign="center"
            fontSize="xs"
            fontWeight="600"
            textTransform="uppercase"
            color="text.muted"
            bg="background.base"
          >
            {label}
          </Box>
        ))}
      </SimpleGrid>
      <SimpleGrid columns={7} spacing={0}>
        {gridDays.map((day) => {
          const dayEvents = eventsForDay(day);
          const isCurrentMonth = isSameMonth(day, date);
          const isToday = isSameDay(day, new Date());
          const cellBg = isCurrentMonth ? 'surface.base' : 'background.base';

          return (
            <Box
              key={day.toISOString()}
              border="1px solid"
              borderColor="border.subtle"
              bg={cellBg}
              position="relative"
              minH="120px"
              px={3}
              py={3}
            >
              <Text
                fontSize="sm"
                fontWeight="700"
                color={isCurrentMonth ? 'text.primary' : 'text.muted'}
                opacity={isCurrentMonth ? 1 : 0.6}
              >
                {day.getDate()}
              </Text>
              {isToday && (
                <Box
                  position="absolute"
                  top={2}
                  right={2}
                  border="2px solid"
                  borderColor="members.parent1"
                  borderRadius="full"
                  w="6px"
                  h="6px"
                />
              )}
              <Stack spacing={1} mt={3}>
                {dayEvents.slice(0, 3).map((ev) => {
                  const member = MEMBER_MAP.get(ev.memberId);
                  if (!member) return null;
                  return (
                    <Box
                      key={ev.id}
                      px={2}
                      py={1}
                      borderRadius="md"
                      bg={member.bg}
                      color={member.color}
                      fontSize="xs"
                      fontWeight="600"
                      noOfLines={1}
                    >
                      {getEventEmoji(ev)} {ev.summary}
                    </Box>
                  );
                })}
                {dayEvents.length > 3 && (
                  <Text fontSize="xs" color="text.muted">
                    +{dayEvents.length - 3} more
                  </Text>
                )}
              </Stack>
            </Box>
          );
        })}
      </SimpleGrid>
    </Box>
  );
}
