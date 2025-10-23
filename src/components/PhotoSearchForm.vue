<template>
  <form @submit.prevent="doSearch" class="mb-3">
    <div class="input-group">
      <input v-model.number="id" type="number" min="1" class="form-control" placeholder="Enter photo ID" required />
      <button class="btn btn-primary" type="submit">Search</button>
    </div>
    <div v-if="loading" class="mt-2 text-info">Loading...</div>
    <div v-if="error" class="mt-2 text-danger">{{ error }}</div>
  </form>
</template>

<script setup>
import { ref } from 'vue';
const emit = defineEmits(['searched']);
const id = ref(1);
const loading = ref(false);
const error = ref('');

async function doSearch() {
  loading.value = true; error.value = '';
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/photos/${id.value}`);
    if (!res.ok) throw new Error('Photo not found');
    const data = await res.json();
    emit('searched', data);
  } catch (e) { error.value = e.message; emit('searched', null); }
  finally { loading.value = false; }
}
</script>
