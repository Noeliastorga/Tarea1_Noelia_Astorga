import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { type Trip } from '@/pages/planificar/types';

interface TripFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    destination: string;
    start_date: string;
    end_date: string;
    notes: string;
    budget: string;
    status: Trip['status'];
  }) => Promise<void>;
  trip?: Trip | null;
  submitting: boolean;
}

export default function TripFormModal({ open, onClose, onSubmit, trip, submitting }: TripFormModalProps) {
  const { t } = useTranslation();
  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [notes, setNotes] = useState('');
  const [budget, setBudget] = useState('');
  const [status, setStatus] = useState<Trip['status']>('planning');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      if (trip) {
        setTitle(trip.title);
        setDestination(trip.destination || '');
        setStartDate(trip.start_date || '');
        setEndDate(trip.end_date || '');
        setNotes(trip.notes || '');
        setBudget(trip.budget ? String(trip.budget) : '');
        setStatus(trip.status);
      } else {
        setTitle('');
        setDestination('');
        setStartDate('');
        setEndDate('');
        setNotes('');
        setBudget('');
        setStatus('planning');
      }
      setError('');
    }
  }, [open, trip]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError(t('tripForm.errorTitle'));
      return;
    }

    if (startDate && endDate && new Date(endDate + 'T00:00:00') < new Date(startDate + 'T00:00:00')) {
      setError(t('tripForm.errorDate'));
      return;
    }

    await onSubmit({
      title: title.trim(),
      destination: destination.trim(),
      start_date: startDate,
      end_date: endDate,
      notes: notes.trim(),
      budget: budget,
      status,
    });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="relative bg-background-50 rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading text-xl font-bold text-foreground-950">
            {trip ? t('tripForm.editTitle') : t('tripForm.newTitle')}
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-foreground-500 hover:text-foreground-700 transition-colors cursor-pointer rounded-md hover:bg-background-100"
          >
            <i className="ri-close-line text-lg"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="tripTitle" className="block text-sm font-medium text-foreground-800 mb-1.5">
              {t('tripForm.titleLabel')}
            </label>
            <input
              id="tripTitle"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t('tripForm.titlePlaceholder')}
              className="w-full px-4 py-2.5 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label htmlFor="tripDestination" className="block text-sm font-medium text-foreground-800 mb-1.5">
              {t('tripForm.destinationLabel')}
            </label>
            <input
              id="tripDestination"
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder={t('tripForm.destinationPlaceholder')}
              className="w-full px-4 py-2.5 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="tripStart" className="block text-sm font-medium text-foreground-800 mb-1.5">
                {t('tripForm.startDate')}
              </label>
              <input
                id="tripStart"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label htmlFor="tripEnd" className="block text-sm font-medium text-foreground-800 mb-1.5">
                {t('tripForm.endDate')}
              </label>
              <input
                id="tripEnd"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="tripBudget" className="block text-sm font-medium text-foreground-800 mb-1.5">
                {t('tripForm.budget')}
              </label>
              <input
                id="tripBudget"
                type="number"
                min="0"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder={t('tripForm.budgetPlaceholder')}
                className="w-full px-4 py-2.5 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label htmlFor="tripStatus" className="block text-sm font-medium text-foreground-800 mb-1.5">
                {t('tripForm.status')}
              </label>
              <select
                id="tripStatus"
                value={status}
                onChange={(e) => setStatus(e.target.value as Trip['status'])}
                className="w-full px-4 py-2.5 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all cursor-pointer"
              >
                <option value="planning">{t('tripForm.statusPlanning')}</option>
                <option value="active">{t('tripForm.statusActive')}</option>
                <option value="completed">{t('tripForm.statusCompleted')}</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="tripNotes" className="block text-sm font-medium text-foreground-800 mb-1.5">
              {t('tripForm.notes')}
            </label>
            <textarea
              id="tripNotes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('tripForm.notesPlaceholder')}
              className="w-full px-4 py-2.5 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all resize-none"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md px-4 py-3 flex items-start gap-3">
              <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="ri-error-warning-line text-red-500"></i>
              </div>
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-md border border-background-300 text-foreground-700 text-sm font-medium hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('tripForm.cancel')}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 bg-primary-500 text-background-50 px-4 py-2.5 rounded-md text-sm font-medium hover:bg-primary-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-background-50 border-t-transparent rounded-full animate-spin"></div>
                  {t('tripForm.saving')}
                </>
              ) : trip ? (
                t('tripForm.save')
              ) : (
                t('tripForm.create')
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}