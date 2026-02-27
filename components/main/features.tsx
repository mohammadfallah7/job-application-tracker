import {
  LucideBriefcase,
  LucideCheckCircle2,
  LucideTrendingUp,
} from "lucide-react";
import { FeatureCard } from "./feature-card";

export const Features = () => {
  return (
    <section className="border-t py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 md:grid-cols-3">
          <FeatureCard
            Icon={LucideBriefcase}
            title="Organize Applications"
            description="Create custom boards and columns to track your job applications at
              every stage of the process."
          />
          <FeatureCard
            Icon={LucideTrendingUp}
            title="Track Progress"
            description="Monitor your application status from applied to interview to offer
              with visual Kanban boards."
          />
          <FeatureCard
            Icon={LucideCheckCircle2}
            title="Stay Organized"
            description="Never lose track of an application. Keep all your job search
              information in one centralized place."
          />
        </div>
      </div>
    </section>
  );
};
