import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/feature/Navbar';
import BudgetSummary from '@/pages/planificar/components/BudgetSummary';
import type { Trip, TripItem } from '@/pages/planificar/types';

interface ItemFormData {
  type: TripItem['type'];
  title: string;
  description: string;
  date: string;
  price: string;
  status: TripItem['status'];
}

const emptyItemForm: ItemFormData = {
  type: 'activity',
  title: '',
  description: '',
  date: '',
  price: '',
  status: 'pending',
};

export default function TripDetail() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const TYPE_CONFIG: Record<TripItem['type'], { label: string; icon: string; color: string; bg: string }> = {
    transport: { label: t('tripDetail.transport'), icon: 'ri-flight-takeoff-line', color: 'text-blue-600', bg: 'bg-blue-100' },
    accommodation: { label: t('tripDetail.accommodation'), icon: 'ri-hotel-line', color: 'text-amber-600', bg: 'bg-amber-100' },
    food: { label: t('tripDetail.food'), icon: 'ri-restaurant-line', color: 'text-rose-600', bg: 'bg-rose-100' },
    activity: { label: t('tripDetail.activity'), icon: 'ri-walk-line', color: 'text-emerald-600', bg: 'bg-emerald-100' },
  };

  const STATUS_LABELS: Record<TripItem['status'], string> = {
    pending: t('tripDetail.statusPending'),
    booked: t('tripDetail.statusBooked'),
    completed: t('tripDetail.statusCompletedItem'),
  };

  const STATUS_COLORS: Record<TripItem['status'], string> = {
    pending: 'bg-background-200 text-foreground-600',
    booked: 'bg-accent-100 text-accent-900',
    completed: 'bg-emerald-100 text-emerald-800',
  };

  const [trip, setTrip] = useState<Trip | null>(null);
  const [items, setItems] = useState<TripItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [itemFormOpen, setItemFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TripItem | null>(null);
  const [itemForm, setItemForm] = useState<ItemFormData>({ ...emptyItemForm });
  const [itemError, setItemError] = useState('');
  const [itemSubmitting, setItemSubmitting] = useState(false);

  const [deleteItemOpen, setDeleteItemOpen] = useState(false);
  const [deletingItem, setDeletingItem] = useState<TripItem | null>(null);
  const [itemDeleting, setItemDeleting] = useState(false);

  const loadTrip = useCallback(async () => {
    if (!user || !id) return;
    setLoading(true);
    setError('');
    try {
      const { data: tripData, error: tripError } = await supabase
        .from('trips')
        .select('*')
        .eq('id', id)
        .eq('user_id', user.id)
        .maybeSingle();

      if (tripError) throw tripError;
      if (!tripData) {
        setError(t('tripDetail.notFound'));
        setLoading(false);
        return;
      }

      setTrip(tripData as Trip);

      const { data: itemsData, error: itemsError } = await supabase
        .from('trip_items')
        .select('*')
        .eq('trip_id', id)
        .order('date', { ascending: true });

      if (itemsError) throw itemsError;
      setItems(itemsData as TripItem[]);
    } catch (err) {
      setError(t('tripDetail.loadError'));
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user, id, t]);

  useEffect(() => {
    loadTrip();
  }, [loadTrip]);

  const openAddItem = (type?: TripItem['type']) => {
    setEditingItem(null);
    setItemForm({ ...emptyItemForm, type: type || 'activity' });
    setItemError('');
    setItemFormOpen(true);
  };

  const openEditItem = (item: TripItem) => {
    setEditingItem(item);
    setItemForm({
      type: item.type,
      title: item.title,
      description: item.description || '',
      date: item.date || '',
      price: item.price ? String(item.price) : '',
      status: item.status,
    });
    setItemError('');
    setItemFormOpen(true);
  };

  const handleItemSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setItemError('');

    if (!itemForm.title.trim()) {
      setItemError(t('tripDetail.errorTitle'));
      return;
    }

    setItemSubmitting(true);
    try {
      const payload = {
        trip_id: id,
        type: itemForm.type,
        title: itemForm.title.trim(),
        description: itemForm.description.trim() || null,
        date: itemForm.date || null,
        price: itemForm.price ? parseFloat(itemForm.price) : 0,
        status: itemForm.status,
      };

      if (editingItem) {
        const { error: updateError } = await supabase
          .from('trip_items')
          .update(payload)
          .eq('id', editingItem.id);
        if (updateError) throw updateError;
      } else {
        const { error: insertError } = await supabase
          .from('trip_items')
          .insert(payload);
        if (insertError) throw insertError;
      }

      setItemFormOpen(false);
      setEditingItem(null);
      await loadTrip();
    } catch (err) {
      console.error(err);
      setItemError(t('tripDetail.errorSave'));
    } finally {
      setItemSubmitting(false);
    }
  };

  const handleDeleteItem = async () => {
    if (!deletingItem) return;
    setItemDeleting(true);
    try {
      const { error: deleteError } = await supabase
        .from('trip_items')
        .delete()
        .eq('id', deletingItem.id);
      if (deleteError) throw deleteError;

      setDeleteItemOpen(false);
      setDeletingItem(null);
      await loadTrip();
    } catch (err) {
      console.error(err);
    } finally {
      setItemDeleting(false);
    }
  };

  const formatDate = (d: string | null) => {
    if (!d) return '—';
    return new Date(d + 'T00:00:00').toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  };

  const groupedItems: Record<TripItem['type'], TripItem[]> = {
    transport: items.filter((i) => i.type === 'transport'),
    accommodation: items.filter((i) => i.type === 'accommodation'),
    food: items.filter((i) => i.type === 'food'),
    activity: items.filter((i) => i.type === 'activity'),
  };

  const statusLabels: Record<string, string> = {
    planning: t('tripDetail.statusPlanning'),
    active: t('tripDetail.statusActive'),
    completed: t('tripDetail.statusCompleted'),
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <div className="flex flex-col items-center justify-center pt-32 gap-4">
          <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-foreground-600 text-sm">{t('tripDetail.loading')}</p>
        </div>
      </div>
    );
  }

  if (error && !trip) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <div className="flex flex-col items-center justify-center pt-32 px-4 text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
            <i className="ri-error-warning-line text-red-500 text-2xl"></i>
          </div>
          <h2 className="font-heading text-xl font-semibold text-foreground-900">{error}</h2>
          <button
            onClick={loadTrip}
            className="text-primary-500 hover:text-primary-600 font-medium text-sm cursor-pointer"
          >
            {t('tripDetail.retry')}
          </button>
          <Link to="/planificar" className="text-foreground-500 hover:text-foreground-700 text-sm cursor-pointer">
            {t('tripDetail.backToTrips')}
          </Link>
        </div>
      </div>
    );
  }

  if (!trip) return null;

  const getPlaceholder = () => {
    if (itemForm.type === 'transport') return t('tripDetail.transportPlaceholder');
    if (itemForm.type === 'accommodation') return t('tripDetail.accommodationPlaceholder');
    if (itemForm.type === 'food') return t('tripDetail.foodPlaceholder');
    return t('tripDetail.activityPlaceholder');
  };

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="pt-24 pb-16 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/planificar"
            className="inline-flex items-center gap-2 text-sm text-foreground-500 hover:text-foreground-700 transition-colors cursor-pointer mb-6"
          >
            <i className="ri-arrow-left-line"></i>
            {t('tripDetail.backToTrips')}
          </Link>

          <div className="bg-background-50 border border-background-200/70 rounded-lg p-6 md:p-8 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div>
                <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950">
                  {trip.title}
                </h1>
                {trip.destination && (
                  <p className="text-foreground-600 mt-1 flex items-center gap-1.5">
                    <i className="ri-map-pin-line"></i>
                    {trip.destination}
                  </p>
                )}
              </div>
              <span className={`text-xs font-medium px-3 py-1.5 rounded-full self-start whitespace-nowrap ${
                trip.status === 'planning' ? 'bg-secondary-100 text-secondary-900' :
                trip.status === 'active' ? 'bg-accent-100 text-accent-900' :
                'bg-background-200 text-foreground-700'
              }`}>
                {statusLabels[trip.status]}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-background-100 rounded-md p-3">
                <p className="text-xs text-foreground-500 mb-1">{t('tripDetail.start')}</p>
                <p className="text-sm font-medium text-foreground-900">{formatDate(trip.start_date || null)}</p>
              </div>
              <div className="bg-background-100 rounded-md p-3">
                <p className="text-xs text-foreground-500 mb-1">{t('tripDetail.end')}</p>
                <p className="text-sm font-medium text-foreground-900">{formatDate(trip.end_date || null)}</p>
              </div>
              <div className="bg-background-100 rounded-md p-3">
                <p className="text-xs text-foreground-500 mb-1">{t('tripDetail.budget')}</p>
                <p className="text-sm font-medium text-foreground-900">
                  {trip.budget > 0 ? `$${trip.budget.toLocaleString('es-MX')}` : t('tripDetail.noBudget')}
                </p>
              </div>
            </div>

            {trip.notes && (
              <div className="bg-background-100 rounded-md p-4">
                <p className="text-xs text-foreground-500 mb-1">{t('tripDetail.notes')}</p>
                <p className="text-sm text-foreground-800 whitespace-pre-wrap">{trip.notes}</p>
              </div>
            )}
          </div>

          <BudgetSummary items={items} budget={trip.budget} />

          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-xl font-bold text-foreground-950">
              {t('tripDetail.itinerary')} ({items.length})
            </h2>
            <div className="relative group">
              <button className="bg-primary-500 text-background-50 px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2">
                <i className="ri-add-line"></i>
                {t('tripDetail.addItem')}
              </button>
              <div className="absolute right-0 top-full mt-1 bg-background-50 border border-background-200/70 rounded-md shadow-sm opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 min-w-[160px] py-1">
                {(Object.keys(TYPE_CONFIG) as TripItem['type'][]).map((type) => (
                  <button
                    key={type}
                    onClick={() => openAddItem(type)}
                    className="w-full text-left px-4 py-2 text-sm text-foreground-700 hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2"
                  >
                    <i className={`${TYPE_CONFIG[type].icon} ${TYPE_CONFIG[type].color}`}></i>
                    {TYPE_CONFIG[type].label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {items.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-background-300 rounded-lg">
              <div className="w-16 h-16 rounded-full bg-background-100 flex items-center justify-center mb-4">
                <i className="ri-list-check-2 text-foreground-400 text-2xl"></i>
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground-900 mb-2">
                {t('tripDetail.emptyTitle')}
              </h3>
              <p className="text-foreground-600 text-sm max-w-sm mb-4">
                {t('tripDetail.emptyDesc')}
              </p>
              <button
                onClick={() => openAddItem()}
                className="bg-primary-500 text-background-50 px-5 py-2.5 rounded-md text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('tripDetail.addFirst')}
              </button>
            </div>
          )}

          {items.length > 0 && (
            <div className="space-y-8">
              {(Object.keys(groupedItems) as TripItem['type'][]).map((type) => {
                const typeItems = groupedItems[type];
                if (typeItems.length === 0) return null;
                const cfg = TYPE_CONFIG[type];

                return (
                  <div key={type}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className={`w-8 h-8 rounded-full ${cfg.bg} flex items-center justify-center`}>
                        <i className={`${cfg.icon} ${cfg.color}`}></i>
                      </div>
                      <h3 className="font-heading text-base font-semibold text-foreground-900">{cfg.label}</h3>
                      <span className="text-xs text-foreground-500">({typeItems.length})</span>
                    </div>

                    <div className="space-y-3">
                      {typeItems.map((item) => (
                        <div
                          key={item.id}
                          className="bg-background-50 border border-background-200/70 rounded-lg p-4 flex items-start gap-4 hover:border-background-300 transition-colors"
                        >
                          <div className={`w-9 h-9 rounded-full ${cfg.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                            <i className={`${cfg.icon} ${cfg.color}`}></i>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3">
                              <h4 className="font-medium text-foreground-950 text-sm">{item.title}</h4>
                              <span className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${STATUS_COLORS[item.status]}`}>
                                {STATUS_LABELS[item.status]}
                              </span>
                            </div>
                            {item.description && (
                              <p className="text-xs text-foreground-600 mt-1 line-clamp-2">{item.description}</p>
                            )}
                            <div className="flex items-center gap-4 mt-2 text-xs text-foreground-500">
                              {item.date && (
                                <span className="flex items-center gap-1">
                                  <i className="ri-calendar-line"></i>
                                  {formatDate(item.date)}
                                </span>
                              )}
                              {item.price > 0 && (
                                <span className="flex items-center gap-1 font-medium text-foreground-700">
                                  <i className="ri-money-dollar-circle-line"></i>
                                  ${item.price.toLocaleString('es-MX')}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-0.5 flex-shrink-0">
                            <button
                              onClick={() => openEditItem(item)}
                              className="w-7 h-7 flex items-center justify-center text-foreground-400 hover:text-foreground-600 transition-colors cursor-pointer rounded"
                            >
                              <i className="ri-edit-line text-sm"></i>
                            </button>
                            <button
                              onClick={() => { setDeletingItem(item); setDeleteItemOpen(true); }}
                              className="w-7 h-7 flex items-center justify-center text-foreground-400 hover:text-red-500 transition-colors cursor-pointer rounded"
                            >
                              <i className="ri-delete-bin-line text-sm"></i>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {itemFormOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => { setItemFormOpen(false); setEditingItem(null); }}></div>
          <div className="relative bg-background-50 rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-lg font-bold text-foreground-950">
                {editingItem ? t('tripDetail.editItem') : t('tripDetail.newItem')}
              </h2>
              <button
                onClick={() => { setItemFormOpen(false); setEditingItem(null); }}
                className="w-8 h-8 flex items-center justify-center text-foreground-500 hover:text-foreground-700 transition-colors cursor-pointer rounded-md hover:bg-background-100"
              >
                <i className="ri-close-line text-lg"></i>
              </button>
            </div>

            <form onSubmit={handleItemSubmit} className="space-y-4" noValidate>
              <div>
                <label className="block text-sm font-medium text-foreground-800 mb-1.5">{t('tripDetail.itemType')}</label>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(TYPE_CONFIG) as TripItem['type'][]).map((typeKey) => (
                    <button
                      key={typeKey}
                      type="button"
                      onClick={() => setItemForm({ ...itemForm, type: typeKey })}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        itemForm.type === typeKey
                          ? `${TYPE_CONFIG[typeKey].bg} ${TYPE_CONFIG[typeKey].color} ring-2 ring-offset-1 ring-current`
                          : 'bg-background-100 text-foreground-600 hover:bg-background-200'
                      }`}
                    >
                      <i className={TYPE_CONFIG[typeKey].icon}></i>
                      {TYPE_CONFIG[typeKey].label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="itemTitle" className="block text-sm font-medium text-foreground-800 mb-1.5">
                  {t('tripDetail.itemTitle')}
                </label>
                <input
                  id="itemTitle"
                  type="text"
                  value={itemForm.title}
                  onChange={(e) => setItemForm({ ...itemForm, title: e.target.value })}
                  placeholder={getPlaceholder()}
                  className="w-full px-4 py-2.5 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="itemDesc" className="block text-sm font-medium text-foreground-800 mb-1.5">
                  {t('tripDetail.itemDesc')}
                </label>
                <textarea
                  id="itemDesc"
                  rows={2}
                  value={itemForm.description}
                  onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })}
                  placeholder={t('tripDetail.descPlaceholder')}
                  className="w-full px-4 py-2.5 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="itemDate" className="block text-sm font-medium text-foreground-800 mb-1.5">
                    {t('tripDetail.itemDate')}
                  </label>
                  <input
                    id="itemDate"
                    type="date"
                    value={itemForm.date}
                    onChange={(e) => setItemForm({ ...itemForm, date: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="itemPrice" className="block text-sm font-medium text-foreground-800 mb-1.5">
                    {t('tripDetail.itemPrice')}
                  </label>
                  <input
                    id="itemPrice"
                    type="number"
                    min="0"
                    value={itemForm.price}
                    onChange={(e) => setItemForm({ ...itemForm, price: e.target.value })}
                    placeholder="0"
                    className="w-full px-4 py-2.5 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="itemStatus" className="block text-sm font-medium text-foreground-800 mb-1.5">
                  {t('tripDetail.itemStatus')}
                </label>
                <select
                  id="itemStatus"
                  value={itemForm.status}
                  onChange={(e) => setItemForm({ ...itemForm, status: e.target.value as TripItem['status'] })}
                  className="w-full px-4 py-2.5 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all cursor-pointer"
                >
                  <option value="pending">{t('tripDetail.statusPending')}</option>
                  <option value="booked">{t('tripDetail.statusBooked')}</option>
                  <option value="completed">{t('tripDetail.statusCompletedItem')}</option>
                </select>
              </div>

              {itemError && (
                <div className="bg-red-50 border border-red-200 rounded-md px-4 py-3 flex items-start gap-3">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <i className="ri-error-warning-line text-red-500"></i>
                  </div>
                  <p className="text-sm text-red-700">{itemError}</p>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => { setItemFormOpen(false); setEditingItem(null); }}
                  className="flex-1 px-4 py-2.5 rounded-md border border-background-300 text-foreground-700 text-sm font-medium hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t('tripDetail.cancel')}
                </button>
                <button
                  type="submit"
                  disabled={itemSubmitting}
                  className="flex-1 bg-primary-500 text-background-50 px-4 py-2.5 rounded-md text-sm font-medium hover:bg-primary-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
                >
                  {itemSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-background-50 border-t-transparent rounded-full animate-spin"></div>
                      {t('tripDetail.saving')}
                    </>
                  ) : editingItem ? t('tripDetail.save') : t('tripDetail.add')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteItemOpen && deletingItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => { setDeleteItemOpen(false); setDeletingItem(null); }}></div>
          <div className="relative bg-background-50 rounded-lg w-full max-w-sm p-6">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
              <i className="ri-delete-bin-line text-red-500 text-xl"></i>
            </div>
            <h2 className="font-heading text-lg font-bold text-foreground-950 text-center mb-2">
              {t('tripDetail.deleteItemTitle')}
            </h2>
            <p className="text-sm text-foreground-600 text-center mb-6">
              {t('tripDetail.deleteItemDesc', { title: deletingItem.title })}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => { setDeleteItemOpen(false); setDeletingItem(null); }}
                className="flex-1 px-4 py-2.5 rounded-md border border-background-300 text-foreground-700 text-sm font-medium hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('tripDetail.cancel')}
              </button>
              <button
                onClick={handleDeleteItem}
                disabled={itemDeleting}
                className="flex-1 bg-red-500 text-white px-4 py-2.5 rounded-md text-sm font-medium hover:bg-red-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
              >
                {itemDeleting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    {t('tripDetail.deleting')}
                  </>
                ) : t('tripDetail.delete')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}