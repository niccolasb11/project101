import { useState, useCallback } from 'react';
import { addDays, addWeeks, addMonths, addYears, startOfWeek, startOfMonth } from './utils/dateUtils';
import { ViewToggle } from './components/ViewToggle';
import { FamilyLegend } from './components/FamilyLegend';
import { CalendarNav } from './components/CalendarNav';
import { DailyView, WeeklyView, MonthlyView, AnnualView } from './components/calendar';
import { FAMILY_MEMBERS } from './theme';
import './App.css';

const ALL_MEMBERS = new Set(FAMILY_MEMBERS.map((m) => m.id));

export default function App() {
  const [view, setView] = useState('monthly');
  const [date, setDate] = useState(() => new Date());
  const [visibleMembers, setVisibleMembers] = useState(() => new Set(ALL_MEMBERS));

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
    <div className="app">
      <header className="app__header">
        <div className="app__brand">
          <h1 className="app__title">Family Calendar</h1>
        </div>
        <div className="app__toolbar">
          <CalendarNav
            view={view}
            date={anchorDate}
            onPrev={goPrev}
            onNext={goNext}
            onToday={goToday}
          />
          <ViewToggle currentView={view} onViewChange={setView} />
        </div>
        <div className="app__legend">
          <FamilyLegend visibleMembers={visibleMembers} onToggleMember={toggleMember} />
        </div>
      </header>
      <main className="app__main">
        {view === 'daily' && (
          <DailyView date={date} visibleMembers={visibleMembers} />
        )}
        {view === 'weekly' && (
          <WeeklyView date={date} visibleMembers={visibleMembers} />
        )}
        {view === 'monthly' && (
          <MonthlyView date={date} visibleMembers={visibleMembers} />
        )}
        {view === 'annual' && (
          <AnnualView date={date} visibleMembers={visibleMembers} />
        )}
      </main>
    </div>
  );
}
