<template>
  <section>
    <div class="container mt-5">
    <h2 class="text-center mb-4">Login</h2>
    <div class="col-md-6 mx-auto">
      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <input v-model="email" type="email" class="form-control" id="email" required />
        </div>

        <div class="mb-3">
          <label for="password" class="form-label">Password</label>
          <input v-model="password" type="password" class="form-control" id="password" required />
        </div>

        <button type="submit" class="btn btn-primary w-100" :disabled="loading">
          {{ loading ? "Logging in..." : "Login" }}
        </button>
      </form>

      <p class="text-center mt-3">
        Don't have an account?
        <RouterLink to="/register">Register here</RouterLink>
      </p>
    </div>
  </div>
  </section>
  
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import api from "../api";
import { useGlobalStore } from "@/stores/global";
import { notyf } from '../stores/notyf';


const router = useRouter();
const globalStore = useGlobalStore();

const email = ref("");
const password = ref("");
const loading = ref(false);

const handleLogin = async () => {
  loading.value = true;
  try {
    const res = await api.post("/users/login", {
      email: email.value,
      password: password.value,
    });

    const token = res.data.access;
    localStorage.setItem("token", token);

    const payload = JSON.parse(atob(token.split(".")[1]));
    globalStore.setToken(token, payload.email, payload.isAdmin);
    await globalStore.getUserDetails(token);


    notyf.success("Login successful!");

    await new Promise((r) => setTimeout(r, 10));

    
    if (payload.isAdmin) {
      router.push("/products");
    } else {
      router.push("/");
    }
  

  } catch (error) {
    console.error(error);
    notyf.error(error.response?.data?.message || "Login failed.");
    await new Promise((r) => setTimeout(r, 10));
  } finally {
    loading.value = false;
  }
};

</script>

<style scoped>

  section {
  background-image: url('../assets/images/homebg4.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-position: center;
  min-height: 100vh;
}
  
</style>