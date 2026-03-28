<script setup>
import { ref, computed, watch, watchEffect } from "vue";

const props = defineProps({
  films: Array,
  require: true,
});

const genres = computed(() => {
  const unique = [...new Set(props.films.flatMap((film) => film.genres))];
  return ["Все жанры", ...unique];
});

const selectedGenre = ref(localStorage.getItem("film_genre") ?? "Все жанры");
const sortBy = ref(localStorage.getItem("film_sort") ?? "rating");

const searchQuery = ref(localStorage.getItem("film_search") ?? "");

const filteredFilms = computed(() => {
  let result = props.films;

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase();
    result = result.filter((f) => f.name.toLowerCase().includes(q));
  }

  if (selectedGenre.value !== "Все жанры") {
    result = result.filter((f) => f.genres.includes(selectedGenre.value));
  }

  return [...result].sort((a, b) => {
    if (sortBy.value === "rating") return b.rating - a.rating;
    if (sortBy.value === "year") return b.year - a.year;
    if (sortBy.value === "title") return a.name.localeCompare(b.name);

    return 0;
  });
});

watch(selectedGenre, (newVal) => {
  localStorage.setItem("film_genre", newVal);
});
watch(sortBy, (newVal) => {
  localStorage.setItem("film_sort", newVal);
});
watch(searchQuery, (newVal) => {
  localStorage.setItem("movie_search", newVal);
});

const catalogTop = ref(null);

watchEffect(() => {
  const _q = searchQuery.value;
  const _g = selectedGenre.value;
  const _s = sortBy.value;

  if (catalogTop.value) catalogTop.value.scrollIntoView({ behavior: "smooth" });
});
</script>
<template>
  <div class="row mb-3">
    <div class="col-6 col-md-auto">
      <select v-model="selectedGenre" class="form-select" aria-label="genre">
        <option v-for="genre in genres" :key="genre">{{ genre }}</option>
      </select>
    </div>
    <div class="col-6 col-md-auto me-md-auto">
      <select v-model="sortBy" class="form-select">
        <option value="rating">По рейтингу</option>
        <option value="year">По году</option>
        <option value="title">По имени</option>
      </select>
    </div>
    <div class="col-12 mt-3 mt-md-0 col-md-auto">
      <div class="input-group">
        <span class="input-group-text" id="addon-wrapping">
          <i class="bi bi-search"></i>
        </span>
        <input
          type="text"
          class="form-control"
          v-model.trim="searchQuery"
          placeholder="Поиск..."
        />
      </div>
    </div>
  </div>
  <div v-if="!filteredFilms.length" class="row text-center py-5">
    <h1>Фильмов нет :(</h1>
  </div>
  <div v-else class="row row-cols-2 row-cols-md-6 g-4">
    <router-link
      :to="`/film/${film.id}`"
      v-for="film in filteredFilms"
      :key="film.id"
      class="col"
    >
      <div class="card card-film h-100" style="max-height: 250px">
        <img :src="film.image" class="card-img h-100" :alt="film.name" />
      </div>
    </router-link>
  </div>
</template>
<style scoped>
.card-film {
  transition: 0.3s ease-in-out;
  &:hover {
    scale: 1.05;
    box-shadow: var(--bs-box-shadow);
    transition: 0.3s ease-in-out;
  }
}
</style>
