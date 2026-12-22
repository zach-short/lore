import { useColorScheme } from "react-native";

import logoMark from "@/assets/images/logo-mark.png";
import { paletteFor } from "@/theme";
import { Image } from "@/tw/image";

import type { Palette } from "@/theme";

type LogoMarkTone = Extract<keyof Palette, "lamp" | "ink" | "faint">;

type LogoMarkProps = {
  tone?: LogoMarkTone;
  className?: string;
};

export function LogoMark({ tone = "lamp", className }: LogoMarkProps) {
  const palette = paletteFor(useColorScheme());

  return (
    <Image
      source={logoMark}
      tintColor={palette[tone]}
      alt=""
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      accessibilityIgnoresInvertColors
      className={`object-contain ${className ?? "h-8 w-8"}`}
    />
  );
}
