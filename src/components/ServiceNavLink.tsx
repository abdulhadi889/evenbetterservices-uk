import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import {
  getServiceHref,
  isExternalService,
  type Service,
} from "@/content/services";

type Props = {
  service: Pick<Service, "slug" | "externalHref">;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "children" | "className">;

/** Routes internal services in-app; opens external services (e.g. Training) in a new tab. */
export function ServiceNavLink({ service, className, children, ...rest }: Props) {
  const href = getServiceHref(service);

  if (isExternalService(service)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}
