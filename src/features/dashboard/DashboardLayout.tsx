import type { ReactNode } from "react";
import { Sidebar } from "../../layouts/Sidebar";
import { Topbar } from "../../layouts/Topbar";



type DashboardLayoutProps = {
    children: ReactNode
}


export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 md:flex">
    <div className="sticky top-0 hidden h-screen shrink-0 md:block">
      <Sidebar />
      </div>
    <div className="min-w-0 flex-1">
     <Topbar/>
      <main className="min-w-0 p-4 sm:p-6">
        {children}
      </main>
      </div>
    </div>
  )
}