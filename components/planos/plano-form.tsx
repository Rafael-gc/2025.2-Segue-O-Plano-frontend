"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { API_URL } from "@/lib/constants"

interface PlanoFormProps {
  pacienteId: number
  onSuccess?: () => void
}

export function PlanoForm({ pacienteId, onSuccess }: PlanoFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    data_inicio: "",
    data_fim: "",
    objetivo: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch(`${API_URL}/planos/paciente/${pacienteId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data_inicio: formData.data_inicio || undefined,
          data_fim: formData.data_fim || undefined,
          objetivo: formData.objetivo || undefined,
        }),
      })

      if (!response.ok) throw new Error("Falha ao criar plano")

      toast({
        title: "Sucesso",
        description: "Plano criado com sucesso",
      })
      onSuccess?.()
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível criar o plano",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="objetivo">Objetivo</Label>
        <Textarea
          id="objetivo"
          name="objetivo"
          value={formData.objetivo}
          onChange={handleChange}
          placeholder="ex: Perder peso, ganhar massa muscular"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label htmlFor="data_inicio">Data de Início</Label>
          <Input id="data_inicio" name="data_inicio" type="date" value={formData.data_inicio} onChange={handleChange} />
        </div>
        <div>
          <Label htmlFor="data_fim">Data de Fim</Label>
          <Input id="data_fim" name="data_fim" type="date" value={formData.data_fim} onChange={handleChange} />
        </div>
      </div>

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Criando..." : "Criar Plano"}
      </Button>
    </form>
  )
}
