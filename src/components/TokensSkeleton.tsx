export default function TokensSkeleton() {
  return (
    <div className="animate-pulse space-y-3" aria-hidden="true">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-16 rounded-xl bg-gray-800" />
      ))}
    </div>
  );
}
