# 🏗️ 微前端架構說明

## 📌 概述

本專案採用 **Build-time Federation（構建時聯合）** 的微前端架構，使用 Vite 作為構建工具，Single-SPA 作為微前端框架，結合 Vue 3 和 React 18 兩個不同的前端框架。

這種架構的特點是：
- 子應用在構建時生成獨立的模組
- 主應用在運行時動態載入這些構建好的模組
- 避免了運行時的環境變數和模組解析問題

## 🎯 架構設計理念

### 微前端的優勢

1. **技術棧多樣性**：不同團隊可以使用不同的前端框架
2. **獨立開發部署**：各個應用可以獨立開發、測試和部署
3. **漸進式遷移**：可以逐步從舊技術遷移到新技術
4. **團隊自主性**：不同團隊可以選擇最適合的技術方案

### 為什麼選擇 Build-time Federation？

相比於 Runtime Federation，Build-time Federation 有以下優勢：

| 特性 | Build-time Federation | Runtime Federation |
|------|----------------------|-------------------|
| 穩定性 | ✅ 更穩定，避免運行時錯誤 | ❌ 可能有運行時載入失敗 |
| 部署複雜度 | ✅ 部署相對簡單 | ❌ 需要複雜的依賴管理 |
| 載入性能 | ✅ 構建時優化 | ❌ 運行時載入開銷 |
| 依賴管理 | ✅ 構建時解決依賴衝突 | ❌ 運行時依賴衝突風險 |

## 🏛️ 系統架構

```
┌─────────────────────────────────────────────────────────────┐
│                      Browser (瀏覽器)                        │
├─────────────────────────────────────────────────────────────┤
│                    http://localhost:9000                    │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                Shell Application                    │    │
│  │                 (root-config)                       │    │
│  │                                                     │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │    │
│  │  │   Router    │  │ Single-SPA  │  │   Layout    │  │    │
│  │  │             │  │   Manager   │  │             │  │    │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  │    │
│  │                         │                           │    │
│  └─────────────────────────┼───────────────────────────┘    │
│                            │                                │
│           ┌────────────────┼────────────────┐               │
│           │                │                │               │
│           ▼                ▼                ▼               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │  Vue App    │  │ React App   │  │ Home Page   │          │
│  │   (Built)   │  │   (Built)   │  │  (Inline)   │          │
│  │             │  │             │  │             │          │
│  │ port: 5173  │  │ port: 5174  │  │     /       │          │
│  │    /vue     │  │   /react    │  │             │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                     Development Server                      │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐          │
│  │   Vite      │  │   Vite      │  │   Vite      │          │
│  │ (root-cfg)  │  │ (vue-app)   │  │ (react-app) │          │
│  │    :9000    │  │    :5173    │  │    :5174    │          │
│  └─────────────┘  └─────────────┘  └─────────────┘          │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 應用載入流程

### 1. 初始化階段

```mermaid
sequenceDiagram
    participant Browser
    participant Shell as Shell App (9000)
    participant Vue as Vue App (5173)
    participant React as React App (5174)
    
    Browser->>Shell: 訪問 localhost:9000
    Shell->>Shell: 載入 Single-SPA
    Shell->>Shell: 註冊微前端應用
    Note over Shell: registerApplication() calls
```

### 2. 路由切換階段

```mermaid
sequenceDiagram
    participant Browser
    participant Shell as Shell App
    participant Vue as Vue Dist
    participant React as React Dist
    
    Browser->>Shell: 訪問 /vue
    Shell->>Vue: import('http://localhost:5173/dist/vue-app.js')
    Vue-->>Shell: 返回 { mount, unmount }
    Shell->>Shell: 執行 mount(element)
    Shell-->>Browser: 渲染 Vue 應用
    
    Browser->>Shell: 訪問 /react
    Shell->>Shell: 卸載 Vue 應用
    Shell->>React: import('http://localhost:5174/dist/react-app.js')
    React-->>Shell: 返回 { mount, unmount }
    Shell->>Shell: 執行 mount(element)
    Shell-->>Browser: 渲染 React 應用
```

## 📁 關鍵文件解析

### 主應用 (root-config)

#### `root-config/src/main.js`
```javascript
import { registerApplication, start } from 'single-spa';

// 註冊 Vue 應用
registerApplication({
  name: 'vue-app',
  app: async () => {
    // 動態載入構建後的 Vue 模組
    const module = await import('http://localhost:5173/dist/vue-app.js');
    return {
      mount: (props) => module.mount(document.getElementById('vue-app')),
      unmount: () => {}
    };
  },
  activeWhen: location => location.pathname.startsWith('/vue'),
});

// 啟動 Single-SPA
start({ urlRerouteOnly: true });
```

#### `root-config/index.html`
```html
<!DOCTYPE html>
<html>
<head>
  <title>微前端主應用</title>
</head>
<body>
  <!-- 不同微前端的掛載點 -->
  <div id="root"></div>      <!-- 首頁 -->
  <div id="vue-app"></div>   <!-- Vue 應用 -->
  <div id="react-app"></div> <!-- React 應用 -->
  
  <script type="module" src="/src/main.js"></script>
</body>
</html>
```

### Vue 應用 (vue-app)

#### `vue-app/src/main.js`
```javascript
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// 導出 mount 函數供主應用調用
export function mount(el) {
  const app = createApp(App)
  app.use(router)
  app.mount(el)
}

// 開發模式下直接掛載（獨立運行）
if (import.meta.env.DEV && !window.singleSpaNavigate) {
  const app = createApp(App)
  app.use(router)
  app.mount('#app')
}
```

#### `vue-app/vite.config.js`
```javascript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    cors: true,  // 允許跨域請求
    headers: {
      'Access-Control-Allow-Origin': '*'
    }
  },
  build: {
    lib: {
      entry: './src/main.js',
      name: 'VueApp',
      fileName: 'vue-app'  // 輸出為 vue-app.js
    },
    rollupOptions: {
      external: ['vue', 'vue-router'],  // 外部化依賴
      output: {
        globals: {
          vue: 'Vue',
          'vue-router': 'VueRouter'
        }
      }
    }
  }
})
```

### React 應用 (react-app)

配置與 Vue 應用類似，主要差異：
- 使用 `@vitejs/plugin-react`
- 外部化 `react` 和 `react-dom`
- 入口文件為 `main.jsx`

## 🔧 構建產物分析

### 構建命令
```bash
# Vue 應用構建
cd vue-app && npm run build

# React 應用構建  
cd react-app && npm run build
```

### 輸出結構
```
vue-app/dist/
├── vue-app.js          # 主要邏輯（ES modules）
├── vue-app.umd.cjs     # UMD 格式（備用）
└── style.css           # 樣式文件

react-app/dist/
├── react-app.js        # 主要邏輯（ES modules）
├── react-app.umd.cjs   # UMD 格式（備用）
└── style.css           # 樣式文件
```

### 模組格式
構建後的 `vue-app.js` 和 `react-app.js` 導出：
```javascript
// 模組結構
{
  mount: function(element) {
    // 掛載應用到指定 DOM 元素
  }
}
```

## 🚀 部署策略

### 開發環境
1. 啟動所有 Vite 開發服務器
2. 主應用從其他端口載入子應用的構建產物
3. 支援熱重載和實時開發

### 生產環境

#### 選項 1：同域部署
```
https://yourapp.com/
├── index.html          # 主應用
├── assets/             # 主應用資源
├── vue-app/            # Vue 應用構建產物
│   ├── vue-app.js
│   └── style.css
└── react-app/          # React 應用構建產物
    ├── react-app.js
    └── style.css
```

#### 選項 2：分離部署
```
主應用：  https://shell.yourapp.com/
Vue 應用： https://vue.yourapp.com/dist/
React 應用：https://react.yourapp.com/dist/
```

### Nginx 配置示例
```nginx
server {
    listen 80;
    server_name yourapp.com;
    
    # 主應用
    location / {
        root /var/www/shell;
        try_files $uri $uri/ /index.html;
    }
    
    # Vue 應用靜態資源
    location /vue-app/ {
        root /var/www;
        add_header 'Access-Control-Allow-Origin' '*';
        add_header 'Access-Control-Allow-Methods' 'GET, POST, OPTIONS';
    }
    
    # React 應用靜態資源
    location /react-app/ {
        root /var/www;
        add_header 'Access-Control-Allow-Origin' '*';
        add_header 'Access-Control-Allow-Methods' 'GET, POST, OPTIONS';
    }
}
```

## 🎯 最佳實踐

### 1. 依賴管理
- 使用 `external` 配置避免重複打包
- 主應用提供公共依賴（如 React、Vue）
- 子應用專注於業務邏輯

### 2. 狀態管理
- 避免全域狀態共享
- 使用 Props 或事件進行通信
- 考慮使用 Custom Events 或 Event Bus

### 3. 路由設計
```javascript
// 清晰的路由分割
/           -> 主頁（主應用）
/vue/*      -> Vue 應用
/react/*    -> React 應用
/other/*    -> 其他應用
```

### 4. 錯誤處理
```javascript
registerApplication({
  name: 'vue-app',
  app: async () => {
    try {
      const module = await import('http://localhost:5173/dist/vue-app.js');
      return {
        mount: (props) => module.mount(document.getElementById('vue-app')),
        unmount: () => {}
      };
    } catch (error) {
      console.error('載入 Vue 應用失敗:', error);
      return {
        mount: () => {
          document.getElementById('vue-app').innerHTML = 
            '<div>應用載入失敗，請重試</div>';
        },
        unmount: () => {}
      };
    }
  },
  activeWhen: location => location.pathname.startsWith('/vue'),
});
```

## ⚡ 性能優化

### 1. 預載入
```javascript
// 在空閒時間預載入其他應用
requestIdleCallback(() => {
  import('http://localhost:5173/dist/vue-app.js');
  import('http://localhost:5174/dist/react-app.js');
});
```

### 2. 緩存策略
- 使用適當的 HTTP 緩存頭
- 實施版本控制（文件名哈希）
- CDN 部署靜態資源

### 3. 包大小優化
- Tree-shaking 去除未使用代碼
- 代碼分割和懶載入
- 壓縮和 Gzip

## 🔮 擴展可能性

### 1. 添加新的微前端
1. 創建新的應用目錄
2. 配置 Vite 構建為庫模式
3. 在主應用中註冊
4. 定義路由規則

### 2. 升級到 Runtime Federation
如果需要更高的靈活性，可以考慮：
- Webpack Module Federation
- SystemJS 動態載入
- ES Module 動態導入

### 3. 添加自動化腳本
```bash
# start.sh 示例
#!/bin/bash
echo "🚀 啟動微前端專案..."

# 檢查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 請先安裝 Node.js"
    exit 1
fi

# 安裝依賴
echo "📦 安裝依賴..."
npm run install:all

# 構建子應用
echo "🔨 構建子應用..."
cd vue-app && npm run build && cd ..
cd react-app && npm run build && cd ..

# 啟動應用
echo "🎉 啟動所有應用..."
npm run dev
```

## 📚 進階學習

### 相關技術深入
1. **Single-SPA 進階**：生命週期管理、應用通信
2. **Vite 優化**：插件開發、構建優化
3. **微前端模式**：不同架構的比較和選擇

### 參考資源
- [Single-SPA 官方文檔](https://single-spa.js.org/)
- [Vite 庫模式文檔](https://vitejs.dev/guide/build.html#library-mode)
- [微前端最佳實踐](https://micro-frontends.org/)

---

這個架構提供了一個穩定、可擴展的微前端解決方案，適合中小型專案和團隊學習微前端概念。隨著需求的增長，可以逐步演進到更複雜的架構模式。
