<template>
  <section>
    <div class="container mt-4 p-2">
    <h2 class="text-center mb-4 fw-bold text-light">Admin Dashboard</h2>

    <div class="d-flex justify-content-center mb-4 flex-wrap gap-2">
      <button class="btn btn-primary px-4" @click="openAddModal">
        <i class="bi bi-plus-circle me-2"></i> Add New Product
      </button>

      <button class="btn px-4" :class="showOrders ? 'btn-outline-danger' : 'btn-outline-success'" @click="toggleOrders">
        <i :class="showOrders ? 'bi bi-box-seam' : 'bi bi-receipt'"></i>
        {{ showOrders ? "Show Product List" : "Show User Orders" }}
      </button>

      <button class="btn btn-outline-info px-4" @click="toggleUsers">
        <i class="bi bi-people"></i>
        {{ showUsers ? "Show Product List" : "Show Users Profile" }}
      </button>
    </div>

    <!-- PRODUCTS TABLE -->
    <div v-if="!showOrders && !showUsers" class="card shadow-sm border-0 rounded-3">
      <div class="card-body">
        <h5 class="card-title mb-3 fw-semibold text-secondary">All Products</h5>
        <div v-if="loading" class="text-center py-4">
          <div class="spinner-border text-primary"></div>
          <p class="mt-2 text-muted">Loading products...</p>
        </div>
        <div v-else class="table-responsive">
          <table class="table table-hover table-striped align-middle text-center border">
            <thead class="table-dark">
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Price</th>
                <th>Availability</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in products" :key="product._id">
                <td>{{ product.name }}</td>
                <td class="text-muted small">{{ product.description }}</td>
                <td class="fw-semibold">₱{{ product.price.toLocaleString() }}</td>
                <td>
                  <span :class="product.isActive ? 'text-success fw-bold' : 'text-danger fw-bold'">
                    {{ product.isActive ? "Available" : "Unavailable" }}
                  </span>
                </td>
                <td>
                  <div class="d-flex justify-content-center gap-2">
                    <button class="action-btn update-btn" @click="startEdit(product)">
                      <i class="bi bi-pencil-square me-1"></i> Update
                    </button>
                    <button v-if="product.isActive" class="action-btn disable-btn" @click="archiveProduct(product._id)">
                      <i class="bi bi-x-circle me-1"></i> Disable
                    </button>
                    <button v-else class="action-btn enable-btn" @click="activateProduct(product._id)">
                      <i class="bi bi-check-circle me-1"></i> Enable
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ORDERS TABLE -->
    <div v-if="showOrders && !showUsers">
      <h4 class="text-center mb-4 fw-bold text-secondary">User Orders</h4>
      <div v-if="ordersLoading" class="text-center py-4">
        <div class="spinner-border text-primary"></div>
        <p class="mt-2 text-muted">Loading user orders...</p>
      </div>
      <div v-else-if="orders.length === 0" class="alert alert-info text-center fw-semibold">
        No user orders found.
      </div>
      <div v-for="order in orders" :key="order._id" class="card mb-4 shadow-sm border-0 rounded-3">
        <div class="card-header bg-primary text-white fw-semibold">
          <i class="bi bi-person-badge me-2"></i>
          Order for user
          <code>
            {{ order.userId?.firstName || "Unknown" }} 
            ({{ order.userId?.email || "No email" }})
          </code>
        </div>
        <div class="card-body bg-light">
          <p class="mb-1"><strong>Order ID:</strong> <span class="text-muted">{{ order._id }}</span></p>
          <p class="mb-1"><strong>Purchased on:</strong> {{ formatDate(order.createdAt || order.orderedOn) }}</p>
          <div class="table-responsive mt-3">
            <table class="table table-striped table-bordered mt-3 align-middle text-center">
              <thead class="table-secondary">
                <tr>
                  <th>Product</th>
                  <th>Quantity</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in order.productsOrdered" :key="item.productId?._id || item.nameSnapshot">
                  <td>{{ item.productId?.name || "Deleted Product" }}</td>
                  <td>{{ item.quantity }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mt-3 fw-bold text-end text-danger fs-5">
            Total: ₱{{ order.totalPrice ? order.totalPrice.toLocaleString() : 0 }}
          </p>
        </div>
      </div>
    </div>

    <!-- USERS PROFILE TABLE -->
    <div v-if="showUsers" class="card shadow-sm border-0 rounded-3 mt-3 p-3">
        <h5 class="mb-3 fw-semibold text-secondary">All Users</h5>
        <div v-if="usersLoading" class="text-center py-3">
            <div class="spinner-border text-primary"></div>
            <p class="mt-2 text-muted">Loading users...</p>
        </div>
        <div v-else-if="users.length === 0" class="alert alert-info text-center">
            No users found.
        </div>
        <div v-else class="table-responsive">
            <table class="table table-hover table-striped align-middle text-center border">
                <thead class="table-dark">
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Account Type</th>
                        <th>Change Role</th> </tr>
                </thead>
                <tbody>
                    <tr v-for="u in users" :key="u._id">
                        <td>{{ u.firstName }}</td>
                        <td>{{ u.lastName }}</td>
                        <td>{{ u.email }}</td>
                        <td>{{ u.isAdmin ? "Admin" : "Customer" }}</td>
                        <td>
                            <button
                                v-if="u._id !== global.user.id"
                                class="action-btn"
                                :class="u.isAdmin ? 'disable-btn' : 'enable-btn'"
                                @click="toggleAdmin(u)"
                            >
                                <i :class="u.isAdmin ? 'bi bi-person-x' : 'bi bi-person-check'"></i>
                                {{ u.isAdmin ? "Make Customer" : "Make Admin" }}
                            </button>
                            <span v-else class="text-info fw-bold small">Current User</span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- ADD PRODUCT MODAL (UNCHANGED) -->
    <div class="modal fade" id="addProductModal" tabindex="-1" aria-labelledby="addProductModalLabel" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content p-3 border-0 shadow-lg rounded-4">
          <div class="modal-header border-0">
            <h5 class="modal-title fw-semibold" id="addProductModalLabel">Add New Product</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="createProduct">
              <div class="mb-3">
                <label class="form-label fw-semibold">Name</label>
                <input v-model="newProduct.name" type="text" class="form-control" required/>
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Description</label>
                <textarea v-model="newProduct.description" class="form-control" required></textarea>
              </div>
              <div class="mb-3">
                <label class="form-label fw-semibold">Price</label>
                <input v-model="newProduct.price" type="number" class="form-control" required/>
              </div>
              <div class="text-end">
                <button type="button" class="btn btn-outline-secondary me-2" data-bs-dismiss="modal">Cancel</button>
                <button type="submit" class="btn btn-success">Add Product</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- EDIT PRODUCT MODAL (UNCHANGED) -->
    <div v-if="editingProduct" class="modal fade show" style="display: block; background-color: rgba(0, 0, 0, 0.5)">
      <div class="modal-dialog">
        <div class="modal-content p-3 border-0 shadow-lg rounded-4">
          <h5 class="modal-title mb-3 fw-semibold">Edit Product</h5>
          <input v-model="editingProduct.name" class="form-control mb-2" placeholder="Product Name"/>
          <textarea v-model="editingProduct.description" class="form-control mb-2" placeholder="Description"></textarea>
          <input v-model="editingProduct.price" type="number" class="form-control mb-2" placeholder="Price"/>
          <div class="text-end">
            <button class="btn btn-primary me-2" @click="saveEdit">Save</button>
            <button class="btn btn-outline-secondary" @click="cancelEdit">Cancel</button>
          </div>
        </div>
      </div>
    </div>

  </div>
  </section>
  
</template>

<script setup>
import { ref, onMounted } from "vue";
import { Modal } from "bootstrap";
import { useGlobalStore } from "../stores/global";
import api from "../api";
import { notyf } from "../stores/notyf";

const global = useGlobalStore();

const products = ref([]);
const loading = ref(false);

const showOrders = ref(false);
const orders = ref([]);
const ordersLoading = ref(false);

const showUsers = ref(false);
const users = ref([]);
const usersLoading = ref(false);

const newProduct = ref({ name: "", description: "", price: "" });
const editingProduct = ref(null);
let addModal = null;

// --- FETCH FUNCTIONS ---
const fetchProducts = async () => {
  loading.value = true;
  try {
    const res = await api.get("/products/all", { headers: { Authorization: `Bearer ${global.user.token}` } });
    products.value = res.data.products || res.data;
  } catch (err) {
    console.error("Error fetching products:", err);
  } finally {
    loading.value = false;
  }
};

const fetchOrders = async () => {
  ordersLoading.value = true;
  try {
    const res = await api.get("/orders/all-orders", { headers: { Authorization: `Bearer ${global.user.token}` } });
    orders.value = res.data.orders || res.data;
  } catch (err) {
    console.error("Error fetching orders:", err);
  } finally {
    ordersLoading.value = false;
  }
};

const fetchUsers = async () => {
  usersLoading.value = true;
  try {
    const res = await api.get("/users/all", { headers: { Authorization: `Bearer ${global.user.token}` } });
    users.value = res.data.users || res.data;
  } catch (err) {
    console.error("Error fetching users:", err);
  } finally {
    usersLoading.value = false;
  }
};

// --- TOGGLE FUNCTIONS ---
const toggleOrders = async () => {
  showOrders.value = !showOrders.value;
  showUsers.value = false;
  if (showOrders.value) await fetchOrders();
};

const toggleUsers = async () => {
  showUsers.value = !showUsers.value;
  showOrders.value = false;
  if (showUsers.value) await fetchUsers();
};

// --- PRODUCT FUNCTIONS ---
const createProduct = async () => {
  try {
    await api.post("/products", newProduct.value, { headers: { Authorization: `Bearer ${global.user.token}` } });
    notyf.success("Product added successfully!");
    newProduct.value = { name: "", description: "", price: "" };
    fetchProducts();
    addModal.hide();
  } catch {
    notyf.error("Error creating product.");
  }
};

const startEdit = (p) => editingProduct.value = { ...p };
const saveEdit = async () => {
  try {
    await api.patch(`/products/${editingProduct.value._id}/update`, editingProduct.value, { headers: { Authorization: `Bearer ${global.user.token}` } });
    notyf.success("Product updated successfully!");
    editingProduct.value = null;
    fetchProducts();
  } catch {
    notyf.error("Failed to update product.");
  }
};
const cancelEdit = () => editingProduct.value = null;

const archiveProduct = async (id) => {
  await api.patch(`/products/${id}/archive`, {}, { headers: { Authorization: `Bearer ${global.user.token}` } });
  fetchProducts();
};
const activateProduct = async (id) => {
  await api.patch(`/products/${id}/activate`, {}, { headers: { Authorization: `Bearer ${global.user.token}` } });
  fetchProducts();
};

const formatDate = (d) => new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

onMounted(() => {
  fetchProducts();
  const modalEl = document.getElementById("addProductModal");
  if (modalEl) addModal = new Modal(modalEl);
});

const openAddModal = () => addModal?.show();

const toggleAdmin = async (user) => {
  const newRole = !user.isAdmin;
  try {
    // Corrected route that matches your backend definition
    const res = await api.patch(
      `/users/${user._id}/set-as-admin`, // <-- Fixed endpoint
      { isAdmin: newRole }, // You might need to check if your backend needs this body, or just the PATCH
      { headers: { Authorization: `Bearer ${global.user.token}` } }
    );
    // Optimistically update the user object in the local 'users' array
    user.isAdmin = newRole;
    notyf.success(
      `${user.firstName} is now a ${newRole ? "Admin" : "Customer"}.`
    );
  } catch (err) {
    console.error("Error toggling admin status:", err);
    notyf.error("Failed to change user role.");
  }
};

</script>


<style scoped>

.card {
    background: rgba(255, 255, 255, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.25);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(31, 38, 135, 0.25);
    transition: transform 0.2s ease, box-shadow 0.3s ease;
}

.card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
}

.card-header code {
  background: rgba(255, 255, 255, 0.15);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.9rem;
  color: #fff;
}
.table th,
.table td {
  vertical-align: middle;
}


.action-btn {
  border: none;
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.25s ease;
  color: white;
}

.update-btn {
  background-color: #3b82f6;
}
.update-btn:hover {
  background-color: #2563eb;
}

.disable-btn {
  background-color: #ef4444;
}
.disable-btn:hover {
  background-color: #dc2626;
}

.enable-btn {
  background-color: #16a34a;
}
.enable-btn:hover {
  background-color: #15803d;
}

section {
  background-image: url('../assets/images/homebg1.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-position: center;
  height: 100vh;
  width: auto;

}


</style>
