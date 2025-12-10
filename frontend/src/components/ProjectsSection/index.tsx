import ProjectCard from "./ProjectCard";

const projects = [
  {
    src: "",
    title: "Kairos — полноценный мессенджер (desktop + web)",
    description:
      "Проект с микросервисной архитектурой: личные и групповые чаты, звонки, пересылка файлов, система друзей, уведомления. Использовал WebSocket, RabbitMQ, Mediasoup, JWT, PostgreSQL, Docker, Minio, мониторинг через Prometheus/Grafana. Это мой самый технически насыщенный проект.",
    href: "https://github.com/traaaaaaader/kairos-client",
  },
  {
    src: "",
    title: "Kairos — полноценный мессенджер (desktop + web)",
    description:
      "Проект с микросервисной архитектурой: личные и групповые чаты, звонки, пересылка файлов, система друзей, уведомления. ",
    href: "https://github.com/traaaaaaader/kairos-client",
  },
  {
    src: "",
    title: "Kairos — полноценный мессенджер (desktop + web)",
    description:
      "Проект с микросервисной архитектурой: личные и групповые чаты, звонки, пересылка файлов, система друзей, уведомления. Использовал WebSocket, RabbitMQ, Mediasoup, JWT, PostgreSQL, Docker, Minio, мониторинг через Prometheus/Grafana. Это мой самый технически насыщенный проект.",
    href: "https://github.com/traaaaaaader/kairos-client",
  },
];

const ProjectsSection = () => {
  return (
    <section className="grid md:grid-cols-2 grid-cols-1 gap-10">
      {projects.map((project) => (
        <ProjectCard key={project.href} {...project} />
      ))}
    </section>
  );
};

export default ProjectsSection;
