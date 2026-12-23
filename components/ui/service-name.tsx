/** Keeps "pre-wedding" on one line in large headings. */
export function ServiceName({ name }: { name: string }) {
  const [before, after] = name.split("pre-wedding");
  if (after === undefined) return name;
  return (
    <>
      {before}
      <span className="whitespace-nowrap">pre-wedding</span>
      {after}
    </>
  );
}
