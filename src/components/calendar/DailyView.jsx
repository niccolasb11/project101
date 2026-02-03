import { Box, Flex, Text, VStack } from '@chakra-ui/react';
import { getHoursOfDay, formatTime, startOfDay } from '../../utils/dateUtils';
import { getEventsInRange } from '../../data/mockEvents';
import { getEventEmoji } from '../../utils/eventEmoji';
import { FAMILY_MEMBERS } from '../../theme';

const START_HOUR = 5;
const END_HOUR = 23;
const HOUR_HEIGHT = 60; // px
const TOTAL_HOURS = END_HOUR - START_HOUR + 1;

export function DailyView({ date, visibleMembers }) {
  const dayStart = startOfDay(date);
  const dayEnd = new Date(dayStart);
  dayEnd.setHours(23, 59, 59, 999);

  const filterIds = visibleMembers.size ? Array.from(visibleMembers) : null;
  const dayEvents = getEventsInRange(dayStart, dayEnd, filterIds);
  const filteredMembers = FAMILY_MEMBERS.filter((member) => visibleMembers.has(member.id));
  const membersToRender = filteredMembers.length > 0 ? filteredMembers : FAMILY_MEMBERS;

  const hours = getHoursOfDay(START_HOUR, END_HOUR);
  const timelineHeight = hours.length * HOUR_HEIGHT;

  function getEventBounds(ev) {
    if (ev.allDay) return null;
    const start = new Date(ev.start);
    const end = new Date(ev.end);

    let startDecimal = start.getHours() + start.getMinutes() / 60;
    let endDecimal = end.getHours() + end.getMinutes() / 60;

    if (endDecimal <= START_HOUR || startDecimal >= END_HOUR + 1) return null;

    const clampedStart = Math.max(START_HOUR, Math.min(END_HOUR + 1, startDecimal));
    const clampedEnd = Math.max(clampedStart, Math.min(END_HOUR + 1, endDecimal));
    const top = ((clampedStart - START_HOUR) / TOTAL_HOURS) * 100;
    const height = Math.max(((clampedEnd - clampedStart) / TOTAL_HOURS) * 100, (1 / TOTAL_HOURS) * 12);

    return { top, height };
  }

  return (
    <Box id="panel-daily" role="tabpanel" aria-labelledby="tab-daily" overflowX="auto">
      <Flex minW="full" align="stretch">
        <Box
          w="80px"
          borderRight="1px solid"
          borderColor="border.subtle"
          bg="background.base"
          flexShrink={0}
        >
          <Box
            px={4}
            py={3}
            borderBottom="1px solid"
            borderColor="border.subtle"
            fontWeight="600"
            color="text.muted"
          >
            Time
          </Box>
          <VStack align="flex-end" spacing={0}>
            {hours.map((h) => (
              <Flex
                key={h}
                h={`${HOUR_HEIGHT}px`}
                align="flex-start"
                justify="flex-end"
                pr={3}
                pt={1}
              >
                <Text fontSize="xs" color="text.muted">
                  {formatTime(new Date(dayStart.getFullYear(), dayStart.getMonth(), dayStart.getDate(), h))}
                </Text>
              </Flex>
            ))}
          </VStack>
        </Box>
        {membersToRender.map((member) => {
          const memberEvents = dayEvents.filter((ev) => ev.memberId === member.id);
          const allDayEvents = memberEvents.filter((ev) => ev.allDay);
          const timedEvents = memberEvents.filter((ev) => !ev.allDay);

          return (
            <Box
              key={member.id}
              minW="220px"
              borderRight="1px solid"
              borderColor="border.subtle"
              position="relative"
            >
              <Box
                px={4}
                py={3}
                borderBottom="1px solid"
                borderColor="border.subtle"
                display="flex"
                flexDirection="column"
                gap={2}
                minH="70px"
              >
                <Text fontWeight="700" color={member.color}>
                  {member.name}
                </Text>
                {allDayEvents.length > 0 && (
                  <Flex wrap="wrap" gap={2}>
                    {allDayEvents.map((ev) => (
                      <Text
                        key={ev.id}
                        fontSize="sm"
                        px={2}
                        py={1}
                        borderRadius="full"
                        bg={member.bg}
                        color={member.color}
                        fontWeight="500"
                      >
                        {getEventEmoji(ev)} {ev.summary}
                      </Text>
                    ))}
                  </Flex>
                )}
              </Box>
              <Box px={4} pb={4} position="relative">
                <Box
                  position="relative"
                  h={`${timelineHeight}px`}
                  sx={{
                    backgroundImage: `repeating-linear-gradient(to bottom, transparent, transparent ${HOUR_HEIGHT - 1}px, var(--chakra-colors-border-subtle) ${HOUR_HEIGHT - 1}px, var(--chakra-colors-border-subtle) ${HOUR_HEIGHT}px)`,
                  }}
                >
                  {timedEvents.map((ev) => {
                    const bounds = getEventBounds(ev);
                    if (!bounds) return null;
                    const start = new Date(ev.start);
                    const end = new Date(ev.end);
                    return (
                      <Box
                        key={ev.id}
                        position="absolute"
                        left={0}
                        right={0}
                        top={`${bounds.top}%`}
                        height={`${bounds.height}%`}
                        bg={member.bg}
                        borderLeft="4px solid"
                        borderColor={member.color}
                        borderRadius="md"
                        boxShadow="soft"
                        px={3}
                        py={2}
                      >
                        <Text fontSize="sm" fontWeight="600" color="text.primary">
                          {getEventEmoji(ev)} {ev.summary}
                        </Text>
                        <Text fontSize="xs" color="text.muted">
                          {formatTime(start)} – {formatTime(end)}
                        </Text>
                      </Box>
                    );
                  })}
                </Box>
              </Box>
            </Box>
          );
        })}
      </Flex>
    </Box>
  );
}
