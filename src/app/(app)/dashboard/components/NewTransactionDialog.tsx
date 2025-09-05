'use client';

import * as React from 'react';
import { z } from 'zod';
import { useForm, Controller, ControllerRenderProps } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '../../../../components/ui/button';
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger,
} from '../../../../components/ui/dialog';
import { Input } from '../../../../components/ui/input';
import { Label } from '../../../../components/ui/label';
import { Textarea } from '../../../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../../components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '../../../../components/ui/popover';
import { Calendar } from '../../../../components/ui/calendar';

import { useCategories } from '../../../../features/categories/hooks';
import { useCreateTransaction } from '../../../../features/transactions/hooks';
import type { CategoryMinimal } from '../../../../utils/interface/Categories';
import { IconPlus } from '@tabler/icons-react';
import { ChevronDownIcon } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import toast from 'react-hot-toast';

const Schema = z.object({
  categoryId: z.string().min(1, 'Selecciona una categoría'),
  type: z.enum(['INCOME', 'EXPENSE']),
  amountStr: z
    .string()
    .min(1, 'Ingresa un monto')
    .refine((v) => !isNaN(Number(v.replaceAll(',', ''))), 'Monto inválido'),
  occurredAt: z
    .instanceof(Date, { message: 'Selecciona una fecha' })
    .refine((d) => !isNaN(d.getTime()), 'Fecha inválida'),
  note: z.string().optional(),
});

type Values = z.infer<typeof Schema>;

function formatMoneyDisplay(n: number) {
  return new Intl.NumberFormat('es-HN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
}

function DateField({
  field,
  placeholder = 'Selecciona una fecha',
}: {
  field: ControllerRenderProps<Values, 'occurredAt'>;
  placeholder?: string;
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="justify-between font-normal">
          {field.value ? format(field.value, "dd 'de' MMMM yyyy", { locale: es }) : placeholder}
          <ChevronDownIcon className="ml-2 h-4 w-4 opacity-60" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto overflow-hidden p-0" align="start">
        <Calendar
          mode="single"
          selected={field.value}
          captionLayout="dropdown"
          onSelect={(d) => {
            field.onChange(d ?? undefined);
            setOpen(false);
          }}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}

export function NewTransactionDialog({ onCreated }: { onCreated?: () => void }) {
  const [open, setOpen] = React.useState(false);
  const { data: cats = [], loading: loadingCats, error: catsError } = useCategories();
  const { submit, loading } = useCreateTransaction(async () => {
    onCreated?.();
    setOpen(false);
  });

  const {
    control,
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<Values>({
    resolver: zodResolver(Schema),
    mode: 'onChange',
    defaultValues: {
      type: 'EXPENSE',
      occurredAt: undefined,
      amountStr: '',
      categoryId: '',
      note: '',
    },
  });

  const amountStr = watch('amountStr');
  function handleAmountBlur() {
    if (!amountStr) return;
    const raw = Number(amountStr.replaceAll(',', ''));
    if (!isNaN(raw)) setValue('amountStr', formatMoneyDisplay(raw), { shouldValidate: true });
  }

  async function onSubmit(values: Values) {
    try {
      const amount = Number(values.amountStr.replaceAll(',', ''));
      const dto = {
        categoryId: values.categoryId,
        type: values.type,
        amount,
        occurredAt: values.occurredAt.toISOString(),
        note: values.note?.trim() || undefined,
      };

      const created = await submit(dto);
      if (!created) return;

      toast.success('Movimiento creado');
      reset({
        type: 'EXPENSE',
        occurredAt: undefined,
        amountStr: '',
        categoryId: '',
        note: '',
      });
    } catch {
      toast.error('No se pudo crear el movimiento');
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="whitespace-nowrap">
          <IconPlus className="mr-2 h-4 w-4" />
          Nuevo movimiento
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Registrar movimiento</DialogTitle>
          <DialogDescription>Completa los datos y guarda el movimiento.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" noValidate>
          <div className="grid gap-2 w-full">
            <Label>Categoría</Label>
            <Controller
              control={control}
              name="categoryId"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange} disabled={loadingCats}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={loadingCats ? 'Cargando…' : 'Selecciona una categoría'} />
                  </SelectTrigger>
                  <SelectContent>
                    {catsError && <div className="px-2 py-1 text-sm text-red-500">Error cargando categorías</div>}
                    {cats.map((c: CategoryMinimal) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.categoryId && <p className="text-sm text-red-500">{errors.categoryId.message}</p>}
          </div>

          <div className="grid gap-2 w-full">
            <Label>Tipo</Label>
            <Controller
              control={control}
              name="type"
              render={({ field }) => (
                <Select value={field.value} onValueChange={(v) => field.onChange(v as 'INCOME' | 'EXPENSE')}>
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
            {errors.type && <p className="text-sm text-red-500">{errors.type.message}</p>}
          </div>

          <div className="grid gap-2">
            <Label>Monto</Label>
            <Input
              placeholder="0.00"
              {...register('amountStr')}
              onBlur={handleAmountBlur}
              inputMode="decimal"
            />
            {errors.amountStr && <p className="text-sm text-red-500">{errors.amountStr.message}</p>}
          </div>

          <div className="grid gap-2">
            <Label>Fecha</Label>
            <Controller
              control={control}
              name="occurredAt"
              render={({ field }) => <DateField field={field} />}
            />
            {errors.occurredAt && <p className="text-sm text-red-500">{String(errors.occurredAt.message)}</p>}
          </div>

          <div className="grid gap-2">
            <Label>Notas (opcional)</Label>
            <Textarea rows={3} {...register('note')} placeholder="Ej: Pago mensual, Viaje, etc." />
          </div>

          <DialogFooter className="pt-1">
            <DialogClose asChild>
              <Button variant="outline" type="button" disabled={loading || isSubmitting}>
                Cancelar
              </Button>
            </DialogClose>
            <Button type="submit" disabled={loading || isSubmitting || !isValid}>
              {loading || isSubmitting ? 'Guardando…' : 'Guardar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}