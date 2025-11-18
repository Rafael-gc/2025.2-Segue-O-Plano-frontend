"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Users, Apple, BarChart3 } from "lucide-react"

export function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">N</span>
            </div>
            <span className="font-bold text-lg hidden sm:inline">Segue o Plano</span>
          </Link>

          <div className="hidden md:flex gap-1">
            <Link href="/dashboard">
              <Button variant="ghost" className="gap-2">
                <BarChart3 className="w-4 h-4" />
                Dashboard
              </Button>
            </Link>
            <Link href="/pacientes">
              <Button variant="ghost" className="gap-2">
                <Users className="w-4 h-4" />
                Pacientes
              </Button>
            </Link>
            <Link href="/alimentos">
              <Button variant="ghost" className="gap-2">
                <Apple className="w-4 h-4" />
                Alimentos
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
