import { ArrowUpRight } from "lucide-react";

export function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"   
      rel="noreferrer"
      className="inline-flex items-center gap-2 text-sm font-medium text-(--text) transition hover:text-sky-300"
    >
      {label} <ArrowUpRight size={14} />
    </a>
  );
}
