type Props = {
  title: string;
  /** Background and text colour classes. */
  tone?: string;
  art: React.ReactNode;
  /** Let the art fill its half of the screen, edge to edge. */
  bleed?: boolean;
  /** Use for long titles, such as guides. */
  long?: boolean;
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

/** Opening section of every page. Fills exactly one screen below the header. */
export function Hero({ title, tone = "on-dark bg-green text-white", art, bleed, long, children }: Props) {
  return (
    <section data-hero className={`hero ${tone}`}>
      <div className="hero-copy">
        <HeroTitle title={title} long={long} />
        {children && <div className="hero-body">{children}</div>}
      </div>
      <div className={`hero-art ${bleed ? "hero-bleed" : ""}`}><div>{art}</div></div>
    </section>
  );
}
