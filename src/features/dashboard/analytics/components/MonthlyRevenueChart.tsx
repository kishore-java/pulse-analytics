 
import type { MonthlyRevenue } from "../data/revenueData";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

type MonthlyRevenueChartProps = {
  data: MonthlyRevenue[];
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function MonthlyRevenueChart({
  data,
}: MonthlyRevenueChartProps) {
  if (data.length === 0) {
    return (
      <section
        aria-label="Monthly revenue analytics"
        className="flex h-[300px] items-center justify-center"
      >
        <p className="text-sm text-gray-500" role="status">
          No monthly revenue data available.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-label="Monthly revenue analytics"
      aria-describedby="monthly-revenue-description"
    >
      <p id="monthly-revenue-description" className="sr-only">
        Bar chart showing monthly revenue across {data.length} months.
        Revenue values are displayed in US dollars.
      </p>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="month"
            tickFormatter={(value: string) => {
              const [year, month] = value.split("-");
              return new Date(Number(year), Number(month) - 1)
                .toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                });
            }}
          />
          <YAxis
            tickFormatter={(value: number) =>
              currencyFormatter.format(value)
            }
          />
          <Tooltip
            formatter={(value) => [
              currencyFormatter.format(Number(value)),
              "Revenue",
            ]}
          />
          <Bar
            dataKey="revenue"
            fill="#3b82f6"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
}
