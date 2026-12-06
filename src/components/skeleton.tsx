import * as React from "react"
import { cn } from "cn"

type SkeletonProps = React.ComponentProps<"div">

function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <section
      aria-label="Loading products"
      aria-busy="true"
      role="status"
      className="container mx-auto grid grid-cols-1 gap-8 p-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <span className="sr-only">Loading products</span>
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="overflow-hidden rounded-xl border bg-card"
        >
          <Skeleton className="aspect-[1.268/1] w-full rounded-none" />
          <div className="flex flex-col gap-4 p-4">
            <Skeleton className="h-6 w-3/4" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <div className="mt-2 flex gap-4">
              <Skeleton className="h-5 w-16" />
              <Skeleton className="h-5 w-20" />
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}

export { Skeleton, ProductGridSkeleton }
export default Skeleton
