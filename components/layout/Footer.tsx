import { personal } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-6 py-10 md:px-12 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted md:flex-row">
        <p>
          © {year} {personal.name}. Crafted with precision.
        </p>
        <p className="font-mono text-xs tracking-wider">
          The end of the story — for now.
        </p>
      </div>
    </footer>
  );
}
