import { socials } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-(--border) bg-(--surface)">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 text-(--muted) sm:flex-row sm:px-8">
        <p className="text-sm">© {new Date().getFullYear()} Your Name. Built with Next.js, Tailwind CSS, and Framer Motion.</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-(--text) transition hover:text-(--text)"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
