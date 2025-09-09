<template>
  <div class="home">
    <h3>🏠 Vue 應用首頁</h3>
    <p class="intro">{{ message }}</p>
    
    <div class="counter-section">
      <h4>計數器示例</h4>
      <div class="counter-display">
        <span class="count-label">當前計數:</span>
        <span class="count-value" :class="{ 'positive': count > 0, 'negative': count < 0 }">
          {{ count }}
        </span>
      </div>
      
      <div class="button-group">
        <button @click="decrement" class="btn btn-danger">➖ 減少</button>
        <button @click="reset" class="btn btn-secondary">🔄 重置</button>
        <button @click="increment" class="btn btn-success">➕ 增加</button>
      </div>
    </div>

    <div class="features-section">
      <h4>Vite 特色功能</h4>
      <ul class="features-list">
        <li v-for="feature in features" :key="feature">
          {{ feature }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const count = ref(0)
const message = ref('Vue 3 + Vite 真的很快！⚡')
const features = ref([
  '⚡ 極速熱重載',
  '🎯 按需編譯',
  '📦 優化的構建',
  '🔧 豐富的插件生態'
])

onMounted(() => {
  console.log('Vue 應用已掛載！')
})

const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const reset = () => {
  count.value = 0
}
</script>

<style scoped>
.home {
  text-align: center;
}

.intro {
  font-size: 18px;
  color: #4fc08d;
  margin-bottom: 30px;
}

.counter-section, .features-section {
  margin: 30px 0;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.counter-display {
  margin: 20px 0;
  font-size: 20px;
}

.count-label {
  color: #666;
  margin-right: 10px;
}

.count-value {
  font-weight: bold;
  font-size: 32px;
  padding: 10px 20px;
  border-radius: 8px;
  background: #f0f0f0;
  transition: all 0.3s ease;
}

.count-value.positive {
  color: #4fc08d;
  background: #e8f5e8;
}

.count-value.negative {
  color: #e74c3c;
  background: #ffeaea;
}

.button-group {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin: 20px 0;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s ease;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.btn-success {
  background: #4fc08d;
  color: white;
}

.btn-danger {
  background: #e74c3c;
  color: white;
}

.btn-secondary {
  background: #95a5a6;
  color: white;
}

.features-list {
  list-style: none;
  padding: 0;
}

.features-list li {
  padding: 10px;
  margin: 5px 0;
  background: #f8f9fa;
  border-radius: 4px;
  border-left: 4px solid #4fc08d;
}
</style>
