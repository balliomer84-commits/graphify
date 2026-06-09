'use client'

import { useEffect, useRef } from 'react'

interface SplineSceneProps {
  scene: string
  className?: string
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Load the Spline viewer web component once
    if (!document.querySelector('script[data-spline-viewer]')) {
      const s = document.createElement('script')
      s.type = 'module'
      s.src = 'https://unpkg.com/@splinetool/viewer@1.9.82/build/spline-viewer.js'
      s.dataset.splineViewer = '1'
      document.head.appendChild(s)
    }

    if (ref.current && !ref.current.querySelector('spline-viewer')) {
      const viewer = document.createElement('spline-viewer') as HTMLElement & { url: string }
      viewer.setAttribute('url', scene)
      viewer.style.cssText = 'width:100%;height:100%;display:block;'
      ref.current.appendChild(viewer)
    }
  }, [scene])

  return (
    <div
      ref={ref}
      className={className}
      style={{ minHeight: '280px' }}
    />
  )
}
