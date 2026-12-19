import SectionHeader from "./SectionHeader";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="flex flex-col items-center gap-2 w-full max-w-prose">
      <SectionHeader title="Contact" />
      <a href="mailto:hello@joebomm.com" className="text-lg">Send me an email</a>
    </section>
  )
}
