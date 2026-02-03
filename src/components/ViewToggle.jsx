import { Button, ButtonGroup, useToken } from '@chakra-ui/react';
import { ViewDailyIcon, ViewWeeklyIcon, ViewMonthlyIcon, ViewAnnualIcon } from '../assets/icons';
import { VIEWS } from '../theme';

const ICONS = {
  daily: ViewDailyIcon,
  weekly: ViewWeeklyIcon,
  monthly: ViewMonthlyIcon,
  annual: ViewAnnualIcon,
};

export function ViewToggle({ currentView, onViewChange }) {
  const [surface, border, textPrimary, textMuted] = useToken('colors', [
    'surface.base',
    'border.subtle',
    'text.primary',
    'text.muted',
  ]);

  return (
    <ButtonGroup role="tablist" aria-label="Calendar view" isAttached borderRadius="full" bg={surface} border="1px solid" borderColor={border} shadow="soft" spacing="1">
      {VIEWS.map((view) => {
        const Icon = ICONS[view.id];
        const isActive = currentView === view.id;
        return (
          <Button
            key={view.id}
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${view.id}`}
            id={`tab-${view.id}`}
            onClick={() => onViewChange(view.id)}
            leftIcon={Icon ? <Icon width="18" height="18" aria-hidden /> : undefined}
            variant={isActive ? 'solid' : 'ghost'}
            bg={isActive ? textPrimary : 'transparent'}
            color={isActive ? 'surface.base' : textMuted}
            _hover={{ bg: isActive ? textPrimary : border, color: 'text.primary' }}
            _focusVisible={{ boxShadow: 'outline' }}
            px="4"
            py="2"
            borderRadius="full"
          >
            {view.label}
          </Button>
        );
      })}
    </ButtonGroup>
  );
}
