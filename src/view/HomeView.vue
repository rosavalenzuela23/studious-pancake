<script lang="ts" setup>
import type { FormModel } from '@/dtos/form';
import FormService from '@/services/form.service';
import { container } from 'tsyringe';
import { reactive } from 'vue';

const formService = container.resolve(FormService);

const forms = formService.getForms();

const formRefs = reactive<FormModel[]>(forms);
</script>

<template>
  Welcome to report filler!!!
  <br />
  <RouterLink to="/crear-reporte">
    <button class="btn btn-primary">Crear reporte</button>
  </RouterLink>

  <div class="container-fluid">
    <div class="card" v-for="form in formRefs">
      <div class="card-body">
        <div class="card-title">
          <router-link :to="{ name: 'report-filing', params: { reporteId: form.id } }">
            {{ form.structure.name }}
          </router-link>
        </div>
        <div class="card-text">
          <p v-if="form.responses">
            Con {{ form.responses.length }} respuesta(s)
            <RouterLink to="">
              <i class="bi bi-eye"></i>
            </RouterLink>
          </p>
          <p v-else>Sin respuestas aún</p>
        </div>
      </div>
    </div>
  </div>
</template>
