"use client"

import { usePathname } from "next/navigation"
import { Separator } from "../components/ui/separator"
import { SidebarTrigger } from "../components/ui/sidebar"

const TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/categories": "Categorías",
  "/balance": "Balance",
}

function autoTitle(pathname: string) {
  if (TITLES[pathname]) return TITLES[pathname]

  const seg = pathname.split("?")[0].split("#")[0].split("/").filter(Boolean)[0]
  if (!seg) return "Inicio"
  return seg.charAt(0).toUpperCase() + seg.slice(1)
}

export function SiteHeader({ title }: { title?: string }) {
  const pathname = usePathname()
  const resolvedTitle = title ?? autoTitle(pathname)

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-base font-medium">{resolvedTitle}</h1>
      </div>
    </header>
  )
}