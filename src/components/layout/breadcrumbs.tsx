"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface Crumb { label: string; href?: string }

function buildCrumbs(pathname: string): Crumb[] {
  if (pathname === "/dashboard") return [{ label: "Dashboard" }];
  if (pathname === "/reports") return [{ label: "Dashboard", href: "/dashboard" }, { label: "Reports" }];
  if (pathname === "/analytics") return [{ label: "Dashboard", href: "/dashboard" }, { label: "Analytics" }];
  if (pathname === "/settings") return [{ label: "Dashboard", href: "/dashboard" }, { label: "Settings" }];
  if (pathname.startsWith("/reports/")) {
    return [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Reports", href: "/reports" },
      { label: "Report Detail" },
    ];
  }
  return [{ label: "Stratyon" }];
}

export default function Breadcrumbs() {
  const pathname = usePathname();
  const crumbs = buildCrumbs(pathname);

  if (crumbs.length <= 1) return null;

  return (
    <nav className="flex items-center gap-1 text-sm" aria-label="Breadcrumb">
      {crumbs.map((crumb, i) => {
        const isLast = i === crumbs.length - 1;
        return (
          <span key={crumb.label} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={13} className="text-base-content/25" />}
            {crumb.href && !isLast ? (
              <Link href={crumb.href} className="text-base-content/50 hover:text-base-content transition-colors">
                {crumb.label}
              </Link>
            ) : (
              <span className={isLast ? "font-semibold text-base-content" : "text-base-content/50"}>
                {crumb.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
