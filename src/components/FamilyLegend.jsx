import { FamilyIcon } from '../assets/icons';
import { FAMILY_MEMBERS } from '../theme';
import './FamilyLegend.css';

export function FamilyLegend({ visibleMembers, onToggleMember }) {
  return (
    <div className="family-legend" role="group" aria-label="Family members">
      <FamilyIcon className="family-legend__icon" aria-hidden />
      <div className="family-legend__list">
        {FAMILY_MEMBERS.map((member) => {
          const isVisible = visibleMembers.has(member.id);
          return (
            <button
              key={member.id}
              type="button"
              className={`family-legend__chip ${!isVisible ? 'family-legend__chip--off' : ''}`}
              style={{
                '--chip-color': `var(${member.colorVar})`,
                '--chip-bg': `var(${member.colorVar}-bg)`,
              }}
              onClick={() => onToggleMember(member.id)}
              aria-pressed={isVisible}
              title={isVisible ? `Hide ${member.name}` : `Show ${member.name}`}
            >
              <span className="family-legend__dot" aria-hidden />
              <span className="family-legend__name">{member.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
