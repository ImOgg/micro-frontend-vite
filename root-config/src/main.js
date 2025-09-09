import { registerApplication, start } from 'single-spa';

// 註冊 Vue 應用
registerApplication({
  name: 'vue-app',
  app: async () => {
    const module = await import('http://localhost:5173/dist/vue-app.js');
    return {
      mount: (props) => module.mount(document.getElementById('vue-app')),
      unmount: () => {}
    };
  },
  activeWhen: location => location.pathname.startsWith('/vue'),
});

// 註冊 React 應用
registerApplication({
  name: 'react-app',
  app: async () => {
    const module = await import('http://localhost:5174/dist/react-app.js');
    return {
      mount: (props) => module.mount(document.getElementById('react-app')),
      unmount: () => {}
    };
  },
  activeWhen: location => location.pathname.startsWith('/react'),
});

// 註冊預設應用（首頁）
registerApplication({
  name: 'home-app',
  app: () => Promise.resolve({
    mount: () => {
      const rootElement = document.getElementById('root');
      rootElement.innerHTML = `
        <div style="text-align: center; padding: 40px;">
          <h2>🎉 歡迎來到微前端 Vite 示例</h2>
          <p style="font-size: 18px; color: #666; margin: 20px 0;">
            這個示例展示了如何使用 Vite 構建微前端架構
          </p>
          <div style="display: flex; justify-content: center; gap: 30px; margin: 40px 0;">
            <div style="padding: 20px; background: #e8f5e8; border-radius: 10px; min-width: 200px;">
              <h3 style="color: #4fc08d;">💚 Vue 應用</h3>
              <p>使用 Vue 3 + Vite 構建</p>
              <p>端口: 5173</p>
            </div>
            <div style="padding: 20px; background: #e3f2fd; border-radius: 10px; min-width: 200px;">
              <h3 style="color: #61dafb;">⚛️ React 應用</h3>
              <p>使用 React 18 + Vite 構建</p>
              <p>端口: 5174</p>
            </div>
          </div>
          <p style="color: #999;">點擊上方導航來體驗不同的微前端應用</p>
        </div>
      `;
      return Promise.resolve();
    },
    unmount: () => {
      document.getElementById('root').innerHTML = '';
      return Promise.resolve();
    }
  }),
  activeWhen: location => location.pathname === '/'
});

// 啟動 single-spa
start({
  urlRerouteOnly: true,
});

console.log('🚀 微前端主應用已啟動');
