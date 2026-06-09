import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { smartChatbot, analyzeBusinessWithAI } from '@/lib/ai-chatbot'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { message, action } = body

    console.log('[Chatbot API] Received request:', { message, action, hasMessage: !!message, hasAction: !!action })

    // Get user's tenant
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { tenantId: true }
    })

    if (!user?.tenantId) {
      return NextResponse.json({ error: 'Tenant not found' }, { status: 404 })
    }

    if (action === 'chat') {
      const result = await smartChatbot(message, {
        tenantId: user.tenantId,
        userId: session.user.id
      })

      return NextResponse.json({
        success: result.success,
        response: result.response,
        suggestions: result.suggestions,
        actions: result.actions
      })
    }

    if (action === 'analyze') {
      const analysis = await analyzeBusinessWithAI(user.tenantId, body.analysisType || 'general')
      return NextResponse.json({ success: true, analysis })
    }

    console.log('[Chatbot API] Invalid action received:', action)
    return NextResponse.json({
      success: false,
      response: 'Invalid action. Please try again.',
      error: 'Invalid action'
    }, { status: 400 })
  } catch (error: any) {
    console.error('Chatbot API error:', error)
    console.error('Error details:', error.message, error.stack)
    return NextResponse.json({
      success: false,
      response: 'An error occurred. Please try again.',
      error: 'Failed to process request',
      details: error.message
    }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { tenantId: true }
    })

    if (!user?.tenantId) {
      return NextResponse.json({ error: 'Tenant not found' }, { status: 404 })
    }

    // Get chat history
    const history = await prisma.chatHistory.findMany({
      where: {
        tenantId: user.tenantId,
        userId: session.user.id
      },
      orderBy: { createdAt: 'desc' },
      take: 20
    })

    return NextResponse.json({ history })
  } catch (error) {
    console.error('Chat history error:', error)
    return NextResponse.json({ error: 'Failed to fetch history' }, { status: 500 })
  }
}
