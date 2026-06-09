'use client'

import { Linkedin, Code2 } from 'lucide-react'

export default function DeveloperFooter() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-6 px-4 mt-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm">
          <Code2 className="w-4 h-4 text-amber-500" />
          <span>
            Developed by{' '}
            <a
              href="http://www.linkedin.com/in/muzammil-shah-0a535a2a0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-500 hover:text-amber-400 font-medium transition"
            >
              Muzammil Shah
            </a>
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <span>Smart Distribution Management System v1.0</span>
          <span className="text-slate-600">•</span>
          <a
            href="http://www.linkedin.com/in/muzammil-shah-0a535a2a0"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-500 hover:text-amber-400 transition flex items-center gap-1"
            title="Connect on LinkedIn"
          >
            <Linkedin className="w-3 h-3" />
            LinkedIn
          </a>
        </div>

        <div className="text-xs text-slate-500">
          © 2026 All rights reserved
        </div>
      </div>
    </footer>
  )
}
