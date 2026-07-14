import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  House, Users, FolderOpen, GitPullRequest, ClipboardText, Flag,
  Calendar, ChartLineUp, FileText, Bell, Files, Gear, Sun, Moon, MagnifyingGlass, Megaphone, UserCircle, List, X
} from "@phosphor-icons/react";
import { useTheme } from "@/lib/theme";
import { LOGO_URL } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const NAV = [
  { to: "/", label: "Dashboard", icon: House, end: true },
  { to: "/teams", label: "Teams", icon: Users },
  { to: "/projects", label: "Projects", icon: FolderOpen },
  { to: "/issues", label: "Issues", icon: GitPullRequest },
  { to: "/milestones", label: "Milestones", icon: Flag },
  { to: "/calendar", label: "Calendar", icon: Calendar },
  { to: "/analytics", label: "Analytics", icon: ChartLineUp },
  { to: "/reports", label: "Reports", icon: FileText },
  { to: "/announcements", label: "Announcements", icon: Megaphone },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/settings", label: "Settings", icon: Gear },
];

const SHOW_TWEAKS = false;

export default function Layout({ children }) {
  const { theme, toggle } = useTheme();
  
  const [logoWidth, setLogoWidth] = useState(177);
  const [logoMaxHeight, setLogoMaxHeight] = useState(215);
  const [logoPaddingX, setLogoPaddingX] = useState(20);
  const [logoPaddingY, setLogoPaddingY] = useState(0);
  const [logoMarginX, setLogoMarginX] = useState(0);
  const [logoMarginY, setLogoMarginY] = useState(-62);
  const [logoOffsetX, setLogoOffsetX] = useState(0);
  const [logoOffsetY, setLogoOffsetY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background text-foreground" data-testid="app-shell">
      
      {/* Mobile Topbar */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-border bg-background sticky top-0 z-40">
        <img src="/Capstonic logo 1.png" alt="Capstonic Logo" className="h-8 object-contain" style={{ filter: 'brightness(1.2)' }} />
        <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(true)}>
          <List size={24} />
        </Button>
      </div>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
      )}

      <aside className={`w-[260px] shrink-0 flex-col border-r border-border bg-background h-[100dvh]
        ${mobileMenuOpen ? "fixed inset-y-0 left-0 z-50 flex shadow-2xl" : "hidden lg:flex lg:sticky lg:top-0"}
      `}>
        {mobileMenuOpen && (
          <Button variant="ghost" size="icon" className="absolute top-2 right-2 lg:hidden z-50 hover:bg-white/10" onClick={() => setMobileMenuOpen(false)}>
            <X size={20} />
          </Button>
        )}
        <div 
          className="flex items-center justify-center relative pointer-events-none"
          style={{ 
            padding: `${logoPaddingY}px ${logoPaddingX}px`,
            margin: `${logoMarginY}px ${logoMarginX}px`,
            transform: `translate(${logoOffsetX}px, ${logoOffsetY}px)`
          }}
        >
          <img 
            src="/Capstonic logo 1.png" 
            alt="Capstonic Logo" 
            className="h-auto object-contain max-w-none"
            style={{
              width: `${logoWidth}%`,
              maxHeight: `${logoMaxHeight}px`
            }}
          />
        </div>
        <div className="px-3 pb-2">
          <div className="stripe-bar h-[3px] w-full opacity-40" />
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileMenuOpen(false)}
              data-testid={`nav-${label.toLowerCase()}`}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors
                 ${isActive
                   ? "bg-primary/10 text-foreground border border-primary/30"
                   : "text-muted-foreground hover:text-foreground hover:bg-accent border border-transparent"}`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={18} weight={isActive ? "fill" : "regular"}
                        className={isActive ? "text-primary" : ""} />
                  <span>{label}</span>
                  {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary brand-dot" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-border p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center text-primary font-mono text-xs">CL</div>
            <div className="text-xs">
              <div className="font-medium leading-none">Capstone Lead</div>
              <div className="text-muted-foreground text-[10px] mt-0.5 font-mono">admin@capstonic.io</div>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <UserCircle size={18}/>
          </Button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 flex flex-col">

        <div className="flex-1 min-h-0">{children}</div>
      </main>
      {SHOW_TWEAKS && (
        <div className="fixed bottom-4 right-4 bg-card border border-border p-4 rounded-lg shadow-xl z-50 w-80 flex flex-col gap-3">
          <h3 className="font-bold border-b border-border pb-2 text-sm">Logo Tweaks</h3>
          
          <div className="flex flex-col gap-1">
            <label className="text-xs flex justify-between text-muted-foreground"><span>Width (%)</span><span>{logoWidth}%</span></label>
            <input type="range" min="10" max="800" value={logoWidth} onChange={e => setLogoWidth(Number(e.target.value))} />
          </div>
          
          <div className="flex flex-col gap-1">
            <label className="text-xs flex justify-between text-muted-foreground"><span>Max Height (px)</span><span>{logoMaxHeight}px</span></label>
            <input type="range" min="10" max="600" value={logoMaxHeight} onChange={e => setLogoMaxHeight(Number(e.target.value))} />
          </div>
          
          <div className="flex flex-col gap-1">
            <label className="text-xs flex justify-between text-muted-foreground"><span>Padding X (px)</span><span>{logoPaddingX}px</span></label>
            <input type="range" min="0" max="100" value={logoPaddingX} onChange={e => setLogoPaddingX(Number(e.target.value))} />
          </div>
          
          <div className="flex flex-col gap-1">
            <label className="text-xs flex justify-between text-muted-foreground"><span>Padding Y (px)</span><span>{logoPaddingY}px</span></label>
            <input type="range" min="0" max="100" value={logoPaddingY} onChange={e => setLogoPaddingY(Number(e.target.value))} />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs flex justify-between text-muted-foreground"><span>Margin X (px)</span><span>{logoMarginX}px</span></label>
            <input type="range" min="-100" max="100" value={logoMarginX} onChange={e => setLogoMarginX(Number(e.target.value))} />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs flex justify-between text-muted-foreground"><span>Margin Y (px)</span><span>{logoMarginY}px</span></label>
            <input type="range" min="-100" max="100" value={logoMarginY} onChange={e => setLogoMarginY(Number(e.target.value))} />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs flex justify-between text-muted-foreground"><span>Offset X (px)</span><span>{logoOffsetX}px</span></label>
            <input type="range" min="-100" max="100" value={logoOffsetX} onChange={e => setLogoOffsetX(Number(e.target.value))} />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs flex justify-between text-muted-foreground"><span>Offset Y (px)</span><span>{logoOffsetY}px</span></label>
            <input type="range" min="-100" max="100" value={logoOffsetY} onChange={e => setLogoOffsetY(Number(e.target.value))} />
          </div>
        </div>
      )}
    </div>
  );
}
