import { useState, useCallback } from 'react';
import {
  Box,
  Container,
  Flex,
  Heading,
  Stack,
  useToken,
} from '@chakra-ui/react';
import { addDays, addWeeks, addMonths, addYears, startOfWeek, startOfMonth } from './utils/dateUtils';
import { ViewToggle } from './components/ViewToggle';
import { FamilyLegend } from './components/FamilyLegend';
import { CalendarNav } from './components/CalendarNav';
import { FamilyTodoList } from './components/FamilyTodoList';
import { CotswoldsBanner } from './components/CotswoldsBanner';
import { GeneralConferenceQuote } from './components/GeneralConferenceQuote';
import { DailyView, WeeklyView, MonthlyView, AnnualView } from './components/calendar';
import { FAMILY_MEMBERS } from './theme';

const ALL_MEMBERS = new Set(FAMILY_MEMBERS.map((m) => m.id));

export default function App() {
  const [view, setView] = useState('monthly');
  const [date, setDate] = useState(() => new Date());
  const [visibleMembers, setVisibleMembers] = useState(() => new Set(ALL_MEMBERS));
  const [surfaceBg, borderColor] = useToken('colors', ['surface.base', 'border.subtle']);

  const goPrev = useCallback(() => {
    setDate((d) => {
      if (view === 'daily') return addDays(d, -1);
      if (view === 'weekly') return addWeeks(d, -1);
      if (view === 'monthly') return addMonths(d, -1);
      return addYears(d, -1);
    });
  }, [view]);

  const goNext = useCallback(() => {
    setDate((d) => {
      if (view === 'daily') return addDays(d, 1);
      if (view === 'weekly') return addWeeks(d, 1);
      if (view === 'monthly') return addMonths(d, 1);
      return addYears(d, 1);
    });
  }, [view]);

  const goToday = useCallback(() => {
    setDate(new Date());
  }, []);

  const toggleMember = useCallback((id) => {
    setVisibleMembers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const anchorDate = view === 'weekly' ? startOfWeek(date) : view === 'monthly' ? startOfMonth(date) : date;

  return (
    <Box minH="100vh" bg="background.base">
      <CotswoldsBanner />
      <Box
        as="header"
        bg="surface.base"
        borderBottom="1px solid"
        borderColor="border.subtle"
        boxShadow="soft"
        py={{ base: 6, md: 8 }}
      >
        <Container maxW="6xl">
          <Stack spacing={{ base: 4, md: 6 }}>
            <Heading size="lg" color="text.primary">
              Becerra Familia Calendar
            </Heading>
            <Flex
              direction={{ base: 'column', lg: 'row' }}
              gap={{ base: 4, md: 6 }}
              align={{ base: 'stretch', lg: 'center' }}
              justify="space-between"
            >
              <Stack direction={{ base: 'column', md: 'row' }} spacing={{ base: 4, md: 6 }} align="center">
                <CalendarNav
                  view={view}
                  date={anchorDate}
                  onPrev={goPrev}
                  onNext={goNext}
                  onToday={goToday}
                />
                <ViewToggle currentView={view} onViewChange={setView} />
              </Stack>
              <FamilyLegend visibleMembers={visibleMembers} onToggleMember={toggleMember} />
            </Flex>
            <GeneralConferenceQuote />
          </Stack>
        </Container>
      </Box>
      <Box as="main" py={{ base: 6, md: 10 }}>
        <Container maxW="7xl">
          <Flex gap={6} direction={{ base: 'column', lg: 'row' }} align="flex-start">
            <Box flex={1} minW={0}>
              <Box
                borderRadius="md"
                bg={surfaceBg}
                border="1px solid"
                borderColor={borderColor}
                boxShadow="soft"
                p={{ base: 4, md: 6 }}
              >
                {view === 'daily' && <DailyView date={date} visibleMembers={visibleMembers} />}
                {view === 'weekly' && <WeeklyView date={date} visibleMembers={visibleMembers} />}
                {view === 'monthly' && <MonthlyView date={date} visibleMembers={visibleMembers} />}
                {view === 'annual' && <AnnualView date={date} visibleMembers={visibleMembers} />}
              </Box>
            </Box>
            <FamilyTodoList />
          </Flex>
        </Container>
      </Box>
    </Box>
  );
}
