<template>

  <section>
    <div class="container mt-5">
    <h2 class="text-center text-light mb-4 bi bi-cart"> My Cart</h2>

    <!-- Loading Spinner -->
    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary"></div>
    </div>

    <!-- Empty Cart -->
    <div v-else-if="cartItems.length === 0" class="alert alert-info text-center">
      Your cart is empty.
    </div>

    <!-- Cart Table -->
    <div v-else class="card shadow-sm p-3">
      <table class="table align-middle">
        <thead class="table-dark text-center">
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody class="text-center">
          <tr v-for="item in cartItems" :key="item._id" :class="{ 'table-secondary text-muted': !item.product?._id }">
            
            <td>
              <span v-if="item.product?.name">
                {{ item.product.name }}
              </span>
              <span v-else>Deleted Product</span>
            </td>

           
            <td>₱{{ (item.product?.price || 0).toLocaleString() }}</td>

            
            <td>
              <div class="d-flex justify-content-center align-items-center">
                <button class="btn btn-sm btn-outline-secondary" @click="updateQuantity(item, -1)" :disabled="loading || !item.product?._id">-</button>
                <span class="mx-2">{{ item.quantity }}</span>
                <button class="btn btn-sm btn-outline-secondary" @click="updateQuantity(item, 1)" :disabled="loading || !item.product?._id">＋</button>
              </div>
            </td>

            
            <td>
              ₱{{ ((item.product?.price || 0) * item.quantity).toLocaleString() }}
            </td>

            
            <td>
              <button class="btn btn-danger btn-sm" @click="removeItem(item.product?._id)" :disabled="loading">Remove</button>
            </td>
          </tr>
        </tbody>
      </table>

      
      <div class="text-end mt-3">
        <h5 class="fw-bold">Total: ₱{{ totalPrice.toLocaleString() }}</h5>
        <button class="btn btn-warning me-2" @click="clearCart" :disabled="loading">Clear Cart</button>
        <button class="btn btn-success" :disabled="loading" @click="checkoutCart">
          Proceed to Checkout
        </button>

      </div>
    </div>
  </div>
  </section>
  
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useGlobalStore } from "../stores/global";
import api from "../api";
import { notyf } from '../stores/notyf';
import { useRouter } from 'vue-router';

const router = useRouter();

const global = useGlobalStore();

const loading = ref(false);
const cartItems = ref([]);


const totalPrice = computed(() =>
  cartItems.value.reduce((sum, item) => {
    const price = item.product?.price || 0;
    return sum + price * item.quantity;
  }, 0)
);


const fetchCart = async () => {
  loading.value = true;
  try {
    const res = await api.get("/cart/get-cart", {
      headers: { Authorization: `Bearer ${global.user.token}` },
    });

    console.log("Cart Response:", res.data);
    cartItems.value = res.data[0]?.cartItems || [];
  } catch (err) {
    console.error("Error fetching cart:", err);
    notif.error("Failed to load cart");
  } finally {
    loading.value = false;
  }
};


const updateQuantity = async (item, change) => {
  if (!item.product?._id) {
    console.warn("Cannot update deleted product:", item);
    return;
  }

  const newQuantity = item.quantity + change;
  if (newQuantity < 1) return;

  try {
    loading.value = true;

    
    await api.patch(
      "/cart/update-cart-quantity",
      {
        productId: item.product._id,
        quantity: Number(newQuantity),
      },
      {
        headers: { Authorization: `Bearer ${global.user.token}` },
      }
    );

    await fetchCart();
  } catch (err) {
    console.error(
      "Error updating quantity:",
      err.response?.data || err.message
    );
    if (err.response?.status === 400) {
      notyf.error("Invalid request. Make sure the product still exists.");
    } else {
      notyf.error("Failed to update item quantity.");
    }
  } finally {
    loading.value = false;
  }
};


const removeItem = async (productId) => {
  if (!productId || !confirm("Remove this item from your cart?")) return;

  try {
    loading.value = true;
    await api.patch(`/cart/${productId}/remove-from-cart`, {}, {
      headers: { Authorization: `Bearer ${global.user.token}` },
    });
    await fetchCart();
  } catch (err) {
    console.error("Error removing item:", err);
  } finally {
    loading.value = false;
  }
};

const checkoutCart = async () => {
  if (cartItems.value.length === 0) {
    notyf.error("Your cart is empty.");
    return;
  }

  if (!confirm("Proceed to checkout?")) return;

  try {
    loading.value = true;

    await api.post(
      "/orders/checkout", 
      {
        items: cartItems.value.map(item => ({
          productId: item.product._id,
          quantity: item.quantity
        }))
      },
      {
        headers: { Authorization: `Bearer ${global.user.token}` },
      }
    );

    notyf.success("Order placed successfully!");

    cartItems.value = [];
    await api.put("/cart/clear-cart", {}, {
      headers: { Authorization: `Bearer ${global.user.token}` },
    });

    await new Promise((r) => setTimeout(r, 10));
    router.push('/profile');

  } catch (err) {
    console.error("Checkout failed:", err);
    notyf.error("Failed to complete checkout.");
  } finally {
    loading.value = false;
  }
};



const clearCart = async () => {
  if (!confirm("Clear all items from your cart?")) return;

  try {
    loading.value = true;
    await api.put("/cart/clear-cart", {}, {
      headers: { Authorization: `Bearer ${global.user.token}` },
    });
    cartItems.value = [];
  } catch (err) {
    console.error("Error clearing cart:", err);
  } finally {
    loading.value = false;
  }
};


onMounted(fetchCart);
</script>

<style scoped>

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
  background-image: url('../assets/images/homebg8.jpg');
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-position: center;
  height: 100vh;
  width: auto;

}
  
</style>