import { Link } from "react-router-dom";
import type { LinkProps } from "react-router-dom";
import { cn } from "@/app/utils/cn";

const baseStyles =
  "w-full rounded-full py-2.5 px-4 transition-all cursor-pointer bg-neutral-800 bg-kii-gradient-shadow text-sm font-semibold text-white transition-all disabled:opacity-55 disabled:saturate-50 disabled:cursor-not-allowed";

type ButtonAsButton = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: undefined;
};

type ButtonAsLink = Omit<LinkProps, "to"> & {
  href: string;
};

type ButtonProps = (ButtonAsButton | ButtonAsLink) & {
  className?: string;
  children: React.ReactNode;
};

export default function Button({ children, className, ...rest }: ButtonProps) {
  if ("href" in rest && rest.href !== undefined) {
    const { href, ...linkRest } = rest as ButtonAsLink;
    return (
      <Link to={href} className={cn(baseStyles, className)} {...linkRest}>
        {children}
      </Link>
    );
  }

  const { ...buttonRest } = rest as ButtonAsButton;
  return (
    <button className={cn(baseStyles, className)} {...buttonRest}>
      {children}
    </button>
  );
}
