import { paidPlans } from "./plans";

/** Assumed designer hourly rates in USD. Editable estimates, not market research. */
export const hourlyRates: Record<string, number> = {
  Australia: 45, Brazil: 18, Canada: 42, China: 22, France: 40, Germany: 45, India: 12, Italy: 33, Japan: 35, Singapore: 38,
  "South Korea": 30, Spain: 28, "United Kingdom": 42, "United States": 50, Other: 30,
};
export const teamBuckets = [{ label: "1 User", seats: 1 }, { label: "2-3 Users", seats: 3 }, { label: "4-10 Users", seats: 10 }];
export const volumeBuckets = [
  { label: "Up to 3 creatives / week", mid: 2, max: 3 }, { label: "4 to 5 creatives / week", mid: 4.5, max: 5 }, { label: "6 to 12 creatives / week", mid: 9, max: 12 },
  { label: "13 to 23 creatives / week", mid: 18, max: 23 }, { label: "24 to 50 creatives / week", mid: 37, max: 50 }, { label: "51 to 69 creatives / week", mid: 60, max: 69 },
];

export function estimateRoi(country: string, seats: number, volume: number, hoursPerCreative = 1) {
  const v = volumeBuckets[volume];
  const monthlyNeed = Math.ceil((v.max * 52) / 12);
  const plan = paidPlans.find((p) => p.users >= seats && p.credits >= monthlyNeed) ?? paidPlans[paidPlans.length - 1];
  const hours = v.mid * 52 * hoursPerCreative;
  const traditional = hours * hourlyRates[country];
  const planCost = plan.price * 12;
  return { plan, hours: Math.round(hours), savings: Math.round(traditional - planCost), roi: (traditional - planCost) / planCost, covers: plan.credits >= monthlyNeed };
}
