import updateStorage from '@/features/forms/decorators/update-storage.decorator';
import type { FormModel } from '@/features/forms/dtos/form';
import { STORAGE_NAMES } from '@/features/forms/utils/forms-enums';
import { singleton } from 'tsyringe';

@singleton()
export default class FormService {
  private forms: FormModel[] = [];
  private responses: any[] = [];

  constructor() {
    const savedForms: null | string =
      localStorage.getItem(STORAGE_NAMES.SAVED_FORMS) || JSON.stringify([]);

    const savedResponses: null | string =
      localStorage.getItem(STORAGE_NAMES.SAVED_RESPONSES) || JSON.stringify([]);

    localStorage.setItem(STORAGE_NAMES.SAVED_FORMS, savedForms);
    localStorage.setItem(STORAGE_NAMES.SAVED_RESPONSES, savedResponses);

    this.forms = JSON.parse(savedForms);
    this.responses = JSON.parse(savedResponses);
  }

  @updateStorage()
  saveForm(form: FormModel) {
    this.forms = this.forms.concat(form);
  }

  @updateStorage()
  saveResponse(formId: string, response: object) {
    const formModel = this.forms.find((form) => form.id == formId)!;

    if (!formModel.responses) {
      formModel.responses = [];
    }

    formModel.responses.push(response);
  }

  getFormWithId(formId: string): FormModel | undefined {
    for (let i = 0; i < this.forms.length; i++) {
      if (!this.forms.length || this.forms[i]!.id != formId) continue;
      return this.forms[i];
    }
  }

  getForms(): FormModel[] {
    return this.forms;
  }

  updateStorage() {
    localStorage.setItem(STORAGE_NAMES.SAVED_FORMS, JSON.stringify(this.forms));
  }
}
