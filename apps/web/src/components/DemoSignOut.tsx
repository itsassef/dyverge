"use client";

import { useRouter } from "next/navigation";

export default function DemoSignOut({
  className = "",
  label = "Sign out",
}: {
  className?: string;
  label?: string;
}) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        void (async () => {
          await fetch("/api/session", { method: "DELETE" });
          router.push("/login");
          router.refresh();
        })();
      }}
      className={className}
    >
      {label}
    </button>
  );
}
