const variants = {
  primary: "btn-primary",
  outline: "btn-outline",
  gold: "btn-gold",
};

export default function Button({ children, variant = "primary", icon: Icon, className = "", ...props }) {
  return (
    <button className={`${variants[variant]} ${className}`} {...props}>
      {children}
      {Icon && <Icon className="w-4 h-4" />}
    </button>
  );
}
