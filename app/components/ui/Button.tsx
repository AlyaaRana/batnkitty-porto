type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({ children, variant = "primary" }: ButtonProps) {
  const base = "rounded-full px-5 py-2.5 text-sm font-medium transition";
  const styles =
    variant === "secondary"
      ? "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100"
      : "bg-slate-900 text-white hover:bg-slate-700";

  return <button className={`${base} ${styles}`}>{children}</button>;
}
