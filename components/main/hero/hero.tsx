import { Button } from "@/components/ui";
import { LucideArrowRight } from "lucide-react";
import Link from "next/link";

export const Hero = () => {
  return (
    <section className="container mx-auto px-4 py-32">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
          A better way to track your job application.
        </h1>
        <p className="text-muted-foreground mb-10 text-lg md:text-xl">
          Capture, organize and manage your job search in one place.
        </p>
        <div className="flex flex-col items-center gap-3">
          <Button
            size="lg"
            className="font-medium md:h-12 md:px-8 md:text-lg"
            asChild
          >
            <Link href="/sign-up">
              Start for free
              <LucideArrowRight className="size-4 md:size-5" />
            </Link>
          </Button>
          <p className="text-muted-foreground text-xs md:text-sm">
            Free forever. No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
};
