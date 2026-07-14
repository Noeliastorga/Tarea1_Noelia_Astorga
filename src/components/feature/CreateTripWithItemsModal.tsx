import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import type { DestinationDetail } from '@/mocks/destinations';

interface SelectableItem {
  id: string;
  category: 'transport' | 'accommodation' | 'food' | 'activity';
  title: string;
  description: string;
  priceRange?: string;
  selected: boolean;
}

function buildSelectableItems(dest: DestinationDetail): SelectableItem[] {
  const items: SelectableItem[] = [];
  dest.transport.forEach((tr, i) => {
    items.push({ id: `transport-${i}`, category: 'transport', title: tr.type, description: tr.description, priceRange: tr.priceRange, selected: false });
  });
  dest.accommodation.forEach((a, i) => {
    items.push({ id: `accommodation-${i}`, category: 'accommodation', title: a.name, description: a.description, priceRange: a.priceRange, selected: false });
  });
  dest.food.forEach((f, i) => {
    items.push({ id: `food-${i}`, category: 'food', title: f.name, description: f.description, priceRange: f.priceRange, selected: false });
  });
  dest.activities.forEach((a, i) => {
    items.push({ id: `activity-${i}`, category: 'activity', title: a.name, description: a.description, priceRange: undefined, selected: false });
  });
  return items;
}

interface CreateTripWithItemsModalProps {
  open: boolean;
  onClose: () => void;
  destination: DestinationDetail;
}

export default function CreateTripWithItemsModal({ open, onClose, destination }: CreateTripWithItemsModalProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useTranslation();
  const [items, setItems] = useState<SelectableItem[]>([]);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  const CATEGORY_CONFIG = {
    transport: { label: t('createTrip.transport'), icon: 'ri-flight-takeoff-line', color: 'bg-primary-50 text-primary-600' },
    accommodation: { label: t('createTrip.accommodation'), icon: 'ri-hotel-line', color: 'bg-secondary-50 text-secondary-600' },
    food: { label: t('createTrip.food'), icon: 'ri-restaurant-line', color: 'bg-accent-50 text-accent-600' },
    activity: { label: t('createTrip.activity'), icon: 'ri-walk-line', color: 'bg-emerald-50 text-emerald-600' },
  };

  useEffect(() => {
    if (open) {
      setItems(buildSelectableItems(destination));
      setCreating(false);
      setError('');
    }
  }, [open, destination]);

  if (!open) return null;

  const toggleItem = (id: string) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, selected: !item.selected } : item)));
  };

  const toggleCategory = (category: SelectableItem['category']) => {
    const catItems = items.filter((i) => i.category === category);
    const allSelected = catItems.every((i) => i.selected);
    setItems((prev) =>
      prev.map((item) => (item.category === category ? { ...item, selected: !allSelected } : item))
    );
  };

  const selectedCount = items.filter((i) => i.selected).length;

  const handleCreate = async () => {
    if (!user) return;
    setCreating(true);
    setError('');

    try {
      const { data: tripData, error: insertError } = await supabase
        .from('trips')
        .insert({
          user_id: user.id,
          title: `Viaje a ${destination.name}`,
          destination: `${destination.name}, ${destination.country}`,
          status: 'planning',
        })
        .select('id')
        .single();

      if (insertError || !tripData) throw insertError || new Error('No se pudo crear el viaje');

      const selectedItems = items.filter((i) => i.selected);

      if (selectedItems.length > 0) {
        const tripItems = selectedItems.map((item) => ({
          trip_id: tripData.id,
          type: item.category,
          title: item.title,
          description: item.description || null,
          price: 0,
          status: 'pending' as const,
        }));

        const { error: itemsError } = await supabase.from('trip_items').insert(tripItems);
        if (itemsError) throw itemsError;
      }

      onClose();
      navigate('/planificar');
    } catch (err) {
      console.error('Error creating trip with items:', err);
      setError(t('createTrip.error'));
      setCreating(false);
    }
  };

  const groupedItems: Record<string, SelectableItem[]> = {};
  items.forEach((item) => {
    if (!groupedItems[item.category]) groupedItems[item.category] = [];
    groupedItems[item.category].push(item);
  });

  if (!user) {
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
        <div className="relative bg-background-50 rounded-xl w-full max-w-md p-6 text-center">
          <div className="w-14 h-14 rounded-full bg-background-100 flex items-center justify-center mx-auto mb-4">
            <i className="ri-user-line text-foreground-400 text-2xl"></i>
          </div>
          <p className="text-sm text-foreground-700 mb-5">{t('createTrip.loginPrompt')}</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-md border border-background-300 text-foreground-700 text-sm font-medium hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('createTrip.cancel')}
            </button>
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-md bg-primary-500 text-background-50 text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('createTrip.login')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="relative bg-background-50 rounded-xl w-full max-w-lg max-h-[85vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-background-200/70 flex-shrink-0">
          <div>
            <p className="text-xs text-foreground-500 mb-0.5">{t('createTrip.title')}</p>
            <h2 className="font-heading text-lg font-bold text-foreground-950">
              {t('createTrip.subtitle', { name: destination.name })}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-foreground-500 hover:text-foreground-700 transition-colors cursor-pointer rounded-md hover:bg-background-100 flex-shrink-0"
          >
            <i className="ri-close-line text-lg"></i>
          </button>
        </div>

        {error && (
          <div className="mx-5 mt-4 bg-red-50 border border-red-200 rounded-md px-4 py-3 flex items-start gap-3 flex-shrink-0">
            <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
              <i className="ri-error-warning-line text-red-500"></i>
            </div>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-5">
          <p className="text-xs text-foreground-500 mb-4">
            {t('createTrip.selectHint')}
          </p>

          <div className="space-y-5">
            {(Object.keys(CATEGORY_CONFIG) as SelectableItem['category'][]).map((cat) => {
              const catItems = groupedItems[cat];
              if (!catItems || catItems.length === 0) return null;
              const cfg = CATEGORY_CONFIG[cat];
              const catSelected = catItems.filter((i) => i.selected).length;

              return (
                <div key={cat}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 flex items-center justify-center rounded-md ${cfg.color}`}>
                        <i className={`${cfg.icon} text-xs`}></i>
                      </div>
                      <span className="text-sm font-semibold text-foreground-950">{cfg.label}</span>
                      <span className="text-[11px] text-foreground-400">({catSelected}/{catItems.length})</span>
                    </div>
                    <button
                      onClick={() => toggleCategory(cat)}
                      className="text-[11px] font-medium text-primary-500 hover:text-primary-600 cursor-pointer whitespace-nowrap"
                    >
                      {catItems.every((i) => i.selected) ? t('createTrip.deselectAll') : t('createTrip.selectAll')}
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    {catItems.map((item) => (
                      <label
                        key={item.id}
                        className={`flex items-start gap-3 p-2.5 rounded-md border cursor-pointer transition-colors ${
                          item.selected
                            ? 'border-primary-300 bg-primary-50/50'
                            : 'border-background-200/70 hover:border-background-300/60'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={item.selected}
                          onChange={() => toggleItem(item.id)}
                          className="mt-0.5 w-4 h-4 rounded border-background-300 text-primary-500 focus:ring-primary-400 cursor-pointer flex-shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-medium text-foreground-950 truncate">{item.title}</span>
                            {item.priceRange && (
                              <span className="text-[11px] font-medium text-primary-600 whitespace-nowrap flex-shrink-0">
                                {item.priceRange}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-foreground-500 mt-0.5 line-clamp-2">{item.description}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between p-5 border-t border-background-200/70 flex-shrink-0">
          <span className="text-xs text-foreground-500">
            {selectedCount === 0
              ? t('createTrip.noneSelected')
              : `${selectedCount} ${selectedCount === 1 ? t('createTrip.itemSelected') : t('createTrip.itemsSelected')}`}
          </span>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-md border border-background-300 text-foreground-700 text-sm font-medium hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('createTrip.cancel')}
            </button>
            <button
              onClick={handleCreate}
              disabled={creating}
              className="flex items-center gap-2 bg-primary-500 text-background-50 px-5 py-2.5 rounded-md text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {creating ? (
                <>
                  <div className="w-4 h-4 border-2 border-background-50 border-t-transparent rounded-full animate-spin"></div>
                  {t('createTrip.creating')}
                </>
              ) : (
                <>
                  <i className="ri-add-line"></i>
                  {t('createTrip.create')}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}