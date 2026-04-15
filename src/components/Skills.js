export default function Skills() {
  const skills = [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "HTML",
    "CSS",
    "Git",
    "Responsive Design",
    "Problem Solving",
  ];

  return (
    <section className="space-y-3">
      <h2 className="text-3xl font-bold text-blue-600">Skills</h2>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 rounded-full bg-blue-100 text-blue-800 border border-blue-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}