import ProjectCard, { ProjectCardProps } from "./ProjectCard";
import SectionHeader from "./SectionHeader";

export default function Projects() {

  const projects: ProjectCardProps[] = [
    {title: "Vinyl Boys", url: "https://github.com/JoeBomm/vinylboys", imageRef: "", description: "Users make groups and select albums that fit a theme that is served by the website", devLogUrl: "https://github.com/JoeBomm/vinylboys/wiki/devlog"},
    {title: "Where to Meet?", url: "https://wheretomeet.us", imageRef: "", description: "A tool that finds the isochronic center between given locations on a map. Useful to find a spot to meet your friends"}
  ];

  const projectCount = projects.length

  // Single column on small screens, then up to three columns on wider ones.
  const getGridCols = () => {
    if (projectCount === 1) return "grid-cols-1 max-w-md";
    if (projectCount === 2) return "grid-cols-1 md:grid-cols-2";
    return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
  };

  return (
    <section id="projects" aria-labelledby="projects-heading" className="flex flex-col items-center gap-4 w-full max-w-4xl scroll-mt-24">
      <SectionHeader title="Projects" />
      <div className={`grid ${getGridCols()} gap-6 w-full`}>
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            url={project.url}
            imageRef={project.imageRef}
            description={project.description}
            devLogUrl={project.devLogUrl}
          />
        ))}
      </div>
    </section>
  )
}
