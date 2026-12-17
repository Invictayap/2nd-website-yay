import type { ButtonHTMLAttributes, ReactNode } from "react";

export type PixelButtonVariant = "primary" | "secondary";

const BASE_CLASSES = [
  "inline-flex cursor-pointer items-center justify-center gap-2 border-4 border-plum px-4 py-3",
  "font-pixel text-xs leading-5 text-plum select-none",
  "shadow-pixel-sm transition-all duration-100",
  "hover:-translate-y-0.5 hover:shadow-pixel",
  "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
  "focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-lavender",
  "disabled:cursor-not-allowed disabled:opacity-50",
].join(" ");

const VARIANT_CLASSES: Record<PixelButtonVariant, string> = {
  primary: "bg-pink hover:bg-blush",
  secondary: "bg-cloud hover:bg-sun",
};

/**
 * Build the pixel-button class list without rendering a `<button>`.
 * Used by links (e.g. contact buttons) so they look identical to buttons.
 */
export function pixelButtonClass(variant: PixelButtonVariant = "primary", className = ""): string {
  return [BASE_CLASSES, VARIANT_CLASSES[variant], className].filter(Boolean).join(" ");
}

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PixelButtonVariant;
  children: ReactNode;
}

/** Chunky retro button with a hard shadow that "presses" when clicked. */
export function PixelButton({
  variant = "primary",
  className = "",
  type = "button",
  children,
  ...rest
}: PixelButtonProps): ReactNode {
  return (
    <button type={type} className={pixelButtonClass(variant, className)} {...rest}>
      {children}
    </button>
  );
}
