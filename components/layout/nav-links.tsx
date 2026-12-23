"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  links: { label: string; href: string }[];
  className: string;
};

export function NavLinks({ links, className }: Props) {
  const pathname = usePathname();
  return links.map(({ label, href }) => {
    const current = pathname === href;
    const within = current || pathname.startsWith(`${href}/`);
    return (
      <Link
        key={href}
        href={href}
        aria-current={current ? "page" : undefined}
        data-active={within || undefined}
        className={className}
      >
        {label}
      </Link>
    );
  });
}
