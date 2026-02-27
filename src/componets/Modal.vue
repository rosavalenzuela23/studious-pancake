<script lang="ts" setup>
import { onMounted, useId, watch } from 'vue'
import { Modal } from 'bootstrap'

const props = withDefaults(
  defineProps<{
    modalTile: string
    open: boolean
    notifyModalChange: Function
  }>(),
  {
    modalTile: 'Untitled modal',
    open: false,
  },
)

let modal: Modal | undefined

watch(
  () => props.open,
  (_, __) => {
    modal!.toggle()
  },
)

onMounted(() => {
  const modalElement = document.getElementById(modalId) as HTMLElement
  modal = new Modal(modalElement)
  modalElement.addEventListener('hidden.bs.modal', () => {
    props.notifyModalChange()
  })
})

const modalId = useId()
</script>

<template>

</template>
