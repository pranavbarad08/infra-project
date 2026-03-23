import Link from "next/link";

type ButtonProps = {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
};

export default function Button({
  href,
  onClick,
  variant = "primary",
  children,
  className = "",
  type = "button",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center px-8 py-3.5 text-sm font-medium tracking-[0.15em] uppercase transition-all duration-300";

  const variants = {
    /* Warm beige fill — matches Luxhom "Get Started" */
    primary:
      "bg-[#C8A882] text-[#1C1A18] hover:bg-[#D9BFA0] hover:shadow-lg hover:shadow-[#C8A882]/20",
    /* Dark fill with beige text */
    secondary:
      "bg-[#2C2926] text-[#EDE8DF] border border-[#4A4540] hover:bg-[#3A3530] hover:border-[#C8A882]",
    /* Beige outline */
    outline:
      "border border-[#C8A882] text-[#C8A882] hover:bg-[#C8A882] hover:text-[#1C1A18]",
    /* Subtle ghost */
    ghost:
      "text-[#C8A882] hover:text-[#EDE8DF] underline-offset-4 hover:underline",
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button type={type} onClick={onClick} className={cls}>{children}</button>;
}
