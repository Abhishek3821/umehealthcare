type Props = {
  title: string;
  /** Picture that fills the other half of the screen. */
  art: React.ReactNode;
  /** Use for long titles, such as guides. */
  long?: boolean;
  /** For pictures that are used rather than looked at: shown whole, with no fade. */
  plain?: boolean;
  children?: React.ReactNode;
};

/** Words rise into place on load. Plain CSS, so it works before JavaScript runs. */
export function HeroTitle({ title, long }: { title: string; long?: boolean }) {
  return (
    <h1 className={long ? "hero-title-long" : undefined}>
      {title.split(" ").map((word, i) => (
        <span key={i}><span className="rise"><span style={{ animationDelay: `${i * 60}ms` }}>{word}</span></span> </span>
      ))}
    </h1>
  );
}

/** Opening section of a page, built like the home page: words on white, the picture melting into it. */
export function Hero({ title, art, long, plain, children }: Props) {
  return (
    <section data-hero className={`hero ${plain ? "hero-plain" : ""}`}>
      <div className="hero-art"><div>{art}</div></div>
      <div className="hero-copy">
        <HeroTitle title={title} long={long} />
        {children && <div className="hero-body">{children}</div>}
      </div>
    </section>
  );
}

/** Opening for pages where the content itself is the picture. */
export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="border-b border-line bg-porcelain">
      <div className="wrap py-[clamp(2.5rem,7vw,5.5rem)]">
        <HeroTitle title={title} />
        {children && <div className="mt-5 max-w-xl text-xl text-quiet">{children}</div>}
      </div>
    </header>
  );
}
