 export type RevenueRecord = {
  date: string;
  revenue: number;
};


export type MonthlyRevenue = {
  month: string;
  revenue: number;
};


export function generateRevenueData(): RevenueRecord[] {
  const revenueData: RevenueRecord[] = [];
  const currentDate = new Date();

  for (let i = 29; i >= 0; i--) {
    const date = new Date(currentDate);
    date.setDate(date.getDate() - i);

    const dayIndex = 29 - i;
    const revenue = 2000 + dayIndex * 50 + (i % 5) * 120;

    revenueData.push({
      date: date.toISOString().split("T")[0],
      revenue,
    });
  }

  return revenueData;
}



export function aggregateMonthlyRevenue(
  records: RevenueRecord[]
): MonthlyRevenue[] {
  const monthlyObj: Record<string, number> = {};

  records.forEach((record) => {
    const month = record.date.slice(0, 7);

    monthlyObj[month] = (monthlyObj[month] || 0) + record.revenue;
  });

  return Object.entries(monthlyObj).map(([month, revenue]) => ({
    month,
    revenue,
  }));
}