'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import AdminChatbot from '@/components/admin/AdminChatbot'
import DataResetPanel from '@/components/admin/DataResetPanel'
import { Bot, Database } from 'lucide-react'

export default function AIAssistantPage() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">AI Assistant & Data Management</h1>
        <p className="text-sm text-gray-600 mt-1">
          Chat with AI to analyze your business or manage your tenant data
        </p>
      </div>

      <Tabs defaultValue="chatbot" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="chatbot" className="flex items-center gap-2">
            <Bot className="w-4 h-4" />
            AI Chatbot
          </TabsTrigger>
          <TabsTrigger value="reset" className="flex items-center gap-2">
            <Database className="w-4 h-4" />
            Data Reset
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chatbot" className="mt-6">
          <AdminChatbot />
        </TabsContent>

        <TabsContent value="reset" className="mt-6">
          <DataResetPanel />
        </TabsContent>
      </Tabs>
    </div>
  )
}
