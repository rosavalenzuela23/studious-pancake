<script lang="ts" setup>
import type { FormModel } from '@/features/forms/dtos/form';
import FormService from '@/features/forms/services/form.service';
import { useToast } from '@rosadorito/vue-toast';
import { container } from 'tsyringe';
import { reactive } from 'vue';

const formService = container.resolve(FormService);

const $toast = useToast();

const forms = formService.getForms();

const formRefs = reactive<FormModel[]>(forms);

function handleDeleteAction(form: FormModel) {
  if (form.responses && form.responses.length > 0) {
    $toast.addToast({
      type: 'warning',
      position: 'bottom-right',
      message: 'Are you sure you want to delete this form?',
      onClick() {
        console.log('a');
      },
    });
  }
}
</script>

<template>
  Welcome to report filler!!!
  <br />
  <RouterLink
    :to="{
      name: 'form:new',
    }"
  >
    <button class="btn btn-primary">Crear reporte</button>
  </RouterLink>

  <div class="container-fluid">
    <div class="card" v-for="form in formRefs">
      <div class="card-body">
        <div class="card-title">
          <RouterLink :to="{ name: 'form:fill', params: { reporteId: form.id } }">
            {{ form.structure.name }}
          </RouterLink>
        </div>
        <div class="card-text">
          <p v-if="form.responses">
            Con {{ form.responses.length }} respuesta(s)
            <RouterLink
              :to="{
                name: 'form:responses',
                params: {
                  formId: form.id,
                },
              }"
            >
              <i class="bi bi-eye"></i>
            </RouterLink>
          </p>
          <p v-else>Sin respuestas aún</p>
          <p>
            <button class="btn btn-danger" @click="() => handleDeleteAction(form)">
              Borrar
              <i class="bi bi-trash3-fill"></i>
            </button>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
