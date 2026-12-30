"use client";

import type { CSSProperties } from "react";

import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle,
  EnvelopeSimple,
  FilePdf,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";

type PortfolioIconName =
  | "arrow-left"
  | "arrow-up-right"
  | "github-logo"
  | "linkedin-logo"
  | "envelope-simple"
  | "check-circle"
  | "file-pdf";

type PortfolioIconProps = {
  name: PortfolioIconName;
  size?: number;
  weight?: "regular" | "bold" | "fill" | "duotone" | "light" | "thin";
  className?: string;
  style?: CSSProperties;
};

export default function PortfolioIcon({
  name,
  size = 18,
  weight = "regular",
  className,
  style,
}: PortfolioIconProps) {
  const props = {
    size,
    weight,
    className,
    style,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "arrow-left":
      return <ArrowLeft {...props} />;

    case "arrow-up-right":
      return <ArrowUpRight {...props} />;

    case "github-logo":
      return <GithubLogo {...props} />;

    case "linkedin-logo":
      return <LinkedinLogo {...props} />;

    case "envelope-simple":
      return <EnvelopeSimple {...props} />;

    case "check-circle":
      return <CheckCircle {...props} />;

    case "file-pdf":
      return <FilePdf {...props} />;

    default: {
      const exhaustiveCheck: never = name;
      return exhaustiveCheck;
    }
  }
}
