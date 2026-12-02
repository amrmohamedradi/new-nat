const about = { heading: "علامة تشبهك.", intro: "أنا نات. أعمل مع العلامات الشخصية والأعمال على الاستراتيجية والهوية والحضور الذي يوضح رؤيتها.", body: "نبدأ منك: ما تريدين قوله، ومن تريدين الوصول إليه، وإلى أين تريدين الذهاب. ومن هناك نربط التفكير وراء علامتك بالطريقة التي تظهر بها.", closing: "رؤيتك. اتجاه مدروس. ولمسة نات." };

export function ArabicAbout() {
  return (
    <section id="about" aria-labelledby="about-title" className="about-sheet bg-butter px-6 py-12 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-6 sm:gap-10 md:grid-cols-12 md:items-start md:gap-16">
        <h2 id="about-title" className="max-w-xl font-display text-[clamp(2.25rem,8vw,3.2rem)] leading-[1.35] font-light text-balance text-ink md:col-span-6 md:text-[clamp(3.2rem,7vw,6rem)]">{about.heading}</h2>
        <div className="max-w-xl border-t border-ink/25 pt-5 sm:pt-6 md:col-span-6 md:mt-3 md:ml-auto">
          <p className="font-display text-xl leading-[1.7] text-ink sm:text-3xl sm:leading-relaxed">{about.intro}</p>
          <p className="mt-5 text-base leading-relaxed text-ink-soft">{about.body}</p>
          <p className="mt-6 text-sm font-medium text-ink">{about.closing}</p>
        </div>
      </div>
    </section>
  );
}
