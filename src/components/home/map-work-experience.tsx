import { CodeIcon, LightbulbIcon } from "@phosphor-icons/react";
import type { ReactElement } from "react";
import type { ExperienceItem, PositionIconName } from "../../lib/content";
import type { ExperienceItemType } from "../work-experience";

const POSITION_ICONS: Record<PositionIconName, ReactElement> = {
  code: <CodeIcon weight="regular" aria-hidden />,
  lightbulb: <LightbulbIcon weight="regular" aria-hidden />,
};

export function toWorkExperience(
  items: ExperienceItem[],
): ExperienceItemType[] {
  return items.map((item) => ({
    ...item,
    positions: item.positions.map((position) => ({
      ...position,
      icon: position.icon ? POSITION_ICONS[position.icon] : undefined,
    })),
  }));
}
