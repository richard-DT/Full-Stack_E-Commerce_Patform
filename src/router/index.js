import { createRouter, createWebHistory } from "vue-router";
import { useGlobalStore } from "../stores/global";

import Home from "../pages/Home.vue";
import RegisterPage from "../pages/RegisterPage.vue";
import LoginPage from "../pages/LoginPage.vue";
import ProductsPage from "../pages/ProductsPage.vue";
import ProductDetails from "../pages/ProductDetails.vue";
import CartViewPage from "../pages/CartViewPage.vue";
import ProfilePage from "../pages/ProfilePage.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/register", component: RegisterPage, meta: { requiresGuest: true } },
  { path: "/login", component: LoginPage, meta: { requiresGuest: true } },
  { path: "/products", component: ProductsPage},
  { path: "/products/:id", component: ProductDetails},
  { path: "/cart", component: CartViewPage, meta: { requiresAuth: true, userOnly: true }},
  { path: "/profile", component: ProfilePage, meta: { requiresAuth: true, userOnly: true }},
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  const global = useGlobalStore();

  if (global.user.token && global.user.email === null) {
    try {
      await global.getUserDetails(global.user.token);
    } catch (error) {
      console.error("Error fetching user details:", error);
      localStorage.removeItem("token");
      return next("/login");
    }
  }

  const isLoggedIn = !!global.user.token;
  const isAdmin = global.user.isAdmin;

  if (to.meta.requiresAuth && !isLoggedIn) {
    alert("You must log in first.");
    return next("/login");
  }

  // Guest-only pages (login/register)
  if (to.meta.requiresGuest && isLoggedIn) {
    return next("/products");
  }

  if (isAdmin) {
    if (to.path === "/" || to.path === "/cart" || to.path === "/profile" || to.path.match(/^\/products\/\w+/)) {
      return next("/products"); 
    }
  }

  next();
});

export default router;
