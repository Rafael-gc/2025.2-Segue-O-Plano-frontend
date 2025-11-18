"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { Plus, Trash2, Eye } from "lucide-react"
import { PlanoForm } from "./plano-form"
import { API_URL } from "@/lib/constants"
import Link from "next/link"

interface Plano {
  id: number
  paciente_id: number
  data_inicio?: string
  data_fim?: string
  objetivo?: string
}

interface PlanosListProps {
  pacienteId: number
}

export function PlanosList({ pacienteId }: PlanosListProps) {
  const [planos, setPlanos] = useState<Plano[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isOpen, setIsOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchPlanos()
  }, [pacienteId])

  const fetchPlanos = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`${API_URL}/planos/paciente/${pacienteId}`)
      if (!response.ok) throw new Error("Falha ao carregar planos")
      const data = await response.json()
      setPlanos(data)
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível carregar os planos",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm("Tem certeza que deseja deletar este plano?")) return

    try {
      const response = await fetch(`${API_URL}/planos/${id}`, {
        method: "DELETE",
      })
      if (!response.ok) throw new Error("Falha ao deletar plano")
      setPlanos(planos.filter((p) => p.id !== id))
      toast({
        title: "Sucesso",
        description: "Plano deletado com sucesso",
      })
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível deletar o plano",
        variant: "destructive",
      })
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Planos Nutricionais</CardTitle>
          <CardDescription>{planos.length} planos cadastrados</CardDescription>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2">
              <Plus className="w-4 h-4" />
              Novo Plano
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Criar Novo Plano</DialogTitle>
              <DialogDescription>Adicione um novo plano nutricional</DialogDescription>
            </DialogHeader>
            <PlanoForm
              pacienteId={pacienteId}
              onSuccess={() => {
                setIsOpen(false)
                fetchPlanos()
              }}
            />
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-center py-8">Carregando...</div>
        ) : planos.length === 0 ? (
          <div className="text-center py-8 text-gray-500">Nenhum plano cadastrado</div>
        ) : (
          <div className="space-y-3">
            {planos.map((plano) => (
              <div key={plano.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div>
                  <p className="font-medium">{plano.objetivo || "Sem objetivo"}</p>
                  <p className="text-sm text-gray-600">
                    {plano.data_inicio
                      ? `Início: ${new Date(plano.data_inicio).toLocaleDateString("pt-BR")}`
                      : "Sem data de início"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href={`/pacientes/${pacienteId}/planos/${plano.id}`}>
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(plano.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
