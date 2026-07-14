import { useTranslation } from 'react-i18next';
import { type TripItem } from '@/pages/planificar/types';

interface BudgetSummaryProps {
  items: TripItem[];
  budget: number;
}

interface CategoryBudget {
  type: TripItem['type'];
  label: string;
  icon: string;
  color: string;
  bg: string;
  barColor: string;
  items: TripItem[];
  total: number;
}

export default function BudgetSummary({ items, budget }: BudgetSummaryProps) {
  const { t } = useTranslation();

  const CATEGORY_META: Record<TripItem['type'], { label: string; icon: string; color: string; barColor: string }> = {
    transport: { label: t('budget.transport'), icon: 'ri-flight-takeoff-line', color: 'text-sky-600', barColor: 'bg-sky-500' },
    accommodation: { label: t('budget.accommodation'), icon: 'ri-hotel-line', color: 'text-amber-600', barColor: 'bg-amber-500' },
    food: { label: t('budget.food'), icon: 'ri-restaurant-line', color: 'text-rose-600', barColor: 'bg-rose-500' },
    activity: { label: t('budget.activity'), icon: 'ri-walk-line', color: 'text-emerald-600', barColor: 'bg-emerald-500' },
  };

  const categoryBudgets: CategoryBudget[] = (Object.keys(CATEGORY_META) as TripItem['type'][]).map((type) => {
    const typeItems = items.filter((i) => i.type === type);
    const total = typeItems.reduce((sum, i) => sum + (i.price || 0), 0);
    const meta = CATEGORY_META[type];
    return {
      type,
      label: meta.label,
      icon: meta.icon,
      color: meta.color,
      bg: '',
      barColor: meta.barColor,
      items: typeItems,
      total,
    };
  });

  const totalCost = categoryBudgets.reduce((sum, c) => sum + c.total, 0);
  const hasBudget = budget > 0;
  const budgetUsagePercent = hasBudget ? Math.min(Math.round((totalCost / budget) * 100), 100) : 0;
  const overBudget = hasBudget && totalCost > budget;

  const maxCategoryTotal = Math.max(...categoryBudgets.map((c) => c.total), 1);

  return (
    <div className="bg-background-50 border border-background-200/70 rounded-lg p-6 md:p-8 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-accent-100 flex items-center justify-center">
            <i className="ri-wallet-3-line text-accent-600"></i>
          </div>
          <h2 className="font-heading text-lg font-bold text-foreground-950">{t('budget.title')}</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {categoryBudgets.map((cat) => (
          <div
            key={cat.type}
            className="bg-background-100 rounded-lg p-4 flex flex-col gap-2"
          >
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className={`${cat.icon} ${cat.color}`}></i>
              </div>
              <span className="text-xs text-foreground-600 font-medium">{cat.label}</span>
            </div>
            <p className="text-lg font-bold text-foreground-950">
              ${cat.total.toLocaleString('es-MX')}
            </p>
            <div className="h-1.5 w-full bg-background-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${cat.barColor} rounded-full transition-all duration-500`}
                style={{ width: maxCategoryTotal > 0 ? `${(cat.total / maxCategoryTotal) * 100}%` : '0%' }}
              ></div>
            </div>
            <span className="text-xs text-foreground-500">
              {cat.items.length} {cat.items.length !== 1 ? t('budget.items') : t('budget.item')}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-background-200/70 pt-5">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-3">
              <span className="text-sm text-foreground-600">{t('budget.total')}</span>
              <span className="text-2xl font-bold text-foreground-950">
                ${totalCost.toLocaleString('es-MX')}
              </span>
            </div>
            {hasBudget && (
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-foreground-600">
                    {t('budget.budgetLabel')}: ${budget.toLocaleString('es-MX')}
                  </span>
                  <span className={`font-semibold ${overBudget ? 'text-red-600' : 'text-emerald-600'}`}>
                    {budgetUsagePercent}%
                  </span>
                </div>
                <div className="h-2 w-full bg-background-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      overBudget ? 'bg-red-500' : budgetUsagePercent > 80 ? 'bg-amber-500' : 'bg-accent-500'
                    }`}
                    style={{ width: `${budgetUsagePercent}%` }}
                  ></div>
                </div>
                <p className={`text-xs mt-1.5 font-medium ${overBudget ? 'text-red-600' : 'text-emerald-600'}`}>
                  {overBudget
                    ? `$${(totalCost - budget).toLocaleString('es-MX')} ${t('budget.overBudget')}`
                    : totalCost === 0
                      ? t('budget.noExpenses')
                      : `$${(budget - totalCost).toLocaleString('es-MX')} ${t('budget.available')}`}
                </p>
              </div>
            )}
            {!hasBudget && totalCost > 0 && (
              <p className="text-xs text-foreground-500 mt-1">
                {t('budget.noBudgetSet')}
              </p>
            )}
            {!hasBudget && totalCost === 0 && (
              <p className="text-xs text-foreground-500 mt-1">
                {t('budget.noItems')}
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {categoryBudgets.filter(c => c.total > 0).map((cat) => (
              <div
                key={cat.type}
                className="flex items-center gap-1.5 text-xs text-foreground-600 bg-background-100 rounded-full px-3 py-1"
              >
                <div className={`w-2 h-2 rounded-full ${cat.barColor}`}></div>
                {cat.label}
                <span className="font-medium text-foreground-800">
                  ${cat.total.toLocaleString('es-MX')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}