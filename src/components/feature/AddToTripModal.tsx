import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import type { Trip, TripItem } from '@/pages/planificar/types';

export interface ItemToAdd {
  type: TripItem['type'];
  title: string;
  description: string;
  priceRange?: string;
}

interface AddToTripModalProps {
  open: boolean;
  onClose: () => void;
  item: ItemToAdd | null;
}

export default function AddToTripModal({ open, onClose, item }: AddToTripModalProps) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState<string | null>(null);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const TYPE_CONFIG: Record<TripItem['type'], { label: string; icon: string }> = {
    transport: { label: t('addToTrip.transport'), icon: 'ri-flight-takeoff-line' },
    accommodation: { label: t('addToTrip.accommodation'), icon: 'ri-hotel-line' },
    food: { label: t('addToTrip.food'), icon: 'ri-restaurant-line' },
    activity: { label: t('addToTrip.activity'), icon: 'ri-walk-line' },
  };

  useEffect(() => {
    if (open && user) {
      loadTrips();
    } else if (open) {
      setTrips([]);
    }
    setSuccess('');
    setError('');
  }, [open, user]);

  const loadTrips = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const { data, error: fetchError } = await supabase
        .from('trips')
        .select('id, title, destination, status')
        .eq('user_id', user.id)
        .neq('status', 'completed')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setTrips(data as Trip[]);
    } catch (err) {
      console.error('Error loading trips:', err);
      setError(t('addToTrip.loadError'));
    } finally {
      setLoading(false);
    }
  };

  const addToTrip = async (tripId: string) => {
    if (!item) return;
    setAdding(tripId);
    setError('');

    try {
      const { error: insertError } = await supabase.from('trip_items').insert({
        trip_id: tripId,
        type: item.type,
        title: item.title,
        description: item.description || null,
        price: 0,
        status: 'pending',
      });

      if (insertError) throw insertError;

      const tripName = trips.find((tr) => tr.id === tripId)?.title || 'tu viaje';
      setSuccess(t('addToTrip.success', { tripName }));
    } catch (err) {
      console.error('Error inserting trip item:', err);
      setError(t('addToTrip.insertError'));
    } finally {
      setAdding(null);
    }
  };

  if (!open || !item) return null;

  const cfg = TYPE_CONFIG[item.type];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="relative bg-background-50 rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
              <i className={`${cfg.icon} text-primary-600`}></i>
            </div>
            <div>
              <p className="text-xs text-foreground-500">{cfg.label}</p>
              <h2 className="font-heading text-lg font-bold text-foreground-950">
                {t('addToTrip.title')}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-foreground-500 hover:text-foreground-700 transition-colors cursor-pointer rounded-md hover:bg-background-100"
          >
            <i className="ri-close-line text-lg"></i>
          </button>
        </div>

        <div className="bg-background-100 rounded-md p-4 mb-5">
          <p className="text-sm font-medium text-foreground-950">{item.title}</p>
          {item.description && (
            <p className="text-xs text-foreground-600 mt-1 line-clamp-2">{item.description}</p>
          )}
          {item.priceRange && (
            <p className="text-xs text-primary-600 mt-1.5 font-medium">{item.priceRange}</p>
          )}
        </div>

        {!user && (
          <div className="text-center py-6">
            <div className="w-14 h-14 rounded-full bg-background-100 flex items-center justify-center mx-auto mb-4">
              <i className="ri-user-line text-foreground-400 text-2xl"></i>
            </div>
            <p className="text-sm text-foreground-700 mb-4">
              {t('addToTrip.loginPrompt')}
            </p>
            <div className="flex gap-3 justify-center">
              <Link
                to="/login"
                className="px-5 py-2.5 rounded-md border border-background-300 text-foreground-700 text-sm font-medium hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('addToTrip.login')}
              </Link>
              <Link
                to="/registro"
                className="bg-primary-500 text-background-50 px-5 py-2.5 rounded-md text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('addToTrip.register')}
              </Link>
            </div>
          </div>
        )}

        {user && success && (
          <div className="text-center py-6">
            <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
              <i className="ri-check-line text-emerald-600 text-2xl"></i>
            </div>
            <p className="text-sm text-foreground-700 mb-4">{success}</p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-md bg-primary-500 text-background-50 text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('addToTrip.close')}
              </button>
            </div>
          </div>
        )}

        {user && !success && (
          <>
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md px-4 py-3 flex items-start gap-3 mb-4">
                <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i className="ri-error-warning-line text-red-500"></i>
                </div>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <h3 className="text-sm font-semibold text-foreground-900 mb-3">
              {t('addToTrip.selectTrip')}
            </h3>

            {loading && (
              <div className="flex justify-center py-8">
                <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}

            {!loading && trips.length === 0 && !error && (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-background-100 flex items-center justify-center mx-auto mb-4">
                  <i className="ri-map-2-line text-foreground-400 text-2xl"></i>
                </div>
                <p className="text-sm text-foreground-700 mb-4">
                  {t('addToTrip.noActiveTrips')}
                </p>
                <Link
                  to="/planificar"
                  className="inline-flex items-center gap-2 bg-primary-500 text-background-50 px-5 py-2.5 rounded-md text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-add-line"></i>
                  {t('addToTrip.createTrip')}
                </Link>
              </div>
            )}

            {!loading && trips.length > 0 && (
              <div className="space-y-2">
                {trips.map((trip) => (
                  <button
                    key={trip.id}
                    onClick={() => addToTrip(trip.id)}
                    disabled={adding !== null}
                    className="w-full flex items-center justify-between p-3 rounded-md border border-background-200/70 hover:border-primary-300 hover:bg-primary-50/50 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-secondary-100 flex items-center justify-center flex-shrink-0">
                        <i className="ri-suitcase-line text-secondary-600 text-sm"></i>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground-950 truncate">{trip.title}</p>
                        {trip.destination && (
                          <p className="text-xs text-foreground-500 truncate">{trip.destination}</p>
                        )}
                      </div>
                    </div>
                    {adding === trip.id ? (
                      <div className="w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin flex-shrink-0 ml-2"></div>
                    ) : (
                      <div className="w-8 h-8 flex items-center justify-center text-primary-500 flex-shrink-0 ml-2">
                        <i className="ri-add-line text-lg"></i>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}