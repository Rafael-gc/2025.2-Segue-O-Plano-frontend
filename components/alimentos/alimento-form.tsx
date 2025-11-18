"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { API_URL } from "@/lib/constants"

interface AlimentoFormProps {
  onSuccess?: () => void
}

export function AlimentoForm({ onSuccess }: AlimentoFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    nome: "",
    descricao: "",
    kcal: "",
    proteinas: "",
    carboidratos: "",
    lipideos: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch(`${API_URL}/alimentos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: formData.nome,
          descricao: formData.descricao || undefined,
          kcal: formData.kcal ? Number.parseFloat(formData.kcal) : undefined,
          proteinas: formData.proteinas ? Number.parseFloat(formData.proteinas) : undefined,
          carboidratos: formData.carboidratos ? Number.parseFloat(formData.carboidratos) : undefined,
          lipideos: formData.lipideos ? Number.parseFloat(formData.lipideos) : undefined,
        }),
      })

      if (!response.ok) throw new Error("Falha ao criar alimento")

      toast({
        title: "Sucesso",
        description: "Alimento criado com sucesso",
      })
      onSuccess?.()
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível criar o alimento",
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
        <Input
          id="nome"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          required
          placeholder="ex: Frango grelhado"
        />
      </div>

      <div>
        <Label htmlFor="descricao">Descrição</Label>
        <Textarea
          id="descricao"
          name="descricao"
          value={formData.descricao}
          onChange={handleChange}
          placeholder="Descrição do alimento"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label htmlFor="kcal">Kcal (por 100g)</Label>
          <Input
            id="kcal"
            name="kcal"
            type="number"
            step="0.1"
            value={formData.kcal}
            onChange={handleChange}
            placeholder="165"
          />
        </div>
        <div>
          <Label htmlFor="proteinas">Proteínas (g)</Label>
          <Input
            id="proteinas"
            name="proteinas"
            type="number"
            step="0.1"
            value={formData.proteinas}
            onChange={handleChange}
            placeholder="31"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label htmlFor="carboidratos">Carboidratos (g)</Label>
          <Input
            id="carboidratos"
            name="carboidratos"
            type="number"
            step="0.1"
            value={formData.carboidratos}
            onChange={handleChange}
            placeholder="0"
          />
        </div>
        <div>
          <Label htmlFor="lipideos">Lipídios (g)</Label>
          <Input
            id="lipideos"
            name="lipideos"
            type="number"
            step="0.1"
            value={formData.lipideos}
            onChange={handleChange}
            placeholder="3.6"
          />
        </div>
      </div>

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Criando..." : "Criar Alimento"}
      </Button>
    </form>
  )
}
