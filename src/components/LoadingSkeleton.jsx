import React from 'react'

const LoadingSkeleton = ({ count = 3 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="card p-6">
          <div className="flex items-center space-x-4">
            <div className="skeleton h-12 w-12 rounded-full"></div>
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 w-1/3"></div>
              <div className="skeleton h-3 w-1/2"></div>
              <div className="skeleton h-3 w-1/4"></div>
            </div>
            <div className="flex space-x-2">
              <div className="skeleton h-8 w-16"></div>
              <div className="skeleton h-8 w-16"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export const ProfileCardSkeleton = () => {
  return (
    <div className="card p-6">
      <div className="flex items-center space-x-4">
        <div className="skeleton h-12 w-12 rounded-full"></div>
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-1/3"></div>
          <div className="skeleton h-3 w-1/2"></div>
          <div className="skeleton h-3 w-1/4"></div>
        </div>
        <div className="flex space-x-2">
          <div className="skeleton h-8 w-16"></div>
          <div className="skeleton h-8 w-16"></div>
        </div>
      </div>
    </div>
  )
}

export const TableSkeleton = ({ rows = 5 }) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
          <div className="skeleton h-10 w-10 rounded-full"></div>
          <div className="flex-1 space-y-2">
            <div className="skeleton h-4 w-1/4"></div>
            <div className="skeleton h-3 w-1/3"></div>
          </div>
          <div className="skeleton h-6 w-16"></div>
          <div className="skeleton h-8 w-20"></div>
        </div>
      ))}
    </div>
  )
}

export default LoadingSkeleton
