<template>
  <div>
    <h1>Photo Search</h1>
    <form @submit.prevent="searchPhoto">
      <label for="photoId">Photo ID:</label>
      <input v-model="photoId" id="photoId" type="number" min="1" required />
      <button type="submit"> Search </button>
    </form>
    <div v-if="loading">Fetching image...</div>
    <div v-if="error" style="color: red;">{{ error }}</div>
    <div v-if="photo">
      <h2>{{ photo.title }}</h2>
      <img :src="photo.thumbnailUrl" :alt="photo.title" />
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
h1 {
  color: #42b983;
}
form {
  margin-bottom: 1em;
}
img {
  margin-top: 1em;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
</style>
