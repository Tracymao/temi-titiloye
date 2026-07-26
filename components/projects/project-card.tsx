type ProjectCardProps = {
  title: string;
  description: string;
  tags: string[];
};

export function ProjectCard({
  title,
  description,
  tags,
}: ProjectCardProps) {
  return (
    <article className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all hover:-translate-y-2 hover:border-violet-500/40">
      <div className="aspect-video rounded-2xl bg-gradient-to-br from-violet-600/20 to-slate-800" />

      <h3 className="mt-8 text-2xl font-semibold text-white">
        {title}
      </h3>

      <p className="mt-4 leading-8 text-slate-400">
        {description}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}