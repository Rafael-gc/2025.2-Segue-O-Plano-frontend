"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { API_URL } from "@/lib/constants"

interface Antropometria {
  id: number
  data: string
  peso_atual?: number
  peso_habitual?: number
  circunferencia_cintura?: number
  circunferencia_abdomen?: number
  circunferencia_quadril?: number
}

interface IMCData {
  data: string
  imc: number
  peso: number
}

export default function PacienteAnalyticsPage() {
  const params = useParams()
  const pacienteId = Number(params.id)
  const [imcData, setImcData] = useState<IMCData[]>([])
  const [circunferenciaData, setCircunferenciaData] = useState<any[]>([])
  const [paciente, setPaciente] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchAnalytics()
  }, [pacienteId])

  const calculateIMC = (peso: number, altura: number): number => {
    if (!altura || altura <= 0) return 0
    return Math.round((peso / (altura * altura)) * 100) / 100
  }

  const fetchAnalytics = async () => {
    try {
      setIsLoading(true)

      const [pacienteRes, antropRes] = await Promise.all([
        fetch(`${API_URL}/pacientes/${pacienteId}`),
        fetch(`${API_URL}/antropometrias/paciente/${pacienteId}`),
      ])

      if (!pacienteRes.ok || !antropRes.ok) throw new Error("Falha ao carregar dados")

      const pacienteData = await pacienteRes.json()
      const antropData = await antropRes.json()

      setPaciente(pacienteData)

      // Process IMC data
      if (Array.isArray(antropData) && pacienteData.altura) {
        const imcArray = antropData
          .filter((a: Antropometria) => a.peso_atual && a.data)
          .sort((a: Antropometria, b: Antropometria) => new Date(a.data).getTime() - new Date(b.data).getTime())
          .map((a: Antropometria) => ({
            data: new Date(a.data).toLocaleDateString("pt-BR"),
            imc: calculateIMC(a.peso_atual || 0, pacienteData.altura),
            peso: a.peso_atual,
          }))
        setImcData(imcArray)

        // Process circumference data
        const circArray = antropData
          .filter((a: Antropometria) => a.data)
          .sort((a: Antropometria, b: Antropometria) => new Date(a.data).getTime() - new Date(b.data).getTime())
          .map((a: Antropometria) => ({
            data: new Date(a.data).toLocaleDateString("pt-BR"),
            cintura: a.circunferencia_cintura || 0,
            abdomen: a.circunferencia_abdomen || 0,
            quadril: a.circunferencia_quadril || 0,
          }))
        setCircunferenciaData(circArray)
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível carregar os dados de analytics",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) return <div className="text-center py-12">Carregando analytics...</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href={`/pacientes/${pacienteId}`}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">Analytics - {paciente?.nome}</h1>
          <p className="text-gray-600">Análise detalhada de evolução</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* IMC Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Evolução do IMC</CardTitle>
            <CardDescription>Índice de Massa Corporal ao longo do tempo</CardDescription>
          </CardHeader>
          <CardContent>
            {imcData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={imcData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="data" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="imc" stroke="#8b5cf6" strokeWidth={2} name="IMC" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-500">Sem dados suficientes</div>
            )}
          </CardContent>
        </Card>

        {/* Peso Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Variação de Peso</CardTitle>
            <CardDescription>Peso ao longo do acompanhamento</CardDescription>
          </CardHeader>
          <CardContent>
            {imcData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={imcData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="data" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="peso" fill="#3b82f6" name="Peso (kg)" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-500">Sem dados suficientes</div>
            )}
          </CardContent>
        </Card>

        {/* Circumference Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Medidas Corporais</CardTitle>
            <CardDescription>Evolução das circunferências</CardDescription>
          </CardHeader>
          <CardContent>
            {circunferenciaData.length > 0 ? (
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={circunferenciaData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="data" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="cintura" stroke="#ef4444" strokeWidth={2} name="Cintura (cm)" />
                  <Line type="monotone" dataKey="abdomen" stroke="#f59e0b" strokeWidth={2} name="Abdômen (cm)" />
                  <Line type="monotone" dataKey="quadril" stroke="#10b981" strokeWidth={2} name="Quadril (cm)" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[350px] flex items-center justify-center text-gray-500">Sem dados suficientes</div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Summary Cards */}
      {imcData.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Peso Inicial</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{imcData[0]?.peso} kg</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Peso Atual</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{imcData[imcData.length - 1]?.peso} kg</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Variação</CardTitle>
            </CardHeader>
            <CardContent>
              <p
                className={`text-2xl font-bold ${
                  (imcData[imcData.length - 1]?.peso || 0) - (imcData[0]?.peso || 0) < 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {((imcData[imcData.length - 1]?.peso || 0) - (imcData[0]?.peso || 0)).toFixed(1)} kg
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
