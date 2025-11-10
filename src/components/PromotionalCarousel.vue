<template>
  <div class="carousel-container">
    <div id="promoCarousel" class="carousel slide" data-bs-ride="carousel">

      <div class="carousel-inner">
        <div
          v-for="(slide, index) in slides"
          :key="index"
          class="carousel-item"
          :class="{ active: index === 0 }"
        >
          <img
            :src="slide.image"
            class="d-block w-100"
            :alt="slide.alt"
          />
          <div v-if="slide.caption" class="carousel-caption d-none d-md-block">
            <h5>{{ slide.caption }}</h5>
          </div>
        </div>
      </div>

      <button 
        class="carousel-control-prev" 
        type="button" 
        data-bs-target="#promoCarousel" 
        data-bs-slide="prev"
      >
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
      </button>

      <button 
        class="carousel-control-next" 
        type="button" 
        data-bs-target="#promoCarousel" 
        data-bs-slide="next"
      >
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Next</span>
      </button>

    </div>
  </div>
</template>

<script setup>
import { defineProps, onMounted, nextTick } from 'vue';
import * as bootstrap from 'bootstrap';

defineProps({
  slides: {
    type: Array,
    required: true,
    default: () => []
  }
});

onMounted(async () => {
  await nextTick();
  const carouselEl = document.getElementById('promoCarousel');
  if (carouselEl) {
    new bootstrap.Carousel(carouselEl, {
      interval: 3000,
      ride: 'carousel',
      wrap: true,
      pause: 'hover',
    });
  }
});
</script>

<style scoped>
.carousel-container {
  width: 100%;
  margin-bottom: 30px;
}

.carousel-item img {
  height: 400px;
  object-fit: cover;
}

.carousel-caption {
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 5px;
  padding: 10px 15px;
}

.carousel-control-prev-icon,
.carousel-control-next-icon {
  width: 3rem;
  height: 3rem;
}
</style>
