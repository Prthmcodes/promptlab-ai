import Link from "next/link";
import { ZapIcon } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary">
            <ZapIcon className="h-3 w-3 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold text-foreground">PromptLab AI</span>
        </Link>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground">
          Open-source prompt optimization · MIT License
        </p>
      </div>
    </footer>
  );
}
