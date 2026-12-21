import { ArrowRight2, CalendarRemove } from 'iconsax-reactjs';

interface PauseBannerProps {
  onClick: () => void;
  title?: string;
  subtitle?: string;
}

export function PauseBanner({
  onClick,
  title = 'Going away?',
  subtitle = 'Pause upcoming days before 9 PM',
}: PauseBannerProps) {
  return (
    <button type="button" className="pause-banner" onClick={onClick}>
      <span className="pause-banner-icon" aria-hidden="true">
        <CalendarRemove size={20} variant="Bulk" />
      </span>

      <span className="pause-banner-body">
        <span className="pause-banner-title">{title}</span>
        <span className="pause-banner-sub">{subtitle}</span>
      </span>

      <span className="pause-banner-chevron" aria-hidden="true">
        <ArrowRight2 size={14} variant="Linear" />
      </span>
    </button>
  );
}
