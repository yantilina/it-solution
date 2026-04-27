import { Controller, useFieldArray, useForm } from 'react-hook-form'
import './App.css'
import { Autocomplete, MenuItem, Select, TextField } from '@mui/material'
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import type { Dayjs } from 'dayjs'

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
}

type FormValues = {
  items: Item[]
  currency: Currency
  client: Client | null,
  clientContactPerson: string,
  clientEmail: string,
  validUntil: Dayjs | null,
  paymentTerms: string,
  installmentMonths: number,
  globalDiscount: number,
  managerComment: string,
}

function App() {
  const myForm = useForm<FormValues>({
    defaultValues: {
      client: null,
      clientContactPerson: '',
      clientEmail: '',
      currency: 'RUB',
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

  const { register, watch, setValue, getValues, setFocus } = myForm
  const CLIENTS = [{ id: 1, name: 'first', email: "first@mail.ru", contactPerson: '123' }, { id: 2, name: 'second', email: "second@mail.ru", contactPerson: '456' }]
  const PROD = [{ id: 1, name: "product-1", basePrice: 100 }, { id: 2, name: "product-2", basePrice: 200 }]
  const CUR = { USD: 1, EUR: 0.92, RUB: 92 }
  const items = watch('items')
  const subtotal = items.reduce((acc, item) => acc + (item.quantity * item.unitPrice * (1 - item.discount / 100)), 0)
  const globalDiscount = watch('globalDiscount')
  const grandTotal = subtotal * (1 - globalDiscount / 100)


  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <>
        <Controller
          name='client'
          control={myForm.control}
          render={({ field }) => (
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
          {...register('clientEmail')} />

        <Controller
          name='currency'
          control={myForm.control}
          render={({ field }) => (
            <Select
              value={field.value}
              onChange={(event) => {
                field.onChange(event.target.value)
                const newCurrency = event.target.value as Currency
                const rate = CUR[newCurrency]
                const currentItems = getValues('items')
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
          )}
        />

        <Controller
          name='validUntil'
          control={myForm.control}
          render={({ field }) => (
            <DatePicker
              label='Дата окончания действия КП'
              value={field.value}
              onChange={(newDate) => field.onChange(newDate)}
            />
          )}
        />

        <Controller
          name='paymentTerms'
          control={myForm.control}
          render={({ field }) => (
            <Select
              label='Предоплата'
              value={field.value}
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
          )}
        />

        {watch('paymentTerms') === 'installment' &&
          < TextField
            label='Кол-во месяцев рассрочки'
            type="number"
            {...register('installmentMonths')}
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
              render={({ field }) => (
                <Autocomplete
                  options={PROD}
                  getOptionLabel={(option) => option.name}
                  value={field.value}
                  onChange={(event, value) => {
                    field.onChange(value)

                    const productCurrecy = getValues('currency')
                    const rate = CUR[productCurrecy]

                    if (value) {
                      setValue(`items.${index}.unitPrice`, value.basePrice * rate)
                    } else { setValue(`items.${index}.unitPrice`, 0) }
                  }}
                  renderInput={(params) =>
                    <TextField
                      {...params}
                      label='Поиск товара/услуги из каталога'
                    />
                  }
                />
              )}
            />

            <TextField
              label='Количество (целое, > 0)'
              type='number'
              {...register(`items.${index}.quantity`)}
            />

            <TextField
              label='Цена за единицу'
              type='number'
              {...register(`items.${index}.unitPrice`)} />
            <TextField
              label='Скидка в % '
              type='number'
              {...register(`items.${index}.discount`)} />

            <div>
              {watch(`items.${index}.quantity`) * watch(`items.${index}.unitPrice`) * (1 - watch(`items.${index}.discount`) / 100)}
            </div>

          </div>
        ))}

        <div>{subtotal}</div>

        <TextField
          label='Доп. скидка на весь заказ'
          type='number'
          {...register('globalDiscount')}
        />

        <div>{grandTotal}</div>

        <TextField
          label='Комментарий для клиента'
          multiline
          {...register('managerComment', {
            maxLength: { value: 500, message: 'Максимум 500 символов' }
          })}
        />

        {JSON.stringify(watch())}
        <button onClick={() => {
          append({
            product: null,
            quantity: 1,
            unitPrice: 0,
            discount: 0
          })
          setFocus(`items.${items.length - 1}.product`)
        }}>Добавить позицию</button>
      </>
    </LocalizationProvider >
  )
}

export default App
