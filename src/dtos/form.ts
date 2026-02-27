type FormInput = {
  required: boolean
  label: string
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date' | 'time'
}

type FormSection = {
  header: string
  fields: {
    [key in `$${number}`]: FormInput
  }
}

type FormStructure = {
  [key in `$${number}`]: FormSection
}

export type { FormStructure, FormInput, FormSection }
