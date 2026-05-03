import { Controller, useFieldArray, useForm } from 'react-hook-form'
import './App.css'
import { Autocomplete, MenuItem, Select, TextField } from '@mui/material'
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import type { Dayjs } from 'dayjs'
import { useEffect } from 'react'
import dayjs from 'dayjs'

type Currency = 'USD' | 'EUR' | 'RUB'
type Product = {
  id: number,
  name: string,
  basePrice: number
}
type Item = {
  product: Product | null,
  quantity: number,
  unitPrice: number,
  discount: number,
}

type Client = {
  id: number
  name: string
  email: string
  contactPerson: string
  status: 'active' | 'blocked'
}

type FormValues = {
  items: Item[]
  currency: Currency | '',
  client: Client | null,
  clientContactPerson: string,
  clientEmail: string,
  validUntil: Dayjs | null,
  paymentTerms: string,
  installmentMonths: number,
  globalDiscount: number,
  managerComment: string,
}

type ProfileFormProps = {
  proposalId?: number
}



function App(props: ProfileFormProps) {

  const data: FormValues = {
    client: {
      id: 1,
      name: 'first',
      email: 'first@mail.ru',
      contactPerson: '123',
      status: 'active'
    },
    clientContactPerson: '123',
    clientEmail: 'first@mail.ru',
    currency: 'EUR',
    validUntil: dayjs("2025-01-01"),
    paymentTerms: 'fiftyFifty',
    installmentMonths: 6,
    items: [
      {
        product: {
          id: 2,
          name: 'product-2',
          basePrice: 200
        },
        quantity: 3,
        unitPrice: 100,
        discount: 10,
      }
    ],
    globalDiscount: 12,
    managerComment: 'ok',
  }

  const myForm = useForm<FormValues>({
    defaultValues: {
      client: null,
      clientContactPerson: '',
      clientEmail: '',
      currency: '',
      validUntil: null,
      paymentTerms: '',
      installmentMonths: 0,
      items: [
        {
          product: null,
          quantity: 1,
          unitPrice: 0,
          discount: 0,
        }
      ],
      globalDiscount: 0,
      managerComment: '',
    }
  })

  const { fields, append, remove } = useFieldArray({
    control: myForm.control,
    name: 'items'
  })

  const { register, watch, setValue, getValues, setFocus, reset, handleSubmit, setError, clearErrors, formState } = myForm
  const CLIENTS: Client[] = [{ id: 1, name: 'first', email: "first@mail.ru", contactPerson: '123', status: 'active' }, { id: 2, name: 'second', email: "second@mail.ru", contactPerson: '456', status: 'blocked' }]
  const PROD: Product[] = [{ id: 1, name: "product-1", basePrice: 100 }, { id: 2, name: "product-2", basePrice: 200 }]
  const CUR = { USD: 1, EUR: 0.92, RUB: 92 }
  const items = watch('items')
  const subtotal = items.reduce((acc, item) => acc + (item.quantity * item.unitPrice * (1 - item.discount / 100)), 0)
  const globalDiscount = watch('globalDiscount')
  const grandTotal = subtotal * (1 - globalDiscount / 100)
  const isDiscountWarning = globalDiscount > 0 && items.some(item => item.discount > 20)

  useEffect(() => {
    if (props.proposalId)
      reset(data)
  }, [props.proposalId])

  function onSubmit(data: FormValues) {
    const client = data.client
    if (client && client.status === 'blocked') {
      setError('client', {
        message: 'blocked'
      })
    } else clearErrors('client')
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name='client'
          control={myForm.control}
          rules={{ required: 'Выберите клиента' }}
          render={({ field, fieldState }) => (
            <Autocomplete
              options={CLIENTS}
              getOptionLabel={(option) => option.name}
              value={field.value}
              onChange={(event, value) => {
                field.onChange(value)
                if (value) {
                  setValue('clientContactPerson', value.contactPerson)
                  setValue('clientEmail', value.email)
                } else {
                  setValue('clientContactPerson', '')
                  setValue('clientEmail', '')
                }
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message}
                  label='Client'
                />
              )}
            />
          )}
        />

        <TextField
          label='ФИО контактного лица'
          {...register('clientContactPerson')}
        />

        <TextField
          label='Email контактного лица'
          type="email"
          error={!!formState.errors.clientEmail}
          helperText={formState.errors.clientEmail?.message}
          {...register('clientEmail', {
            required: 'Обязательное поле',
            pattern: {
              value: /@/,
              message: 'Некорректный email',
            },
          })} />

        <Controller
          name='currency'
          control={myForm.control}
          rules={{ required: 'Выберите валюту' }}
          render={({ field, fieldState }) => (
            <>
              <Select
                value={field.value}
                error={!!fieldState.error}
                onChange={(event) => {
                  const newCurrency = event.target.value
                  field.onChange(newCurrency)

                  if (!newCurrency) return
                  const currentItems = getValues('items')
                  const rate = CUR[newCurrency as Currency]
                  currentItems.map((item, index) => {
                    if (item.product) {
                      setValue(`items.${index}.unitPrice`, item.product.basePrice * rate)
                    }
                  })
                }} >
                <MenuItem value={'RUB'}>RUB</MenuItem>
                <MenuItem value={'USD'}>USD</MenuItem>
                <MenuItem value={'EUR'}>EUR</MenuItem>

              </Select>
              <div>
                {fieldState.error?.message}
              </div>
            </>
          )}
        />

        <Controller
          name='validUntil'
          control={myForm.control}
          rules={{
            required: 'Выберите дату',
            validate: (date) => {
              if (!date) return true;
              return date.isAfter(dayjs()) ? true : 'Дата должна быть в будущем'
            }
          }}
          render={({ field, fieldState }) => (
            <DatePicker
              label='Дата окончания действия КП'
              value={field.value}
              onChange={(newDate) => field.onChange(newDate)}
              slotProps={{
                textField: {
                  error: !!fieldState.error,
                  helperText: fieldState.error?.message,
                }
              }}
            />
          )}
        />

        <Controller
          name='paymentTerms'
          control={myForm.control}
          rules={{ required: 'Выберите условия оплаты' }}
          render={({ field, fieldState }) => (
            <>
              <Select
                label='Предоплата'
                value={field.value}
                error={!!fieldState.error}
                onChange={(event) => {
                  const newValue = event.target.value
                  field.onChange(newValue)

                  if (newValue !== 'installment') {
                    setValue('installmentMonths', 0)
                  }
                }}
              >
                <MenuItem value={'prepayment100'}>Предоплата 100%</MenuItem>
                <MenuItem value={'fiftyFifty'}>50/50 </MenuItem>
                <MenuItem value={'postpay30'}>Постоплата 30 дней</MenuItem>
                <MenuItem value={'installment'}>Рассрочка</MenuItem>
              </Select>
              <div>
                {fieldState.error?.message}
              </div>
            </>
          )}
        />

        {watch('paymentTerms') === 'installment' &&
          < TextField
            label='Кол-во месяцев рассрочки'
            type="number"
            error={!!formState.errors.installmentMonths}
            helperText={formState.errors.installmentMonths?.message}
            {...register('installmentMonths', {
              required: 'Обязательное поле',
              min: { value: 3, message: 'От 3 до 24 месяцев' },
              max: { value: 24, message: 'От 3 до 24 месяцев' },
            })}
          />
        }

        {fields.map((item, index) => (
          <div key={item.id}>
            {fields.length > 1 ? <button
              onClick={() => remove(index)}>
              Удалить
            </button> : <button disabled>Удалить</button>}

            <Controller
              name={`items.${index}.product`}
              control={myForm.control}
              rules={{ required: 'Выберите товар' }}
              render={({ field, fieldState }) => (
                <Autocomplete
                  options={PROD}
                  getOptionLabel={(option) => option.name}
                  value={field.value}
                  onChange={(event, value) => {
                    field.onChange(value)

                    const productCurrecy = getValues('currency')
                    if (!productCurrecy) return
                    const rate = CUR[productCurrecy]

                    if (value) {
                      setValue(`items.${index}.unitPrice`, value.basePrice * rate)
                    } else { setValue(`items.${index}.unitPrice`, 0) }
                  }}
                  renderInput={(params) =>
                    <TextField
                      {...params}
                      label='Поиск товара/услуги из каталога'
                      error={!!fieldState.error}
                      helperText={fieldState.error?.message}
                    />
                  }
                />
              )}
            />

            <TextField
              label='Количество (целое, > 0)'
              type='number'
              error={!!formState.errors.items?.[index]?.quantity}
              helperText={formState.errors.items?.[index]?.quantity?.message}
              {...register(`items.${index}.quantity`, {
                required: 'Обязательное поле',
                min: { value: 1, message: 'Количество > 0' }
              }
              )}
            />

            <TextField
              label='Цена за единицу'
              type='number'
              error={!!formState.errors.items?.[index]?.unitPrice}
              helperText={formState.errors.items?.[index]?.unitPrice?.message}
              {...register(`items.${index}.unitPrice`, {
                required: 'Обязательное поле',
                min: { value: 1, message: 'Цена должна быть > 0' }
              })} />

            <TextField
              label='Скидка в % '
              type='number'
              error={!!formState.errors.items?.[index]?.discount}
              helperText={formState.errors.items?.[index]?.discount?.message}
              {...register(`items.${index}.discount`, {
                min: { value: 0, message: 'Скидка от 0 до 30%' },
                max: { value: 30, message: 'Скидка от 0 до 30%' }
              })} />

            <div>
              {watch(`items.${index}.quantity`) * watch(`items.${index}.unitPrice`) * (1 - watch(`items.${index}.discount`) / 100)}
            </div>

          </div>
        ))}

        <div>{subtotal}</div>
        <div>{(isDiscountWarning && 'предупреждение')}</div>

        <TextField
          label='Доп. скидка на весь заказ'
          type='number'
          error={!!formState.errors.globalDiscount}
          helperText={formState.errors.globalDiscount?.message}
          {...register('globalDiscount', {
            min: { value: 0, message: 'Общая скидка 0-15%' },
            max: { value: 15, message: 'Общая скидка 0-15%' }
          })}
        />

        <div>{grandTotal}</div>

        <TextField
          label='Комментарий для клиента'
          error={!!formState.errors.managerComment}
          helperText={formState.errors.managerComment?.message}
          multiline
          {...register('managerComment', {
            maxLength: { value: 500, message: 'Максимум 500 символов' }
          })}
        />

        {JSON.stringify(watch())}
        <button
          onClick={() => {
            append({
              product: null,
              quantity: 1,
              unitPrice: 0,
              discount: 0
            })
            setFocus(`items.${items.length - 1}.product`)
          }}>Добавить позицию</button>

        <button
          type='submit'
        >
          submit</button>

      </form>
    </LocalizationProvider >
  )
}

export default App
