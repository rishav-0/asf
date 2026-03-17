import { SkeletonGrid } from '@/components/skeleton-loader'

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="h-12 bg-gray-200 rounded-lg w-1/3 mb-8 animate-pulse"></div>
      <SkeletonGrid count={6} />
    </div>
  )
}
