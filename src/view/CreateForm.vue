<script lang="ts" setup>
import type { FormInput, FormSection } from '@/dtos/form'
import { onMounted, reactive, ref, useId } from 'vue'
import ChangeFormName from '@/componets/forms/ChangeFormName.vue'
import ChangeInputName from '@/componets/forms/ChangeInputName.vue'
import { Modal } from 'bootstrap'

let actualComponent: ChangeFormName | ChangeInputName = ChangeFormName

const modalId = useId()

const formName = ref('Untitled form')

const state = reactive({
  sections: {},
})

function changeInputType(event: Event, parentKey: string, inputKey: string) {
  const target = event.target as HTMLInputElement

  if (!target.dataset.xValue) return

  // const section = state.sections[]
  const section = state.sections[parentKey]
  const input = section.fields[inputKey]

  input.type = target.dataset.xValue
}

function addInput(sectionKey: string) {
  const uuid = crypto.randomUUID()

  const section = state.sections[sectionKey]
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
  const sectionKey = `$${Object.keys(state.sections).length}`
  const newSection: FormSection & { uuid: string; key: string } = {
    header: 'New section',
    fields: {},
    uuid,
    key: sectionKey,
  }

  state.sections[sectionKey] = newSection
}

let modal: Modal | undefined
function showModal(modalType: 'title' | 'input-title', inputUuid: string) {
  switch (modalType) {
    case 'title':
      actualComponent = ChangeFormName
      break
    case 'input-title':
      actualComponent = changeInputType
      break
    default:
      alert("That type of model doesn't exits")
      return
  }

  if (modalType == 'title') {
    actualComponent = ChangeFormName
  }

  modal?.toggle()
}

onMounted(() => {
  const modalElement = document.getElementById(modalId) as HTMLElement
  modal = new Modal(modalElement)
})
</script>

<template>
  <div class="modal" :id="modalId">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title"></h5>
        </div>
        <div class="modal-body">
          <component :is="actualComponent" />
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
          <button class="btn btn-primary">Aceptar</button>
        </div>
      </div>
    </div>
  </div>

  <h3>
    {{ formName }}
    <button class="btn btn-outline-primary" @click="showModal('title')">
      <i class="bi bi-pencil"></i>
    </button>
  </h3>

  <div>
    <button @click="addSection()" class="btn">Add new section <i class="bi bi-plus-lg"></i></button>
  </div>

  <div v-for="section of state.sections" :key="section.uuid" :data-x-uuid="section.uuid">
    <h1>{{ section.header }}</h1>
    <button class="btn btn-secondary" @click="addInput(section.key)">
      Add input <i class="bi bi-plus-lg"></i>
    </button>

    <label for="" v-for="input of section.fields" :data-x-uuid="input.uuid" class="form-label">
      {{ input.label }}
      <input :type="input.type" :key="input.uuid" :required="input.required" />
      <div class="dropdown">
        <button class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown">Tipo</button>
        <ul class="dropdown-menu" @click="(e) => changeInputType(e, section.key, input.key)">
          <li class="dropdown-item" data-x-value="text">Texto</li>
          <li class="dropdown-item" data-x-value="date">Fecha</li>
        </ul>
      </div>
    </label>

    <hr />
  </div>
  <button class="btn btn-primary">guardar</button>
</template>
