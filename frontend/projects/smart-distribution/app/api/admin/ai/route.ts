import { NextRequest, NextResponse } from 'next/server'
import { generateInsights, analyzeShopPerformance, predictTrends, generateReport, chatWithAI } from '@/lib/gemini'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { action, data, message, context } = body

    let result

    switch (action) {
      case 'insights':
        result = await generateInsights(data)
        break
      case 'analyze-shops':
        result = await analyzeShopPerformance(data)
        break
      case 'predict-trends':
        result = await predictTrends(data)
        break
      case 'generate-report':
        result = await generateReport(data.reportType, data.reportData)
        break
      case 'chat':
        result = await chatWithAI(message, context)
        break
      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }

    return NextResponse.json({ result })
  } catch (error) {
    console.error('AI API error:', error)
    return NextResponse.json({ error: 'AI processing failed' }, { status: 500 })
  }
}
