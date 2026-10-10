import { cn } from "@/lib/utils";

export function BrandName({ className }: { className?: string }) {
  return <span className={cn("font-display font-extrabold", className)}>LAĆE<span className="text-primary">.</span></span>;
}