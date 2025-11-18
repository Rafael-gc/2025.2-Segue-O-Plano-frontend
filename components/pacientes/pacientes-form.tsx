"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { API_URL } from "@/lib/constants"

interface PacientesFormProps {
  onSuccess?: () => void
}

export function PacientesForm({ onSuccess }: PacientesFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    data_nascimento: "",
    sexo: "",
    altura: "",
    gestante: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch(`${API_URL}/pacientes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: formData.nome,
          email: formData.email || undefined,
          telefone: formData.telefone || undefined,
          data_nascimento: formData.data_nascimento || undefined,
          sexo: formData.sexo || undefined,
          altura: formData.altura ? Number.parseFloat(formData.altura) : undefined,
          gestante: formData.gestante || undefined,
        }),
      })

      if (!response.ok) throw new Error("Falha ao criar paciente")

      toast({
        title: "Sucesso",
        description: "Paciente criado com sucesso",
      })
      onSuccess?.()
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível criar o paciente",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="nome">Nome *</Label>
        <Input id="nome" name="nome" value={formData.nome} onChange={handleChange} required placeholder="João Silva" />
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="joao@example.com"
        />
      </div>

      <div>
        <Label htmlFor="telefone">Telefone</Label>
        <Input
          id="telefone"
          name="telefone"
          value={formData.telefone}
          onChange={handleChange}
          placeholder="(11) 99999-9999"
        />
      </div>

      <div>
        <Label htmlFor="data_nascimento">Data de Nascimento</Label>
        <Input
          id="data_nascimento"
          name="data_nascimento"
          type="date"
          value={formData.data_nascimento}
          onChange={handleChange}
        />
      </div>

      <div>
        <Label htmlFor="sexo">Sexo</Label>
        <Select value={formData.sexo} onValueChange={(value) => handleSelectChange("sexo", value)}>
          <SelectTrigger id="sexo">
            <SelectValue placeholder="Selecione o sexo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="M">Masculino</SelectItem>
            <SelectItem value="F">Feminino</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="altura">Altura (m)</Label>
        <Input
          id="altura"
          name="altura"
          type="number"
          step="0.01"
          value={formData.altura}
          onChange={handleChange}
          placeholder="1.75"
        />
      </div>

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Criando..." : "Criar Paciente"}
      </Button>
    </form>
  )
}
