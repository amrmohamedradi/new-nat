import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { arabicWork as workPreview, arabicCollaboration as collaborationPreview } from "@/data/arabic";
import { InquireLink, SelectServiceButton } from "@/components/sections/InquireLink";
import { NOT_SURE_ID } from "@/data/services";
import { WorkMotion } from "@/components/sections/WorkMotion";
import { Disclosure } from "@/components/ui/Disclosure";

function ConceptStudy({ packaging }: { packaging: boolean }) {
  return (
    <div data-study aria-hidden="true" className={`study-canvas @container/study relative flex aspect-[5/4] min-h-80 w-full min-w-0 flex-col justify-center overflow-hidden rounded-[1.75rem] px-[24px] py-14 sm:min-h-0 sm:px-[32px] ${packaging ? "bg-lilac" : "bg-butter"}`}>
      <div className="absolute inset-x-[24px] top-7 flex justify-between gap-4 pb-3 text-[clamp(10px,2.8cqw,12px)] text-ink-soft sm:inset-x-[32px] sm:top-10">
        <span>{packaging ? "لون. شكل. إحساس." : "صوت يخصك."}</span><span>{packaging ? "دراسة هوية" : "دراسة علامة"}</span>
        <span data-study-rule className="absolute inset-x-0 bottom-0 h-px bg-ink/20" />
      </div>
      {packaging ? (
        <div className="relative mt-8 flex items-end justify-center gap-[4cqw]">
          <div data-study-piece className="flex h-[44cqw] w-[28cqw] -rotate-6 flex-col justify-between bg-ink p-[4cqw] text-cream">
            <span className="font-display text-[2.6cqw]">تفصيل صغير<br />مدروس.</span>
            <span className="font-display text-[6.3cqw] leading-[0.95] font-light tracking-tight text-butter">صُنع<br />ليترك<br />أثرًا.</span>
            <span className="text-[2.4cqw]">تصور للتغليف</span>
          </div>
          <div data-study-piece className="mb-3 flex h-[35cqw] w-[28cqw] rotate-6 flex-col justify-between bg-cream p-[4cqw] text-ink">
            <span className="font-display text-[6cqw] leading-none font-medium">تفاصيل<br />صغيرة.<br />أثر كبير.</span>
            <div className="flex gap-[1.2cqw]"><span className="size-[3cqw] shrink-0 rounded-full bg-ink" /><span className="size-[3cqw] shrink-0 rounded-full bg-pink-deep" /><span className="size-[3cqw] shrink-0 rounded-full bg-lilac ring-1 ring-inset ring-ink/20" /></div>
          </div>
        </div>
      ) : (
        <>
          <p className="mt-7 font-display text-[min(16cqw,6rem)] leading-[0.92] font-light tracking-tight text-ink"><span data-study-type className="block">اظهري.</span><span data-study-type className="block text-pink-deep">كوني نفسك.</span></p>
          <div className="mt-8 flex items-end justify-between gap-4 border-t border-ink/20 pt-4 sm:mt-10">
            <p className="max-w-36 text-[clamp(10px,2.8cqw,12px)] leading-relaxed text-ink-soft">صوت أوضح.<br />حضور أكثر تميزًا.</p>
            <span className="font-display text-[min(10cqw,2.5rem)] font-light text-ink">Aa</span>
          </div>
        </>
      )}
    </div>
  );
}

export function ArabicWorkPreview() {
  return (
    <WorkMotion>
      <section id="work" aria-labelledby="work-title" className="bg-paper px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 id="work-title" className="max-w-3xl font-display text-4xl leading-[1.05] font-medium tracking-tight text-balance text-ink sm:text-5xl md:col-span-7 lg:col-span-8 lg:text-[5rem]">{workPreview.heading}</h2>
            <div className="flex items-start gap-4 md:col-span-5 lg:col-span-4">
              <ArrowDownRight aria-hidden="true" className="mt-1 hidden size-6 shrink-0 text-pink-deep md:block" />
              <p className="max-w-sm text-sm leading-relaxed text-ink-soft">{workPreview.note}</p>
            </div>
          </div>
          <div className="mt-12 grid items-start gap-16 sm:mt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            {workPreview.projects.map((project, index) => (
              <article key={project.serviceId} className={`min-w-0 ${index === 1 ? "lg:mt-40" : ""}`}>
                <figure className="min-w-0">
                  <ConceptStudy packaging={index === 1} />
                  <figcaption className="mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1 px-1 text-xs leading-relaxed text-ink-soft">
                    <span>{project.category}</span><span>تصور توضيحي، وليس عملًا لعميل</span>
                  </figcaption>
                </figure>
                <div className="mt-8 min-w-0 border-t border-ink/20 pt-6 sm:mt-10">
                  <h3 className="max-w-lg font-display text-3xl leading-[1.1] font-medium tracking-tight text-balance text-ink sm:text-4xl">{project.title}</h3>
                  <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft">{project.brief}</p>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-soft">{project.approach}</p>
                  <p className="mt-7 max-w-lg border-t border-ink/15 pt-5 text-sm leading-relaxed text-ink-soft">{project.deliverables}</p>
                  <div className="mt-6">
                    <Disclosure title="استكشفي الفكرة">
                      <p>{project.exploration}</p>
                      <p className="mt-5 font-medium text-ink">الاتجاه المقترح</p>
                      <p className="mt-2">{project.takeaway}</p>
                    </Disclosure>
                  </div>
                  <div className="mt-7"><InquireLink serviceId={project.serviceId} serviceTitle={project.category} locale="ar" /></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section aria-labelledby="process-title" className="bg-paper px-4 pt-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        <div className="@container/process mx-auto grid max-w-7xl gap-12 rounded-[2rem] bg-cream px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:gap-16 lg:px-14 lg:py-16">
          <div className="lg:col-span-5">
            <h2 id="process-title" className="max-w-md font-display text-3xl leading-[1.08] font-medium tracking-tight text-balance text-ink sm:text-4xl lg:text-5xl">{collaborationPreview.heading}</h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-soft">{collaborationPreview.note}</p>
            <SelectServiceButton serviceId={NOT_SURE_ID} className="mt-8">لنتحدث <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" /></SelectServiceButton>
          </div>
          <ol className="lg:col-span-7">
            {collaborationPreview.steps.map((step, index) => (
              <li data-process-step key={step.title} className="relative grid grid-cols-[minmax(0,1fr)] gap-4 pb-9 last:pb-0 @min-[17rem]/process:grid-cols-[2.75rem_minmax(0,1fr)]">
                {index < collaborationPreview.steps.length - 1 && <span data-process-line aria-hidden="true" className="absolute hidden @min-[17rem]/process:block top-12 bottom-1 right-[1.375rem] w-px bg-ink/20 sm:right-6" />}
                <span data-process-marker aria-hidden="true" className="relative grid size-11 place-items-center rounded-full bg-cream font-display text-lg text-pink-deep ring-1 ring-ink/20 sm:size-12">0{index + 1}</span>
                <div className="pt-1.5">
                  <h3 className="font-display text-2xl leading-tight font-medium tracking-tight text-ink">{step.title}</h3>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-soft">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </WorkMotion>
  );
}
