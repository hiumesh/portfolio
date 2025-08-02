import React from "react";
import clsx from "clsx";

interface ExternalLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  icon?: boolean;
}

const ExternalLink: React.FC<ExternalLinkProps> = ({
  children,
  icon = false,
  className,
  title,
  href,
  ...props
}) => {
  return (
    <a
      rel="noopener noreferrer"
      target="_blank"
      title={title}
      href={href}
      role="link"
      aria-label="Opens in a new tab"
      className={clsx(
        "group inline-flex w-fit items-center justify-between gap-[2px] transition",
        "hover:text-primary hover:underline",
        "active:scale-95",
        className
      )}
      {...props}
    >
      {children}
      {icon && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
          stroke="currentColor"
          className="size-2 transition-transform group-hover:rotate-45 group-hover:scale-110"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
          />
        </svg>
      )}
    </a>
  );
};

export default ExternalLink;
