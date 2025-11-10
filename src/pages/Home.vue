<template>
  <section> 
    <div> 
        <div class="container text-center mt-5">
          <div class="row">
            <div class="col-md-9">
              <PromotionalCarousel :slides="carouselSlides" />
            </div>
            <div class="col-md-3 card welcome-sidebar" id="welcome">
              <h3 class="mb-2">Start Your Shopping at R&R Express!</h3>            
              <div id="shipping" class="promo-image-container"> 
                <img 
                  :src="shippingImage" 
                  alt="Free Shipping Promo" 
                  class="img-fluid promo-image" 
                />
              </div>              
              <RouterLink to="/products" class="btn btn-md btn-primary mx-2 mt-auto">Browse Products
              </RouterLink>
            </div>
          </div>
        </div>
        
      </div>

    <div class="container promo-message-wrapper">
      <div class="promo-message-track">
        <span v-for="(msg, index) in promoMessages" :key="'first-'+index" class="promo-message">
          {{ msg }}
        </span>
        <span v-for="(msg, index) in promoMessages" :key="'second-'+index" class="promo-message">
          {{ msg }}
        </span>
      </div>
    </div>





    <div class="container mt-2">
      <h2 class="mb-4">Featured Products</h2>

      <div v-if="loading" class="text-center my-5">
        <div class="spinner-border" role="status"></div>
      </div>

      <div v-else-if="!featuredProducts || featuredProducts.length === 0" class="alert alert-info text-center">
        No featured products available.
      </div>

      <div v-else class="row">
        <div
          v-for="product in featuredProducts"
          :key="product._id"
          class="col-lg-3 col-md-3 col-sm-6 mb-4 pb-5"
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
            <div class="card-body d-flex flex-column text-start">
              <h5 class="card-title">{{ product.name }}</h5>
              <p class="card-text">{{ product.description }}</p>
              <p class="fw-bold text-danger">₱{{ product.price.toLocaleString() }}</p>

              <RouterLink
                :to="`/products/${product._id}`"
                class="btn btn-sm btn-danger mt-auto"
              >
                Details
              </RouterLink>
              </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import api from '../api';
import PromotionalCarousel from '../components/PromotionalCarousel.vue'; // 1. Import the new component
import promo1Image from '../assets/images/promo1.avif'
import promo2Image from '../assets/images/promo2.jpg'
import promo3Image from '../assets/images/promo3.png'
import shippingImage from '../assets/images/shipping.jpg'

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

const carouselSlides = ref([
  {
    image: promo1Image,
    alt: '11.11 Mega Sale Banner',
    
  },
  {
    image: promo2Image,
    alt: 'Electronics Deals Banner',
    
  },
  {
    image: promo3Image,
    alt: 'Free Shipping Promo',
    
  }
]);

const featuredProducts = ref([]);
const loading = ref(true);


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
  "Blender": JuiceBlender,
  "Smart TV": TV,
};


const fetchFeaturedProducts = async () => {
  loading.value = true;
  try {
    const res = await api.get('/products/active');
    
    const productsWithLocalImages = res.data.map(product => {
      const localImage = localImageMap[product.name];
      
      return {
        ...product,
        image: localImage || product.image 
      };
    });
    
    featuredProducts.value = productsWithLocalImages.slice(0, Math.min(4, productsWithLocalImages.length));
    
  } catch (err) {
    console.error(err);
    alert('Failed to load featured products');
  } finally {
    loading.value = false;
  }
};

onMounted(fetchFeaturedProducts);

const promoMessages = ref([
  "🎉 Mega Sale! Up to 50% off on selected products! Free shipping over ₱2000! 🎉",
  "🛒 New arrivals just landed! Check out the latest gadgets today! 🛒",
  "🔥 Limited Time Offer: Buy 1 Get 1 Free on select items! 🔥",
  "🎁 Special Promo: Free gift on orders above ₱3000! 🎁",
  "⚡ Flash Deals! Grab your favorite appliances before they run out! ⚡",
  "💳 Use code RR10 to get 10% off on your first order! 💳",
  "🚚 Fast & Free Delivery available nationwide! 🚚",
  "🏷️ Clearance Sale! Up to 70% off – while stocks last! 🏷️",
  "🌟 Exclusive Online Deals! Only on our website! 🌟",
  "🎶 Shopping made fun! Enjoy discounts and free shipping today! 🎶"
]);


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

.welcome-sidebar {

  height: 400px; 
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background-color: maroon;
  color: white;
}
.promo-image-container {
  flex-grow: 1; 
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}
.promo-image {
    max-height: 100%;
    width: auto;
}

.product-img-fit {
  height: 250px; 
  object-fit: contain; 
  padding: 10px; 
}

.product-link-card {
  text-decoration: none; 
  color: inherit;
}

.card-body {
    text-align: left;
}
section {
  background-image: url('../assets/images/homebg5.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-position: center;
}

.promo-message-wrapper {
  overflow: hidden;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 10px;
}

.promo-message-track {
  display: flex;
  width: max-content; 
  white-space: nowrap;
  animation: scroll-left 20s linear infinite;
}

.promo-message {
  display: inline-block;
  margin-right: 50px;
  font-weight: bold;
  color: #d32f2f;
}

@keyframes scroll-left {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}


</style>