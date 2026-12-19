import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="flex flex-col items-center gap-4 w-full max-w-prose scroll-mt-24">
      <SectionHeader title="About" />
      <p className="text-lg leading-relaxed">
        I&apos;m a full stack software engineer with experience building scalable backend services and APIs.
      </p>
      <p className="text-lg leading-relaxed text-ink-muted">Outside of work, I enjoy traveling, tinkering, cooking, and coffee.</p>
    </section>
  )
}
