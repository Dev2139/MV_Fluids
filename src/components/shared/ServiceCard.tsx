import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

const ServiceCard = ({ title, description, icon: Icon }: ServiceCardProps) => (
  <div className="group p-8 bg-card shadow-subtle hover:shadow-hover transition-all duration-300 flex flex-col gap-4">
    <div className="w-12 h-12 bg-muted flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-150">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold text-foreground uppercase tracking-tight">{title}</h3>
    <p className="text-muted-foreground leading-relaxed">{description}</p>
    <div className="mt-auto pt-4">
      <span className="text-xs font-bold tracking-widest text-primary uppercase">Learn More →</span>
    </div>
  </div>
);

export default ServiceCard;
