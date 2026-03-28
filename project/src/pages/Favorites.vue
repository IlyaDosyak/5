<script setup>
import FilmsContainer from "@/components/FilmsContainer.vue";
import Loader from "@/components/Loader.vue";
import { useFilms } from "@/composables/useFilms";
import { onMounted } from "vue";

const { films, loading, fetchFilms } = useFilms();

onMounted(async () => {
  fetchFilms("favorites");
});
</script>
<template>
  <div class="container py-3 my-3 shadow-lg rounded-3 bg-body-tertiary">
    <Loader v-if="loading" />
    <FilmsContainer v-else :films="films" />
  </div>
</template>
