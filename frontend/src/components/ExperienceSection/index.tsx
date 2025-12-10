import ExperienceCard from "./ExperienceCard";

const cards = [
  {
    title: "Frontend Developer",
    date: "January 2023 - Present",
    description: [
      "Developed and maintained user-facing features for the Hostinger website.",
      "Collaborated closely with UI/UX designers to ensure seamless user experiences.",
      "Optimized web applications for maximum speed and scalability.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section className="center h-full pb-40">
      {cards.map((card) => (
        <ExperienceCard {...card} />
      ))}
    </section>
  );
};

export default ExperienceSection;
