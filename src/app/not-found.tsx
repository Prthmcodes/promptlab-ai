import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { HomeIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center px-4 py-24 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">
        This page doesn&apos;t exist. Try heading back home.
      </p>
      <Link href="/" className={cn(buttonVariants(), "mt-8 gap-2")}>
        <HomeIcon className="h-4 w-4" />
        Back to home
      </Link>
    </div>
  );
}
