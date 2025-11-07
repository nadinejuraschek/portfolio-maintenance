import { MouseEventHandler, ReactNode } from "react";

export interface ButtonProps {
  className?: string;
  href?: string;
  label: string | ReactNode;
  linkout?: boolean;
  onClick?: (() => void) | MouseEventHandler<HTMLButtonElement>;
  square?: boolean;
  variant?: ButtonVariantType;
  width?: string;
}

export interface StyledButtonProps {
  className?: string;
  square: boolean;
  variant?: ButtonVariantType;
  width?: string;
}

type ButtonVariantType = "primary" | "secondary";
