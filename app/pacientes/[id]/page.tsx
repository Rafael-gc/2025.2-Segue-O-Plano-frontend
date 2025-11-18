"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { PacienteInfoForm } from "@/components/pacientes/paciente-info-form"
import { AntropometriaList } from "@/components/antropometrias/antropometria-list"
import { PlanosList } from "@/components/planos/planos-list"
import { API_URL } from "@/lib/constants"

interface Paciente {
  id: number
  nome: string
  email?: string
  telefone?: string
  data_nascimento?: string
  sexo?: string
  gestante?: boolean
  altura?: number
  created_at: string
}

export default function PacienteDetailPage() {
  const params = useParams()
  const pacienteId = Number(params.id)
  const [paciente, setPaciente] = useState<Paciente | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchPaciente()
  }, [pacienteId])

  const fetchPaciente = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`${API_URL}/pacientes/${pacienteId}`)
      if (!response.ok) throw new Error("Falha ao carregar paciente")
      const data = await response.json()
      setPaciente(data)
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível carregar os dados do paciente",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) return <div className="text-center py-8">Carregando...</div>
  if (!paciente) return <div className="text-center py-8">Paciente não encontrado</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/pacientes">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold">{paciente.nome}</h1>
          <p className="text-gray-600">Criado em {new Date(paciente.created_at).toLocaleDateString("pt-BR")}</p>
        </div>
      </div>

      <Tabs defaultValue="info" className="w-full">
        <TabsList>
          <TabsTrigger value="info">Informações</TabsTrigger>
          <TabsTrigger value="planos">Planos Nutricionais</TabsTrigger>
          <TabsTrigger value="antropometria">Antropometria</TabsTrigger>
        </TabsList>

        <TabsContent value="info">
          <Card>
            <CardHeader>
              <CardTitle>Informações do Paciente</CardTitle>
              <CardDescription>Edite as informações pessoais</CardDescription>
            </CardHeader>
            <CardContent>
              <PacienteInfoForm paciente={paciente} onUpdate={() => fetchPaciente()} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="planos">
          <PlanosList pacienteId={pacienteId} />
        </TabsContent>

        <TabsContent value="antropometria">
          <AntropometriaList pacienteId={pacienteId} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
