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
import { Plus, Trash2, Eye } from "lucide-react"
import Link from "next/link"
import { PacientesForm } from "@/components/pacientes/pacientes-form"
import { API_URL } from "@/lib/constants"

interface Paciente {
  id: number
  nome: string
  email?: string
  telefone?: string
  data_nascimento?: string
  sexo?: string
  altura?: number
  created_at: string
}

export default function PacientesPage() {
  const [pacientes, setPacientes] = useState<Paciente[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isOpen, setIsOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchPacientes()
  }, [])

  const fetchPacientes = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`${API_URL}/pacientes`)
      if (!response.ok) throw new Error("Falha ao carregar pacientes")
      const data = await response.json()
      setPacientes(data)
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível carregar os pacientes",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm("Tem certeza que deseja deletar este paciente?")) return

    try {
      const response = await fetch(`${API_URL}/pacientes/${id}`, {
        method: "DELETE",
      })
      if (!response.ok) throw new Error("Falha ao deletar paciente")
      setPacientes(pacientes.filter((p) => p.id !== id))
      toast({
        title: "Sucesso",
        description: "Paciente deletado com sucesso",
      })
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível deletar o paciente",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Pacientes</h1>
          <p className="text-gray-600 mt-1">Gerencie seus pacientes</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Novo Paciente
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Criar Novo Paciente</DialogTitle>
              <DialogDescription>Adicione um novo paciente ao sistema</DialogDescription>
            </DialogHeader>
            <PacientesForm
              onSuccess={() => {
                setIsOpen(false)
                fetchPacientes()
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Pacientes</CardTitle>
          <CardDescription>{pacientes.length} pacientes cadastrados</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">Carregando...</div>
          ) : pacientes.length === 0 ? (
            <div className="text-center py-8 text-gray-500">Nenhum paciente cadastrado</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Telefone</TableHead>
                    <TableHead>Sexo</TableHead>
                    <TableHead>Altura</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pacientes.map((paciente) => (
                    <TableRow key={paciente.id}>
                      <TableCell className="font-medium">{paciente.nome}</TableCell>
                      <TableCell>{paciente.email || "-"}</TableCell>
                      <TableCell>{paciente.telefone || "-"}</TableCell>
                      <TableCell>{paciente.sexo || "-"}</TableCell>
                      <TableCell>{paciente.altura ? `${paciente.altura}m` : "-"}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Link href={`/pacientes/${paciente.id}`}>
                            <Button variant="ghost" size="sm" className="gap-1">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </Link>
                          <Button variant="ghost" size="sm" className="gap-1" onClick={() => handleDelete(paciente.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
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
