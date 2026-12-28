import { motion } from "framer-motion";

const variants = {
  primary:
    "bg-[#ff7e21] text-black hover:bg-white border border-[#ff7e21] hover:border-white",
  secondary:
    "bg-white/10 text-white hover:bg-white/20 border border-white/10",
  outline:
    "border border-white/25 text-white hover:border-[#ff7e21] hover:text-[#ff7e21] bg-transparent",
  ghost:
    "text-[#cbcbcb] hover:text-[#ff7e21] hover:bg-white/5",
};

const sizes = {
  sm: "px-4 py-2 text-[11px]",
  md: "px-6 py-3 text-xs",
  lg: "px-8 py-4 text-xs",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
  icon: Icon,
  iconPosition = "left",
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 font-label uppercase tracking-[0.12em] font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ff7e21] disabled:opacity-50 disabled:cursor-not-allowed";

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === "left" && <Icon size={16} />}
      {children}
      {Icon && iconPosition === "right" && <Icon size={16} />}
    </>
  );

  if (href) {
    return (
      <motion.a href={href} className={classes} whileTap={{ scale: 0.98 }} {...props}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button className={classes} onClick={onClick} whileTap={{ scale: 0.98 }} {...props}>
      {content}
    </motion.button>
  );
}
