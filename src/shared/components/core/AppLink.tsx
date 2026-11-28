import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

type AppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "title"> & {
  href: string;
  /** Obligatorio: describe el destino con otras palabras que el texto visible. */
  title: string;
  /** Fuerza <a> con rel seguro. Se infiere para http(s), mailto y tel. */
  external?: boolean;
  prefetch?: boolean;
};

const EXTERNAL = /^(https?:|mailto:|tel:)/;

export default function AppLink({ href, title, external, prefetch = false, children, target, rel, ...props }: AppLinkProps) {
  if (external ?? EXTERNAL.test(href)) {
    const opensNewTab = target === "_blank";
    return (
      <a href={href} title={title} target={target} rel={opensNewTab ? "noopener noreferrer" : rel} {...props}>
        {children}
        {opensNewTab ? <span className="sr-only"> (se abre en una pestaña nueva)</span> : null}
      </a>
    );
  }
  return (
    <Link href={href} title={title} prefetch={prefetch} {...props}>
      {children}
    </Link>
  );
}
