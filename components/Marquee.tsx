const skills = [
  "JavaScript", "TypeScript", "React", "Angular", "Next.js",
  "Vite", "TailwindCSS", "Java", "Spring Boot", "Node.js",
  "Express", "PostgreSQL", "MySQL", "MongoDB", "Git", "Figma",
];

export default function Marquee() {
  return (
    <div className="relative border-y border-white/6 py-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="marquee-track">
        {[...skills, ...skills].map((skill, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="font-mono text-sm text-white/60 px-5 whitespace-nowrap">
              {skill}
            </span>
            <span className="text-white/20" aria-hidden="true">/</span>
          </div>
        ))}
      </div>
    </div>
  );
}
