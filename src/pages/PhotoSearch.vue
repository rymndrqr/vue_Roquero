<template>
  <div class="container py-5">
    <div class="card shadow-sm mx-auto" style="max-width: 500px;">
      <div class="card-body">
        <h1 class="card-title mb-3 text-primary text-center">Photo Search</h1>
        <form @submit.prevent="searchPhoto" class="mb-3">
          <div class="mb-3">
            <label for="photoId" class="form-label">Photo ID:</label>
            <input v-model="photoId" id="photoId" type="number" min="1" required class="form-control" />
          </div>
          <button type="submit" class="btn btn-primary w-100">Search</button>
        </form>
        <div v-if="loading" class="alert alert-info text-center">Fetching image...</div>
        <div v-if="error" class="alert alert-danger text-center">{{ error }}</div>
        <div v-if="photo" class="text-center">
          <h2 class="mt-3">{{ photo.title }}</h2>
          <img :src="photo.thumbnailUrl" :alt="photo.title" class="img-thumbnail mt-2" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const photoId = ref('');
const photo = ref(null);
const loading = ref(false);
const error = ref('');

async function searchPhoto() {
  loading.value = true;
  error.value = '';
  photo.value = null;
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/photos/${photoId.value}`);
    if (!res.ok) throw new Error('Photo not found');
    const data = await res.json();
    photo.value = data;
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
</style>
