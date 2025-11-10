<template>
  <section :class="isAdmin ? 'admin-bg' : 'user-bg'">
    <AdminDashboardComponent v-if="isAdmin" />
    <ProductsComponents v-else />
  </section>
</template>

<script setup>
import { computed } from "vue";
import { useGlobalStore } from "../stores/global";
import AdminDashboardComponent from "../components/AdminDashboardComponent.vue";
import ProductsComponents from "../components/ProductsComponents.vue";

const global = useGlobalStore();
const isAdmin = computed(() => global.user?.isAdmin);
</script>

<style scoped>
section {
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-position: center;
  min-height: 100vh;
  width: 100%;
}

.user-bg {
  background-image: url('../assets/images/homebg5.jpeg');
}

.admin-bg {
  background-image: url('../assets/images/homebg1.jpg');
}
</style>
