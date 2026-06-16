export default function LoadingSpinner({ size = "md", label = "Loading..." }) {
  const sizes = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-2",
    lg: "w-12 h-12 border-[3px]",
  };

  return (
    <div
      className="flex flex-col items-center justify-center gap-3"
      role="status"
    >
      <div
        className={`
          ${sizes[size]}
          rounded-full border-slate-700 border-t-sky-400
          animate-spin
        `}
      />
      {label && <p className="text-slate-500 text-sm font-mono">{label}</p>}
    </div>
  );
}
