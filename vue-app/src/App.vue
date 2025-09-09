<template>
  <div id="vue-app" class="vue-container">
    <header class="vue-header">
      <h2>💚 Vue 3 + Vite 應用</h2>
      <nav class="vue-nav">
        <RouterLink to="/vue">首頁</RouterLink>
        <RouterLink to="/vue/about">關於</RouterLink>
      </nav>
    </header>

    <main class="vue-main">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<style scoped>
.vue-container {
  border: 2px solid #4fc08d;
  border-radius: 12px;
  margin: 10px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.vue-header {
  background: linear-gradient(135deg, #4fc08d 0%, #44a08d 100%);
  color: white;
  padding: 20px;
}

.vue-header h2 {
  margin: 0 0 15px 0;
  font-size: 24px;
}

.vue-nav {
  display: flex;
  gap: 15px;
}

.vue-nav a {
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  transition: all 0.3s ease;
}

.vue-nav a:hover,
.vue-nav a.router-link-active {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.vue-main {
  padding: 30px;
  min-height: 200px;
  background: #f9f9f9;
}
</style>
