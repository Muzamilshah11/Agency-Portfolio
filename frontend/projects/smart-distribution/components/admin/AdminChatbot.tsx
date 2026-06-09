'use client'

import { useState, useEffect, useRef } from 'react'
import { Send, Bot, User, Loader2, TrendingUp, Package, Store } from 'lucide-react'

interface Message {
  id: string
  type: 'user' | 'bot'
  content: string
  timestamp: Date
  suggestions?: string[]
  actions?: Array<{
    label: string
    query: string
    icon?: string
    type?: 'suggestion' | 'action' | 'filter'
  }>
}

export default function AdminChatbot() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Load chat history
    loadHistory()
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const loadHistory = async () => {
    try {
      const res = await fetch('/api/admin/chatbot')
      const data = await res.json()

      if (data.history && data.history.length > 0) {
        const historyMessages: Message[] = data.history.reverse().flatMap((h: any) => [
          {
            id: `${h.id}-user`,
            type: 'user' as const,
            content: h.message,
            timestamp: new Date(h.createdAt)
          },
          {
            id: `${h.id}-bot`,
            type: 'bot' as const,
            content: h.response,
            timestamp: new Date(h.createdAt)
          }
        ])
        setMessages(historyMessages.slice(-10))
      }
    } catch (error) {
      console.error('Failed to load history:', error)
    }
  }

  const sendMessage = async (text?: string) => {
    const messageText = text || input.trim()
    if (!messageText || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: messageText,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/admin/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'chat', message: messageText })
      })

      const data = await res.json()

      if (data.success) {
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'bot',
          content: data.response,
          timestamp: new Date(),
          suggestions: data.suggestions,
          actions: data.actions || data.suggestions?.map((s: string) => ({
            label: s,
            query: s,
            type: 'suggestion'
          }))
        }
        setMessages(prev => [...prev, botMessage])
      } else {
        // Handle error response from API
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'bot',
          content: data.response || data.error || 'Sorry, I encountered an error. Please try again.',
          timestamp: new Date()
        }
        setMessages(prev => [...prev, errorMessage])
      }
    } catch (error: any) {
      console.error('Chatbot error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: `Sorry, I encountered an error: ${error.message || 'Please try again.'}`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const quickActions = [
    { icon: TrendingUp, label: 'Show top performing shops', query: 'Show me the top performing shops this month' },
    { icon: Package, label: 'Brand analysis', query: 'Analyze sales by brand' },
    { icon: Store, label: 'Collection status', query: 'Show pending collections and payment status' }
  ]

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-t-lg">
        <Bot className="w-6 h-6" />
        <div>
          <h2 className="font-semibold">AI Business Assistant</h2>
          <p className="text-xs text-amber-50">Ask me anything about your business</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center py-12">
            <Bot className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-700 mb-2">Welcome to AI Assistant</h3>
            <p className="text-sm text-gray-500 mb-6">I can help you analyze your business, understand brand performance, and provide insights.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-3xl mx-auto">
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => sendMessage(action.query)}
                  className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-amber-500 hover:bg-amber-50 transition-colors text-left"
                >
                  <action.icon className="w-5 h-5 text-amber-600" />
                  <span className="text-sm font-medium text-gray-700">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.type === 'bot' && (
              <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-amber-600" />
              </div>
            )}

            <div className={`max-w-[70%] ${msg.type === 'user' ? 'order-1' : ''}`}>
              <div className={`rounded-lg p-3 ${
                msg.type === 'user'
                  ? 'bg-amber-500 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              </div>

              {/* Quick Reply Buttons */}
              {msg.type === 'bot' && msg.actions && msg.actions.length > 0 && (
                <div className="mt-3 space-y-2">
                  <p className="text-xs font-medium text-gray-500">💬 Quick Replies:</p>
                  <div className="flex flex-wrap gap-2">
                    {msg.actions.map((action, idx) => {
                      const isAction = action.type === 'action'
                      const isSuggestion = action.type === 'suggestion'

                      return (
                        <button
                          key={idx}
                          onClick={() => sendMessage(action.query)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border-2 transition-all hover:shadow-lg hover:scale-105 ${
                            isAction
                              ? 'bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-100 hover:border-blue-400'
                              : isSuggestion
                              ? 'bg-amber-50 border-amber-300 text-amber-700 hover:bg-amber-100 hover:border-amber-400'
                              : 'bg-gray-50 border-gray-300 text-gray-700 hover:bg-gray-100 hover:border-gray-400'
                          }`}
                        >
                          <span>{action.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              <p className="text-xs text-gray-400 mt-1">
                {msg.timestamp.toLocaleTimeString()}
              </p>
            </div>

            {msg.type === 'user' && (
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-gray-600" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
              <Bot className="w-5 h-5 text-amber-600" />
            </div>
            <div className="bg-gray-100 rounded-lg p-3">
              <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t bg-gray-50">
        <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about brands, shops, sales, collections..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            Send
          </button>
        </form>
      </div>
    </div>
  )
}
