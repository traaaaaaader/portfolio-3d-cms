import { Calendar } from "lucide-react";

interface ExperienceCardProps {
  title: string;
  date: string;
  description: string[];
}

const ExperienceCard = ({ title, date, description }: ExperienceCardProps) => {
  return (
    <div className="card shadow-highlight gap-2">
      <h3>{title}</h3>
      <span className="flex gap-2 text-text-muted text-md">
        <Calendar />
        {date}
      </span>
      <ul className="list-disc pl-5">
        {description.map((el) => (
          <li key={el}>{el}</li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceCard;
