import { DriveStep } from 'driver.js'

export type TourType = 'admin' | 'owner' | 'distributor' | 'shops' | 'collections' | 'visits' | 'ai-assistant'

// Admin Full Tour
export const adminTour: DriveStep[] = [
  {
    element: '#dashboard',
    popover: {
      title: '👋 Welcome to Admin Dashboard!',
      description: 'This is your main control center. From here you can manage your complete business operations.',
      side: 'bottom',
      align: 'start'
    }
  },
  {
    element: '#shops-menu',
    popover: {
      title: '🏪 Shops Management',
      description: 'Manage all your shops from here. Add shops, edit details, and track balances.',
      side: 'right',
      align: 'start'
    }
  },
  {
    element: '#distributors-menu',
    popover: {
      title: '👥 Distributors',
      description: 'Manage your distributors. Track their performance and monitor visits.',
      side: 'right',
      align: 'start'
    }
  },
  {
    element: '#collections-menu',
    popover: {
      title: '💰 Collections',
      description: 'View outstanding balances and track collections. Payment history is also available here.',
      side: 'right',
      align: 'start'
    }
  },
  {
    element: '#ai-assistant-button',
    popover: {
      title: '🤖 AI Assistant',
      description: 'Get help from AI! Use the AI assistant for business insights, analytics, and recommendations.',
      side: 'left',
      align: 'start'
    }
  },
  {
    element: '#reports-menu',
    popover: {
      title: '📊 Reports & Analytics',
      description: 'View detailed reports. Sales, collections, and performance analytics are available here.',
      side: 'right',
      align: 'start'
    }
  },
  {
    popover: {
      title: '🎉 Tour Complete!',
      description: 'You are now ready! Click the "?" button anytime to replay the tour.',
    }
  }
]

// Owner Tour
export const ownerTour: DriveStep[] = [
  {
    element: '#dashboard',
    popover: {
      title: '👋 Welcome Owner!',
      description: 'This is your business dashboard. Monitor your business from here.',
      side: 'bottom',
      align: 'start'
    }
  },
  {
    element: '#shops-menu',
    popover: {
      title: '🏪 Your Shops',
      description: 'View your shops and track their performance.',
      side: 'right',
      align: 'start'
    }
  },
  {
    element: '#collections-menu',
    popover: {
      title: '💰 Collections Overview',
      description: 'View outstanding payments and collection status here.',
      side: 'right',
      align: 'start'
    }
  },
  {
    element: '#ai-assistant-button',
    popover: {
      title: '🤖 AI Assistant',
      description: 'Use the AI assistant for business insights and recommendations.',
      side: 'left',
      align: 'start'
    }
  },
  {
    popover: {
      title: '✅ Ready to Go!',
      description: 'You can now manage your business. Click the "?" button for help.',
    }
  }
]

// Distributor Tour
export const distributorTour: DriveStep[] = [
  {
    element: '#dashboard',
    popover: {
      title: '👋 Welcome Distributor!',
      description: 'This is your work dashboard. Manage your daily tasks from here.',
      side: 'bottom',
      align: 'start'
    }
  },
  {
    element: '#visits-menu',
    popover: {
      title: '🚶 Shop Visits',
      description: 'Record shop visits from here. Visit details and history are available.',
      side: 'right',
      align: 'start'
    }
  },
  {
    element: '#shops-menu',
    popover: {
      title: '🏪 Your Shops',
      description: 'View your assigned shops and check their details.',
      side: 'right',
      align: 'start'
    }
  },
  {
    element: '#collections-menu',
    popover: {
      title: '💰 Collections',
      description: 'Collect payments and track outstanding balances.',
      side: 'right',
      align: 'start'
    }
  },
  {
    popover: {
      title: '🎯 All Set!',
      description: 'You can now start your work. Use the "?" button for help.',
    }
  }
]

// Section-Specific Tours

// Shops Section Tour
export const shopsTour: DriveStep[] = [
  {
    element: '#shops-header',
    popover: {
      title: '🏪 Shops Management',
      description: 'Here you can manage all your shops.',
      side: 'bottom',
      align: 'start'
    }
  },
  {
    element: '#add-shop-button',
    popover: {
      title: '➕ Add New Shop',
      description: 'Click this button to add a new shop. Fill in shop details and save.',
      side: 'bottom',
      align: 'start'
    }
  },
  {
    element: '#shops-table',
    popover: {
      title: '📋 Shops List',
      description: 'Here is the list of all shops. You can see shop name, owner, balance, and actions.',
      side: 'top',
      align: 'start'
    }
  },
  {
    element: '#search-shops',
    popover: {
      title: '🔍 Search Shops',
      description: 'Type here to search shops. You can search by name or owner.',
      side: 'bottom',
      align: 'start'
    }
  },
  {
    popover: {
      title: '✅ Shops Tour Complete!',
      description: 'You can now easily manage shops!',
    }
  }
]

// Collections Section Tour
export const collectionsTour: DriveStep[] = [
  {
    element: '#collections-header',
    popover: {
      title: '💰 Collections Management',
      description: 'Here you can track outstanding balances and payments.',
      side: 'bottom',
      align: 'start'
    }
  },
  {
    element: '#outstanding-summary',
    popover: {
      title: '📊 Outstanding Summary',
      description: 'View total outstanding amount and pending collections summary here.',
      side: 'bottom',
      align: 'start'
    }
  },
  {
    element: '#collections-table',
    popover: {
      title: '📋 Collections List',
      description: 'Shop-wise outstanding balances and payment history are available here.',
      side: 'top',
      align: 'start'
    }
  },
  {
    element: '#collect-payment-button',
    popover: {
      title: '💵 Collect Payment',
      description: 'Use this button to collect payment. Enter amount and save.',
      side: 'bottom',
      align: 'start'
    }
  },
  {
    popover: {
      title: '✅ Collections Tour Complete!',
      description: 'You can now easily manage collections!',
    }
  }
]

// Visits Section Tour
export const visitsTour: DriveStep[] = [
  {
    element: '#visits-header',
    popover: {
      title: '🚶 Shop Visits',
      description: 'Here you can record and track shop visits.',
      side: 'bottom',
      align: 'start'
    }
  },
  {
    element: '#add-visit-button',
    popover: {
      title: '➕ Record New Visit',
      description: 'Click this button to record a new visit.',
      side: 'bottom',
      align: 'start'
    }
  },
  {
    element: '#visits-table',
    popover: {
      title: '📋 Visits History',
      description: 'View all visits history here. Date, shop, and details are available.',
      side: 'top',
      align: 'start'
    }
  },
  {
    popover: {
      title: '✅ Visits Tour Complete!',
      description: 'You can now easily record visits!',
    }
  }
]

// AI Assistant Tour
export const aiAssistantTour: DriveStep[] = [
  {
    element: '#ai-chat-header',
    popover: {
      title: '🤖 AI Assistant',
      description: 'This is your intelligent business assistant. Ask anything!',
      side: 'bottom',
      align: 'start'
    }
  },
  {
    element: '#ai-input',
    popover: {
      title: '💬 Ask Questions',
      description: 'Type your question here. Ask about business insights, analytics, or anything.',
      side: 'top',
      align: 'start'
    }
  },
  {
    element: '#quick-actions',
    popover: {
      title: '⚡ Quick Actions',
      description: 'Use these quick reply buttons. They are shortcuts for common questions.',
      side: 'top',
      align: 'start'
    }
  },
  {
    popover: {
      title: '✅ AI Assistant Tour Complete!',
      description: 'You can now get help from the AI assistant. Try asking "Who is the developer?"',
    }
  }
]

// Get tour based on type
export function getTourSteps(tourType: TourType): DriveStep[] {
  switch (tourType) {
    case 'admin':
      return adminTour
    case 'owner':
      return ownerTour
    case 'distributor':
      return distributorTour
    case 'shops':
      return shopsTour
    case 'collections':
      return collectionsTour
    case 'visits':
      return visitsTour
    case 'ai-assistant':
      return aiAssistantTour
    default:
      return adminTour
  }
}

// Check if user has completed tour
export function hasCompletedTour(tourType: TourType): boolean {
  if (typeof window === 'undefined') return true
  return localStorage.getItem(`tour_completed_${tourType}`) === 'true'
}

// Mark tour as completed
export function markTourCompleted(tourType: TourType): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(`tour_completed_${tourType}`, 'true')
}

// Reset tour (for manual replay)
export function resetTour(tourType: TourType): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(`tour_completed_${tourType}`)
}

// Reset all tours
export function resetAllTours(): void {
  if (typeof window === 'undefined') return
  const tourTypes: TourType[] = ['admin', 'owner', 'distributor', 'shops', 'collections', 'visits', 'ai-assistant']
  tourTypes.forEach(type => resetTour(type))
}
