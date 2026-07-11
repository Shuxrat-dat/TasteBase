import Link from "next/link";
import type { ReactNode } from "react";

import { APP_NAME } from "@/constants";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      {/* decorative gradient blobs */}
      <div
        aria-hidden
        className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 right-1/4 h-96 w-96 rounded-full bg-rose-400/20 blur-3xl"
      />

      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="mb-8 block text-center font-display text-2xl font-bold tracking-tight"
        >
          {APP_NAME.slice(0, 5)}
          <span className="text-primary">{APP_NAME.slice(5)}</span>
        </Link>

        <div className="glass rounded-2xl p-8 shadow-xl animate-fade-up">{children}</div>
      </div>
    </div>
  );
}
