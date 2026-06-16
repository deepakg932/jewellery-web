import React from 'react'

const Loader = ({ fullScreen = false }) => {
  const LoaderContent = () => (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <div className="w-12 h-12 border-2 border-gray-200 rounded-full" />
        <div className="absolute top-0 left-0 w-12 h-12 border-2 border-[#b76e79] rounded-full animate-spin" style={{ borderTopColor: 'transparent' }} />
      </div>
      <p className="text-gray-400 text-sm">Loading...</p>
    </div>
  )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white/90 z-50 flex items-center justify-center">
        <LoaderContent />
      </div>
    )
  }

  return <LoaderContent />
}

export default Loader