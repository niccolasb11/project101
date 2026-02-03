import { Button, ButtonGroup, IconButton } from '@chakra-ui/react';
import { formatDay, formatMonth, formatYear } from '../utils/dateUtils';

export function CalendarNav({ view, date, onPrev, onNext, onToday }) {
  const label =
    view === 'daily'
      ? formatDay(date)
      : view === 'weekly'
        ? `Week of ${formatDay(date)}`
        : view === 'monthly'
          ? formatMonth(date)
          : formatYear(date);

  return (
    <ButtonGroup isAttached variant="outline" size="md" borderRadius="full" borderColor="border.subtle">
      <IconButton
        aria-label="Previous"
        onClick={onPrev}
        icon={<span aria-hidden>‹</span>}
        borderRadius="full"
      />
      <Button
        onClick={onToday}
        title="Go to today"
        fontWeight="600"
        borderRadius="0"
      >
        {label}
      </Button>
      <IconButton
        aria-label="Next"
        onClick={onNext}
        icon={<span aria-hidden>›</span>}
        borderRadius="full"
      />
    </ButtonGroup>
  );
}
