# 🚀 微前端 Vite 專案

這是一個使用 Vite 構建的微前端示例專案，包含一個主應用和兩個子應用（Vue 和 React）。

本專案靈感來源於：
- [使用 Vite 構建微前端專案 - 模組化新聞入口示例](https://codelove.tw/@tony/post/q4Y9Rx)
- [參考資料-前端也可以搞微服務？！前端最複雜的一種架構](https://ithelp.ithome.com.tw/users/20132666/ironman/7130)
- [參考資料-決戰！微前端架構](https://pjchender.dev/system-design-and-architecture/note-book-microfrontend-in-action/)

## 📋 專案結構

```
micro-frontend-vite/
├── package.json              # 根專案配置
├── .gitignore               # Git 忽略文件配置
├── README.md                # 專案說明文件
├── ARCHITECTURE.md          # 架構說明文件
├── root-config/             # 主應用 (Single-SPA)
│   ├── src/
│   │   └── main.js          # 微前端註冊和路由
│   ├── index.html           # 主要入口點
│   ├── vite.config.js       # Vite 配置
│   └── package.json
├── vue-app/                  # Vue 3 + Vite 子應用
│   ├── src/
│   │   ├── components/      # Vue 組件
│   │   ├── views/           # 頁面視圖
│   │   ├── router/          # 路由配置
│   │   └── main.js          # 應用入口
│   ├── dist/                # 構建輸出
│   ├── vite.config.js
│   └── package.json
├── react-app/               # React 18 + Vite 子應用
│   ├── src/
│   │   ├── components/      # React 組件
│   │   └── main.jsx         # 應用入口
│   ├── dist/                # 構建輸出
│   ├── vite.config.js
│   └── package.json
└── README.md                # 此文件
```

## 🚀 快速開始

### 系統需求

在開始之前，請確保您的系統滿足以下需求：

- **Node.js** 16.x 或更高版本：[下載 Node.js](https://nodejs.org/)
- **npm** 8.x 或更高版本（通常隨 Node.js 一起安裝）
- 現代瀏覽器（Chrome, Firefox, Safari, Edge）

可以通過以下命令檢查版本：
```bash
node --version
npm --version
```

### 手動啟動

由於本專案使用 **Build-time Federation** 架構，子應用需要先構建後才能被主應用載入。

1. **安裝所有依賴:**
```bash
npm run install:all
```

2. **構建子應用（重要：首次運行必須執行）:**
```bash
# 進入 vue-app 目錄並構建
cd vue-app
npm run build
cd ..

# 進入 react-app 目錄並構建
cd react-app
npm run build
cd ..
```

3. **啟動所有應用:**
```bash
npm run dev
```

### 分別啟動

如果您想單獨啟動某個應用進行開發：

```bash
# 啟動主應用 (Shell)
npm run dev:root

# 啟動 Vue 應用
npm run dev:vue

# 啟動 React 應用
npm run dev:react
```

## 📱 訪問應用

應用啟動後，您可以通過以下網址訪問：

- **🏠 主應用 (Shell):** [http://localhost:9000](http://localhost:9000)
  - 首頁：展示專案介紹和導航
  - Vue 子應用：[http://localhost:9000/vue](http://localhost:9000/vue)
  - React 子應用：[http://localhost:9000/react](http://localhost:9000/react)

- **🟢 Vue 應用 (獨立開發):** [http://localhost:5173](http://localhost:5173)
- **🔵 React 應用 (獨立開發):** [http://localhost:5174](http://localhost:5174)

### 微前端架構說明

本專案採用 **Build-time Federation（構建時聯合）** 架構：

1. **主應用 (Shell)**：作為容器，負責載入和協調各個微前端
2. **子應用**：Vue 和 React 應用可以獨立開發、構建和部署
3. **動態載入**：主應用動態載入子應用的構建產物（`dist/vue-app.js`、`dist/react-app.js`）

這種架構的優勢：
- ✅ 避免運行時環境變數衝突
- ✅ 構建產物更穩定可靠
- ✅ 更接近生產環境部署方式
- ✅ 支援獨立部署和版本控制

## 🎯 功能特色

- ✅ **Vite 極速開發體驗** - 秒級啟動和熱更新
- ✅ **微前端架構** - 使用 Single-SPA 框架
- ✅ **Vue 3 + React 18** - 最新框架版本
- ✅ **獨立開發部署** - 每個應用可獨立運行
- ✅ **路由管理** - 完整的路由系統
- ✅ **跨域通信** - 應用間數據共享
- ✅ **錯誤邊界** - 完善的錯誤處理

## 🛠️ 開發指令

### 根目錄指令

```bash
# 安裝所有子專案的依賴
npm run install:all

# 同時啟動所有應用 (主應用 + Vue + React)
npm run dev

# 分別啟動各個應用
npm run dev:root     # 僅啟動主應用 (port: 9000)
npm run dev:vue      # 僅啟動 Vue 應用 (port: 5173)
npm run dev:react    # 僅啟動 React 應用 (port: 5174)

# 構建所有應用
npm run build

# 清理所有 node_modules
npm run clean
```

### 子應用指令

**Vue 應用 (`vue-app/`)：**
```bash
cd vue-app
npm install         # 安裝依賴
npm run dev         # 開發模式
npm run build       # 構建為微前端模組
npm run preview     # 預覽構建結果
```

**React 應用 (`react-app/`)：**
```bash
cd react-app
npm install         # 安裝依賴
npm run dev         # 開發模式
npm run build       # 構建為微前端模組
npm run preview     # 預覽構建結果
```

**主應用 (`root-config/`)：**
```bash
cd root-config
npm install         # 安裝依賴
npm run dev         # 開發模式
npm run build       # 構建主應用
npm run preview     # 預覽構建結果
```

## 📚 技術棧

- **主應用:** Single-SPA + Vite
- **Vue 應用:** Vue 3 + Vue Router + Vite
- **React 應用:** React 18 + React Router + Vite
- **構建工具:** Vite 4.x
- **包管理:** npm

## 🔧 故障排除

### 常見問題及解決方案

#### 1. **端口衝突**
如果遇到端口被佔用的錯誤：

- **主應用端口 9000**：修改 `root-config/vite.config.js` 中的 `server.port`
- **Vue 應用端口 5173**：修改 `vue-app/vite.config.js` 中的 `server.port`
- **React 應用端口 5174**：修改 `react-app/vite.config.js` 中的 `server.port`

同時記得更新 `root-config/src/main.js` 中對應的 URL。

#### 2. **依賴安裝失敗**
```bash
# 清除所有緩存和 node_modules
npm cache clean --force
rm -rf node_modules
rm -rf */node_modules
rm -rf package-lock.json
rm -rf */package-lock.json

# 重新安裝
npm run install:all
```

#### 3. **微前端載入失敗**
如果看到 "Cannot use 'import.meta' outside a module" 錯誤：

```bash
# 確保子應用已經構建
cd vue-app && npm run build && cd ..
cd react-app && npm run build && cd ..

# 重新啟動
npm run dev
```

#### 4. **跨域 (CORS) 問題**
所有子應用的 `vite.config.js` 都已配置 CORS 支援：
```javascript
server: {
  cors: true,
  headers: {
    'Access-Control-Allow-Origin': '*'
  }
}
```

如果仍有問題，請檢查瀏覽器控制台的錯誤訊息。

#### 5. **應用載入失敗**
- 檢查瀏覽器開發者工具的 Console 和 Network 標籤
- 確保所有應用都已啟動（應該看到 3 個不同的端口）
- 檢查 `dist/` 目錄是否存在構建文件

#### 6. **腳本執行權限問題 (Linux/Mac)**
由於本專案目前不包含自動化腳本，您需要手動執行各個步驟。如果需要自動化腳本，可以參考 `ARCHITECTURE.md` 中的建議。

## 📖 學習資源

### 官方文檔
- [Single-SPA 文檔](https://single-spa.js.org/) - 微前端框架
- [Vite 文檔](https://vitejs.dev/) - 現代前端構建工具
- [Vue 3 文檔](https://vuejs.org/) - Vue.js 官方文檔
- [React 文檔](https://react.dev/) - React 官方文檔

### 相關文章
- [使用 Vite 構建微前端專案 - 模組化新聞入口示例](https://codelove.tw/@tony/post/q4Y9Rx) - 本專案的靈感來源
- [微前端架構設計](https://micro-frontends.org/) - 微前端概念詳解
- [Vite 與微前端](https://vitejs.dev/guide/build.html#library-mode) - Vite 庫模式文檔

### 進階主題
- **Runtime Federation**: 運行時動態載入微前端
- **Module Federation**: Webpack 5 的模組聯合
- **Web Components**: 原生 Web 組件
- **Shared Dependencies**: 共享依賴管理

## 🚀 部署指南

### 開發環境
```bash
# 啟動所有應用
npm run dev
```

### 生產環境

1. **構建所有應用**
```bash
npm run build
```

2. **部署結構**
```
production/
├── root-config/dist/     # 主應用靜態文件
├── vue-app/dist/         # Vue 應用模組
└── react-app/dist/       # React 應用模組
```

3. **服務器配置**
- 主應用：部署到根域名 (例如：`https://yourapp.com`)
- 子應用：可部署到相同域名的子路徑或不同的子域名
- 確保 CORS 配置正確，允許主應用載入子應用資源

### Docker 部署 (可選)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🎉 恭喜！

如果你看到這個訊息，表示專案已經成功運行！

接下來你可以：
1. 🔍 探索不同的應用和功能
2. 📝 查看和修改源代碼
3. 🧪 嘗試添加新的功能
4. 📚 深入學習微前端概念

Happy Coding! 🚀
