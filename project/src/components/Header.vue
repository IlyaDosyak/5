<template>
  <nav
    class="navbar navbar-expand-lg bg-dark sticky-top header"
    aria-label="Main Navigation"
  >
    <div class="container shadow-lg rounded-pill p-2 px-3 bg-body-tertiary">
      <router-link to="/" class="navbar-brand">
        <img
          src="../../src/assets/logo.svg"
          alt="logo"
          width="30"
          height="24"
        />
        Films
      </router-link>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#offcanvasNavbar"
        aria-controls="offcanvasNavbar"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div
        class="offcanvas offcanvas-end"
        tabindex="-1"
        id="offcanvasNavbar"
        aria-labelledby="offcanvasNavbarLabel"
      >
        <div class="offcanvas-header">
          <h5 class="offcanvas-title" id="offcanvasNavbarLabel">
            <img
              src="../../src/assets/logo.svg"
              alt="logo"
              width="30"
              height="24"
            />
            Films
          </h5>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div class="offcanvas-body">
          <ul class="navbar-nav nav-underline ms-auto px-lg-3">
            <li class="nav-item">
              <router-link
                to="/"
                class="nav-link"
                active-class="active"
                aria-current="page"
                >Главная</router-link
              >
            </li>

            <li class="nav-item">
              <router-link to="/catalog" class="nav-link" active-class="active"
                >Каталог</router-link
              >
            </li>
            <li class="nav-item">
              <router-link
                to="/favorites"
                class="nav-link"
                active-class="active"
                >Избранное</router-link
              >
            </li>
          </ul>
        </div>
      </div>
    </div>
  </nav>
</template>
<style scoped>
.header {
  border: solid rgba(0, 0, 0, 0.15);
  border-width: 1px 0;
  box-shadow:
    inset 0 0.5em 1.5em #0000001a,
    inset 0 0.125em 0.5em #00000026;
}
</style>
