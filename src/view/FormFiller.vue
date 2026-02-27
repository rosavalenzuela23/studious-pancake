<script lang="ts" setup>
import { formulario } from '@/dtos/inputTest'
</script>

<template>
  <form id="formulario">
    <div v-for="section of formulario">
      <h3>{{ section.header }}</h3>
      <label v-for="input of section.fields">
        {{ input.label }}
        <b v-if="input.required == true">(Requerido)</b>
        <input :type="input.type" :required="input.required" />
      </label>
    </div>
  </form>
  <button form="formulario">Guardar formulario</button>
</template>
