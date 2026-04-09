<script lang="ts" setup>
import type { FormModel } from '@/features/forms/dtos/form';
import FormService from '@/features/forms/services/form.service';
import { container } from 'tsyringe';
import { reactive } from 'vue';
import { useRoute } from 'vue-router';

const $route = useRoute();

const formId = $route.params.formId as unknown as string;

if (!formId) throw new Error('You need a Form id to see their responses');

const formService = container.resolve(FormService);

const form = formService.getFormWithId(formId);

if (!form) throw new Error("The form you're looking for doesn't exists");

const formRef = reactive<FormModel>(form);
</script>

<template>
  {{ formRef }}

  <div class="container-fluid">
    <div class="row">
      <div class="col">
        <div class="accordion">
          <div v-for="response in formRef.responses" class="accordion-item" :key="response.id">
            <h2 class="accordion-header">
              <button
                class="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                :data-bs-target="`#collapse${response.id}`"
                :aria-controls="`collapse${response.id}`"
                aria-expanded="false"
              >
                {{ response.id }}
              </button>
            </h2>
            <div :id="`collapse${response.id}`" class="collapse">
              <div class="accordion-body">
                {{ response }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
