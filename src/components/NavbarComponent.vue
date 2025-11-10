<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top">
    <div class="container">
      <RouterLink to="/" class="navbar-brand d-flex align-items-center">
        <img src="../assets/images/logo.png" alt="E-Commerce Logo" class="logo me-2" />
        <span>R&R Express</span>
      </RouterLink>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
        <div class="navbar-nav align-items-center gap-2">

          <!-- If user is logged in and isAdmin -->
          <div v-if="isAuthenticated && isAdmin" class="d-flex align-items-center gap-2">
            <RouterLink to="/products" class="nav-link">
              <i class="bi bi-speedometer2 me-1"> </i>Admin Dashboard
            </RouterLink>
            <button class="btn btn-outline-light btn-sm" @click="logout">Logout</button>
            <i class="bi bi-person-circle me-1 nav-link">-{{ firstName }}</i>
          </div>

          <!-- If user is logged in but NOT admin -->
          <div v-else-if="isAuthenticated" class="d-flex align-items-center gap-2">
            <RouterLink to="/" class="nav-link">Home</RouterLink>
            <RouterLink to="/products" class="nav-link">Products</RouterLink>

            <RouterLink to="/cart" class="nav-link d-flex align-items-center">
              <i class="bi bi-cart-fill me-1"></i> MyCart
            </RouterLink>

            <button class="btn btn-outline-light btn-sm" @click="logout">Logout</button>
            <RouterLink to="/profile" class="bi bi-person-circle me-1 nav-link">-{{ firstName }}</RouterLink>
          </div>

          <!-- If not logged in -->
          <div v-else class="d-flex gap-2">
            <RouterLink to="/register" class="btn btn-outline-light btn-sm">Register</RouterLink>
            <RouterLink to="/login" class="btn btn-light btn-sm text-primary">Login</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useGlobalStore } from '../stores/global'


const router = useRouter()
const globalStore = useGlobalStore()


const isAuthenticated = computed(() => globalStore.isAuthenticated())
const isAdmin = computed(() => globalStore.user.isAdmin)
const firstName = computed(() => globalStore.user.firstName);



const logout = () => {
  globalStore.clearToken()
  router.push('/login')
}

</script>

<style scoped>
.navbar-brand {
  letter-spacing: 1px;
  font-size: 1.25rem;
}

.nav-link {
  color: white;
  transition: color 0.2s ease, background-color 0.2s ease;
  padding: 0.5rem 0.75rem;
  border-radius: 0.25rem;
}

.nav-link:hover {
  color: #0d6efd;
  background-color: white;
  text-decoration: none;
}

.navbar-nav .btn {
  padding: 0.35rem 0.75rem;
  font-size: 0.875rem;
}

.logo {
  height: 40px;
  width: auto;
  object-fit: contain;
}

.router-link-exact-active {
  color: #ffc107 !important; /* yellow highlight */
  font-weight: bold;
  border-bottom: 2px solid #ffc107;
}

.nav-link:hover {
  color: #ffc107 !important;
}

</style>