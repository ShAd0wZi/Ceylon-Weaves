export function ProductSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      {/* Image skeleton */}
      <div className="aspect-[3/4] rounded-2xl bg-brand-sand/40 animate-pulse" />
      {/* Text skeleton lines */}
      <div className="space-y-2">
        <div className="h-4 bg-brand-sand/60 rounded animate-pulse w-full" />
        <div className="h-4 bg-brand-sand/60 rounded animate-pulse w-2/3" />
      </div>
    </div>
  );
}
