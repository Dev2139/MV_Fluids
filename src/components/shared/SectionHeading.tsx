interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

const SectionHeading = ({ title, subtitle, light }: SectionHeadingProps) => (
  <div className="mb-12 text-center">
    <h2 className={`text-3xl md:text-4xl font-bold uppercase tracking-tight ${light ? "text-primary-foreground" : "text-foreground"}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`mt-3 text-lg ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
        {subtitle}
      </p>
    )}
    <div className="w-16 h-1 bg-primary mx-auto mt-4" />
  </div>
);

export default SectionHeading;
