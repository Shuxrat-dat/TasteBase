import Link from "next/link";
import type { ReactNode } from "react";

import { APP_NAME } from "@/constants";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-4 py-10">
      <Link
        href="/"
        className="mb-8 font-display text-3xl font-semibold tracking-tight text-ink"
      >
        {APP_NAME}
      </Link>
      <div className="w-full max-w-md rounded-lg border bg-card p-8 shadow-sm">{children}</div>
    </div>
  );
}
