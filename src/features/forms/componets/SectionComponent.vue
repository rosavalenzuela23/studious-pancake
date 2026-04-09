<template>
  <h4>
    <EditableText
      :default-text="sectionState.header"
      @text-changed="(text) => (sectionState.header = text)"
    />
  </h4>

  <button class="btn btn-secondary" @click="addInput()">
    Add input <i class="bi bi-plus-lg"></i>
  </button>

  <div class="form-group my-3" v-for="input of sectionState.fields" :key="input.uuid">
    <label :data-x-uuid="input.uuid" class="form-label clickable">
      <EditableText
        :default-text="input.label"
        @text-changed="(text) => changeInputName(text, input.uuid)"
      />
    </label>
    <div class="dropdown">
      <button class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown">Tipo</button>
      <ul class="dropdown-menu" @click="(e) => changeInputType(e, input.uuid)">
        <li class="dropdown-item" data-x-value="text">Texto</li>
        <li class="dropdown-item" data-x-value="date">Fecha</li>
      </ul>
    </div>
    <input :type="input.type" :key="input.uuid" :required="input.required" class="form-control" />
  </div>
</template>

<script lang="ts" setup>
import type { FormInput, FormSection } from '@/features/forms/dtos/form';
import { reactive, toRaw } from 'vue';
import EditableText from './EditableText.vue';

const props = defineProps<{
  header?: string;
}>();

const sectionState = reactive<FormSection>({
  header: props.header || 'untitled-header',
  fields: {},
});

function getInputReferenceWithUuid(uuid: string) {
  for (const field in sectionState.fields) {
    if (sectionState.fields[field].uuid !== uuid) continue;
    return sectionState.fields[field];
  }
}

function addInput() {
  const uuid = crypto.randomUUID();

  const inputKey = `$${Object.keys(sectionState.fields).length}`;
  const newInput: FormInput = {
    label: 'New input',
    type: 'input',
    required: false,
    uuid,
  };

  sectionState.fields[inputKey] = newInput;
}

function changeInputName(text: string, inputUuid: string) {
  const field = getInputReferenceWithUuid(inputUuid);
  field.label = text;
}

function changeInputType(event: Event, inputUuid: string) {
  const target = event.target as HTMLInputElement;
  if (!target.dataset.xValue) return;

  const input = getInputReferenceWithUuid(inputUuid);
  input.type = target.dataset.xValue;
}

defineExpose({
  getData: () => {
    const plainFields = {};

    for (const fieldKey in sectionState.fields) {
      plainFields[fieldKey] = toRaw(sectionState.fields[fieldKey]);
    }

    return {
      header: sectionState.header,
      fields: plainFields,
    };
  },
});
</script>
