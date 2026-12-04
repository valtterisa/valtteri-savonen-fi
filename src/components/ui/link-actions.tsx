import { ArrowSquareOutIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";

type ActionLinkProps = {
  href: string;
  label: string;
  icon?: ReactNode;
};

function ActionLink({ href, label, icon }: ActionLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
    >
      {icon}
      <span className="text-sm">{label}</span>
      <ArrowSquareOutIcon size={12} weight="regular" aria-hidden />
    </a>
  );
}

type ActionGroupProps = {
  children: ReactNode;
};

function ActionGroup({ children }: ActionGroupProps) {
  return <div className="flex gap-3 items-start">{children}</div>;
}

export const LinkActions = {
  Group: ActionGroup,
  Link: ActionLink,
};
