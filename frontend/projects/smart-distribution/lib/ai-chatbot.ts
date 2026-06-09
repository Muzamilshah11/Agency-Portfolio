import { prisma } from '@/lib/prisma'

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyAR94pFaYFSn845kQcxbtPX4yLhqJ25rUY'

interface ChatContext {
  tenantId: string
  userId: string
  brands?: any[]
  products?: any[]
  shops?: any[]
  recentActivity?: any[]
}

export async function smartChatbot(message: string, context: ChatContext) {
  try {
    // Verify API key exists
    if (!GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY is missing')
      return {
        success: false,
        response: 'AI service is not configured. Please contact your administrator.',
        suggestions: []
      }
    }

    // Fetch tenant-specific data for context
    let brands, products, shops, recentVisits
    try {
      [brands, products, shops, recentVisits] = await Promise.all([
        prisma.brand.findMany({
          where: { tenantId: context.tenantId },
          include: { products: true }
        }),
        prisma.product.findMany({
          where: { tenantId: context.tenantId },
          include: { brand: true },
          take: 50
        }),
        prisma.shop.findMany({
          where: { tenantId: context.tenantId },
          select: { id: true, name: true, ownerName: true, currentBalance: true },
          take: 20
        }),
        prisma.visit.findMany({
          where: {
            distributor: { tenantId: context.tenantId }
          },
          include: {
            shop: { select: { name: true } },
            distributor: { include: { user: { select: { name: true } } } }
          },
          orderBy: { visitedAt: 'desc' },
          take: 10
        })
      ])
    } catch (dbError: any) {
      console.error('Database error while fetching context:', dbError)
      return {
        success: false,
        response: 'Unable to fetch business data. Please try again later.',
        suggestions: []
      }
    }

    // Build intelligent prompt with NLP understanding
    const systemPrompt = `You are an intelligent business assistant for a distribution management system.

**System Information:**
This system was expertly developed by **Muzammil Shah**, a professional full-stack developer and AI expert.

**Developer Contact:**
- 👨‍💻 Name: Muzammil Shah (مزمّل شاہ)
- 🎯 Title: Agentic AI Engineer | AI-Driven Development Expert | Innovating Autonomous Systems with ML/DL
- 📧 Email: muzamiloffical782@gmail.com
- 📱 Phone: +92 348 1901987
- 💼 LinkedIn: https://www.linkedin.com/in/muzammil-shah
- 🚀 Expertise: Agentic AI Engineering, AI-Driven Development, Autonomous Systems, Machine Learning, Deep Learning, Full-stack Development (Next.js, React, Node.js), Database Design, AI Integration
- 💡 Status: Open to Collaborations

If users ask about the developer, creator, owner, or who built this system, provide the above contact information professionally and highlight Muzammil Shah's expertise in AI engineering and autonomous systems development.

**Language Support:**
- Default language: English (respond in English by default)
- If user explicitly asks in Urdu/Roman Urdu, then respond in Roman Urdu (Urdu written in English letters)
- Always show the name as: Muzammil Shah (مزمّل شاہ)
- Be conversational and professional in English
- Only switch to Roman Urdu if user clearly uses Urdu/Roman Urdu in their question

**Business Context:**
- Tenant ID: ${context.tenantId}
- Available Brands: ${brands.map(b => b.name).join(', ')}
- Total Products: ${products.length}
- Active Shops: ${shops.length}

**Brand & Product Database:**
${brands.map(brand => `
Brand: ${brand.name}
Products: ${brand.products.map(p => `${p.name} (${p.category || 'N/A'})`).join(', ')}
`).join('\n')}

**Recent Activity:**
${recentVisits.map(v => `- ${v.distributor.user.name} visited ${v.shop.name} on ${new Date(v.visitedAt).toLocaleDateString()}`).join('\n')}

**Top Shops by Balance:**
${shops.slice(0, 5).map(s => `- ${s.name} (Owner: ${s.ownerName}): Balance ${s.currentBalance}`).join('\n')}

**Your Capabilities:**
1. Understand brand names and product queries naturally (e.g., "Show me Coca Cola sales", "Which shops buy Pepsi?")
2. Analyze business performance and trends
3. Provide actionable insights and recommendations
4. Answer questions about distributors, shops, visits, and ledger
5. Suggest strategies to improve collections and sales

**Instructions:**
- Respond in English by default
- Be conversational and professional
- Understand natural language queries about brands/products
- Provide specific, data-driven answers
- If asked about a brand/product, search the database intelligently
- Give actionable recommendations
- Keep responses concise but informative

User Question: ${message}

Provide a helpful, intelligent response in English based on the context above.`

    let aiResponse
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: systemPrompt
            }]
          }]
        })
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        console.error('Gemini API error:', errorData)
        throw new Error(`Gemini API error: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text

      if (!aiResponse) {
        throw new Error('Empty response from AI')
      }
    } catch (apiError: any) {
      console.error('Gemini API error:', apiError)
      return {
        success: false,
        response: `AI service error: ${apiError.message || 'Unable to generate response'}. Please check your API key or try again later.`,
        suggestions: []
      }
    }

    // Save chat history (non-blocking, don't fail if this errors)
    try {
      await prisma.chatHistory.create({
        data: {
          tenantId: context.tenantId,
          userId: context.userId,
          message,
          response: aiResponse,
          context: JSON.stringify({ brands: brands.length, products: products.length, shops: shops.length })
        }
      })
    } catch (historyError) {
      console.error('Failed to save chat history:', historyError)
      // Continue anyway, don't fail the request
    }

    const suggestions = generateSmartSuggestions(message, brands, products)
    const actions = generateQuickActions(message, aiResponse, brands, products, shops)

    return {
      success: true,
      response: aiResponse,
      suggestions: suggestions,
      actions: actions
    }
  } catch (error: any) {
    console.error('AI Chatbot error:', error)
    console.error('Error details:', error.message, error.stack)
    return {
      success: false,
      response: `I'm having trouble connecting. Error: ${error.message || 'Unknown error'}. Please check your API key and try again.`,
      suggestions: []
    }
  }
}

function generateSmartSuggestions(message: string, brands: any[], products: any[]): string[] {
  const suggestions: string[] = []
  const lowerMessage = message.toLowerCase()

  // Brand-based suggestions
  brands.forEach(brand => {
    if (lowerMessage.includes(brand.name.toLowerCase())) {
      suggestions.push(`Show ${brand.name} sales performance`)
      suggestions.push(`Which shops buy ${brand.name} products?`)
      suggestions.push(`${brand.name} inventory analysis`)
    }
  })

  // Generic suggestions
  if (suggestions.length === 0) {
    suggestions.push('Show top performing shops')
    suggestions.push('Analyze collection trends')
    suggestions.push('Which distributors need attention?')
    suggestions.push('Show pending payments summary')
  }

  return suggestions.slice(0, 3)
}

function generateQuickActions(
  message: string,
  response: string,
  brands: any[],
  products: any[],
  shops: any[]
): Array<{ label: string; query: string; type: string }> {
  const actions: Array<{ label: string; query: string; type: string }> = []
  const lowerMessage = message.toLowerCase()
  const lowerResponse = response.toLowerCase()

  // Track what topics have been covered to avoid repetition
  const hasShopData = lowerResponse.includes('shop') || lowerResponse.includes('store')
  const hasCollectionData = lowerResponse.includes('collection') || lowerResponse.includes('balance') || lowerResponse.includes('outstanding') || lowerResponse.includes('pending')
  const hasBrandData = lowerResponse.includes('brand')
  const hasDistributorData = lowerResponse.includes('distributor')
  const hasSalesData = lowerResponse.includes('sales') || lowerResponse.includes('revenue')
  const hasDeveloperInfo = lowerResponse.includes('muzammil') || lowerResponse.includes('developer') || lowerResponse.includes('created') || lowerResponse.includes('built')

  // If response shows developer information
  if (hasDeveloperInfo) {
    actions.push({ label: '💼 LinkedIn Profile', query: 'Show me developer LinkedIn profile', type: 'action' })
    actions.push({ label: '📧 Contact Developer', query: 'How can I contact the developer?', type: 'action' })
    actions.push({ label: '🎯 Developer Skills', query: 'What are the developer expertise areas?', type: 'suggestion' })
    actions.push({ label: '🔄 Back to Business', query: 'Show me business dashboard', type: 'suggestion' })
  }
  // If response already shows collection/balance data, suggest NEXT STEPS instead of repeating
  else if (hasCollectionData && (lowerMessage.includes('collection') || lowerMessage.includes('pending') || lowerMessage.includes('balance'))) {
    // User already asked about collections, now suggest actionable next steps
    actions.push({ label: '📞 Contact Strategy', query: 'How should I approach these shops for collection?', type: 'action' })
    actions.push({ label: '📊 Payment History', query: 'Show payment history of top 3 shops', type: 'action' })
    actions.push({ label: '🎯 Priority Shops', query: 'Which shops should I visit first for collections?', type: 'suggestion' })
    actions.push({ label: '📈 Collection Trends', query: 'Show collection trends over last 30 days', type: 'suggestion' })
    actions.push({ label: '🔄 Switch Topic', query: 'Show me brand performance instead', type: 'suggestion' })
  }
  // If response shows shop data but NOT collection-focused
  else if (hasShopData && !hasCollectionData) {
    actions.push({ label: '💰 Check Balances', query: 'Show shop balances and outstanding', type: 'action' })
    actions.push({ label: '📍 Shop Locations', query: 'Show all shop locations', type: 'suggestion' })
    actions.push({ label: '📊 Shop Performance', query: 'Which shops are performing best?', type: 'suggestion' })
  }
  // If response shows brand data
  else if (hasBrandData) {
    actions.push({ label: '📦 Product Details', query: 'Show me top selling products by brand', type: 'action' })
    actions.push({ label: '🏆 Brand Comparison', query: 'Compare top 3 brands performance', type: 'suggestion' })
    actions.push({ label: '📈 Brand Trends', query: 'Show brand sales trends this month', type: 'suggestion' })
  }
  // If response shows distributor data
  else if (hasDistributorData) {
    actions.push({ label: '🎯 Top Performers', query: 'Who are the top distributors?', type: 'action' })
    actions.push({ label: '📊 Activity Report', query: 'Show distributor activity this week', type: 'suggestion' })
    actions.push({ label: '📍 Visit Coverage', query: 'Which areas need more distributor visits?', type: 'suggestion' })
  }
  // If response shows sales data
  else if (hasSalesData) {
    actions.push({ label: '📊 Sales by Product', query: 'Which products are selling most?', type: 'action' })
    actions.push({ label: '📈 Sales Trends', query: 'Show sales trends this month', type: 'suggestion' })
    actions.push({ label: '💰 Revenue Analysis', query: 'Analyze revenue by shop category', type: 'suggestion' })
  }

  // Always add some generic helpful actions if we don't have enough
  if (actions.length === 0) {
    // Default actions for generic queries
    actions.push({ label: '📊 Dashboard Overview', query: 'Give me a complete business overview', type: 'suggestion' })
    actions.push({ label: '💰 Top Shops', query: 'Show me top performing shops', type: 'action' })
    actions.push({ label: '📦 Brand Analysis', query: 'Analyze sales by brand', type: 'suggestion' })
    actions.push({ label: '💸 Pending Collections', query: 'Show pending collections and payment status', type: 'action' })
  } else if (actions.length < 3) {
    actions.push({ label: '⚠️ Issues & Alerts', query: 'What needs my immediate attention?', type: 'action' })
    actions.push({ label: '📅 This Week Summary', query: 'Summarize this week activity and performance', type: 'suggestion' })
  }

  return actions.slice(0, 5)
}

export async function analyzeBusinessWithAI(tenantId: string, analysisType: string) {
  try {
    const data = await fetchTenantAnalytics(tenantId)

    const prompt = `Analyze this distribution business data and provide insights:

**Business Metrics:**
- Total Shops: ${data.totalShops}
- Active Distributors: ${data.activeDistributors}
- Total Outstanding: ${data.totalOutstanding}
- Collection Rate: ${data.collectionRate}%
- Average Visit Frequency: ${data.avgVisitFrequency} days

**Top Brands:**
${data.topBrands.map((b: any) => `- ${b.name}: ${b.productCount} products`).join('\n')}

**Analysis Type:** ${analysisType}

Provide:
1. Key insights (3-4 points)
2. Areas of concern (2-3 points)
3. Actionable recommendations (3-4 points)

Be specific and data-driven.`

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    })

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`)
    }

    const result = await response.json()
    return result.candidates?.[0]?.content?.parts?.[0]?.text || null
  } catch (error) {
    console.error('Business analysis error:', error)
    return null
  }
}

async function fetchTenantAnalytics(tenantId: string) {
  const [shops, distributors, brands, ledger, visits] = await Promise.all([
    prisma.shop.count({ where: { tenantId } }),
    prisma.distributor.count({ where: { tenantId, isActive: true } }),
    prisma.brand.findMany({
      where: { tenantId },
      include: { _count: { select: { products: true } } }
    }),
    prisma.ledgerEntry.aggregate({
      where: { distributor: { tenantId } },
      _sum: { balance: true, cashReceived: true, amountDue: true }
    }),
    prisma.visit.findMany({
      where: { distributor: { tenantId } },
      orderBy: { visitedAt: 'desc' },
      take: 100
    })
  ])

  const totalOutstanding = ledger._sum.balance || 0
  const totalReceived = ledger._sum.cashReceived || 0
  const totalDue = ledger._sum.amountDue || 0
  const collectionRate = totalDue > 0 ? ((totalReceived / totalDue) * 100).toFixed(1) : 0

  return {
    totalShops: shops,
    activeDistributors: distributors,
    totalOutstanding,
    collectionRate,
    avgVisitFrequency: visits.length > 0 ? 7 : 0,
    topBrands: brands.map(b => ({ name: b.name, productCount: b._count.products }))
  }
}
