import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import clsx from "clsx";
import blobTopLeft from "./assets/blob-top-left.svg?inline";
import blobBottomRight from "./assets/blob-bottom-right.svg?inline";

export interface GradientBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

/**
 * Dashboard page background: the page colour (#F8F9FA, `background` token)
 * with two soft, blurred green/blue shapes, stored as SVGs (blur baked in)
 * under ./assets.
 *
 * Sizes are fixed pixel values, designed around a 1440×1024 screen and
 * anchored so the layout scales sensibly: the top-left shape keeps a 14.31% /
 * 161px offset, the bottom-right one keeps its 58.62% horizontal offset and
 * sits on the container's bottom edge.
 */
const boxes: Record<"topLeft" | "bottomRight", CSSProperties> = {
  topLeft: { left: "14.3056%", top: 161, width: 520.771, height: 624.048 },
  // This one is mirrored horizontally.
  bottomRight: { left: "58.6181%", bottom: 0, width: 390.578, height: 468.036, transform: "scaleX(-1)" },
};

// The exported SVGs are larger than their layout box (the blur spills out);
// The image is inset by these percentages of the box.
const bleed: CSSProperties = { position: "absolute", top: "-35.37%", right: "-35.14%", bottom: "-30.36%", left: "-44.26%" };

// By request: at full strength the shapes read as too strong on a real
// dashboard, so they're rendered at 70%. Raise toward 1 for a bolder look.
const BLOB_OPACITY = 0.7;

function Blob({ src, style }: { src: string; style: CSSProperties }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute" style={{ ...style, opacity: BLOB_OPACITY }}>
      <div style={bleed}>
        <img src={src} alt="" className="block size-full max-w-none" draggable={false} />
      </div>
    </div>
  );
}

export function GradientBackground({ children, className, ...props }: GradientBackgroundProps) {
  return (
    <div className={clsx("relative isolate overflow-hidden bg-background", className)} {...props}>
      <Blob src={blobTopLeft} style={boxes.topLeft} />
      <Blob src={blobBottomRight} style={boxes.bottomRight} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
