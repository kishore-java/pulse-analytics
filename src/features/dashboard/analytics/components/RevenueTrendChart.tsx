import type { RevenueRecord } from "../data/revenueData";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";


type RevenueTrendChartProps = {
    data: RevenueRecord[]
}


const currencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
});

export default function RevenueTrendChart({
    data,
}: RevenueTrendChartProps) {


    if (data.length === 0) {
    return (
        <section
            aria-label="Daily revenue analytics"
            className="flex h-[300px] items-center justify-center"
        >
            <p className="text-sm text-gray-500" role="status">
                No revenue data available.
            </p>
        </section>
    );
}



    return (
        <section
            aria-label="Daily revenue analytics"
            aria-describedby="revenue-chart-description"
        >
            <p id="revenue-chart-description" className="sr-only">
                Daily revenue trend. The chart contains {data.length} data points.
    Revenue values are displayed in US dollars.
            </p>

            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="date"
                        tickFormatter={(value: string) => {
                            const date = new Date(`${value}T00:00:00`);
                            return date.toLocaleDateString("en-US", {
                                month: "short",
                                day: "2-digit",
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
                    <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </section>
    );
}