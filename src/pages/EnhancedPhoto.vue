<template>
  <div class="container py-4">
    <div class="card mx-auto" style="max-width:900px;">
      <div class="card-body">
        <h4 class="card-title">Photo Search</h4>
        <p class="text-muted">Features: form handling, class/object binding, emitting events, parent-child communication, API fetch, localStorage CRUD.</p>

        <div class="row">
          <div class="col-md-6">
            <PhotoSearchForm @searched="onSearched" />
            <PhotoResult :photo="photo" @save="onSave" />
          </div>
          <div class="col-md-6">
            <SavedPhotos :items="saved" @delete="onDeleteSaved" @edit="onEditSaved" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import PhotoSearchForm from '../components/PhotoSearchForm.vue';
import PhotoResult from '../components/PhotoResult.vue';
import SavedPhotos from '../components/SavedPhotos.vue';

const photo = ref(null);
const saved = ref([]);
const STORAGE = 'enhanced_photos_v1';

onMounted(() => {
  const raw = localStorage.getItem(STORAGE);
  if (raw) saved.value = JSON.parse(raw);
});

function persist() { localStorage.setItem(STORAGE, JSON.stringify(saved.value)); }

function onSearched(result) { photo.value = result; }
function onSave(item) {
  // ensure unique
  if (!saved.value.find(s => s.id === item.id)) saved.value.unshift(item);
  persist();
}
function onDeleteSaved(id) { saved.value = saved.value.filter(x => x.id !== id); persist(); }
function onEditSaved(updated) {
  const idx = saved.value.findIndex(x => x.id === updated.id);
  if (idx !== -1) saved.value[idx] = updated; persist();
}
</script>
