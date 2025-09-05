'use client'

import * as React from 'react'
import { z } from 'zod'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Button } from '../../../../components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../../../components/ui/dialog'
import { Input } from '../../../../components/ui/input'
import { Label } from '../../../../components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select'
import { IconPlus } from '@tabler/icons-react'

const Schema = z.object({
  name: z.string().min(2, 'Ingresa un nombre'),
  type: z.enum(['INCOME', 'EXPENSE']),
})

type Values = z.infer<typeof Schema>

import { useCreateCategory } from '../../../../features/categories/hooks'

export function NewCategoryDialog({ onCreated }: { onCreated?: () => void }) {
  const [open, setOpen] = React.useState(false)

  const { submit, loading } = useCreateCategory(async () => {
    onCreated?.()
    setOpen(false)
  })

  const { control, register, handleSubmit, formState: { errors, isSubmitting, isValid }, reset } = useForm<Values>({
    resolver: zodResolver(Schema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      type: 'EXPENSE',
    },
  })

  async function onSubmit(values: Values) {
    const ok = await submit({ name: values.name.trim(), type: values.type })
    if (ok) {
      reset({ name: '', type: 'EXPENSE' })
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="whitespace-nowrap">
          <IconPlus className="mr-2 h-4 w-4" />
          Nueva categoría
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle>Crear categoría</DialogTitle>
          <DialogDescription>Define el tipo y el nombre de la categoría.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" noValidate>
          {/* Tipo */}
          <div className="grid gap-2 w-full">
            <Label>Tipo</Label>
            <Controller
              control={control}
              name="type"
              render={({ field }) => (
                <Select value={field.value} onValueChange={(v) => field.onChange(v as unknown)}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="INCOME">Ingreso</SelectItem>
                    <SelectItem value="EXPENSE">Gasto</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.type && <p className="text-sm text-red-500">{String(errors.type.message)}</p>}
          </div>

          {/* Nombre */}
          <div className="grid gap-2 w-full">
            <Label htmlFor="name">Nombre</Label>
            <Input id="name" placeholder="Ej: Netflix, Uber, Freelance" {...register('name')} />
            {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
          </div>

          <DialogFooter className="pt-1">
            <DialogClose asChild>
              <Button variant="outline" type="button" disabled={loading || isSubmitting}>Cancelar</Button>
            </DialogClose>
            <Button type="submit" disabled={loading || isSubmitting || !isValid}>
              {loading || isSubmitting ? 'Guardando…' : 'Guardar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
