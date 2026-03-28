<script setup>
import Loader from "@/components/Loader.vue";
import { useFilm } from "@/composables/useFilm";
import { onMounted } from "vue";

const { film, isFavorite, loading, fetchFilm, toggleFavorite } = useFilm();

onMounted(async () => {
  fetchFilm();
});
</script>
<template>
  <div class="container py-4">
    <Loader v-if="loading" />
    <div v-else-if="!film" class="row text-center py-5">
      <h1>Фильм не найден :(</h1>
    </div>
    <div v-else class="row g-0 justify-content-center">
      <div class="card col-md-10">
        <div class="row g-0">
          <div class="col-md-4">
            <img
              :src="film.image"
              class="img-fluid rounded-start h-100"
              :alt="film.name"
            />
          </div>
          <div class="col-md-8">
            <div class="d-flex flex-column h-100">
              <div class="card-header">
                <h1 class="card-title">{{ film.name }}</h1>
              </div>

              <ul class="list-group list-group-flush">
                <li class="list-group-item">Год: {{ film.year }}</li>
                <li class="list-group-item">
                  Жанр: {{ film.genres?.join(", ") }}
                </li>
                <li class="list-group-item border-bottom">
                  Рейтинг: {{ film.rating }}/10
                </li>
              </ul>

              <div class="card-body">
                <p class="card-text">
                  {{ film.description }}
                </p>
              </div>
              <div class="card-footer">
                <div
                  class="row justify-content-center justify-content-md-end g-1"
                >
                  <div class="col-auto">
                    <button
                      @click="toggleFavorite"
                      class="btn"
                      :class="isFavorite ? 'btn-danger' : 'btn-outline-danger'"
                    >
                      <i
                        class="bi"
                        :class="
                          isFavorite ? 'bi-suit-heart-fill' : 'bi-suit-heart'
                        "
                      ></i>
                    </button>
                  </div>
                  <div class="col-10 col-md-auto">
                    <button class="btn btn-outline-secondary w-100">
                      Смотреть
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
