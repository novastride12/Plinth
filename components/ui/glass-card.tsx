import type { ComponentPropsWithoutRef } from "react";

export function GlassCard({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={`glass-card ${className}`} {...props} />;
}
