import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/feature/Navbar';
import TripCard from './components/TripCard';
import TripFormModal from './components/TripFormModal';
import DeleteTripDialog from './components/DeleteTripDialog';
import type { Trip } from './types';
import { useTranslation } from 'react-i18next';

export default function Planificar() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useTranslation();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [savedCount, setSavedCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [formOpen, setFormOpen] = useState(false);
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingTrip, setDeletingTrip] = useState<Trip | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadTrips = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      const { data, error: fetchError } = await supabase
        .from('trips')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setTrips(data as Trip[]);
    } catch (err) {
      setError(t('planner.loadError'));
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user, t]);

  const loadSavedCount = useCallback(async () => {
    if (!user) return;
    try {
      const { count, error: countError } = await supabase
        .from('saved_destinations')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);

      if (!countError && count !== null) setSavedCount(count);
    } catch {
      // non-critical
    }
  }, [user]);

  useEffect(() => {
    loadTrips();
    loadSavedCount();
  }, [loadTrips, loadSavedCount]);

  const handleCreate = async (data: {
    title: string;
    destination: string;
    start_date: string;
    end_date: string;
    notes: string;
    budget: string;
    status: Trip['status'];
  }) => {
    if (!user) return;
    setSubmitting(true);
    try {
      const { error: insertError } = await supabase.from('trips').insert({
        user_id: user.id,
        title: data.title,
        destination: data.destination || null,
        start_date: data.start_date || null,
        end_date: data.end_date || null,
        notes: data.notes || null,
        budget: data.budget ? parseFloat(data.budget) : 0,
        status: data.status,
      });

      if (insertError) throw insertError;

      setFormOpen(false);
      await loadTrips();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = async (data: {
    title: string;
    destination: string;
    start_date: string;
    end_date: string;
    notes: string;
    budget: string;
    status: Trip['status'];
  }) => {
    if (!editingTrip) return;
    setSubmitting(true);
    try {
      const { error: updateError } = await supabase
        .from('trips')
        .update({
          title: data.title,
          destination: data.destination || null,
          start_date: data.start_date || null,
          end_date: data.end_date || null,
          notes: data.notes || null,
          budget: data.budget ? parseFloat(data.budget) : 0,
          status: data.status,
        })
        .eq('id', editingTrip.id);

      if (updateError) throw updateError;

      setFormOpen(false);
      setEditingTrip(null);
      await loadTrips();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingTrip) return;
    setDeleting(true);
    try {
      const { error: deleteError } = await supabase
        .from('trips')
        .delete()
        .eq('id', deletingTrip.id);

      if (deleteError) throw deleteError;

      setDeleteOpen(false);
      setDeletingTrip(null);
      await loadTrips();
    } catch (err) {
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  const openEdit = (trip: Trip) => {
    setEditingTrip(trip);
    setFormOpen(true);
  };

  const openDelete = (trip: Trip) => {
    setDeletingTrip(trip);
    setDeleteOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingTrip(null);
  };

  const openTrip = (trip: Trip) => {
    navigate(`/planificar/${trip.id}`);
  };

  const upcomingTrips = trips.filter((t) => t.status === 'planning' || t.status === 'active').length;
  const completedTrips = trips.filter((t) => t.status === 'completed').length;

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="pt-24 pb-16 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="font-heading text-3xl font-bold text-foreground-950">
                {t('planner.title')}
              </h1>
              <p className="text-foreground-600 text-sm mt-1">
                {t('planner.greeting', { name: user?.user_metadata?.full_name ? `, ${user.user_metadata.full_name.split(' ')[0]}` : '' })}
              </p>
            </div>
            <button
              onClick={() => setFormOpen(true)}
              className="bg-primary-500 text-background-50 px-5 py-2.5 rounded-md text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2 self-start sm:self-auto"
            >
              <i className="ri-add-line"></i>
              {t('planner.newTrip')}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            <div className="bg-background-50 border border-background-200/70 rounded-lg p-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                <i className="ri-suitcase-line text-primary-600 text-lg"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground-950">{trips.length}</p>
                <p className="text-xs text-foreground-600">{t('planner.totalTrips')}</p>
              </div>
            </div>
            <div className="bg-background-50 border border-background-200/70 rounded-lg p-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-accent-100 flex items-center justify-center flex-shrink-0">
                <i className="ri-compass-3-line text-accent-600 text-lg"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground-950">{upcomingTrips}</p>
                <p className="text-xs text-foreground-600">{t('planner.upcoming')}</p>
              </div>
            </div>
            <div className="bg-background-50 border border-background-200/70 rounded-lg p-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-secondary-100 flex items-center justify-center flex-shrink-0">
                <i className="ri-heart-line text-secondary-600 text-lg"></i>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground-950">{savedCount}</p>
                <p className="text-xs text-foreground-600">{t('planner.saved')}</p>
              </div>
            </div>
          </div>

          {loading && (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-foreground-600 text-sm">{t('planner.loading')}</p>
            </div>
          )}

          {error && !loading && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-5 py-4 flex items-start gap-3 mb-8">
              <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="ri-error-warning-line text-red-500"></i>
              </div>
              <div className="flex-1">
                <p className="text-sm text-red-700">{error}</p>
                <button
                  onClick={loadTrips}
                  className="text-sm text-red-600 font-medium hover:text-red-700 mt-1 cursor-pointer underline"
                >
                  {t('planner.retry')}
                </button>
              </div>
            </div>
          )}

          {!loading && !error && trips.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-background-100 flex items-center justify-center mb-6">
                <i className="ri-map-2-line text-foreground-400 text-3xl"></i>
              </div>
              <h2 className="font-heading text-xl font-semibold text-foreground-900 mb-2">
                {t('planner.empty')}
              </h2>
              <p className="text-foreground-600 text-sm max-w-sm mb-6">
                {t('planner.emptyDesc')}
              </p>
              <button
                onClick={() => setFormOpen(true)}
                className="bg-primary-500 text-background-50 px-6 py-3 rounded-md text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('planner.createFirst')}
              </button>
            </div>
          )}

          {!loading && !error && trips.length > 0 && (
            <>
              {completedTrips > 0 && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <i className="ri-check-double-line text-accent-600"></i>
                    <h2 className="font-heading text-lg font-semibold text-foreground-900">{t('planner.completed')} ({completedTrips})</h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {trips.filter(t => t.status === 'completed').map((trip) => (
                      <TripCard
                        key={trip.id}
                        trip={trip}
                        onEdit={openEdit}
                        onDelete={openDelete}
                        onClick={openTrip}
                      />
                    ))}
                  </div>
                </div>
              )}

              {upcomingTrips > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <i className="ri-rocket-line text-primary-600"></i>
                    <h2 className="font-heading text-lg font-semibold text-foreground-900">
                      {completedTrips > 0 ? t('planner.upcomingLabel') : t('planner.myTrips')} ({upcomingTrips})
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {trips.filter(t => t.status !== 'completed').map((trip) => (
                      <TripCard
                        key={trip.id}
                        trip={trip}
                        onEdit={openEdit}
                        onDelete={openDelete}
                        onClick={openTrip}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <TripFormModal
        open={formOpen}
        onClose={closeForm}
        onSubmit={editingTrip ? handleEdit : handleCreate}
        trip={editingTrip}
        submitting={submitting}
      />

      <DeleteTripDialog
        open={deleteOpen}
        onClose={() => { setDeleteOpen(false); setDeletingTrip(null); }}
        onConfirm={handleDelete}
        trip={deletingTrip}
        deleting={deleting}
      />
    </div>
  );
}