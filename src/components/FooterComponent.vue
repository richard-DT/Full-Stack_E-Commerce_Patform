<template>
  <footer class="bg-primary text-light py-2 mt-auto">
    <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center">
      
      <div class="mb-2 mb-md-0">
        &copy; {{ new Date().getFullYear() }} B581-Capstone3 Collaboration Project. All rights reserved.
      </div>

      
      <div class="d-flex mb-2 mb-md-0">
        Developers: Rydel Ann Laforteza | Richard De Los Trinos
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
footer {
  font-size: 0.9rem;
}

footer a:hover {
  text-decoration: underline;
  color: #ffc107; 
}
</style>