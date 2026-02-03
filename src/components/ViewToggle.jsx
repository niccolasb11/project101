import { ViewDailyIcon, ViewWeeklyIcon, ViewMonthlyIcon, ViewAnnualIcon } from '../assets/icons';
import { VIEWS } from '../theme';
import './ViewToggle.css';

const ICONS = {
  daily: ViewDailyIcon,
  weekly: ViewWeeklyIcon,
  monthly: ViewMonthlyIcon,
  annual: ViewAnnualIcon,
};

export function ViewToggle({ currentView, onViewChange }) {
  return (
    <div className="view-toggle" role="tablist" aria-label="Calendar view">
      {VIEWS.map((view) => {
        const Icon = ICONS[view.id];
        const isActive = currentView === view.id;
        return (
          <button
            key={view.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${view.id}`}
            id={`tab-${view.id}`}
            className={`view-toggle__btn ${isActive ? 'view-toggle__btn--active' : ''}`}
            onClick={() => onViewChange(view.id)}
          >
            {Icon && <Icon className="view-toggle__icon" aria-hidden />}
            <span>{view.label}</span>
          </button>
        );
      })}
    </div>
  );
}
