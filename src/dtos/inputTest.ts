import type { FormStructure } from './form';

export const formulario: FormStructure = {
  id: '1234',
  name: 'slay',
  sections: {
    $0: {
      header: 'Personal information',
      fields: {
        $0: {
          label: 'Name',
          required: true,
          type: 'input',
          uuid: crypto.randomUUID(),
        },
        $1: {
          label: 'Surname',
          required: true,
          type: 'input',
          uuid: crypto.randomUUID(),
        },
        $2: {
          label: 'Email',
          required: true,
          type: 'input',
          uuid: crypto.randomUUID(),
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
          uuid: crypto.randomUUID(),
        },
        $1: {
          label: 'Surname',
          required: true,
          type: 'input',
          uuid: crypto.randomUUID(),
        },
        $2: {
          label: 'Email',
          required: true,
          type: 'input',
          uuid: crypto.randomUUID(),
        },
      },
    },
  },
};
