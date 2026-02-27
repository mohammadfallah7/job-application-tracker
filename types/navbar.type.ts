export type NavItem = {
  id: number;
  href: string;
  label: string;
  hiddenInMobile?: boolean;
  variant?:
    | "default"
    | "link"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | null
    | undefined;
};
