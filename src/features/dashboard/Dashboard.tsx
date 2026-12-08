
import { MetricCard } from "../../components/MetricCard";
import MonthlyRevenueChart from "./analytics/components/MonthlyRevenueChart";
import RevenueTrendChart from "./analytics/components/RevenueTrendChart";
import { aggregateMonthlyRevenue, generateRevenueData } from "./analytics/data/revenueData";

const revenueData = generateRevenueData();
const monthlyRevenueData = aggregateMonthlyRevenue(revenueData);
const metrics = [
    {
        title: 'Total Revenue',
        value: '$48,294',
        change: '+12.5%',
        trend: 'up',
    },
    {
        title: 'Active Users',
        value: '2,420',
        change: '+8.2%',
        trend: 'up',
    },
    {
        title: 'Conversion Rate',
        value: '3.6%',
        change: '-2.1%',
        trend: 'down',
    },
    {
        title: 'Growth Rate',
        value: '14.2%',
        change: '+4.8%',
        trend: 'up',
    },
] as const

export function Dashboard() {


    return <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {
                metrics.map((metric) => <MetricCard
                    key={metric.title}
                    title={metric.title}
                    value={metric.value}
                    change={metric.change}
                    trend={metric.trend}
                />)
            }

        </div>
        {/* Revenue trend */}
        <section className="w-full min-w-0 rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
                Revenue Trend
            </h2>
            <RevenueTrendChart data={revenueData} />
        </section>

        <section className="w-full min-w-0 rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
                Monthly Revenue
            </h2>
            <MonthlyRevenueChart data={monthlyRevenueData} />
        </section>
    </div>

}