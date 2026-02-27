import type { NavItem } from "@/types";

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
