import type { SectorWorkflow as Workflow } from '@/data/sectorWorkflows';
import FaqList from '@/components/custom/FaqList';

export default function SectorWorkflow({ workflow, slug }: { workflow: Workflow; slug: string }) {
  return <section className="border-y border-neutral-200 bg-neutral-50 py-14 md:py-20" aria-labelledby={`workflow-${slug}`} data-sector-workflow={slug}>
    <div className="mx-auto max-w-5xl px-6">
      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-primary-dark">Un primo progetto concreto</p>
      <h2 id={`workflow-${slug}`} className="font-display text-2xl font-extrabold text-neutral-900 md:text-3xl">{workflow.title}</h2>
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-600">{workflow.introduction}</p>
      <div className="mt-9 grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div><h3 className="font-display text-lg font-bold text-neutral-900">Le informazioni da preparare</h3><ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-neutral-600">{workflow.inputs.map(input => <li key={input}>{input}</li>)}</ul></div>
        <ol className="space-y-6">{workflow.steps.map((step, i) => <li key={step.title} className="border-l-2 border-primary/30 pl-5"><h3 className="font-display text-lg font-bold text-neutral-900">{i + 1}. {step.title}</h3><p className="mt-2 text-sm leading-relaxed text-neutral-600">{step.detail}</p></li>)}</ol>
      </div>
      <div className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6"><h3 className="font-display text-lg font-bold text-neutral-900">I controlli prima di usare il risultato</h3><ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-neutral-600">{workflow.checks.map(check => <li key={check}>{check}</li>)}</ul></div>
      <h2 className="mb-5 mt-12 font-display text-2xl font-extrabold text-neutral-900">Domande sul progetto</h2>
      <FaqList items={workflow.faqs} group={`sector-${slug}`} />
    </div>
  </section>;
}
