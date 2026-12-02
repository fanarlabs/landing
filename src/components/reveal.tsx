import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "header";
};

/**
 * Fade-and-rise as the element scrolls into view. Pure CSS (scroll-driven animation,
 * see `.reveal` in globals.css): no JavaScript, and content is simply visible in
 * browsers without support or with reduced motion enabled.
 */
export function Reveal({ children, className, as: Component = "div" }: RevealProps) {
  return <Component className={cn("reveal", className)}>{children}</Component>;
}
