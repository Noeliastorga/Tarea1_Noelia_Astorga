import { useTranslation } from 'react-i18next';
import { type Trip } from '@/pages/planificar/types';

const TYPE_COLORS: Record<Trip['status'], string> = {
  planning: 'bg-secondary-100 text-secondary-900',
  active: 'bg-accent-100 text-accent-900',
  completed: 'bg-background-200 text-foreground-700',
};

interface TripCardProps {
  trip: Trip;
  onEdit: (trip: Trip) => void;
  onDelete: (trip: Trip) => void;
  onClick: (trip: Trip) => void;
}

export default function TripCard({ trip, onEdit, onDelete, onClick }: TripCardProps) {
  const { t } = useTranslation();

  const formatDate = (d: string) => {
    if (!d) return '—';
    return new Date(d + 'T00:00:00').toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const daysCount = trip.start_date && trip.end_date
    ? Math.max(1, Math.ceil((new Date(trip.end_date + 'T00:00:00').getTime() - new Date(trip.start_date + 'T00:00:00').getTime()) / (1000 * 60 * 60 * 24)) + 1)
    : null;

  const statusLabels: Record<Trip['status'], string> = {
    planning: t('tripCard.planning'),
    active: t('tripCard.active'),
    completed: t('tripCard.completed'),
  };

  return (
    <div
      className="bg-background-50 border border-background-200/70 rounded-lg p-5 hover:border-primary-200 transition-all cursor-pointer group"
      onClick={() => onClick(trip)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-heading text-lg font-semibold text-foreground-950 truncate group-hover:text-primary-600 transition-colors">
            {trip.title}
          </h3>
          {trip.destination && (
            <p className="text-sm text-foreground-600 mt-0.5 flex items-center gap-1">
              <i className="ri-map-pin-line text-xs"></i>
              {trip.destination}
            </p>
          )}
        </div>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${TYPE_COLORS[trip.status]}`}>
          {statusLabels[trip.status]}
        </span>
      </div>

      <div className="flex items-center gap-4 text-xs text-foreground-500 mt-3">
        <span className="flex items-center gap-1">
          <i className="ri-calendar-line"></i>
          {formatDate(trip.start_date)} — {formatDate(trip.end_date)}
        </span>
        {daysCount && (
          <span className="flex items-center gap-1">
            <i className="ri-sun-line"></i>
            {daysCount} {daysCount === 1 ? t('tripCard.day') : t('tripCard.days')}
          </span>
        )}
      </div>

      {trip.budget > 0 && (
        <div className="mt-3 pt-3 border-t border-background-200/70 flex items-center gap-1 text-sm text-foreground-600">
          <i className="ri-money-dollar-circle-line"></i>
          <span className="font-medium">${trip.budget.toLocaleString('es-MX')}</span>
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-background-200/70 flex items-center gap-1">
        <button
          onClick={(e) => { e.stopPropagation(); onEdit(trip); }}
          className="text-xs text-foreground-500 hover:text-primary-500 transition-colors cursor-pointer px-2 py-1 rounded hover:bg-background-100 whitespace-nowrap flex items-center gap-1"
        >
          <i className="ri-edit-line"></i>
          {t('tripCard.edit')}
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(trip); }}
          className="text-xs text-foreground-500 hover:text-red-500 transition-colors cursor-pointer px-2 py-1 rounded hover:bg-background-100 whitespace-nowrap flex items-center gap-1"
        >
          <i className="ri-delete-bin-line"></i>
          {t('tripCard.delete')}
        </button>
      </div>
    </div>
  );
}