export type PlanId = "free" | "starter" | "plus" | "pro";

export type Plan = { id: PlanId; name: string; price: number; credits: number; brands: number; users: number; aiPerDay: number; blurb: string; goodFor: string[]; link?: string; popular?: boolean };

/** Limits here must mirror the plan_limits table in supabase/migrations. */
export const plans: Record<PlanId, Plan> = {
  free: { id: "free", name: "Free", price: 0, credits: 5, brands: 1, users: 1, aiPerDay: 15, blurb: "Try the whole workflow before you pay", goodFor: ["First experiments"] },
  starter: { id: "starter", name: "Starter", price: 47, credits: 20, brands: 1, users: 1, aiPerDay: 60, blurb: "Everything a small business needs to ship ads that earn their keep", goodFor: ["Small businesses", "Solo marketers"], link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00" },
  plus: { id: "plus", name: "Plus", price: 57, credits: 100, brands: 3, users: 3, aiPerDay: 150, blurb: "More brands, more credits and room for teammates", goodFor: ["Growing teams", "Active ad accounts"], link: process.env.NEXT_PUBLIC_STRIPE_LINK_PLUS || "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", popular: true },
  pro: { id: "pro", name: "Pro", price: 97, credits: 300, brands: 10, users: 10, aiPerDay: 500, blurb: "Our most generous plan for high-volume creative production", goodFor: ["Agencies", "Multi-brand operators"], link: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO || "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02" },
};
export const paidPlans = [plans.starter, plans.plus, plans.pro];

export const comparison: [string, (boolean | string)[]][] = [
  ["Download credits / month", ["20", "100", "300"]], ["Brand limit", ["1", "3", "10"]], ["Team seats", ["1", "3", "10"]], ["AI requests / day", ["60", "150", "500"]],
  ["Ad creative studio", [true, true, true]], ["Texts & headlines", [true, true, true]], ["Invoice extraction", [true, true, true]], ["Motion video export", [true, true, true]],
  ["Creative scoring", [true, true, true]], ["Compliance checker", [true, true, true]], ["Competitor insights", [true, true, true]], ["Creative insights from CSV", [true, true, true]], ["Custom templates & batches", [true, true, true]],
];
