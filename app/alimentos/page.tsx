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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useToast } from "@/hooks/use-toast"
import { Plus, Trash2 } from "lucide-react"
import { AlimentoForm } from "@/components/alimentos/alimento-form"
import { API_URL } from "@/lib/constants"

interface Alimento {
  id: number
  nome: string
  descricao?: string
  kcal?: number
  proteinas?: number
  carboidratos?: number
  lipideos?: number
}

export default function AlimentosPage() {
  const [alimentos, setAlimentos] = useState<Alimento[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isOpen, setIsOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchAlimentos()
  }, [])

  const fetchAlimentos = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`${API_URL}/alimentos`)
      if (!response.ok) throw new Error("Falha ao carregar alimentos")
      const data = await response.json()
      setAlimentos(data)
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível carregar os alimentos",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm("Tem certeza que deseja deletar este alimento?")) return

    try {
      const response = await fetch(`${API_URL}/alimentos/${id}`, {
        method: "DELETE",
      })
      if (!response.ok) throw new Error("Falha ao deletar alimento")
      setAlimentos(alimentos.filter((a) => a.id !== id))
      toast({
        title: "Sucesso",
        description: "Alimento deletado com sucesso",
      })
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível deletar o alimento",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Alimentos</h1>
          <p className="text-gray-600 mt-1">Gerencie seu banco de dados de alimentos</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Novo Alimento
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Criar Novo Alimento</DialogTitle>
              <DialogDescription>Adicione um novo alimento ao sistema</DialogDescription>
            </DialogHeader>
            <AlimentoForm
              onSuccess={() => {
                setIsOpen(false)
                fetchAlimentos()
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Banco de Dados de Alimentos</CardTitle>
          <CardDescription>{alimentos.length} alimentos cadastrados</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">Carregando...</div>
          ) : alimentos.length === 0 ? (
            <div className="text-center py-8 text-gray-500">Nenhum alimento cadastrado</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Descrição</TableHead>
                    <TableHead>kcal</TableHead>
                    <TableHead>Proteínas (g)</TableHead>
                    <TableHead>Carbos (g)</TableHead>
                    <TableHead>Lipídios (g)</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {alimentos.map((alimento) => (
                    <TableRow key={alimento.id}>
                      <TableCell className="font-medium">{alimento.nome}</TableCell>
                      <TableCell className="text-sm">{alimento.descricao || "-"}</TableCell>
                      <TableCell>{alimento.kcal || "-"}</TableCell>
                      <TableCell>{alimento.proteinas || "-"}</TableCell>
                      <TableCell>{alimento.carboidratos || "-"}</TableCell>
                      <TableCell>{alimento.lipideos || "-"}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(alimento.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
