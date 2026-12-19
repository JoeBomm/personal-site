interface SectionHeaderProps {
  title: string
}

export default function SectionHeader({title}: SectionHeaderProps) {
  return (
    <h2 className="font-display text-3xl font-semibold text-moss pb-2 mb-2 border-b-2 border-moss/30 w-full text-center">
      {title}
    </h2>
  );
}
