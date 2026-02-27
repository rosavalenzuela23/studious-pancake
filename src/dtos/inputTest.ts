import type { FormStructure } from './form'

export const formulario: FormStructure = {
  $0: {
    header: 'Personal information',
    fields: {
      $0: {
        label: 'Name',
        required: true,
        type: 'input',
      },
      $1: {
        label: 'Surname',
        required: true,
        type: 'input',
      },
      $2: {
        label: 'Email',
        required: true,
        type: 'input',
      },
    },
  },
  $1: {
    header: 'Address',
    fields: {
      $0: {
        label: 'Name',
        required: true,
        type: 'input',
      },
      $1: {
        label: 'Surname',
        required: true,
        type: 'input',
      },
      $2: {
        label: 'Email',
        required: true,
        type: 'input',
      },
    },
  },
}
