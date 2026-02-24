import { useTranslation } from '../../i18n/LanguageContext';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface TopDonutsChartProps {
  data: { flavor: string; quantity: number }[];
}

export const TopDonutsChart = ({ data }: TopDonutsChartProps) => {
  const { t, isRTL } = useTranslation();

  if (data.length === 0) {
    return <p className="text-sm text-slate-500">{t('noOrders')}</p>;
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout={isRTL ? 'vertical' : 'horizontal'}
          margin={{ left: 8, right: 8, top: 8, bottom: 8 }}
        >
          {isRTL ? (
            <>
              <XAxis type="number" allowDecimals={false} />
              <YAxis dataKey="flavor" type="category" width={100} />
            </>
          ) : (
            <>
              <XAxis dataKey="flavor" />
              <YAxis allowDecimals={false} />
            </>
          )}
          <Tooltip />
          <Bar dataKey="quantity" fill="#e04032" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
