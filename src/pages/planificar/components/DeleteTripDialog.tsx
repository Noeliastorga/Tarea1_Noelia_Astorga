import { useTranslation } from 'react-i18next';
import { type Trip } from '@/pages/planificar/types';

interface DeleteTripDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  trip: Trip | null;
  deleting: boolean;
}

export default function DeleteTripDialog({ open, onClose, onConfirm, trip, deleting }: DeleteTripDialogProps) {
  const { t } = useTranslation();

  if (!open || !trip) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="relative bg-background-50 rounded-lg w-full max-w-md p-6">
        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
          <i className="ri-delete-bin-line text-red-500 text-xl"></i>
        </div>

        <h2 className="font-heading text-lg font-bold text-foreground-950 text-center mb-2">
          {t('deleteTrip.title')}
        </h2>
        <p className="text-sm text-foreground-600 text-center mb-6">
          {t('deleteTrip.description', { title: trip.title })}
        </p>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-md border border-background-300 text-foreground-700 text-sm font-medium hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            {t('deleteTrip.cancel')}
          </button>
          <button
            onClick={onConfirm}
            disabled={deleting}
            className="flex-1 bg-red-500 text-white px-4 py-2.5 rounded-md text-sm font-medium hover:bg-red-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
          >
            {deleting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                {t('deleteTrip.deleting')}
              </>
            ) : (
              t('deleteTrip.confirm')
            )}
          </button>
        </div>
      </div>
    </div>
  );
}