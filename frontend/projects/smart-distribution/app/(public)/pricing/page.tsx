import Link from 'next/link'

export default function PublicPricingPage() {
  const plans = [
    {
      name: 'Starter',
      price: 2999,
      billingCycle: 'monthly',
      popular: false,
      features: [
        '3 Distributors',
        '30 Shops',
        'Visit Tracking',
        'Ledger Management',
        'Basic Reports',
        'Email Support',
        '7-day Free Trial'
      ]
    },
    {
      name: 'Growth',
      price: 5999,
      billingCycle: 'monthly',
      popular: true,
      features: [
        '10 Distributors',
        '100 Shops',
        'Visit Tracking',
        'Ledger Management',
        'Advanced Reports',
        'AI Chatbot Assistant',
        'Priority Support',
        'External DB Connections',
        '7-day Free Trial'
      ]
    },
    {
      name: 'Professional',
      price: 9999,
      billingCycle: 'monthly',
      popular: false,
      features: [
        '25 Distributors',
        '300 Shops',
        'Visit Tracking',
        'Ledger Management',
        'Advanced Analytics',
        'AI Chatbot Assistant',
        '24/7 Priority Support',
        'External DB Connections',
        'Custom Integrations',
        '7-day Free Trial'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            Smart Distribution
          </Link>
          <div className="flex gap-4">
            <Link href="/login" className="px-4 py-2 text-gray-700 hover:text-blue-600">
              Login
            </Link>
            <Link href="/signup" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Start Free Trial
            </Link>
          </div>
        </div>
      </header>

      {/* Pricing Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600">
            Start with a 7-day free trial. No credit card required.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-lg shadow-lg p-8 ${
                plan.popular ? 'ring-2 ring-blue-600 transform scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full inline-block mb-4">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {plan.name}
              </h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">
                  PKR {plan.price.toLocaleString()}
                </span>
                <span className="text-gray-600">/month</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/signup?plan=${plan.name.toLowerCase()}`}
                className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                Start Free Trial
              </Link>
            </div>
          ))}
        </div>

        {/* Yearly Plans */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-4">Save 20% with Yearly Plans</h2>
          <p className="text-gray-600 mb-6">Get 2 months free when you pay annually</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => {
            const yearlyPrice = Math.round(plan.price * 12 * 0.8)
            return (
              <div
                key={`${plan.name}-yearly`}
                className="bg-white rounded-lg shadow-lg p-8"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name} Yearly
                </h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-gray-900">
                    PKR {yearlyPrice.toLocaleString()}
                  </span>
                  <span className="text-gray-600">/year</span>
                </div>
                <p className="text-sm text-green-600 font-semibold mb-6">
                  Save PKR {(plan.price * 12 - yearlyPrice).toLocaleString()} per year
                </p>

                <Link
                  href={`/signup?plan=${plan.name.toLowerCase()}-yearly`}
                  className="block w-full text-center py-3 rounded-lg font-semibold bg-gray-100 text-gray-900 hover:bg-gray-200 transition-colors"
                >
                  Start Free Trial
                </Link>
              </div>
            )
          })}
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-bold mb-2">How does the free trial work?</h3>
              <p className="text-gray-600">
                You get full access to all features for 7 days. No credit card required. After the trial, choose a plan to continue.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-bold mb-2">Can I change plans later?</h3>
              <p className="text-gray-600">
                Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-bold mb-2">What payment methods do you accept?</h3>
              <p className="text-gray-600">
                We accept Bank Transfer, EasyPaisa, and JazzCash for your convenience.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-bold mb-2">Can I cancel anytime?</h3>
              <p className="text-gray-600">
                Yes, you can cancel your subscription at any time. No questions asked.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t bg-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-600">
          <p>&copy; 2026 Smart Distribution Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
