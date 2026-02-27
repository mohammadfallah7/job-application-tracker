import { FeatureCard } from "@/components/main";
import {
  LucideBriefcase,
  LucideCheckCircle2,
  LucideTrendingUp,
} from "lucide-react";

export const Features = () => {
  const featureItems = [
    {
      Icon: LucideBriefcase,
      title: "Organize Applications",
      description:
        "Create custom boards and columns to track your job applications at every stage of the process.",
    },
    {
      Icon: LucideTrendingUp,
      title: "Track Progress",
      description:
        "Monitor your application status from applied to interview to offer with visual Kanban boards.",
    },
    {
      Icon: LucideCheckCircle2,
      title: "Stay Organized",
      description:
        "Never lose track of an application. Keep all your job search information in one centralized place.",
    },
  ];

  return (
    <section className="border-t py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 md:grid-cols-3">
          {featureItems.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};
