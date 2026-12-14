import { cn } from "@/lib/utils";

type TagProps = {
  children: React.ReactNode;
  variant?: "default" | "accent" | "success";
  className?: string;
};

export function Tag({ children, variant = "default", className }: TagProps) {
  return (
    <span
      className={cn(
        "text-xs px-2 py-1 rounded-md font-mono",
        variant === "default" && "bg-zinc-800 text-zinc-400",
        variant === "accent"  && "bg-violet-500/10 border border-violet-500/30 text-violet-300",
        variant === "success" && "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400",
        className
      )}
    >
      {children}
    </span>
  );
}
