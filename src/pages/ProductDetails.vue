<template>

  <section>
    <div class="container mt-4">

    <div class="mb-4">
      <button class="btn btn-primary" @click="router.back()">
        &larr; Back to Catalog
      </button>
    </div>

 
    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status"></div>
      <p class="mt-2">Loading product details...</p>
    </div>


    <div v-else-if="product" class="card shadow-lg">
      <div class="card-header bg-primary text-white text-center p-3">
        <h1 class="h3 mb-0">{{ product.name }}</h1>
      </div>

      <div class="card-body p-2">
        <div class="row">
          <!-- Product Image -->
          <div class="col-md-5 mb-4 mb-md-0">
            <img
              :src="product.image || 'https://placehold.co/600x400/eeeeee/333333?text=No+Image'"
              alt="Product image"
              class="img-fluid rounded shadow-sm"
              style="max-height: 300px; width: 100%; object-fit: contain;"
            />
          </div>

          <!-- Product Info -->
          <div class="col-md-7">
            <p class="lead mt-3">{{ product.description }}</p>
            <hr>
            <div class="mb-3">
              <span class="text-muted fs-5 me-2">Price:</span>
              <span class="fs-4 fw-bold text-danger">₱{{ product.price.toFixed(2) }}</span>
            </div>

            <!-- Quantity Selector -->
            <div class="mb-4">
              <label for="quantityInput" class="form-label fw-bold">Quantity:</label>
              <div class="input-group" style="width: 150px;">
                <button class="btn btn-outline-secondary" type="button" @click="decrementQuantity" :disabled="quantity <= 1">-</button>
                <input type="number" class="form-control text-center" id="quantityInput" v-model.number="quantity" min="1" @change="validateQuantity">
                <button class="btn btn-outline-secondary" type="button" @click="incrementQuantity">+</button>
              </div>
            </div>
            <button
              :class="isLoggedIn ? 'btn btn-primary btn-lg w-100' : 'btn btn-warning btn-lg w-100'"
              @click="addToCart"
            >
              {{ isLoggedIn ? 'Add to Cart' : 'Log in to Add to Cart' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="alert alert-warning text-center my-5">
      Product not found. Please check the URL.
    </div>

    <!-- Login Modal -->
    <div v-if="showLoginModal" class="modal-backdrop">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Login Required</h5>
            <button type="button" class="btn-close" @click="showLoginModal = false"></button>
          </div>
          <div class="modal-body">
            <p>You need to log in to add products to your cart.</p>
            <RouterLink to="/login" class="btn btn-primary me-2" @click="showLoginModal = false">Login</RouterLink>
            <RouterLink to="/register" class="btn btn-outline-secondary" @click="showLoginModal = false">Register</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
  </section>
  
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useGlobalStore } from '../stores/global';
import api from '../api';
import { notyf } from '../stores/notyf';

import Electric_Kettle from '../assets/images/Electric_Kettle.jpg';
import Meat_Grinder from '../assets/images/Meat_Grinder.jpg';
import Air_Fryer from '../assets/images/Air_Fryer.jpg';
import Induction_Cooker from '../assets/images/Induction_Cooker.jpg';
import Rice_Cooker from '../assets/images/Rice_Cooker.jpg';
import Wall_Fan from '../assets/images/Wall_Fan.jpg';
import Microwave_Oven from '../assets/images/Microwave_Oven.jpg';
import Convection_Oven from '../assets/images/Convection_Oven.jpg';
import Refrigerator from '../assets/images/Refrigerator.jpg';
import Aircon from '../assets/images/Aircon.jpg';

const route = useRoute();
const router = useRouter();
const global = useGlobalStore();

const product = ref(null);
const loading = ref(true);
const quantity = ref(1);
const showLoginModal = ref(false);

const isLoggedIn = computed(() => !!global.user.token);

const productId = route.params.id;

const localImageMap = {
    "Electric_Kettle": Electric_Kettle,
    "Meat_Grinder": Meat_Grinder,
    "Air_Fryer": Air_Fryer,
    "Induction_Cooker": Induction_Cooker,
    "Rice_Cooker": Rice_Cooker,
    "Wall_Fan": Wall_Fan,
    "Microwave_Oven": Microwave_Oven,
    "Convection_Oven": Convection_Oven,
    "Refrigerator": Refrigerator,
    "Aircon": Aircon,
};


const fetchProduct = async () => {
    loading.value = true;
    try {
        const res = await api.get(`/products/${productId}`);
        const productData = res.data;

        const localImage = localImageMap[productData.name];
        product.value = {
            ...productData,
            image: localImage || productData.image // Use local image if available
        };
        
    } catch (err) {
        console.error(err);
        product.value = null;
    } finally {
        loading.value = false;
    }
};


const incrementQuantity = () => quantity.value++;
const decrementQuantity = () => { if (quantity.value > 1) quantity.value--; };
const validateQuantity = () => { if (quantity.value < 1) quantity.value = 1; };

const addToCart = async () => {
  if (!isLoggedIn.value) {
    showLoginModal.value = true;
    return;
  }

  try {
    const subtotal = product.value.price * quantity.value;

    await api.post('/cart/add-to-cart', {
      productId: product.value._id,
      quantity: quantity.value,
      subtotal: subtotal
    });

    notyf.success(`Added ${quantity.value} of "${product.value.name}" to your cart!`);

    router.push('/cart');
    await new Promise((r) => setTimeout(r, 10));

  } catch (err) {
    console.error(err.response || err);
    notyf.error(err.response?.data?.message || 'Failed to add product to cart');
  }
};


onMounted(fetchProduct);
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: auto%;
  height: auto%;
  background-color: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1050;
}
.modal-dialog {
  background-color: white;
  color: black;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.card {
  background: rgba(255, 255, 255, 0.8);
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
  background-image: url('../assets/images/homebg6.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-position: center;
  height: 100vh;
  width: auto;

}

</style>
