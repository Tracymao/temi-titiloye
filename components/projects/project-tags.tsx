type Props = {
  technologies: string[];
};

export function ProjectTags({
  technologies,
}: Props) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {technologies.map((tech, index) => (
        <span
          key={tech}
          style={{
            transitionDelay: `${index * 50}ms`,
          }}
          className="
          rounded-full
          border
          border-violet-500/20
          bg-violet-500/10
          px-4
          py-2
          text-sm
          text-violet-300
          transition-all
          duration-300
          group-hover:-translate-y-1
          group-hover:border-violet-400/50
          group-hover:bg-violet-500/20"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}