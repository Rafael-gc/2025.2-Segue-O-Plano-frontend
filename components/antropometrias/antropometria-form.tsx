"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { API_URL } from "@/lib/constants"

interface AntropometriaFormProps {
  pacienteId: number
  onSuccess?: () => void
}

export function AntropometriaForm({ pacienteId, onSuccess }: AntropometriaFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    data: "",
    peso_atual: "",
    peso_habitual: "",
    dobra_triceps: "",
    dobra_biceps: "",
    dobra_subescapular: "",
    dobra_suprailiaca: "",
    circunferencia_braco: "",
    circunferencia_cintura: "",
    circunferencia_abdomen: "",
    circunferencia_quadril: "",
    circunferencia_panturrilha: "",
    observacoes: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch(`${API_URL}/antropometrias/paciente/${pacienteId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: formData.data || undefined,
          peso_atual: formData.peso_atual ? Number.parseFloat(formData.peso_atual) : undefined,
          peso_habitual: formData.peso_habitual ? Number.parseFloat(formData.peso_habitual) : undefined,
          dobra_triceps: formData.dobra_triceps ? Number.parseFloat(formData.dobra_triceps) : undefined,
          dobra_biceps: formData.dobra_biceps ? Number.parseFloat(formData.dobra_biceps) : undefined,
          dobra_subescapular: formData.dobra_subescapular ? Number.parseFloat(formData.dobra_subescapular) : undefined,
          dobra_suprailiaca: formData.dobra_suprailiaca ? Number.parseFloat(formData.dobra_suprailiaca) : undefined,
          circunferencia_braco: formData.circunferencia_braco
            ? Number.parseFloat(formData.circunferencia_braco)
            : undefined,
          circunferencia_cintura: formData.circunferencia_cintura
            ? Number.parseFloat(formData.circunferencia_cintura)
            : undefined,
          circunferencia_abdomen: formData.circunferencia_abdomen
            ? Number.parseFloat(formData.circunferencia_abdomen)
            : undefined,
          circunferencia_quadril: formData.circunferencia_quadril
            ? Number.parseFloat(formData.circunferencia_quadril)
            : undefined,
          circunferencia_panturrilha: formData.circunferencia_panturrilha
            ? Number.parseFloat(formData.circunferencia_panturrilha)
            : undefined,
          observacoes: formData.observacoes || undefined,
        }),
      })

      if (!response.ok) throw new Error("Falha ao criar registro")

      toast({
        title: "Sucesso",
        description: "Medição registrada com sucesso",
      })
      onSuccess?.()
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível registrar a medição",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="data">Data</Label>
          <Input id="data" name="data" type="date" value={formData.data} onChange={handleChange} />
        </div>
        <div>
          <Label htmlFor="peso_atual">Peso Atual (kg)</Label>
          <Input
            id="peso_atual"
            name="peso_atual"
            type="number"
            step="0.1"
            value={formData.peso_atual}
            onChange={handleChange}
            placeholder="75.5"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="peso_habitual">Peso Habitual (kg)</Label>
          <Input
            id="peso_habitual"
            name="peso_habitual"
            type="number"
            step="0.1"
            value={formData.peso_habitual}
            onChange={handleChange}
          />
        </div>
      </div>

      <fieldset className="border-t pt-4">
        <legend className="text-sm font-semibold mb-3">Dobras Cutâneas (mm)</legend>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="dobra_triceps">Tríceps</Label>
            <Input
              id="dobra_triceps"
              name="dobra_triceps"
              type="number"
              step="0.1"
              value={formData.dobra_triceps}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label htmlFor="dobra_biceps">Bíceps</Label>
            <Input
              id="dobra_biceps"
              name="dobra_biceps"
              type="number"
              step="0.1"
              value={formData.dobra_biceps}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label htmlFor="dobra_subescapular">Subescapular</Label>
            <Input
              id="dobra_subescapular"
              name="dobra_subescapular"
              type="number"
              step="0.1"
              value={formData.dobra_subescapular}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label htmlFor="dobra_suprailiaca">Suprailíaca</Label>
            <Input
              id="dobra_suprailiaca"
              name="dobra_suprailiaca"
              type="number"
              step="0.1"
              value={formData.dobra_suprailiaca}
              onChange={handleChange}
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="border-t pt-4">
        <legend className="text-sm font-semibold mb-3">Circunferências (cm)</legend>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="circunferencia_braco">Braço</Label>
            <Input
              id="circunferencia_braco"
              name="circunferencia_braco"
              type="number"
              step="0.1"
              value={formData.circunferencia_braco}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label htmlFor="circunferencia_cintura">Cintura</Label>
            <Input
              id="circunferencia_cintura"
              name="circunferencia_cintura"
              type="number"
              step="0.1"
              value={formData.circunferencia_cintura}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label htmlFor="circunferencia_abdomen">Abdômen</Label>
            <Input
              id="circunferencia_abdomen"
              name="circunferencia_abdomen"
              type="number"
              step="0.1"
              value={formData.circunferencia_abdomen}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label htmlFor="circunferencia_quadril">Quadril</Label>
            <Input
              id="circunferencia_quadril"
              name="circunferencia_quadril"
              type="number"
              step="0.1"
              value={formData.circunferencia_quadril}
              onChange={handleChange}
            />
          </div>
          <div>
            <Label htmlFor="circunferencia_panturrilha">Panturrilha</Label>
            <Input
              id="circunferencia_panturrilha"
              name="circunferencia_panturrilha"
              type="number"
              step="0.1"
              value={formData.circunferencia_panturrilha}
              onChange={handleChange}
            />
          </div>
        </div>
      </fieldset>

      <div>
        <Label htmlFor="observacoes">Observações</Label>
        <Textarea
          id="observacoes"
          name="observacoes"
          value={formData.observacoes}
          onChange={handleChange}
          placeholder="Notas adicionais sobre a medição"
        />
      </div>

      <Button type="submit" disabled={isLoading} className="w-full">
        {isLoading ? "Salvando..." : "Registrar Medição"}
      </Button>
    </form>
  )
}
