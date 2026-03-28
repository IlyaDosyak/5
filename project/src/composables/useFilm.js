import { ref } from "vue";
import { useRoute } from "vue-router";
export function useFilm() {
  const film = ref({});
  const isFavorite = ref(false);
  const loading = ref(false);
  const route = useRoute();

  async function fetchFilm() {
    loading.value = true;
    await new Promise((resolve) =>
      setTimeout(() => {
        fetch(`http://localhost:3000/api/film/${route.params.id}`)
          .then((res) => res.json())
          .then((data) => (film.value = data));

        fetch(`http://localhost:3000/api/favorites/`)
          .then((res) => res.json())
          .then((data) => {
            isFavorite.value = data.some((f) => f.id === route.params.id);
          });
        resolve();
      }, 1000),
    );
    loading.value = false;
  }

  async function toggleFavorite() {
    await fetch(`http://localhost:3000/api/favorite/${film.value.id}`, {
      method: isFavorite.value ? "DELETE" : "POST",
    });

    isFavorite.value = !isFavorite.value;
  }

  return {
    film,
    isFavorite,
    loading,
    fetchFilm,
    toggleFavorite,
  };
}
