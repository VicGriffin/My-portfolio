export default function MarqueeStrip({ focus }: { focus: string }) {
  const items = [focus, "Applied AI", "Product systems", "Cloud delivery", "Nairobi / Kenya"]
  const row = [...items, ...items]
  return <div className="marquee-strip" aria-label="Victor Kamau practice areas"><div className="marquee-track">{row.map((item, index) => <span key={`${item}-${index}`} className="inline-flex items-center gap-8">{item}<span className="text-accent">✳</span></span>)}</div></div>
}
