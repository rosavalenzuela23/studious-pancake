<script lang="ts" setup>
import type { FormInput, FormSection } from '@/dtos/form'
import { reactive, ref, useId } from 'vue'
import Modal from '../componets/Modal.vue'

const sectionFormId = useId()
const inputFormId = useId()

const formState = reactive({
  sections: {},
  currentInputName: null,
  currentSection: {
    key: null,
    name: null,
  },
})

const isFormModalTitleShown = ref(false)
const isFormModalSectionShown = ref(false)
const formName = ref('Untitled form')
const sectionName = ref('Untitled section')

function changeInputType(event: Event, parentKey: string, inputKey: string) {
  const target = event.target as HTMLInputElement

  if (!target.dataset.xValue) return

  // const section = state.sections[]
  const section = formState.sections[parentKey]
  const input = section.fields[inputKey]

  input.type = target.dataset.xValue
}

function addInput(sectionKey: string) {
  const uuid = crypto.randomUUID()

  const section = formState.sections[sectionKey]
  const inputKey = `$${Object.keys(section.fields).length}`
  const newInput: FormInput & { uuid: string; key: string } = {
    label: 'New input',
    type: 'text',
    required: false,
    uuid,
    key: inputKey,
  }

  section.fields[inputKey] = newInput
}

function addSection() {
  const uuid = crypto.randomUUID()
  const sectionKey = `$${Object.keys(formState.sections).length}`
  const newSection: FormSection & { uuid: string; key: string } = {
    header: 'New section',
    fields: {},
    uuid,
    key: sectionKey,
  }

  formState.sections[sectionKey] = newSection
}

function showModal(modalName: 'title' | 'input' | 'section') {
  if (modalName === 'title') {
    isFormModalTitleShown.value = true
  } else if (modalName === 'section') {
    isFormModalSectionShown.value = true
  }
}

function changeFormName() {
  const input = document.getElementById('nombre') as HTMLInputElement
  formName.value = input.value
  isFormModalTitleShown.value = false
}

function showSectionModal(sectionKey: string) {
  const section = formState.sections[sectionKey]
  formState.currentSection.key = sectionKey
  formState.currentSection.name = section.header
  sectionName.value = section.header
  isFormModalSectionShown.value = true
}

function changeSectionName() {
  const section = formState.sections[formState.currentSection.key]
  const input = document.getElementById(sectionFormId) as HTMLInputElement
  section.header = input.value
  isFormModalSectionShown.value = false
  formState.currentSection = {
    key: null,
    name: null,
  }
}

function showResult() {
  console.log(formState)
}
</script>

<template>
  <h3>
    {{ formName }}
    <button class="btn btn-outline-primary" @click="showModal('title')">
      <i class="bi bi-pencil"></i>
    </button>
  </h3>

  <div>
    <button @click="addSection()" class="btn">Add new section <i class="bi bi-plus-lg"></i></button>
  </div>

  <div v-for="section of formState.sections" :key="section.uuid" :data-x-uuid="section.uuid">
    <h1>{{ section.header }}</h1>
    <button class="btn btn-outline-primary" @click="showSectionModal(section.key)">
      Change name
      <i class="bi bi-pencil"></i>
    </button>
    <button class="btn btn-secondary" @click="addInput(section.key)">
      Add input <i class="bi bi-plus-lg"></i>
    </button>

    <div class="form-group my-3" v-for="input of section.fields">
      <label :data-x-uuid="input.uuid" class="form-label clickable">
        {{ input.label }}<i class="bi bi-pencil"></i>
      </label>
      <input :type="input.type" :key="input.uuid" :required="input.required" class="form-control" />
      <div class="dropdown">
        <button class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown">Tipo</button>
        <ul class="dropdown-menu" @click="(e) => changeInputType(e, section.key, input.key)">
          <li class="dropdown-item" data-x-value="text">Texto</li>
          <li class="dropdown-item" data-x-value="date">Fecha</li>
        </ul>
      </div>
    </div>

    <hr />
  </div>
  <button class="btn btn-primary" @click="showResult">Save</button>

  <Teleport to="body">
    <Modal
      modal-tile="Nombre del formulario"
      :is-shown="isFormModalTitleShown"
      @close="isFormModalTitleShown = false"
      @submit="changeFormName"
    >
      <template #modal-body>
        <form @submit.prevent="changeFormName">
          <div class="form-group">
            <label for="nombre">Nombre</label>
            <input type="text" class="form-control" id="nombre" :value="formName" />
          </div>
        </form>
      </template>
    </Modal>

    <Modal
      modal-tile="Nombre del campo"
      :is-shown="isFormModalSectionShown"
      @close="isFormModalSectionShown = false"
      @submit="changeSectionName"
    >
      <template #modal-body>
        <form @submit.prevent="changeSectionName">
          <div class="form-group">
            <label for="nombre">Nombre</label>
            <input
              type="text"
              placeholder="Nombre de la sección"
              class="form-control"
              :id="sectionFormId"
              :value="formState.currentSection.name"
            />
          </div>
        </form>
      </template>
    </Modal>

    <Modal
      modal-tile="Nombre del campo"
      :is-shown="isFormModalSectionShown"
      @close="isFormModalSectionShown = false"
      @submit="changeSectionName"
    >
      <template #modal-body>
        <form @submit.prevent="changeSectionName">
          <div class="form-group">
            <label for="nombre">Nombre</label>
            <input
              type="text"
              placeholder="Nombre del campo"
              class="form-control"
              :id="sectionFormId"
              :value="formState.currentSection.name"
            />
          </div>
        </form>
      </template>
    </Modal>
  </Teleport>
</template>

<style scoped>
.clickable:hover {
  cursor: pointer;
  text-decoration: underline;
}
</style>
