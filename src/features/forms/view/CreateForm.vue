<script lang="ts" setup>
import type { FormStructure } from '@/features/forms/dtos/form';
import FormService from '@/features/forms/services/form.service';
import HasherService from '@/features/forms/services/hasher.service';
import EditableText from '@features/forms/componets/EditableText.vue';
import SectionComponent from '@features/forms/componets/SectionComponent.vue';
import { useToast } from '@rosadorito/vue-toast';
import { container } from 'tsyringe';
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';

const $toast = useToast();

const formState = reactive({
  sections: {},
  currentInputName: null,
  currentSection: {
    key: null,
    name: null,
  },
});

const formName = ref('Untitled form');

const formService = container.resolve(FormService);
const router = useRouter();

function addSection() {
  const sectionKey = `$${Object.keys(formState.sections).length}`;
  formState.sections[sectionKey] = ref(null);
}

async function saveForm() {
  const plainSections = {};

  for (const sectionKey in formState.sections) {
    const data = formState.sections[sectionKey].getData();
    plainSections[sectionKey] = data;
  }

  const hashService = container.resolve(HasherService);

  const formId = await hashService.getHash({
    uuid: crypto.randomUUID(),
    date: new Date(),
  });

  const finalData: FormStructure = {
    name: formName.value,
    sections: plainSections,
  };

  formService.saveForm({
    id: formId,
    structure: finalData,
  });

  $toast.success('Form saved succesfully!');
  router.push({
    name: "forms:home"
  });
}
</script>

<template>
  <h3>
    <EditableText :default-text="formName" @text-changed="(text) => (formName = text)" />
  </h3>

  <div>
    <button @click="addSection()" class="btn">Add new section <i class="bi bi-plus-lg"></i></button>
  </div>

  <div v-for="(section, index) in formState.sections">
    <SectionComponent :header="'a'" :ref="(el) => (formState.sections[index] = el)" />
    <hr />
  </div>

  <button class="btn btn-primary" @click="saveForm">Save</button>
</template>

<style scoped>
.clickable:hover {
  cursor: pointer;
  text-decoration: underline;
}
</style>
