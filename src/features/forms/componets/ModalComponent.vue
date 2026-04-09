<script lang="ts" setup>
import { Modal } from 'bootstrap';
import { onMounted, useId, watch } from 'vue';

const props = withDefaults(
  defineProps<{
    modalTile?: string;
    isShown?: boolean;
  }>(),
  {
    modalTile: 'Untitled modal',
    open: false,
  },
);

const emit = defineEmits(['submit', 'close']);

const modalId = useId();
let modal: Modal | undefined;
onMounted(() => {
  const modalElement = document.getElementById(modalId) as HTMLElement;

  modalElement.addEventListener('hidden.bs.modal', () => {
    emit('close');
  });

  modal = new Modal(modalElement);
});

watch(
  () => props.isShown,
  (value) => {
    if (value) {
      modal?.show();
    } else {
      modal?.hide();
    }
  },
);
</script>

<template>
  <div class="modal" :id="modalId">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">
            <slot name="title">
              <p>No title</p>
            </slot>
          </h5>
        </div>
        <div class="body">
          <slot name="modal-body">
            <p>No body</p>
          </slot>
        </div>
        <div class="modal-footer">
          <slot name="footer"> </slot>
        </div>
      </div>
    </div>
  </div>
</template>
