import Link, { LinkProps } from "next/link";
import { ReactNode } from "react";

interface NextLinkProps extends LinkProps {
  title: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
}

export default function NextLink({ title, className, target, rel, ...props }: NextLinkProps) {
  return (
    <Link {...props} className={className} target={target} rel={rel}>
      {title}
    </Link>
  );
}
