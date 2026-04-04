<template>
  <div class="editable-field">
    <div v-if="!editMode" @dblclick="editMode = true">
      {{ text }}
      <sup>
        <i class="bi bi-pencil"></i>
      </sup>
    </div>
    <input
      type="text"
      :value="text"
      v-else
      @keypress.enter="changeText"
      ref="inputRef"
      :autofocus="editMode"
      @focusout="editMode = false"
      class="form-control"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const props = withDefaults(
  defineProps<{
    defaultText?: string;
  }>(),
  {
    defaultText: 'no-text',
  },
);

const emit = defineEmits(['text-changed']);

const editMode = ref(false);
const text = ref(props.defaultText);

function changeText(event: KeyboardEvent) {
  const target = event.target as HTMLInputElement;
  if (!target.value) return;
  editMode.value = false;
  text.value = target.value;
  emit('text-changed', text.value);
}

defineExpose({
  getText() {
    return text.value;
  },
});
</script>

<style lang="css">
.editable-field:hover {
  cursor: pointer;
  text-decoration: underline;
}
</style>
