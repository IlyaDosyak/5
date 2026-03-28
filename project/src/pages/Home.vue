<script setup></script>
<template>
  <div class="container pt-5 text-center">
    <div class="row">
      <h1 class="display-5 fw-bold text-body-emphasis">Добро пожаловать !</h1>
    </div>
    <div class="row justify-content-center mb-3">
      <p class="fs-5 col-lg-8">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis
        excepturi natus sunt dolores porro doloremque deleniti sit, voluptates
        recusandae eaque corporis! Ipsa in sit architecto tempore dicta
        veritatis, cum et.
      </p>
    </div>
    <div class="row mb-5 justify-content-center row-gap-2">
      <div class="col-md-3">
        <router-link to="/catalog" class="btn btn-primary btn-lg w-100"
          >Каталог</router-link
        >
      </div>
      <div class="col-md-3">
        <router-link
          to="/favorites"
          class="btn btn-outline-secondary btn-lg w-100"
        >
          Избранное
        </router-link>
      </div>
    </div>
    <div class="row overflow-hidden" style="max-height: 30vh">
      <div class="col">
        <img
          src="../assets/1.jpg"
          alt="movie collage"
          class="img-fluid shadow-lg rounded-3"
          loading="lazy"
        />
      </div>
    </div>
  </div>
</template>
<style scope>
.divider {
  width: 100%;
  height: 3rem;
  background-color: #0000001a;
  border: solid rgba(0, 0, 0, 0.15);
  border-width: 1px 0;
  box-shadow:
    inset 0 0.5em 1.5em #0000001a,
    inset 0 0.125em 0.5em #00000026;
}
</style>
