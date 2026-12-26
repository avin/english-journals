import type { ReactNode } from "react";
import type { RunStyle } from "@/lib/lesson-text";

interface Props extends RunStyle {
  children: ReactNode;
}

export function FormattedRun({ children, bold, italic, underline }: Props) {
  let node: ReactNode = children;

  if (underline) {
    node = <u>{node}</u>;
  }
  if (italic) {
    node = <em>{node}</em>;
  }
  if (bold) {
    node = <strong>{node}</strong>;
  }

  return <>{node}</>;
}
