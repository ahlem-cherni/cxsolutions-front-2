"use client";

import { PropsWithChildren } from "react";

import useIsotope from "hooks/useIsotope";

interface Props extends PropsWithChildren {
  className: string;
}

export default function MasonryGrid({ className, children }: Props) {

  useIsotope();

  return <div className={className}>{children}</div>;
}
