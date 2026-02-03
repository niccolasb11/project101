import { Box, SimpleGrid, Text } from '@chakra-ui/react';
import { startOfYear, addMonths, formatMonth, getMonthGrid, isSameMonth, isSameDay } from '../../utils/dateUtils';
import { getEventsInRange as getEvents } from '../../data/mockEvents';
import { getEventEmoji } from '../../utils/eventEmoji';
import { FAMILY_MEMBERS } from '../../theme';

const WEEKDAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const MEMBER_MAP = new Map(FAMILY_MEMBERS.map((member) => [member.id, member]));

export function AnnualView({ date, visibleMembers }) {
  const yearStart = startOfYear(date);
  const months = Array.from({ length: 12 }, (_, i) => addMonths(yearStart, i));
  const yearEnd = new Date(date.getFullYear(), 11, 31, 23, 59, 59, 999);
  const memberIds = visibleMembers.size ? Array.from(visibleMembers) : null;
  const events = getEvents(yearStart, yearEnd, memberIds).filter((ev) =>
    visibleMembers.has(ev.memberId),
  );

  function eventsForMonth(monthDate) {
    const start = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1);
    const end = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0, 23, 59, 59, 999);
    return events.filter((ev) => {
      const s = new Date(ev.start).getTime();
      const e = new Date(ev.end).getTime();
      return e >= start.getTime() && s <= end.getTime();
    });
  }

  return (
    <Box id="panel-annual" role="tabpanel" aria-labelledby="tab-annual">
      <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={6}>
        {months.map((monthDate) => {
          const monthEvents = eventsForMonth(monthDate);
          const gridDays = getMonthGrid(monthDate);

          return (
            <Box
              key={monthDate.getMonth()}
              border="1px solid"
              borderColor="border.subtle"
              borderRadius="md"
              bg="background.base"
              p={4}
            >
              <Text fontSize="sm" fontWeight="700" textAlign="center" mb={3}>
                {formatMonth(monthDate)}
              </Text>
              <SimpleGrid columns={7} spacing={1} mb={2}>
                {WEEKDAY_LABELS.map((label) => (
                  <Text
                    key={label}
                    fontSize="xs"
                    textAlign="center"
                    color="text.muted"
                    fontWeight="600"
                  >
                    {label}
                  </Text>
                ))}
              </SimpleGrid>
              <SimpleGrid columns={7} spacing={1}>
                {gridDays.map((day) => {
                  const isCurrentMonth = isSameMonth(day, monthDate);
                  const isToday = isSameDay(day, new Date());
                  const dayEvents = monthEvents.filter((ev) => {
                    const start = new Date(ev.start);
                    return start.getDate() === day.getDate() && start.getMonth() === day.getMonth();
                  });
                  const dotColor =
                    dayEvents.length === 1
                      ? MEMBER_MAP.get(dayEvents[0].memberId)?.color ?? 'text.muted'
                      : 'text.muted';

                  return (
                    <Box
                      key={day.toISOString()}
                      aspectRatio="1"
                      borderRadius="md"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      flexDirection="column"
                      color={isCurrentMonth ? 'text.primary' : 'text.muted'}
                      opacity={isCurrentMonth ? 1 : 0.5}
                      bg={isToday ? 'members.parent1' : 'transparent'}
                      _hover={{ bg: isToday ? 'members.parent1' : 'surface.base' }}
                      title={dayEvents.map((ev) => `${getEventEmoji(ev)} ${ev.summary}`).join(', ') || undefined}
                    >
                      <Text fontSize="xs" fontWeight={isToday ? '700' : '500'} color={isToday ? 'surface.base' : undefined}>
                        {day.getDate()}
                      </Text>
                      {dayEvents.length > 0 && (
                        <Box
                          mt={1}
                          boxSize="6px"
                          borderRadius="full"
                          bg={isToday ? 'surface.base' : dotColor}
                        />
                      )}
                    </Box>
                  );
                })}
              </SimpleGrid>
            </Box>
          );
        })}
      </SimpleGrid>
    </Box>
  );
}
