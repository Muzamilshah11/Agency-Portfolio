'use client'

import { useEffect, useState } from 'react'
import { driver, DriveStep, Driver, Config } from 'driver.js'
import 'driver.js/dist/driver.css'
import { getTourSteps, markTourCompleted, TourType } from '@/lib/tour-config'

interface ProductTourProps {
  tourType: TourType
  autoStart?: boolean
  onComplete?: () => void
}

export default function ProductTour({ tourType, autoStart = false, onComplete }: ProductTourProps) {
  const [driverInstance, setDriverInstance] = useState<Driver | null>(null)

  useEffect(() => {
    // Initialize driver.js
    const driverObj = driver({
      showProgress: true,
      showButtons: ['next', 'previous', 'close'],
      steps: getTourSteps(tourType),
      nextBtnText: 'Next →',
      prevBtnText: '← Previous',
      doneBtnText: 'Done ✓',
      closeBtnText: 'Skip',
      progressText: '{{current}} of {{total}}',
      onDestroyed: () => {
        // Mark tour as completed when user finishes or skips
        markTourCompleted(tourType)
        if (onComplete) onComplete()
      },
      onDestroyStarted: () => {
        // Confirm before closing
        if (driverObj.hasNextStep() || driverObj.hasPreviousStep()) {
          const shouldClose = confirm('Tour ko skip karna chahte hain?')
          if (!shouldClose) {
            return false
          }
        }
        driverObj.destroy()
      }
    } as Config)

    setDriverInstance(driverObj)

    // Auto-start if enabled
    if (autoStart) {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        driverObj.drive()
      }, 500)
    }

    return () => {
      if (driverObj) {
        driverObj.destroy()
      }
    }
  }, [tourType, autoStart, onComplete])

  // Expose method to start tour manually
  useEffect(() => {
    if (driverInstance && typeof window !== 'undefined') {
      (window as any).startTour = () => {
        driverInstance.drive()
      }
    }
  }, [driverInstance])

  return null // This component doesn't render anything
}

// Hook for manual tour control
export function useTour(tourType: TourType) {
  const [isActive, setIsActive] = useState(false)

  const startTour = () => {
    setIsActive(true)
  }

  const stopTour = () => {
    setIsActive(false)
  }

  return {
    isActive,
    startTour,
    stopTour,
    TourComponent: isActive ? (
      <ProductTour
        tourType={tourType}
        autoStart={true}
        onComplete={stopTour}
      />
    ) : null
  }
}
