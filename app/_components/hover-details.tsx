"use client";

import type { PointerEvent, ReactNode } from "react";
export default function HoverDetails({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const setOpen =
    (open: boolean) => (event: PointerEvent<HTMLDetailsElement>) => {
      if (event.pointerType === "mouse") event.currentTarget.open = open;
    };

  return (
    <details
      className={className}
      onPointerEnter={setOpen(true)}
      onPointerLeave={setOpen(false)}
    >
      {children}
    </details>
  );
}
