import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return <span className={cn("text-[26px] leading-none font-title", className)}>Aivora</span>;
}
