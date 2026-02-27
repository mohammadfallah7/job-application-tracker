import { getNavbarItems } from "@/config";
import { cn } from "@/lib";
import { LucideBriefcase } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui";

export const Navbar = () => {
  return (
    <nav className="border-b py-5">
      <div className="container mx-auto flex items-center justify-between px-4">
        <Link href="/" className="text-primary flex items-center gap-2">
          <LucideBriefcase className="size-5 md:size-6" />
          <span className="font-mono text-lg font-semibold md:text-xl">
            Job Tracker
          </span>
        </Link>

        <ul className="flex items-center gap-2 md:gap-6 lg:gap-10">
          {getNavbarItems().map((navItem) => (
            <li
              key={navItem.id}
              className={cn({ "hidden md:block": navItem.hiddenInMobile })}
            >
              <Button variant={navItem.variant} asChild>
                <Link href={navItem.href}>{navItem.label}</Link>
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
