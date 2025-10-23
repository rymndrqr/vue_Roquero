<template>
  <div v-if="photo" class="card">
    <div class="card-body text-center">
      <h5 :class="titleClass">{{ photo.title }}</h5>
      <img :src="photo.thumbnailUrl" :alt="photo.title" class="img-fluid img-thumbnail" />
      <div class="d-flex gap-2 justify-content-center mt-3">
        <button class="btn btn-success" @click="save">Save</button>
        <button class="btn btn-outline-secondary" @click="$emit('clear')">Clear</button>
      </div>
    </div>
  </div>
  <div v-else class="text-muted">No photo selected</div>
</template>

<script setup>
import { computed } from 'vue';
const props = defineProps({ photo: { type: Object, default: null } });
const emit = defineEmits(['save','clear']);

const titleClass = computed(() => ({ 'fw-bold': true, 'text-truncate': true }));

function save() { if (props.photo) emit('save', props.photo); }
</script>
