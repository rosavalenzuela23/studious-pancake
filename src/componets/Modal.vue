<script lang="ts" setup>
import { onMounted, useId, watch } from 'vue'
import { Modal } from 'bootstrap'

const props = withDefaults(
  defineProps<{
    modalTile: string
    isShown: boolean
  }>(),
  {
    modalTile: 'Untitled modal',
    open: false,
  },
)

const emit = defineEmits(['submit', 'close'])

const modalId = useId()
let modal: Modal | undefined
onMounted(() => {
  const modalElement = document.getElementById(modalId) as HTMLElement

  modalElement.addEventListener('hidden.bs.modal', () => {
    emit('close')
  })

  modal = new Modal(modalElement)
})

watch(
  () => props.isShown,
  (value) => {
    if (value) {
      modal?.show()
    } else {
      modal?.hide()
    }
  },
)
</script>

<template>
  <Teleport to="body">
    <div class="modal" :id="modalId">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ props.modalTile }}</h5>
          </div>
          <div class="modal-body">
            <slot name="modal-body"></slot>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
            <button class="btn btn-primary" @click="$emit('submit')">Aceptar</button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
