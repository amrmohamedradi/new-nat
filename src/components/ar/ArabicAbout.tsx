import { ArrowUpLeft } from "lucide-react";
import { InstagramIcon } from "@/components/layout/InstagramIcon";
import { site } from "@/data/site";
const about = { heading: "علامة تشبهك.", intro: "أنا نات. أعمل مع العلامات الشخصية والأعمال على الاستراتيجية والهوية والحضور الذي يوضح رؤيتها.", body: "نبدأ منك: ما تريدين قوله، ومن تريدين الوصول إليه، وإلى أين تريدين الذهاب. ومن هناك نربط التفكير وراء علامتك بالطريقة التي تظهر بها.", closing: "رؤيتك. اتجاه مدروس. ولمسة نات.", instagramLead: "تابعي طريقة تفكيري في العلامات يوميًا على إنستغرام" };

export function ArabicAbout() {
  return (
    <section id="about" aria-labelledby="about-title" className="about-sheet bg-butter px-6 py-10 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-5 sm:gap-10 md:grid-cols-12 md:items-start md:gap-16">
        <h2 id="about-title" className="max-w-xl font-display text-[clamp(1.9rem,6vw,2.5rem)] leading-[1.35] font-light text-balance text-ink sm:text-[clamp(2.5rem,7vw,3.2rem)] md:col-span-6 md:text-[clamp(3.2rem,7vw,6rem)]">{about.heading}</h2>
        <div className="max-w-xl border-t border-ink/25 pt-5 sm:pt-6 md:col-span-6 md:mt-3 md:ml-auto">
          <p className="font-display text-lg leading-[1.7] text-ink sm:text-3xl sm:leading-relaxed">{about.intro}</p>
          <p className="mt-4 text-base leading-[1.8] text-ink-soft sm:mt-5">{about.body}</p>
          <p className="mt-5 text-sm leading-relaxed font-medium text-ink sm:mt-6">{about.closing}</p>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="group mt-6 inline-flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-ink/40 pb-1 text-sm font-medium text-ink transition-colors hover:border-pink-deep hover:text-pink-deep">
            <InstagramIcon aria-hidden="true" className="size-4 shrink-0" />
            {about.instagramLead}: <span dir="ltr">{site.instagram.handle}</span>
            <ArrowUpLeft aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:-translate-x-0.5" />
            <span className="sr-only"> (يفتح في نافذة جديدة)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
