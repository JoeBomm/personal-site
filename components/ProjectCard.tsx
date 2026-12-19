export interface ProjectCardProps {
  title: string,
  url: string,
  imageRef?: string,
  description?: string,
  devLogUrl?: string
}

export default function ProjectCard(props: ProjectCardProps) {
  return (
    <div className="flex flex-col gap-2">
      <a
        href={props.url}
        className="card-link flex flex-col gap-4 p-6 min-h-56 rounded-2xl bg-surface text-ink no-underline hover:shadow-lg hover:shadow-moss/20 focus-visible:shadow-lg"
      >
        <span className="font-display text-3xl font-semibold text-moss leading-tight">
          {props.title}
        </span>
        {props.description && <span className="leading-relaxed">{props.description}</span>}
      </a>
      {props.devLogUrl && (
        <a href={props.devLogUrl} target="_blank" rel="noopener noreferrer" className="text-center">
          Read the {props.title} devlog
        </a>
      )}
    </div>
  )
}
