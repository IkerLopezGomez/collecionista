import { createRouter, createWebHistory } from "vue-router";
import buscarPoke from "@/pages/index.vue";
import seleccionarPoke from "~/pages/lista.vue";
import infoPoke from "~/pages/pokemon/[name].vue";
import favoritos from "@/pages/favoritos.vue";

const routes = [
  { path: "/", component: buscarPoke },
  { path: "/lista", component: seleccionarPoke },
  { path: "/pokemon/:name", component: infoPoke },
  { path: "/favoritos", component: favoritos },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
