// Shown for a moment while the next page loads, so moving between pages never feels like a blank reload.
// The header and footer stay in place; only this thin bar appears under the header.
export default function Loading() {
  return (
    <div className="relative h-[3px] w-full overflow-hidden bg-teal-100" role="progressbar" aria-label="Loading page">
      <div className="load-bar absolute inset-y-0 left-0 w-1/4 rounded-full bg-teal" />
    </div>
  );
}
