import { NavItem } from "@/types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getNavbarItems = (): NavItem[] => {
  return [
    {
      id: 1,
      href: "/sign-in",
      label: "Login",
      variant: "ghost",
      hiddenInMobile: true,
    },
    {
      id: 2,
      href: "/sign-up",
      label: "Start for free",
      variant: "default",
    },
  ];
};
