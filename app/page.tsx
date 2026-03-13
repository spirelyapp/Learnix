import ScrollReveal from "./components/ScrollReveal";

export default function Home() {
  const paymentLink = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK;

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Nav ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-[#050508]/80 backdrop-blur-md border-b border-white/[0.06]">
        <span className="text-sm tracking-[0.3em] uppercase font-semibold text-white">
          AI University
        </span>
        <div className="hidden md:flex items-center gap-8 text-sm text-[var(--text-muted)]">
          <a href="#about" className="accent-link hover:text-white transition-colors">
            About
          </a>
          <a href="#programs" className="accent-link hover:text-white transition-colors">
            Programs
          </a>
          <a href="#enroll" className="accent-link hover:text-white transition-colors">
            Enroll
          </a>
        </div>
        {paymentLink ? (
          <a
            href={paymentLink}
            className="text-sm font-medium px-5 py-2 rounded-full bg-[var(--accent)] text-[#050508] hover:opacity-90 transition-opacity"
          >
            Enroll Now
          </a>
        ) : (
          <span className="text-sm font-medium px-5 py-2 rounded-full bg-white/10 text-[var(--text-muted)] cursor-default">
            Coming Soon
          </span>
        )}
      </nav>

      {/* ── Hero ── */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 overflow-hidden">
        <div className="hero-glow" />

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <p className="text-sm tracking-[0.3em] uppercase text-[var(--accent)] mb-6 font-mono">
            Fully Online Since 2025
          </p>

          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.9] mb-8">
            <span className="text-white">AI</span>
            <br />
            <span className="font-light text-[var(--text-muted)]">University</span>
          </h1>

          <p className="text-lg md:text-xl text-[var(--text-muted)] max-w-xl mx-auto mb-12">
            Master artificial intelligence from anywhere in the world.
            Personalized learning, world-class curriculum.
          </p>

          {paymentLink ? (
            <a
              href={paymentLink}
              className="group inline-flex items-center gap-3 px-10 py-4 text-base font-semibold text-[#050508] bg-[var(--accent)] rounded-full hover:opacity-90 transition-all"
            >
              Start Learning
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </a>
          ) : (
            <span className="inline-flex items-center px-10 py-4 text-base font-semibold bg-white/10 text-[var(--text-muted)] rounded-full cursor-default">
              Coming Soon
            </span>
          )}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--text-muted)]">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[var(--text-muted)] to-transparent" />
        </div>
      </section>

      {/* ── Ticker ── */}
      <div className="overflow-hidden py-6 border-y border-white/[0.06]">
        <div className="ticker-track flex whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-12 px-6 text-sm tracking-[0.2em] uppercase text-[var(--text-muted)]">
              <span>Machine Learning</span>
              <span className="text-[var(--accent)]">*</span>
              <span>Deep Learning</span>
              <span className="text-[var(--accent)]">*</span>
              <span>Natural Language Processing</span>
              <span className="text-[var(--accent)]">*</span>
              <span>Computer Vision</span>
              <span className="text-[var(--accent)]">*</span>
              <span>Reinforcement Learning</span>
              <span className="text-[var(--accent)]">*</span>
              <span>Generative AI</span>
              <span className="text-[var(--accent)]">*</span>
              <span>Robotics</span>
              <span className="text-[var(--accent)]">*</span>
              <span>AI Ethics</span>
              <span className="text-[var(--accent)]">*</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Quote / About ── */}
      <section id="about" className="py-32 md:py-44 px-6">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <blockquote className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              <span className="text-white">Redefining</span>{" "}
              <span className="text-[var(--text-muted)]">
                how the world learns AI.
              </span>{" "}
              <span className="text-white">Building</span>{" "}
              <span className="text-[var(--text-muted)]">
                the next generation of
              </span>{" "}
              <span className="text-[var(--accent)]">innovators.</span>
            </blockquote>
          </ScrollReveal>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── Benefits Grid ── */}
      <section className="py-28 md:py-36 px-6">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <p className="text-sm tracking-[0.3em] uppercase text-[var(--accent)] mb-4 font-mono">
              Why AI University
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-20">
              <span className="text-white">Built for</span>
              <br />
              <span className="font-light text-[var(--text-muted)]">the future</span>
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            <ScrollReveal delay={1}>
              <BenefitCard
                number="01"
                title="100% Online"
                description="No campus, no commute. Learn from anywhere with an internet connection. All lectures, labs, and projects are fully digital with lifetime access."
              />
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <BenefitCard
                number="02"
                title="AI-Powered Learning"
                description="Your curriculum adapts to you. Our AI tutor personalizes every lesson to your pace, strengths, and goals — so you learn faster."
              />
            </ScrollReveal>
            <ScrollReveal delay={3}>
              <BenefitCard
                number="03"
                title="Flexible Schedule"
                description="No fixed class times. Study at midnight or sunrise — progress on your terms with self-paced modules and async collaboration."
              />
            </ScrollReveal>
            <ScrollReveal delay={4}>
              <BenefitCard
                number="04"
                title="Industry Certificates"
                description="Earn credentials recognized by top employers. Our certificates validate real skills in ML, NLP, computer vision, and more."
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── Programs Preview ── */}
      <section id="programs" className="py-28 md:py-36 px-6">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <p className="text-sm tracking-[0.3em] uppercase text-[var(--accent)] mb-4 font-mono">
              Programs
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-20">
              <span className="text-white">What you&apos;ll</span>
              <br />
              <span className="font-light text-[var(--text-muted)]">master</span>
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            <ScrollReveal delay={1}>
              <ProgramCard
                title="Foundations of AI"
                tag="Beginner"
                description="Mathematics, Python, statistics, and the building blocks of modern AI systems."
              />
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <ProgramCard
                title="Machine Learning"
                tag="Intermediate"
                description="Supervised and unsupervised learning, neural networks, model evaluation, and deployment."
              />
            </ScrollReveal>
            <ScrollReveal delay={3}>
              <ProgramCard
                title="Generative AI"
                tag="Advanced"
                description="Large language models, diffusion models, prompt engineering, and building AI products."
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── CTA Section ── */}
      <section id="enroll" className="relative py-36 md:py-48 px-6 overflow-hidden">
        <div className="hero-glow" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <p className="text-sm tracking-[0.3em] uppercase text-[var(--accent)] mb-6 font-mono">
              Start Today
            </p>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              <span className="text-white">Your AI</span>
              <br />
              <span className="font-light text-[var(--text-muted)]">career begins here</span>
            </h2>
            <p className="text-lg text-[var(--text-muted)] max-w-lg mx-auto mb-12">
              Join thousands of students already building the future with AI.
              Enroll now and get immediate access to all courses.
            </p>
            {paymentLink ? (
              <a
                href={paymentLink}
                className="group inline-flex items-center gap-3 px-12 py-5 text-lg font-semibold text-[#050508] bg-[var(--accent)] rounded-full hover:opacity-90 transition-all"
              >
                Enroll Now
                <svg
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>
            ) : (
              <span className="inline-flex items-center px-12 py-5 text-lg font-semibold bg-white/10 text-[var(--text-muted)] rounded-full cursor-default">
                Coming Soon
              </span>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/[0.06] py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div>
              <span className="text-sm tracking-[0.3em] uppercase font-semibold text-white">
                AI University
              </span>
              <p className="mt-4 text-sm text-[var(--text-muted)] leading-relaxed max-w-xs">
                A fully online university dedicated to making world-class AI education accessible to everyone, everywhere.
              </p>
            </div>
            <div>
              <h4 className="text-xs tracking-[0.2em] uppercase text-[var(--text-muted)] mb-4">
                Pages
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#about" className="accent-link text-white/70 hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#programs" className="accent-link text-white/70 hover:text-white transition-colors">
                    Programs
                  </a>
                </li>
                <li>
                  <a href="#enroll" className="accent-link text-white/70 hover:text-white transition-colors">
                    Enroll
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs tracking-[0.2em] uppercase text-[var(--text-muted)] mb-4">
                Connect
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#" className="accent-link text-white/70 hover:text-white transition-colors">
                    Twitter / X
                  </a>
                </li>
                <li>
                  <a href="#" className="accent-link text-white/70 hover:text-white transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="accent-link text-white/70 hover:text-white transition-colors">
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="section-divider mb-8" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
            <p>&copy; {new Date().getFullYear()} AI University. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function BenefitCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="card-hover p-8 md:p-10 rounded-2xl bg-[var(--surface)] border border-[var(--surface-border)] h-full">
      <span className="text-xs font-mono text-[var(--accent)] tracking-wider">
        {number}
      </span>
      <h3 className="text-2xl md:text-3xl font-bold text-white mt-4 mb-4">
        {title}
      </h3>
      <p className="text-[var(--text-muted)] leading-relaxed">{description}</p>
    </div>
  );
}

function ProgramCard({
  title,
  tag,
  description,
}: {
  title: string;
  tag: string;
  description: string;
}) {
  return (
    <div className="card-hover group p-8 rounded-2xl bg-[var(--surface)] border border-[var(--surface-border)] h-full flex flex-col">
      <span className="inline-block self-start text-[10px] font-mono tracking-[0.2em] uppercase px-3 py-1 rounded-full border border-[var(--accent)]/30 text-[var(--accent)] mb-6">
        {tag}
      </span>
      <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-[var(--text-muted)] leading-relaxed text-sm flex-1">
        {description}
      </p>
      <div className="mt-6 flex items-center gap-2 text-sm text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">
        <span>Learn more</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </div>
    </div>
  );
}
