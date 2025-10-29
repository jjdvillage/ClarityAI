export default function SectionHeading({ kicker, title, subtitle }: { kicker?: string; title: string; subtitle?: string }) {
  return (
    <div className="container-narrow text-center space-y-4">
      {kicker && <p className="text-xs uppercase tracking-widest text-gray-500">{kicker}</p>}
      <h2 className="text-3xl md:text-4xl">{title}</h2>
      {subtitle && <p className="text-gray-600">{subtitle}</p>}
    </div>
  );
}