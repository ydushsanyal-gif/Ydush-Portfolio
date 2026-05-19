interface Props {
  index: string;
  kicker: string;
  title: React.ReactNode;
  lede?: string;
}

const SectionHeader = ({ index, kicker, title, lede }: Props) => (
  <div className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
    <div className="md:col-span-3">
      <div className="font-mono text-xs uppercase tracking-[0.32em] text-primary">{index}</div>
      <div className="mt-2 text-[10px] uppercase tracking-[0.32em] text-muted-foreground">{kicker}</div>
    </div>
    <div className="md:col-span-6">
      <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
        {title}
      </h2>
    </div>
    {lede && (
      <div className="md:col-span-3">
        <p className="text-sm leading-relaxed text-muted-foreground">{lede}</p>
      </div>
    )}
  </div>
);

export default SectionHeader;