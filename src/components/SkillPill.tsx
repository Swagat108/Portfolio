import Image from "next/image";
import type { CSSProperties } from "react";
import {
  Binary,
  Boxes,
  Cpu,
  Database,
  KeyRound,
  Lock,
  Network,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import type { LucideSkillIconName, SkillItem } from "@/data/portfolio";

const lucideIcons: Record<LucideSkillIconName, LucideIcon> = {
  Webhook,
  KeyRound,
  Lock,
  Binary,
  Boxes,
  Database,
  Cpu,
  Network,
};

interface SkillPillProps {
  skill: SkillItem;
  staggerDelayMs?: number;
}

export function SkillPill({ skill, staggerDelayMs = 0 }: SkillPillProps) {
  const { name, icon } = skill;

  return (
    <li
      style={{ "--stagger-delay": `${staggerDelayMs}ms` } as CSSProperties}
      className="stagger-item inline-flex min-h-[38px] max-w-full items-center gap-2 rounded-full border border-[var(--border)] px-3.5 py-1.5 text-[13px] font-medium leading-tight text-[var(--text)] hover:border-[var(--accent)]"
    >
      {icon.kind === "image" ? (
        <Image
          src={icon.src}
          alt=""
          width={20}
          height={20}
          aria-hidden="true"
          className={`h-5 w-5 shrink-0 object-contain${
            icon.invertInDark ? " dark:invert" : ""
          }`}
        />
      ) : (
        <LucideSkillIcon name={icon.name} />
      )}
      <span className="min-w-0 break-words">{name}</span>
    </li>
  );
}

function LucideSkillIcon({ name }: { name: LucideSkillIconName }) {
  const Icon = lucideIcons[name];
  return (
    <Icon
      aria-hidden="true"
      strokeWidth={1.75}
      className="h-5 w-5 shrink-0 text-[var(--muted)]"
    />
  );
}
