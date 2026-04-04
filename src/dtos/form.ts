type FormInput = {
  required: boolean;
  label: string;
  type: 'input' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date' | 'time';
  uuid: string;
};

type FormSection = {
  header: string;
  fields: {
    [key in `$${number}`]: FormInput;
  };
};

type DynamicSections = {
  [key in `$${number}`]: FormSection;
};

type FormStructure = {
  name: string;
  sections: DynamicSections;
};

type FormModel = {
  id: string;
  structure: FormStructure;
  responses?: any[];
};

export type { DynamicSections, FormInput, FormModel, FormSection, FormStructure };
