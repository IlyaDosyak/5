import { ref } from "vue";

export function useFilms() {
  const films = ref([]);
  const loading = ref(false);

  async function fetchFilms(path) {
    loading.value = true;

    await new Promise((resolve) =>
      setTimeout(() => {
        fetch(`http://localhost:3000/api/${path}`)
          .then((res) => res.json())
          .then((data) => {
            films.value = data;
          });
        resolve();
      }, 1000),
    );

    loading.value = false;
  }

  return {
    films,
    loading,
    fetchFilms,
  };
}
