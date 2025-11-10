<template>
  <section>
    <div class="container mt-5">
      <h2 class="text-center mb-4">My Profile</h2>

      <!-- User Details -->
      <div class="row justify-content-center">
        <div class="col-md-4 card p-3 mb-4 shadow-sm text-center">
        <p><strong>First Name:</strong> {{ user.firstName }}</p>
        <p><strong>Last Name:</strong> {{ user.lastName }}</p>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Account Type: </strong>{{ user.isAdmin ? 'admin' : 'customer'}}</p>
        <div>
          <button
          class="btn btn-sm btn-primary"
          @click="showModal = true"
        >
          Change Password
        </button>
        </div>
        
      </div>
      </div>
      
      <div
        v-if="showModal"
        class="modal fade show"
        tabindex="-1"
        style="display: block;"
        aria-labelledby="changePasswordModalLabel"
        aria-modal="true"
        role="dialog"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content rounded-3 shadow">
            <div class="modal-header">
              <h5 class="modal-title fw-bold" id="changePasswordModalLabel">
                Change Password
              </h5>
              <button
                type="button"
                class="btn-close"
                @click="closeModal"
                aria-label="Close"
              ></button>
            </div>

            <div class="modal-body">
              <form @submit.prevent="handlePasswordChange">
                <div class="mb-3">
                  <label class="form-label">Current Password</label>
                  <input
                    type="password"
                    v-model="currentPassword"
                    class="form-control"
                    placeholder="Enter current password"
                    required
                  />
                </div>

                <div class="mb-3">
                  <label class="form-label">New Password</label>
                  <input
                    type="password"
                    v-model="newPassword"
                    class="form-control"
                    placeholder="Enter new password"
                    required
                  />
                </div>

                <div class="d-flex justify-content-end">
                  <button
                    type="button"
                    class="btn btn-secondary me-2"
                    @click="closeModal"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    class="btn btn-primary"
                    :disabled="isUpdating"
                  >
                    <span v-if="isUpdating" class="spinner-border spinner-border-sm me-2"></span>
                    Update Password
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <!-- Modal backdrop -->
      <div v-if="showModal" class="modal-backdrop fade show"></div>

      <!-- Order History -->
      <div class="card p-3 shadow-sm">
        <h5 class="mb-3">Order History</h5>

        <div v-if="loading" class="text-center my-3">
          <div class="spinner-border text-primary"></div>
        </div>

        <div v-else-if="orders.length === 0" class="alert alert-info text-center">
          You have no orders yet.
        </div>

        <div v-else>
          <div v-for="order in orders" :key="order._id" class="mb-4">
            <h6>Order ID: {{ order._id }}</h6>
            <p><strong>Date:</strong> {{ new Date(order.createdAt).toLocaleString() }}</p>

            <table class="table align-middle text-center">
              <thead class="table-dark">
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in order.productsOrdered" :key="item.productId || item.nameSnapshot">
                  <td>{{ item.nameSnapshot }}</td>
                  <td>₱{{ (item.priceSnapshot || 0).toLocaleString() }}</td>
                  <td>{{ item.quantity }}</td>
                  <td>₱{{ ((item.priceSnapshot || 0) * item.quantity).toLocaleString() }}</td>
                </tr>
              </tbody>
            </table>

            <p class="text-end fw-bold">Total: ₱{{ order.totalPrice.toLocaleString() }}</p>
            <hr />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useGlobalStore } from "../stores/global";
import api from "../api";
import { notyf } from "../stores/notyf";

const global = useGlobalStore();
const user = ref({ firstName: "", lastName: "", email: "" });
const orders = ref([]);
const loading = ref(false);

const currentPassword = ref("");
const newPassword = ref("");
const isUpdating = ref(false);

// Modal control
const showModal = ref(false);

const fetchProfile = async () => {
  try {
    const res = await api.get("/users/details", {
      headers: { Authorization: `Bearer ${global.user.token}` },
    });
    user.value = res.data;
  } catch (err) {
    notyf.error("Failed to load profile");
  }
};

const fetchOrders = async () => {
  loading.value = true;
  try {
    const res = await api.get("/orders/my-orders", {
      headers: { Authorization: `Bearer ${global.user.token}` },
    });
    orders.value = res.data.orders || [];
  } catch (err) {
    notyf.error("Failed to load order history");
  } finally {
    loading.value = false;
  }
};

// Close modal helper
const closeModal = () => {
  showModal.value = false;
  currentPassword.value = "";
  newPassword.value = "";
};

// Password update
const handlePasswordChange = async () => {
  if (newPassword.value.length < 8) {
    notyf.error("New password must be at least 8 characters long.");
    return;
  }

  isUpdating.value = true;

  try {
    await api.patch(
      "/users/update-password",
      { currentPassword: currentPassword.value, newPassword: newPassword.value },
      { headers: { Authorization: `Bearer ${global.user.token}` } }
    );

    notyf.success("Password updated successfully!");

    // Refresh page to reset modal and clear console
    window.location.reload();

  } catch (err) {
    // Show user-friendly notification only
    const message =
      err.response?.data?.message || "Failed to update password.";
    notyf.error(message);

    // Do NOT log anything to the console
  } finally {
    isUpdating.value = false;
  }
};



onMounted(() => {
  fetchProfile();
  fetchOrders();
});
</script>

<style scoped>
.card {
  background: rgba(255, 255, 255, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.25);
  transition: transform 0.2s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
}

section {
  background-image: url("../assets/images/homebg1.jpg");
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-position: center;
  min-height: 100vh;
}

.modal-content {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(6px);
}

.modal-backdrop {
  z-index: 1040;
}
</style>
