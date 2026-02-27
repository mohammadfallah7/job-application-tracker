import { LucideProps } from "lucide-react";
import { FC, ForwardRefExoticComponent, RefAttributes } from "react";

interface FeatureCardProps {
  Icon: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  title: string;
  description: string;
}

export const FeatureCard: FC<FeatureCardProps> = ({
  Icon,
  title,
  description,
}) => {
  return (
    <div className="flex flex-col">
      <div className="bg-primary/30 mb-2 flex size-9.5 items-center justify-center rounded-lg md:mb-4 md:size-12">
        <Icon className="text-primary size-5 md:size-6" />
      </div>
      <h3 className="text-foreground mb-1 text-lg font-semibold md:mb-3 md:text-xl lg:text-2xl">
        {title}
      </h3>
      <p className="text-muted-foreground text-sm lg:text-base">
        {description}
      </p>
    </div>
  );
};
