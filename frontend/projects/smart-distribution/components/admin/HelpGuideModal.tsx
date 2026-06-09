'use client'

import { useState, useEffect } from 'react'
import { ChevronDown, X, BookOpen } from 'lucide-react'

interface GuideSection {
  id: string
  title: string
  icon: string
  description: string
  steps: Array<{
    number: number
    title: string
    description: string
  }>
}

const guideSections: GuideSection[] = [
  {
    id: 'dashboard',
    title: 'Dashboard Overview',
    icon: '📊',
    description: 'Understand your business metrics at a glance',
    steps: [
      {
        number: 1,
        title: 'View Key Metrics',
        description: 'The dashboard displays your total outstanding balance, active distributors, total shops, and inactive shops count.'
      },
      {
        number: 2,
        title: 'Monitor Visit Statistics',
        description: 'Track shop visits for today, this week, and this month to monitor distributor activity.'
      },
      {
        number: 3,
        title: 'Check Inactive Shops',
        description: 'Review shops that haven\'t been visited recently and take action to re-engage them.'
      }
    ]
  },
  {
    id: 'inventory',
    title: 'Inventory Management',
    icon: '📦',
    description: 'Manage brands and products efficiently',
    steps: [
      {
        number: 1,
        title: 'Add Brands',
        description: 'Create new brands by clicking the "Add Brand" button. Enter brand name and details.'
      },
      {
        number: 2,
        title: 'Manage Products',
        description: 'Add products under each brand. Set pricing, quantities, and product specifications.'
      },
      {
        number: 3,
        title: 'Track Stock',
        description: 'Monitor product availability across your distribution network in real-time.'
      }
    ]
  },
  {
    id: 'orders',
    title: 'Orders & Collections',
    icon: '💰',
    description: 'Handle payments and outstanding balances',
    steps: [
      {
        number: 1,
        title: 'View Outstanding Balance',
        description: 'See the total amount pending from all shops in the Collections section.'
      },
      {
        number: 2,
        title: 'Record Payments',
        description: 'Click "Collect Payment" to record payments received from shops.'
      },
      {
        number: 3,
        title: 'Track Payment History',
        description: 'View detailed payment history for each shop to maintain accurate records.'
      }
    ]
  },
  {
    id: 'shops',
    title: 'Shops Management',
    icon: '🏪',
    description: 'Manage your retail network',
    steps: [
      {
        number: 1,
        title: 'Add New Shop',
        description: 'Click "Add Shop" to register a new retail outlet. Fill in shop name, owner details, and location.'
      },
      {
        number: 2,
        title: 'Assign Distributors',
        description: 'Assign distributors to shops for efficient management and visit tracking.'
      },
      {
        number: 3,
        title: 'Monitor Shop Performance',
        description: 'Track each shop\'s sales, collections, and visit frequency.'
      }
    ]
  },
  {
    id: 'distributors',
    title: 'Distributors',
    icon: '👥',
    description: 'Manage your distribution team',
    steps: [
      {
        number: 1,
        title: 'Add Distributors',
        description: 'Register new distributors with their contact information and assigned territory.'
      },
      {
        number: 2,
        title: 'Track Performance',
        description: 'Monitor distributor activity, visit frequency, and collection performance.'
      },
      {
        number: 3,
        title: 'Manage Assignments',
        description: 'Assign or reassign shops to distributors based on territory and workload.'
      }
    ]
  },
  {
    id: 'reports',
    title: 'Reports & Analytics',
    icon: '📈',
    description: 'Analyze business performance',
    steps: [
      {
        number: 1,
        title: 'View Sales Reports',
        description: 'Access detailed sales data by shop, distributor, brand, or time period.'
      },
      {
        number: 2,
        title: 'Collection Analytics',
        description: 'Analyze collection trends and identify shops with payment issues.'
      },
      {
        number: 3,
        title: 'Export Data',
        description: 'Export reports in various formats for further analysis or sharing.'
      }
    ]
  }
]

interface HelpGuideModalProps {
  isOpen: boolean
  onClose: () => void
  onStartTour?: () => void
}

export default function HelpGuideModal({ isOpen, onClose, onStartTour }: HelpGuideModalProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  const toggleSection = (sectionId: string) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId)
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6" />
              <div>
                <h2 className="font-bold text-2xl">Help & Guide</h2>
                <p className="text-blue-100 text-sm">Learn how to use the system</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 hover:bg-white/20 rounded-lg transition flex items-center justify-center"
              aria-label="Close help guide"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-3">
            {/* Tour Button */}
            {onStartTour && (
              <button
                onClick={() => {
                  onStartTour()
                  onClose()
                }}
                className="w-full px-5 py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl transition flex items-center justify-between shadow-lg"
              >
                <div className="flex items-center gap-4 text-left flex-1">
                  <span className="text-3xl">🎯</span>
                  <div>
                    <p className="font-semibold text-lg">Start Interactive Tour</p>
                    <p className="text-sm text-blue-100">Step-by-step system walkthrough</p>
                  </div>
                </div>
              </button>
            )}

            {guideSections.map((section) => (
              <div key={section.id} className="border border-slate-200 rounded-xl overflow-hidden hover:border-blue-300 transition">
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full px-5 py-4 bg-slate-50 hover:bg-blue-50 transition flex items-center justify-between"
                >
                  <div className="flex items-center gap-4 text-left flex-1">
                    <span className="text-3xl">{section.icon}</span>
                    <div>
                      <p className="font-semibold text-slate-900 text-lg">{section.title}</p>
                      <p className="text-sm text-slate-600">{section.description}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-600 transition-transform flex-shrink-0 ${
                      expandedSection === section.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Section Details */}
                {expandedSection === section.id && (
                  <div className="bg-white border-t border-slate-200 p-5 space-y-4">
                    {section.steps.map((step) => (
                      <div key={step.number} className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-blue-600">{step.number}</span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900">{step.title}</h4>
                          <p className="text-sm text-slate-600 mt-1">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t border-slate-200 bg-slate-50 p-4 text-center">
            <p className="text-sm text-slate-600">
              💡 Click any section to view detailed steps
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
