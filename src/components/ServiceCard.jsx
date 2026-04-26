export default function ServiceCard({ title, description, image, index }) {
  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-border bg-surface animate-fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <div className="text-xs font-mono text-primary tracking-widest mb-2">
          0{index + 1}
        </div>
        <h3 className="font-display text-3xl mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted line-clamp-2">{description}</p>
      </div>
      <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-primary shadow-glow animate-glow-pulse" />
    </div>
  );
}
