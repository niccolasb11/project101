import { Fragment } from 'react';
import { Box, Grid, GridItem } from '@chakra-ui/react';
import { getWeekDays, startOfWeek, formatDay, getHoursOfDay, formatTime } from '../../utils/dateUtils';
import { getEventsInRange } from '../../data/mockEvents';
import { getEventEmoji } from '../../utils/eventEmoji';
import { FAMILY_MEMBERS } from '../../theme';

const HOURS = getHoursOfDay(5, 23);

const MEMBER_MAP = new Map(FAMILY_MEMBERS.map((member) => [member.id, member]));

export function WeeklyView({ date, visibleMembers }) {
  const weekStart = startOfWeek(date);
  const days = getWeekDays(weekStart);
  const weekEnd = new Date(days[6]);
  weekEnd.setHours(23, 59, 59, 999);

  const memberIds = visibleMembers.size ? Array.from(visibleMembers) : null;
  const events = getEventsInRange(weekStart, weekEnd, memberIds).filter((ev) =>
    visibleMembers.has(ev.memberId),
  );

  function eventsForSlot(day, hour) {
    const slotStart = new Date(day);
    slotStart.setHours(hour, 0, 0, 0);
    const slotEnd = new Date(day);
    slotEnd.setHours(hour + 1, 0, 0, -1);
    return events.filter((ev) => {
      const start = new Date(ev.start).getTime();
      const end = new Date(ev.end).getTime();
      return end >= slotStart.getTime() && start <= slotEnd.getTime();
    });
  }

  return (
    <Box id="panel-weekly" role="tabpanel" aria-labelledby="tab-weekly" overflowX="auto">
      <Grid
        templateColumns="80px repeat(7, minmax(140px, 1fr))"
        autoRows="48px"
        minW="full"
        borderLeft="1px solid"
        borderTop="1px solid"
        borderColor="border.subtle"
      >
        <GridItem bg="background.base" borderRight="1px solid" borderColor="border.subtle" />
        {days.map((day) => (
          <GridItem
            key={`header-${day.toISOString()}`}
            bg="background.base"
            borderRight="1px solid"
            borderColor="border.subtle"
            display="flex"
            alignItems="center"
            justifyContent="center"
            fontWeight="600"
            fontSize="sm"
          >
            {formatDay(day)}
          </GridItem>
        ))}

        {HOURS.map((hour) => (
          <Fragment key={hour}>
            <GridItem
              borderRight="1px solid"
              borderColor="border.subtle"
              display="flex"
              alignItems="flex-start"
              justifyContent="flex-end"
              pr={3}
              pt={2}
              fontSize="xs"
              color="text.muted"
            >
              {formatTime(new Date(2000, 0, 1, hour))}
            </GridItem>
            {days.map((day) => (
              <GridItem
                key={`${day.toISOString()}-${hour}`}
                borderRight="1px solid"
                borderColor="border.subtle"
                borderBottom="1px solid"
                px={2}
                py={1}
              >
                {eventsForSlot(day, hour).map((ev) => {
                  const member = MEMBER_MAP.get(ev.memberId);
                  if (!member) return null;
                  return (
                    <Box
                      key={ev.id}
                      mb={1}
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
              </GridItem>
            ))}
          </Fragment>
        ))}
      </Grid>
    </Box>
  );
}
