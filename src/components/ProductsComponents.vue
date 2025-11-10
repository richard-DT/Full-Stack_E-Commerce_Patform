<template>
  <section>

    <div class="container mt-5">
      <div class="card mb-4 p-3 shadow-sm search-card">
        <h3 class="h4 border-bottom pb-2 mb-3">Product Search</h3>

        <div class="mb-3">
          <label for="productName" class="form-label">Product Name:</label>
          <input 
            type="text" 
            class="form-control" 
            id="productName" 
            v-model="searchName"
            @keyup.enter="searchByName" 
            placeholder="Enter product name"
          >
        </div>

        <div class="row mb-3">
          <div class="col-md-6 mb-3 mb-md-0">
            <label for="minPrice" class="form-label">Minimum Price:</label>
            <div class="input-group">
              <button class="btn btn-outline-secondary" type="button" @click="decrementMinPrice">-</button>
              <input 
                type="number" 
                class="form-control text-center" 
                id="minPrice" 
                v-model.number="minPrice" 
                min="0"
                @keyup.enter="searchByPrice"
              >
              <button class="btn btn-outline-secondary" type="button" @click="incrementMinPrice">+</button>
            </div>
          </div>

          <div class="col-md-6">
            <label for="maxPrice" class="form-label">Maximum Price:</label>
            <div class="input-group">
              <button class="btn btn-outline-secondary" type="button" @click="decrementMaxPrice">-</button>
              <input 
                type="number" 
                class="form-control text-center" 
                id="maxPrice" 
                v-model.number="maxPrice" 
                min="0"
                @keyup.enter="searchByPrice"
              >
              <button class="btn btn-outline-secondary" type="button" @click="incrementMaxPrice">+</button>
            </div>
          </div>
        </div>

        <div class="d-flex gap-2">
          <button class="btn btn-primary" @click="searchByName">Search by Name</button>
          <button class="btn btn-primary" @click="searchByPrice">Search by Price</button>
          <button class="btn btn-danger" @click="clearSearch">Clear</button>
        </div>
      </div>
    </div>

    <!-- Products Catalog -->
    <div class="container mt-4">
      <div class="d-flex justify-content-between align-items-center mb-3 text-light">
        <h2>Products Catalog</h2>
      </div>

      <div v-if="loading" class="text-center my-5">
        <div class="spinner-border" role="status"></div>
      </div>

      <div v-else-if="filteredProducts.length === 0" class="alert alert-info text-center">
        No products found matching your criteria.
      </div>

      <div v-else class="row mb-5">
        <div
          v-for="product in filteredProducts"
          :key="product._id"
          class="col-lg-3 col-md-4 mb-4"
        >
          <div class="card h-100">
            <RouterLink :to="`/products/${product._id}`">
              <img
              v-if="product.image"
              :src="product.image"
              class="card-img-top product-img-fit"
              alt="Product image"
              />
            </RouterLink>
            
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">{{ product.name }}</h5>
              <p class="card-text">{{ product.description }}</p>
              <p class="fw-bold text-danger">₱{{ product.price.toLocaleString() }}</p>
              
              <div class="text-center mt-auto">
                <RouterLink class="btn btn-danger btn-sm" :to="`/products/${product._id}`">Details</RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "../api";
import { RouterLink } from 'vue-router';

import Electric_Kettle from '../assets/images/Electric_Kettle.jpg'
import Meat_Grinder from '../assets/images/Meat_Grinder.jpg'
import Air_Fryer from '../assets/images/Air_Fryer.jpg'
import Induction_Cooker from '../assets/images/Induction_Cooker.jpg'
import Rice_Cooker from '../assets/images/Rice_Cooker.jpg'
import Wall_Fan from '../assets/images/Wall_Fan.jpg'
import Microwave_Oven from '../assets/images/Microwave_Oven.jpg'
import Convection_Oven from '../assets/images/Convection_Oven.jpg'
import Refrigerator from '../assets/images/Refrigerator.jpg'
import Aircon from '../assets/images/Aircon.jpg'
import JuiceBlender from '../assets/images/JuiceBlender.jpg'
import TV from '../assets/images/TV.jpg'

const products = ref([]);
const filteredProducts = ref([]);
const loading = ref(true);

const searchName = ref("");
const minPrice = ref(0);
const maxPrice = ref(0);

const localImageMap = {
  // Use the EXACT product name from your database/API as the key:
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
  "Blender": JuiceBlender,
  "Smart TV": TV,
};


const fetchProducts = async () => {
  loading.value = true;
  try {
    const res = await api.get("/products/active");
    
    const productsWithLocalImages = res.data.map(product => {
      const localImage = localImageMap[product.name];
      
      return {
        ...product,
        image: localImage || product.image
      };
    });
    
    products.value = productsWithLocalImages; 
    
    filteredProducts.value = [...products.value]; // initially show all
  } catch (err) {
    console.error(err);

  } finally {
    loading.value = false;
  }
};

const searchByName = () => {
  filteredProducts.value = products.value.filter(p =>
    p.name.toLowerCase().includes(searchName.value.toLowerCase())
  );
};

const searchByPrice = () => {
  filteredProducts.value = products.value.filter(p =>
    (minPrice.value ? p.price >= minPrice.value : true) &&
    (maxPrice.value ? p.price <= maxPrice.value : true)
  );
};

const clearSearch = () => {
  searchName.value = "";
  minPrice.value = 0;
  maxPrice.value = 0;
  filteredProducts.value = [...products.value];
};

const incrementMinPrice = () => minPrice.value++;
const decrementMinPrice = () => minPrice.value = Math.max(0, minPrice.value - 1);
const incrementMaxPrice = () => maxPrice.value++;
const decrementMaxPrice = () => maxPrice.value = Math.max(0, maxPrice.value - 1);

onMounted(fetchProducts);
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


body {
  background: linear-gradient(135deg, #2c2f33, #23272a);
  color: #fff;
}

.card-body {
  color: black;
}

.card-title {
  font-weight: 600;
  color: black;
}

.btn-primary {
  background-color: rgba(0, 123, 255, 0.9);
  border: none;
  backdrop-filter: blur(10px);
}

.btn-primary:hover {
  background-color: rgba(0, 123, 255, 1);
}

input.form-control {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 255, 255, 1);
  color: black;
}

input.form-control::placeholder {
  color: rgba(255, 255, 255, 2);
}
.search-card {
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  color: black;
}

.product-img-fit {
  height: 250px;
  object-fit: contain; 
  padding: 10px; 
}

.card-body {
    text-align: left;
}

</style>

