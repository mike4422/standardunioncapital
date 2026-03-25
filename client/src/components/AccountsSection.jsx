export default function AccountsSection() {
  const cards = [
    {
      title: "Saving Account",
      img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop",
      alt: "Person reviewing savings goals and coins in a glass jar",
      text:
        "Earn competitive interest with flexible access to your funds. Set goals, track progress, and automate deposits to grow your savings with confidence.",
    },
    {
      title: "Current Account",
      img: "https://images.unsplash.com/photo-1523958203904-cdcb402031fd?q=80&w=1600&auto=format&fit=crop",
      alt: "Professional using a debit card and laptop in an office",
      text:
        "Everyday banking built for speed and reliability. Get a debit card, instant alerts, and seamless payments for your daily transactions.",
    },
    {
      title: "Fixed Deposit Account",
      img: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1600&auto=format&fit=crop",
      alt: "Stacked coins and a growing chart representing fixed deposits",
      text:
        "Lock in your funds and earn higher, guaranteed returns over a set term. Choose from flexible tenors and enjoy predictable growth.",
    },
  ];

  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-dark">
            Banking Made Simple, Built for You
          </h1>
          <p className="mt-3 text-dark/70">
            Explore secure account options tailored for saving, everyday use, and long-term growth at
            <span className="font-semibold"> Standard Union Capital</span>.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <article
              key={c.title}
              className="group rounded-2xl border bg-white shadow-sm hover:shadow-md transition overflow-hidden"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={c.img}
                  alt={c.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-dark">{c.title}</h3>
                <p className="mt-2 text-sm text-dark/70 leading-relaxed">
                  {c.text}
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <a
                    href="#"
                    className="text-primary text-sm font-medium hover:underline"
                    aria-label={`Learn more about ${c.title}`}
                  >
                    Learn more
                  </a>
                  <span className="text-dark/30">•</span>
                  <a
                    href="/signup"
                    className="text-sm font-medium text-dark hover:text-primary"
                    aria-label={`Open ${c.title}`}
                  >
                    Open Account
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
