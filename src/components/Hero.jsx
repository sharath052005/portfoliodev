function HeroIllustration() {
  return (
    <svg
      className="hero-illustration"
      viewBox="0 0 160 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* bow */}
      <g stroke="#6E9CD2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M80 28 C58 10, 30 14, 28 30 C26 44, 50 46, 80 30" />
        <path d="M80 28 C102 10, 130 14, 132 30 C134 44, 110 46, 80 30" />
        <circle cx="80" cy="29" r="4" fill="#6E9CD2" stroke="none" />
      </g>

      {/* strings */}
      <path d="M70 32 C66 60, 64 80, 60 100" stroke="#6E9CD2" strokeWidth="1.5" />
      <path d="M80 32 L80 150" stroke="#6E9CD2" strokeWidth="1.5" />
      <path d="M90 32 C94 60, 96 80, 100 95" stroke="#6E9CD2" strokeWidth="1.5" />

      {/* sparkle charm */}
      <g transform="translate(60,100)" stroke="#6E9CD2" strokeWidth="1.6" strokeLinecap="round">
        <path d="M0 -10 L0 10 M-10 0 L10 0 M-7 -7 L7 7 M-7 7 L7 -7" />
      </g>

      {/* sun charm */}
      <g transform="translate(80,150)">
        <circle cx="0" cy="0" r="14" stroke="#6E9CD2" strokeWidth="2" />
        <path
          d="M0 -20 L0 -14 M0 14 L0 20 M-20 0 L-14 0 M14 0 L20 0 M-14 -14 L-10 -10 M10 10 L14 14 M-14 14 L-10 10 M10 -10 L14 -14"
          stroke="#6E9CD2"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="-4" cy="-3" r="1.4" fill="#1F2A3A" />
        <circle cx="4" cy="-3" r="1.4" fill="#1F2A3A" />
        <path d="M-4 4 Q0 7 4 4" stroke="#1F2A3A" strokeWidth="1.4" fill="none" />
      </g>

      {/* heart charm */}
      <g transform="translate(100,95)" stroke="#6E9CD2" strokeWidth="2" strokeLinejoin="round" fill="#F6F9FD">
        <path d="M0 14 C-14 4, -10 -8, 0 -3 C10 -8, 14 4, 0 14 Z" />
        <path d="M-5 -1 L5 -1" stroke="#1F2A3A" strokeWidth="1" />
      </g>

      {/* dots */}
      <circle cx="20" cy="60" r="1.6" fill="#6E9CD2" />
      <circle cx="14" cy="68" r="1.2" fill="#6E9CD2" />
      <circle cx="140" cy="60" r="1.6" fill="#6E9CD2" />
      <circle cx="146" cy="68" r="1.2" fill="#6E9CD2" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow" />
      <div className="hero-shadow" />
      <div className="hero-card">
        <div className="ribbon">🎀</div>
        <div className="hero-body">
          <div className="hero-text">
            <h1>
              hi, i'm <span className="underline">sharath</span>! 👋
              <br />
              software engineer by day,
              <br />
              design tinkerer by night ✨
            </h1>
            <p className="tagline">
              Final-year CS student who loves clean architecture as much as a
              clean UI, building full-stack products.
            </p>
          </div>
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}