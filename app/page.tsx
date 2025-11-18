"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Apple, TrendingUp, Utensils } from "lucide-react"

export default function HomePage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if backend is accessible
    setIsLoading(false)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Segue o Plano</h1>
          <p className="text-xl text-gray-600 mb-8">Sistema de Gestão de Pacientes Nutricionais</p>
          <Link href="/pacientes">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
              Começar
            </Button>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Users className="w-8 h-8 text-blue-600 mb-2" />
              <CardTitle>Pacientes</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Gerencie seus pacientes e suas informações pessoais</CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Utensils className="w-8 h-8 text-green-600 mb-2" />
              <CardTitle>Planos Nutricionais</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Crie e gerencie planos alimentares personalizados</CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Apple className="w-8 h-8 text-red-600 mb-2" />
              <CardTitle>Alimentos</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Mantenha seu banco de dados de alimentos e nutrientes</CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <TrendingUp className="w-8 h-8 text-purple-600 mb-2" />
              <CardTitle>Antropometria</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Acompanhe as medidas e evolução dos pacientes</CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
