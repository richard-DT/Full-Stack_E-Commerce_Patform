import { defineStore } from "pinia";
import { reactive, ref } from "vue";
import api from "../api";

export const useGlobalStore = defineStore("global", () => {
  const user = reactive({
    token: localStorage.getItem("token"),
    email: null,
    firstName: null,
    isAdmin: null,
    isLoading: false,
  });

  const cart = ref([]);

  async function getUserDetails(token) {
    if (!token) {
      clearToken();
      return;
    }

    user.isLoading = true;
    try {
      const { data } = await api.get("/users/details", {
        headers: { Authorization: `Bearer ${token}` },
      });
      user.email = data.email;
      user.firstName = data.firstName;
      user.isAdmin = data.isAdmin;
    } catch (err) {
      console.error("Failed to fetch user details:", err);
      clearToken();
    } finally {
      user.isLoading = false;
    }
  }

  function setToken(token, email = null, isAdmin = null, firstName = null) {
    user.token = token;
    user.email = email;
    user.isAdmin = isAdmin;
    user.firstName = firstName;
    localStorage.setItem("token", token);
  }

  function isAuthenticated() {
    return !!user.token;
  }

  function clearToken() {
    user.token = null;
    user.email = null;
    user.firstName = null;
    user.isAdmin = null;
    localStorage.removeItem("token");
    cart.value = []; 
  }


  async function fetchCart() {
    if (!user.token) return;
    try {
      const { data } = await api.get("/cart", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      cart.value = data.items || [];
    } catch (err) {
      console.error("Failed to load cart:", err);
    }
  }

  function addToCart(item) {
    const existing = cart.value.find(i => i._id === item._id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.value.push({ ...item, quantity: 1 });
    }
  }

  function removeFromCart(productId) {
    cart.value = cart.value.filter(i => i._id !== productId);
  }

  function clearCart() {
    cart.value = [];
  }

  const cartCount = () =>
    cart.value.reduce((total, item) => total + (item.quantity || 1), 0);

  return {
    user,
    cart,
    getUserDetails,
    isAuthenticated,
    clearToken,
    setToken,

    fetchCart,
    addToCart,
    removeFromCart,
    clearCart,
    cartCount,
  };
});