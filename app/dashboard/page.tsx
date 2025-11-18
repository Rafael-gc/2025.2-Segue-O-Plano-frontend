"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { API_URL } from "@/lib/constants"
import { Users, Apple, TrendingUp, Activity } from "lucide-react"

interface DashboardStats {
  totalPacientes: number
  totalAlimentos: number
  totalPlanos: number
  totalAntropometrias: number
}

interface PesoTrendData {
  data: string
  peso: number
}

interface NutrientesData {
  name: string
  value: number
}

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"]

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalPacientes: 0,
    totalAlimentos: 0,
    totalPlanos: 0,
    totalAntropometrias: 0,
  })
  const [pesoTrend, setPesoTrend] = useState<PesoTrendData[]>([])
  const [nutrientesDistribuicao, setNutrientesDistribuicao] = useState<NutrientesData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true)

      // Fetch stats
      const [pacientesRes, alimentosRes, planosRes, antropRes] = await Promise.all([
        fetch(`${API_URL}/pacientes`),
        fetch(`${API_URL}/alimentos`),
        fetch(`${API_URL}/planos`),
        fetch(`${API_URL}/antropometrias`),
      ])

      const pacientes = await pacientesRes.json()
      const alimentos = await alimentosRes.json()
      const planos = await planosRes.json()
      const antropometrias = await antropRes.json()

      setStats({
        totalPacientes: Array.isArray(pacientes) ? pacientes.length : 0,
        totalAlimentos: Array.isArray(alimentos) ? alimentos.length : 0,
        totalPlanos: Array.isArray(planos) ? planos.length : 0,
        totalAntropometrias: Array.isArray(antropometrias) ? antropometrias.length : 0,
      })

      // Process data for peso trend
      if (Array.isArray(antropometrias) && antropometrias.length > 0) {
        const trend = antropometrias
          .filter((a: any) => a.peso_atual && a.data)
          .sort((a: any, b: any) => new Date(a.data).getTime() - new Date(b.data).getTime())
          .slice(-10)
          .map((a: any) => ({
            data: new Date(a.data).toLocaleDateString("pt-BR"),
            peso: a.peso_atual,
          }))
        setPesoTrend(trend)
      }

      // Process nutrientes distribution
      if (Array.isArray(alimentos) && alimentos.length > 0) {
        const totalKcal = alimentos.reduce((sum: number, a: any) => sum + (a.kcal || 0), 0)
        const totalProteinas = alimentos.reduce((sum: number, a: any) => sum + (a.proteinas || 0), 0)
        const totalCarbos = alimentos.reduce((sum: number, a: any) => sum + (a.carboidratos || 0), 0)
        const totalLipidios = alimentos.reduce((sum: number, a: any) => sum + (a.lipideos || 0), 0)

        setNutrientesDistribuicao([
          { name: "Proteínas (g)", value: Math.round(totalProteinas) },
          { name: "Carboidratos (g)", value: Math.round(totalCarbos) },
          { name: "Lipídios (g)", value: Math.round(totalLipidios) },
        ])
      }
    } catch (error) {
      console.error("Erro ao carregar dashboard:", error)
      toast({
        title: "Erro",
        description: "Não foi possível carregar os dados do dashboard",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return <div className="text-center py-12">Carregando dashboard...</div>
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-600 mt-1">Visão geral do seu sistema de gestão nutricional</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total de Pacientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-3xl font-bold">{stats.totalPacientes}</div>
              <Users className="w-10 h-10 text-blue-500 opacity-20" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Alimentos Cadastrados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-3xl font-bold">{stats.totalAlimentos}</div>
              <Apple className="w-10 h-10 text-green-500 opacity-20" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Planos Ativos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-3xl font-bold">{stats.totalPlanos}</div>
              <TrendingUp className="w-10 h-10 text-orange-500 opacity-20" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Medições Registradas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-3xl font-bold">{stats.totalAntropometrias}</div>
              <Activity className="w-10 h-10 text-purple-500 opacity-20" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Peso Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Tendência de Peso</CardTitle>
            <CardDescription>Últimas 10 medições registradas</CardDescription>
          </CardHeader>
          <CardContent>
            {pesoTrend.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={pesoTrend} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="data" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="peso" stroke="#3b82f6" strokeWidth={2} name="Peso (kg)" connectNulls />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-500">
                Sem dados de peso para exibir
              </div>
            )}
          </CardContent>
        </Card>

        {/* Nutrientes Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Distribuição de Nutrientes</CardTitle>
            <CardDescription>Média nos alimentos cadastrados</CardDescription>
          </CardHeader>
          <CardContent>
            {nutrientesDistribuicao.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={nutrientesDistribuicao}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {nutrientesDistribuicao.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-500">
                Sem dados de nutrientes para exibir
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Monthly Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Resumo de Atividades</CardTitle>
          <CardDescription>Atividades recentes do sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="font-semibold text-gray-900">Pacientes</h3>
              <p className="text-2xl font-bold text-blue-600">{stats.totalPacientes}</p>
              <p className="text-sm text-gray-600 mt-1">Pacientes cadastrados no sistema</p>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="font-semibold text-gray-900">Taxa de Compliance</h3>
              <p className="text-2xl font-bold text-green-600">
                {stats.totalPacientes > 0 ? Math.round((stats.totalPlanos / stats.totalPacientes) * 100) : 0}%
              </p>
              <p className="text-sm text-gray-600 mt-1">Pacientes com planos ativos</p>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="font-semibold text-gray-900">Acompanhamento</h3>
              <p className="text-2xl font-bold text-orange-600">{stats.totalAntropometrias}</p>
              <p className="text-sm text-gray-600 mt-1">Medições antropométricas realizadas</p>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="font-semibold text-gray-900">Banco de Dados</h3>
              <p className="text-2xl font-bold text-purple-600">{stats.totalAlimentos}</p>
              <p className="text-sm text-gray-600 mt-1">Alimentos cadastrados no sistema</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
