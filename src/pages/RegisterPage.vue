<template>
  <section>
    <div class="container mt-5">
    <h2 class="text-center mb-4">Register</h2>
    <div class="col-md-6 mx-auto">
      <form @submit.prevent="handleRegister">
        <div class="mb-3">
          <label for="firstName" class="form-label">First Name</label>
          <input v-model="firstName" type="text" class="form-control" id="firstName" required />
        </div>

        <div class="mb-3">
          <label for="lastName" class="form-label">Last Name</label>
          <input v-model="lastName" type="text" class="form-control" id="lastName" required />
        </div>

        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <input v-model="email" type="email" class="form-control" id="email" required />
        </div>

        <div class="mb-3">
          <label for="mobileNo" class="form-label">Mobile Number</label>
          <input
            v-model="mobileNo"
            type="text"
            class="form-control"
            id="mobileNo"
            minlength="11"
            maxlength="11"
            required
          />
        </div>

        <div class="mb-3">
          <label for="password" class="form-label">Password</label>
          <input v-model="password" type="password" class="form-control" id="password" required />
        </div>

        <div class="mb-3">
          <label for="confirmPassword" class="form-label">Confirm Password</label>
          <input
            v-model="confirmPassword"
            type="password"
            class="form-control"
            id="confirmPassword"
            required
          />
        </div>
        <div class="text-center">
          <button
          type="submit"
          :class="['btn w-100', allFieldsFilled ? 'btn-primary' : 'btn-danger']"
          :disabled="loading"
        >
          {{ allFieldsFilled ? 'Register' : 'Pls enter your registration details...' }}
        </button>
        </div>
        


      </form>

      <p class="text-center mt-3">
        Already have an account?
        <RouterLink to="/login">Click here</RouterLink>
      </p>
    </div>
  </div>
  </section>
  
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import api from "../api";
import { notyf } from '../stores/notyf';

const router = useRouter();
const loading = ref(false);

const firstName = ref("");
const lastName = ref("");
const email = ref("");
const mobileNo = ref("");
const password = ref("");
const confirmPassword = ref("");

const allFieldsFilled = computed(() => {
  return (
    firstName.value.trim() &&
    lastName.value.trim() &&
    email.value.trim() &&
    mobileNo.value.trim() &&
    password.value.trim() &&
    confirmPassword.value.trim()
  );
});

const handleRegister = async () => {
  if (password.value !== confirmPassword.value) {
    notyf.error("Passwords do not match!");
    return;
  }

  loading.value = true;
  try {
    await api.post("/users/register", {
      firstName: firstName.value,
      lastName: lastName.value,
      email: email.value,
      mobileNo: mobileNo.value,
      password: password.value,
    });

    notyf.success("Registration successful! Redirecting to login...");
    await new Promise((r) => setTimeout(r, 10));
    router.push("/login");
  } catch (error) {
    console.error(error);
    notyf.error(error.response?.data?.message || "Registration failed.");
    await new Promise((r) => setTimeout(r, 10));
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>

section {
  background-image: url('../assets/images/homebg1.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-position: center;
}
  
</style>
