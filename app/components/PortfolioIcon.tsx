"use client";

import {
  ArrowLeft,
  ArrowUpRight,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";

type PortfolioIconName =
  | "arrow-left"
  | "arrow-up-right"
  | "github-logo"
  | "linkedin-logo"
  | "envelope-simple";

type PortfolioIconProps = {
  name: PortfolioIconName;
  size?: number;
  weight?: "regular" | "bold" | "fill" | "duotone" | "light" | "thin";
  className?: string;
};

export default function PortfolioIcon({
  name,
  size = 18,
  weight = "regular",
  className,
}: PortfolioIconProps) {
  const props = {
    size,
    weight,
    className,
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
  }
}
