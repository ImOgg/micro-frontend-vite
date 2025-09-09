<template>
  <div class="about">
    <h3>📋 關於 Vue 微前端應用</h3>
    
    <div class="description">
      <p>這個 Vue 應用展示了如何在微前端架構中整合 Vue 3 和 Vite。</p>
      <p>它獨立運行，同時可以無縫整合到主應用中。</p>
    </div>

    <div class="tech-stack">
      <h4>🛠️ 技術棧</h4>
      <div class="tech-grid">
        <div v-for="tech in techStack" :key="tech.name" class="tech-card">
          <div class="tech-icon">{{ tech.icon }}</div>
          <h5>{{ tech.name }}</h5>
          <p>{{ tech.description }}</p>
        </div>
      </div>
    </div>

    <div class="advantages">
      <h4>✨ 微前端優勢</h4>
      <ul>
        <li>🔄 獨立開發和部署</li>
        <li>🧩 技術棧靈活性</li>
        <li>👥 團隊自主性</li>
        <li>📈 漸進式升級</li>
        <li>🚀 更快的構建和部署</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const techStack = ref([
  { name: 'Vue 3', description: '漸進式 JavaScript 框架', icon: '💚' },
  { name: 'Vite', description: '次世代前端構建工具', icon: '⚡' },
  { name: 'Single-SPA', description: '微前端框架', icon: '🏗️' },
  { name: 'Vue Router', description: '官方路由管理器', icon: '🧭' }
])

onMounted(() => {
  console.log('關於頁面已載入')
})
</script>

<style scoped>
.about {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.description {
  background: white;
  padding: 25px;
  border-radius: 10px;
  margin: 20px 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.description p {
  font-size: 16px;
  line-height: 1.6;
  color: #555;
  margin: 10px 0;
}

.tech-stack {
  margin: 40px 0;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.tech-card {
  background: white;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.tech-card:hover {
  transform: translateY(-5px);
}

.tech-icon {
  font-size: 40px;
  margin-bottom: 15px;
}

.tech-card h5 {
  color: #4fc08d;
  margin: 10px 0;
  font-size: 18px;
}

.tech-card p {
  color: #666;
  font-size: 14px;
  line-height: 1.5;
}

.advantages {
  background: white;
  padding: 30px;
  border-radius: 10px;
  margin: 30px 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.advantages ul {
  list-style: none;
  padding: 0;
  text-align: left;
  max-width: 400px;
  margin: 20px auto;
}

.advantages li {
  padding: 12px 0;
  border-bottom: 1px solid #eee;
  font-size: 16px;
  color: #555;
}

.advantages li:last-child {
  border-bottom: none;
}
</style>
