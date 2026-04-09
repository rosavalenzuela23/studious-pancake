<script lang="ts" setup>
import FormService from '@/features/forms/services/form.service';
import HasherService from '@/features/forms/services/hasher.service';
import { useToast } from '@rosadorito/vue-toast';
import { container } from 'tsyringe';
import { reactive } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const $route = useRoute();
const $router = useRouter();
const $toast = useToast();

const formService = container.resolve(FormService);
const hashService = container.resolve(HasherService);

const form = formService.getFormWithId($route.params.reporteId);

if (!form) {
  $toast.error("The form doesn't exists");
  $router.back();
}

const formRef = reactive(form!);

async function saveResponse(event: SubmitEvent) {
  const target = event.target as HTMLFormElement;
  const formData = new FormData(target);

  const plainObject = Object.fromEntries(formData.entries());

  plainObject.id = await hashService.getHash({
    uuid: crypto.randomUUID(),
    date: new Date(),
  });

  formService.saveResponse(form!.id, plainObject);
  $toast.success('Respuesta guardada de manera correcta');
  $router.push({
    name: 'home',
  });
}
</script>

<template>
  <h1>{{ formRef.structure.name }}</h1>

  <form id="formulario" @submit.prevent="saveResponse">
    <div v-for="section of formRef.structure.sections">
      <h3>{{ section.header }}</h3>
      <label v-for="input of section.fields" class="form-label">
        {{ input.label }}
        <b v-if="input.required == true">(Requerido)</b>
        <input
          class="form-control"
          :type="input.type"
          :required="input.required"
          :name="input.uuid"
        />
      </label>
    </div>
  </form>

  <button form="formulario" class="btn btn-primary">Guardar respuesta</button>
</template>
