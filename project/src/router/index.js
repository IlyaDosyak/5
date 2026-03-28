import Catalog from "@/pages/Catalog.vue";
import Favorites from "@/pages/Favorites.vue";
import Film from "@/pages/Film.vue";
import Home from "@/pages/Home.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    component: Home,
  },
  {
    path: "/film/:id",
    component: Film,
  },
  {
    path: "/catalog",
    component: Catalog,
  },
  {
    path: "/favorites",
    component: Favorites,
  },
  
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
