<template>
  <div class="default-layout">
    <TheNavbar />
    <div class="page-content">
      <slot />
    </div>
    <TheFooter />
  </div>
</template>

<style scoped>
.default-layout { display: flex; flex-direction: column; min-height: 100vh; }
.page-content { flex: 1; min-width: 0; }
</style>
