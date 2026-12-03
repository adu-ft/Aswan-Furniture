export function SkeletonBlock({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`aswan-skeleton rounded-lg ${className}`} />;
}

export function CatalogPageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading catalogue"
      className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-6 sm:py-10 space-y-6"
    >
      <SkeletonBlock className="h-32 sm:h-48 w-full rounded-2xl" />
      <div className="flex gap-2 overflow-hidden">
        {Array.from({ length: 6 }).map((_, idx) => (
          <SkeletonBlock key={idx} className="h-9 w-24 shrink-0 rounded-full" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="hidden lg:block lg:col-span-3 space-y-4">
          <SkeletonBlock className="h-10 w-full rounded-xl" />
          <SkeletonBlock className="h-56 w-full rounded-2xl" />
          <SkeletonBlock className="h-44 w-full rounded-2xl" />
        </div>
        <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white border border-[#E6E2DA] overflow-hidden p-3 space-y-3"
            >
              <SkeletonBlock className="aspect-[4/3] w-full rounded-xl" />
              <SkeletonBlock className="h-4 w-3/4" />
              <SkeletonBlock className="h-4 w-1/2" />
              <SkeletonBlock className="h-9 w-full rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading product details"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10 space-y-8"
    >
      <SkeletonBlock className="h-4 w-56" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-7 space-y-4">
          <SkeletonBlock className="aspect-square sm:aspect-[4/3] w-full rounded-2xl" />
          <div className="grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, idx) => (
              <SkeletonBlock key={idx} className="aspect-square rounded-xl" />
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 space-y-5">
          <SkeletonBlock className="h-4 w-28 rounded-full" />
          <SkeletonBlock className="h-9 w-4/5" />
          <SkeletonBlock className="h-7 w-44" />
          <SkeletonBlock className="h-24 w-full rounded-2xl" />
          <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <SkeletonBlock key={idx} className="h-20 rounded-xl" />
            ))}
          </div>
          <SkeletonBlock className="h-12 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function CustomiseStudioSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading customisation studio"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10 space-y-6"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[#E6E2DA] pb-4">
        <SkeletonBlock className="h-5 w-36" />
        <SkeletonBlock className="h-9 w-28 rounded-full" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <SkeletonBlock className="h-52 w-full rounded-2xl" />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <SkeletonBlock key={idx} className="h-44 rounded-2xl" />
            ))}
          </div>
        </div>
        <div className="lg:col-span-4">
          <SkeletonBlock className="h-[440px] w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function LeadsTableSkeletonRows({ rows = 6 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-label="Loading customer leads" className="divide-y divide-[#EFECE6]">
      {Array.from({ length: rows }).map((_, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <SkeletonBlock className="w-8 h-8 rounded-full shrink-0" />
            <SkeletonBlock className="h-4 w-32 sm:w-40" />
          </div>
          <SkeletonBlock className="h-4 w-28 sm:w-32 shrink-0" />
          <SkeletonBlock className="hidden sm:block h-6 w-24 rounded-full shrink-0" />
          <SkeletonBlock className="hidden md:block h-4 w-28 shrink-0" />
          <SkeletonBlock className="h-4 w-24 shrink-0" />
        </div>
      ))}
    </div>
  );
}

export function LeadsDashboardSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading leads dashboard"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6"
    >
      <div className="flex items-center justify-between border-b border-[#E6E2DA] pb-6">
        <div className="space-y-2">
          <SkeletonBlock className="h-3.5 w-32" />
          <SkeletonBlock className="h-8 w-64" />
        </div>
        <SkeletonBlock className="h-9 w-36 rounded-lg" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {Array.from({ length: 4 }).map((_, idx) => (
          <SkeletonBlock key={idx} className="h-24 rounded-xl" />
        ))}
      </div>
      <div className="bg-white rounded-2xl border border-[#E6E2DA] overflow-hidden">
        <LeadsTableSkeletonRows rows={6} />
      </div>
    </div>
  );
}

export function PoliciesPageSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading policies and terms"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 space-y-8"
    >
      <div className="space-y-3 border-b border-[#E6E2DA] pb-6">
        <SkeletonBlock className="h-4 w-44" />
        <SkeletonBlock className="h-10 w-80 sm:w-96" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="hidden lg:block lg:col-span-3">
          <SkeletonBlock className="h-72 w-full rounded-2xl" />
        </div>
        <div className="lg:col-span-9 space-y-5">
          <SkeletonBlock className="h-64 w-full rounded-2xl" />
          <SkeletonBlock className="h-56 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
