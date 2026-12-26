/** A star on the line: at the left edge on phones, in the middle from tablets up. */
export default function LineNode({ color }: { color: string }) {
  return (
    <span
      data-node
      aria-hidden="true"
      className="absolute top-8 left-4 z-10 -mt-2 -ml-2 h-4 w-4 rounded-full md:top-1/2 md:left-1/2"
      style={{
        backgroundColor: color,
        boxShadow: `0 0 0 5px var(--color-void), 0 0 26px 6px color-mix(in srgb, ${color} 55%, transparent)`,
      }}
    />
  );
}
