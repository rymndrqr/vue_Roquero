<template>
  <div>
    <nav style="margin-bottom: 2em;">
      <router-link to="/">Home</router-link> |
      <router-link to="/about">About</router-link> |
      <!-- <router-link to="/photo-search">Photo Search</router-link> | -->
      <router-link to="/enhanced-photo">Enhanced Photo</router-link>
    </nav>
    <router-view />
  </div>
</template>

<script>
export default {
  name: "App"
};
</script>