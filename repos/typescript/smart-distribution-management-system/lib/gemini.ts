import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

export async function generateInsights(data: any) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

    const prompt = `
      Analyze the following business data and provide actionable insights:

      Total Revenue: ${data.totalRevenue}
      Total Sales: ${data.totalSales}
      Collection Rate: ${data.collectionRate}%
      Active Distributors: ${data.activeDistributors}
      Active Shops: ${data.activeShops}

      Provide:
      1. Key performance insights (3-4 points)
      2. Areas of concern (2-3 points)
      3. Actionable recommendations (3-4 points)

      Keep it concise and business-focused.
    `

    const result = await model.generateContent(prompt)
    const response = await result.response
    return response.text()
  } catch (error) {
    console.error('Gemini API error:', error)
    return null
  }
}

export async function analyzeShopPerformance(shopData: any[]) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

    const prompt = `
      Analyze these shop performance metrics and identify:
      1. Top performing shops and why
      2. Underperforming shops that need attention
      3. Patterns in successful shops

      Shop Data:
      ${JSON.stringify(shopData.slice(0, 20), null, 2)}

      Provide brief, actionable insights.
    `

    const result = await model.generateContent(prompt)
    const response = await result.response
    return response.text()
  } catch (error) {
    console.error('Gemini API error:', error)
    return null
  }
}

export async function predictTrends(historicalData: any[]) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

    const prompt = `
      Based on this historical sales data, predict trends for the next 30 days:

      ${JSON.stringify(historicalData, null, 2)}

      Provide:
      1. Expected revenue trend (up/down/stable)
      2. Key factors affecting the trend
      3. Recommendations to improve performance
    `

    const result = await model.generateContent(prompt)
    const response = await result.response
    return response.text()
  } catch (error) {
    console.error('Gemini API error:', error)
    return null
  }
}

export async function generateReport(reportType: string, data: any) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

    const prompt = `
      Generate a professional ${reportType} report based on this data:

      ${JSON.stringify(data, null, 2)}

      Include:
      1. Executive summary
      2. Key metrics and trends
      3. Detailed analysis
      4. Recommendations

      Format it professionally for business stakeholders.
    `

    const result = await model.generateContent(prompt)
    const response = await result.response
    return response.text()
  } catch (error) {
    console.error('Gemini API error:', error)
    return null
  }
}

export async function chatWithAI(message: string, context?: any) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

    const prompt = context
      ? `Context: ${JSON.stringify(context)}\n\nUser Question: ${message}\n\nProvide a helpful, concise answer.`
      : message

    const result = await model.generateContent(prompt)
    const response = await result.response
    return response.text()
  } catch (error) {
    console.error('Gemini API error:', error)
    return 'Sorry, I encountered an error processing your request.'
  }
}
