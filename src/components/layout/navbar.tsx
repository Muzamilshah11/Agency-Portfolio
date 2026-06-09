"use client"

import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Brain, ChevronDown, FolderKanban, GitBranch, BookOpen, Phone, Play, AlertTriangle, ArrowRight } from "lucide-react"
import { NAV_ITEMS, NAVBAR_SCROLL_THRESHOLD, SITE_CONFIG } from "@/lib/constants"
import type { NavItem } from "@/lib/constants"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { cn } from "@/lib/utils"

const dropdownIcons: Record<string, typeof FolderKanban> = {
  Work: FolderKanban,
  Connect: Phone,
}

const itemIcons: Record<string, typeof GitBranch> = {
  Projects: FolderKanban,
  Repos: GitBranch,
  Research: BookOpen,
  Contact: Phone,
  Media: Play,
  Complaints: AlertTriangle,
}

function DesktopNavItem({ item }: { item: NavItem }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLLIElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  if (item.dropdown) {
    const isActive = item.dropdown.some((d) => pathname === d.href)
    const Icon = dropdownIcons[item.label]

    return (
      <li ref={ref} className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          onMouseEnter={() => setOpen(true)}
          className={cn(
            "group inline-flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
            isActive
              ? "text-foreground"
              : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
          )}
          aria-expanded={open}
          aria-haspopup="true"
        >
          <Icon className="h-4 w-4 opacity-60" />
          {item.label}
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-200",
              open && "rotate-180",
            )}
          />
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.96 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              onMouseLeave={() => setOpen(false)}
              className="absolute left-0 top-full mt-1 w-56 rounded-xl border border-border bg-popover p-1.5 shadow-2xl shadow-black/20 backdrop-blur-xl"
            >
              {item.dropdown.map((sub) => {
                const active = pathname === sub.href
                const SubIcon = itemIcons[sub.label]
                return (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                      active
                        ? "bg-accent text-foreground"
                        : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                    )}
                  >
                    {SubIcon && (
                      <span className="mt-0.5 rounded-md bg-muted p-1">
                        <SubIcon className="h-3.5 w-3.5 text-blue-400" />
                      </span>
                    )}
                    <div className="flex-1">
                      <div className="font-medium">{sub.label}</div>
                      {sub.description && (
                        <div className="text-xs text-muted-foreground">{sub.description}</div>
                      )}
                    </div>
                    <ArrowRight className="mt-1 h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </li>
    )
  }

  const active = pathname === item.href
  return (
    <li>
      <Link
        href={item.href}
        className={cn(
          "relative rounded-xl px-3 py-2 text-sm font-medium transition-colors",
          active
            ? "text-foreground"
            : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
        )}
        aria-current={active ? "page" : undefined}
      >
        {item.label}
        {active && (
          <motion.span
            layoutId="nav-active"
            className="absolute inset-0 -z-10 rounded-xl bg-muted"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          />
        )}
      </Link>
    </li>
  )
}

function MobileNavItem({
  item,
  onNavigate,
}: {
  item: NavItem
  onNavigate: () => void
}) {
  const pathname = usePathname()
  const [expanded, setExpanded] = useState(false)

  if (item.dropdown) {
    const isActive = item.dropdown.some((d) => pathname === d.href)
    const Icon = dropdownIcons[item.label]

    return (
      <div>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className={cn(
            "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
            isActive ? "bg-muted text-foreground" : "text-foreground hover:bg-accent/50",
          )}
        >
          <span className="inline-flex items-center gap-2">
            <Icon className="h-4 w-4 text-blue-400" />
            {item.label}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              expanded && "rotate-180",
            )}
          />
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="ml-3 mt-1 space-y-0.5 border-l border-border pl-3">
                {item.dropdown.map((sub) => {
                  const active = pathname === sub.href
                  const SubIcon = itemIcons[sub.label]
                  return (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => { setExpanded(false); onNavigate() }}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                        active
                          ? "bg-accent text-foreground"
                          : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                      )}
                    >
                      {SubIcon && <SubIcon className="h-3.5 w-3.5 text-blue-400" />}
                      <div>
                        <div className="font-medium">{sub.label}</div>
                        {sub.description && (
                          <div className="text-xs text-muted-foreground">{sub.description}</div>
                        )}
                      </div>
                    </Link>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  const active = pathname === item.href
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={cn(
        "flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
        active ? "bg-muted text-foreground" : "text-foreground hover:bg-accent/50",
      )}
    >
      {item.label}
    </Link>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastScroll = useRef(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > NAVBAR_SCROLL_THRESHOLD)
      if (y > NAVBAR_SCROLL_THRESHOLD) {
        setHidden(y > lastScroll.current)
      } else {
        setHidden(false)
      }
      lastScroll.current = y
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  return (
    <motion.header
      animate={{ y: hidden ? -80 : 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={cn(
        "fixed top-0 z-50 w-full transition-shadow duration-300",
        scrolled ? "glass-strong shadow-2xl" : "bg-transparent",
      )}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <Link
          href="/"
          className="group flex items-center gap-2 text-base font-semibold tracking-tight text-foreground"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-500/30 transition-transform group-hover:scale-105">
            <Brain className="h-4 w-4 text-white" />
          </span>
          <span className="hidden sm:inline-block">
            {SITE_CONFIG.shortName}
            <span className="text-blue-400">.</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <DesktopNavItem key={item.label} item={item} />
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-xl p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border/60 lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <MobileNavItem
                  key={item.label}
                  item={item}
                  onNavigate={() => setMobileOpen(false)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
