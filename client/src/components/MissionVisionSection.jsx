export default function MissionVisionSection() {
  return (
    <section className="relative overflow-visible">
      {/* Top: brand blue, bottom: white */}
      <div
        className="absolute inset-0 h-full w-full"
        style={{
          background:
            "linear-gradient(to bottom, #005F9E 0%, #005F9E 50%, #ffffff 50%, #ffffff 100%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 pt-16 md:pt-20">
        {/* Heading */}
       <div className="text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white leading-snug">
            World's Leading Digital Bank. <br />
            Your Trust, Our Technology.
        </h2>
        </div>


            {/* Center image, moved down by 30% */}
            <div className="w-full flex justify-center overflow-visible">
            <figure
                className="relative rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white translate-y-[30%]"
                style={{ width: '190%' }}
            >
            <img
                src="/mission-vision3.jpeg"
                alt="Standard Union Capital banking innovation"
                className="w-full h-[360px] md:h-[480px] object-cover"
                loading="lazy"
            />
            {/* Brand badge bottom-right */}
            <figcaption className="absolute bottom-3 right-3">
                <div className="backdrop-blur-sm bg-white/70 text-dark rounded-xl px-3 py-1.5 shadow">
                <span className="text-sm md:text-base font-semibold">
                    Standard Union Capital
                </span>
                </div>
            </figcaption>
            </figure>

            </div>
      </div>

      {/* Mission & Vision section */}
      <div className="relative bg-white mt-16">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <article className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-dark">Our Mission</h3>
              <p className="mt-2 text-dark/70">
                Deliver secure, modern banking that empowers customers to save, spend, and grow.
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  "Security first, always-on protection",
                  "Frictionless everyday banking",
                  "Tools that help you grow wealth",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                      <svg className="h-3.5 w-3.5 text-primary" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M16.704 5.153a.75.75 0 0 1 .143 1.052l-7 9a.75.75 0 0 1-1.108.07l-4-4a.75.75 0 1 1 1.06-1.06l3.387 3.386 6.476-8.322a.75.75 0 0 1 1.042-.126Z"/>
                      </svg>
                    </span>
                    <span className="font-semibold text-dark">{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Vision */}
            <article className="rounded-2xl border bg-white p-6 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-dark">Our Vision</h3>
              <p className="mt-2 text-dark/70">
                To be the most trusted digital bank—where technology and transparency redefine finance.
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  "Set the standard for trust",
                  "Inclusive, borderless banking",
                  "Innovation that serves people",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                      <svg className="h-3.5 w-3.5 text-primary" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M16.704 5.153a.75.75 0 0 1 .143 1.052l-7 9a.75.75 0 0 1-1.108.07l-4-4a.75.75 0 1 1 1.06-1.06l3.387 3.386 6.476-8.322a.75.75 0 0 1 1.042-.126Z"/>
                      </svg>
                    </span>
                    <span className="font-semibold text-dark">{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
