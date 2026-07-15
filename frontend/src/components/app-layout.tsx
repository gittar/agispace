import { NavLink, Outlet } from "react-router-dom"
import { CalendarDays } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import { aktuellerNutzer } from "@/lib/mock-data"
import { SkylineBackground } from "@/components/skyline-background"

const navLinks = [
  { to: "/", label: "Räume finden", end: true },
  { to: "/meine-buchungen", label: "Meine Buchungen", end: false },
]

export function AppLayout() {
  return (
    <div className="relative flex min-h-svh flex-col bg-background">
      <SkylineBackground />
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-6 px-4">
          <NavLink to="/" className="flex items-center gap-2 font-semibold">
            <CalendarDays className="size-5 text-primary" />
            <span className="text-lg">Calvin</span>
          </NavLink>

          <nav className="flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <span className="hidden text-sm text-muted-foreground sm:inline">
              {aktuellerNutzer.name}
            </span>
            <Avatar className="size-8">
              <AvatarFallback className="text-xs">
                {aktuellerNutzer.initialen}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
