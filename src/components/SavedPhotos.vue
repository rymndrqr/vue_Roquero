<template>
  <div>
    <h6>Saved Photos</h6>
    <div v-if="items.length===0" class="text-muted">No saved photos</div>
    <ul class="list-group">
      <li v-for="it in items" :key="it.id" class="list-group-item d-flex align-items-center justify-content-between">
        <div class="d-flex align-items-center gap-2">
          <img :src="it.thumbnailUrl" class="rounded" style="width:48px;height:48px;object-fit:cover" />
          <div>
            <div class="fw-semibold">{{ it.title }}</div>
            <small class="text-muted">ID: {{ it.id }}</small>
          </div>
        </div>
        <div class="btn-group">
          <button class="btn btn-sm btn-outline-primary" @click="$emit('edit', it)">Edit</button>
          <button class="btn btn-sm btn-outline-danger" @click="$emit('delete', it.id)">Delete</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
const props = defineProps({ items: { type: Array, default: () => [] } });
</script>
