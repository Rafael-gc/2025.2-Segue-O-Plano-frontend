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
import { Plus, Trash2 } from "lucide-react"
import { AntropometriaForm } from "./antropometria-form"
import { API_URL } from "@/lib/constants"

interface Antropometria {
  id: number
  paciente_id: number
  data?: string
  peso_atual?: number
  peso_habitual?: number
}

interface AntropometriaListProps {
  pacienteId: number
}

export function AntropometriaList({ pacienteId }: AntropometriaListProps) {
  const [antropometrias, setAntropometrias] = useState<Antropometria[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isOpen, setIsOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchAntropometrias()
  }, [pacienteId])

  const fetchAntropometrias = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`${API_URL}/antropometrias/paciente/${pacienteId}`)
      if (!response.ok) throw new Error("Falha ao carregar antropometrias")
      const data = await response.json()
      setAntropometrias(data)
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível carregar os dados",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm("Tem certeza que deseja deletar este registro?")) return

    try {
      const response = await fetch(`${API_URL}/antropometrias/${id}`, {
        method: "DELETE",
      })
      if (!response.ok) throw new Error("Falha ao deletar")
      setAntropometrias(antropometrias.filter((a) => a.id !== id))
      toast({
        title: "Sucesso",
        description: "Registro deletado com sucesso",
      })
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível deletar o registro",
        variant: "destructive",
      })
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Medições Antropométricas</CardTitle>
          <CardDescription>{antropometrias.length} registros</CardDescription>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2">
              <Plus className="w-4 h-4" />
              Nova Medição
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-screen overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Registrar Medição Antropométrica</DialogTitle>
              <DialogDescription>Adicione novas medições do paciente</DialogDescription>
            </DialogHeader>
            <AntropometriaForm
              pacienteId={pacienteId}
              onSuccess={() => {
                setIsOpen(false)
                fetchAntropometrias()
              }}
            />
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-center py-8">Carregando...</div>
        ) : antropometrias.length === 0 ? (
          <div className="text-center py-8 text-gray-500">Nenhuma medição registrada</div>
        ) : (
          <div className="space-y-3">
            {antropometrias.map((a) => (
              <div key={a.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div>
                  <p className="font-medium">{a.data ? new Date(a.data).toLocaleDateString("pt-BR") : "Sem data"}</p>
                  <p className="text-sm text-gray-600">
                    Peso: {a.peso_atual ? `${a.peso_atual}kg` : "-"} | Habitual:{" "}
                    {a.peso_habitual ? `${a.peso_habitual}kg` : "-"}
                  </p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(a.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
