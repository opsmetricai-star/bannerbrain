import { Cta, CtaButtons, SplitCard, type Split } from "./sections";
import { LeadForm } from "./LeadForm";

type Props = { h1: string; sub: string; splits?: Split[]; gridTitle?: string; grid?: [string, string, string][]; form?: React.ComponentProps<typeof LeadForm>; children?: React.ReactNode };

export function InfoPage({ h1, sub, splits, gridTitle, grid, form, children }: Props) {
  return (
    <>
      <section className="wrap rise py-14 text-center lg:py-20">
        <h1 className="mx-auto max-w-4xl text-[40px] leading-[1.1] lg:text-[68px]">{h1}</h1>
        <p className="lead mx-auto mt-6 max-w-2xl">{sub}</p>
        <div className="mt-8"><CtaButtons center /></div>
      </section>
      {splits?.map((s, i) => <SplitCard key={s.title} s={{ ...s, flip: i % 2 === 1 }} />)}
      {grid && (
        <section className="wrap py-14">
          {gridTitle && <h2 className="h2 mb-10 text-center">{gridTitle}</h2>}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{grid.map(([i, t, d]) => <div key={t} className="card p-7"><span className="grid size-12 place-items-center rounded-xl bg-brand-soft text-2xl">{i}</span><h3 className="mt-5 text-xl">{t}</h3><p className="mt-3 text-muted">{d}</p></div>)}</div>
        </section>
      )}
      {children}
      {form && <section id="contact-sales" className="mx-auto max-w-2xl scroll-mt-28 px-4 py-14"><LeadForm {...form} /></section>}
      <Cta />
    </>
  );
}
