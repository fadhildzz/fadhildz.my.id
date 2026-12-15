export function LiveDot({ small = false }: { small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`live-dot${small ? " live-dot-sm" : ""}`}
    />
  );
}
