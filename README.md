# Zarijaden 个人主页 · Material You UI

纯前端静态个人主页，使用 HTML / CSS / JavaScript 构建。UI 采用 **Google Material 3 / Material You inspired** 设计语言：大圆角、tonal surface、动态取色、低阴影、胶囊导航，以及有节制的 Expressive Motion。

> 说明：本项目 UI 框架来自 [ssbtt114514/ssbtt114514.github.io](https://github.com/ssbtt114514/ssbtt114514.github.io) 的最新版重构，个人资料与自定义板块（身份 / 经历）已替换为 Zarijaden 的内容。

## 主要特性

- **动态莫奈取色**：`js/modules/colortheme.js` 从 QQ 头像提取 4 色 Monet Palette，驱动背景 / 主色 / 玻璃高光 / 进度条。
- **液态玻璃材质**：多层轻量材质（顶部反射 + 鼠标局部高光 + 边缘线 + Monet 色彩反射 + 低强度 backdrop blur），移动端自动降级。
- **胶囊 Tab 导航**：桌面端显示文字，移动端自动转为图标模式；支持方向键 / Home / End 键盘导航。
- **3D 翻页切换**：轻量 `rotateY + translate + scale` 立方体翻页 + 内容 Stagger Reveal。
- **头像彩蛋**：点击抖动、长按或 1 秒内三连击触发全屏彩蛋（`easter-egg.html`）。
- **深色模式**：重新设计的暗色 surface，不再使用全局 `!important` 覆盖。
- **无障碍**：`role="tablist"` / `aria-selected` 等属性 + `prefers-reduced-motion` 支持。

## 项目结构

```text
About/
├── index.html                  # 主页面
├── module.html                 # 模块开发示例页
├── config.json                 # 精选项目配置
├── easter-egg.html             # 头像彩蛋页面
│
├── config/
│   ├── config.js               # 全局配置（QQ / 微信 / GitHub / B站）
│   └── api.js                  # GitHub / 项目 API 封装
│
├── css/
│   ├── base.css                # Design Tokens / 基础 reset
│   ├── layout.css              # App Bar / 页面舞台 / 网格布局
│   ├── components.css          # 卡片 / Tab / Modal / 输入框等
│   ├── liquid-glass.css        # 液态玻璃材质
│   ├── animations.css          # 翻页 / reveal / ripple / Monet 动画
│   ├── themes.css              # Light / Dark Theme
│   └── responsive.css          # 移动端适配
│
└── js/
    ├── main.js                 # 应用入口、Tab、主题、Motion
    ├── utils.js                # 通用工具
    └── modules/                # 功能模块
        ├── profile.js          # 主页：头像 / 简介 / 精选项目 / 联系
        ├── skills.js           # 技能：爱好 & 技术栈
        ├── identity.js         # 身份：自定义板块
        ├── experience.js       # 经历：自定义板块（时间轴）
        ├── github.js           # 仓库：动态同步 GitHub 仓库
        ├── bilibili.js         # 项目：Showcase + 详情弹窗
        ├── contact.js          # 联系：GitHub / B站 / QQ / 微信
        └── colortheme.js       # 头像动态取色
```

## 页面板块

按 `js/main.js` 中的 `PAGE_MODULES` 顺序渲染，当前共 7 个标签页：

| 板块 | id | 说明 |
| --- | --- | --- |
| 主页 | profile | 头像、简介、精选项目、联系方式 |
| 技能 | skills | 爱好 & 技术栈 |
| 身份 | identity | 自定义板块 |
| 经历 | experience | 自定义板块（时间轴） |
| 仓库 | github | 实时同步 GitHub 仓库，支持语言筛选 + 搜索 |
| 项目 | bilibili | 精选项目 Showcase + 详情弹窗 |
| 联系 | contact | GitHub / B站 / QQ / 微信 |

## 精选项目配置

编辑根目录 `config.json`，为「主页 · 著名项目」和「项目」两个板块提供数据：

```json
{
  "projects": [
    { "name": "Zexo", "url": "https://github.com/Zarijaden/Zexo" }
  ]
}
```

- **站内应用**：加 `"app": true`，`url` 填站内相对路径（如 `"StudyMap/"`），并补充 `icon` / `color` / `description` / `language`。
- **外部仓库**：只需 `name` + `url`（GitHub 仓库地址），详情（stars / forks / 描述 / 语言）自动通过 GitHub API 获取。
- **自定义按钮**：可选 `"button": true` + `"buttons": [...]`，在详情弹窗中追加按钮（如 release 下载）。

## 添加新板块

### 1. 创建模块文件

在 `js/modules/` 下新建 `blog.js`：

```javascript
// js/modules/blog.js
window.BlogModule = {
    init(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = `
            <div class="glass-card">
                <div class="section-title">
                    <i class="fas fa-blog"></i> 我的博客
                </div>
                <div class="badge-group">
                    <span class="skill-badge">HTML</span>
                    <span class="skill-badge">CSS</span>
                </div>
            </div>
        `;
    }
};
```

### 2. 在 `js/main.js` 注册

在 `PAGE_MODULES` 数组末尾追加：

```javascript
const PAGE_MODULES = [
    // ... 现有板块
    { id: 'blog', name: '博客', icon: 'fas fa-blog', module: window.BlogModule }
];
```

| 字段 | 说明 |
| --- | --- |
| id | 板块唯一标识，会生成 `blogPage` 容器 ID |
| name | 标签页显示文字 |
| icon | Font Awesome 图标类名 |
| module | 模块对象（必须与文件中的 `window.XxxModule` 一致） |

### 3. 在 `index.html` 引入

放在 `js/main.js` **之前**：

```html
<script src="js/modules/blog.js"></script>
<script src="js/main.js"></script>
```

刷新页面即可看到新板块。

### 模块模板速查

```javascript
window.YourModuleName = {
    data: null,                          // 数据存储（可选）

    init(containerId) {                  // 初始化（必选）
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.render();
        this.bindEvents();               // 可选
        this.fetchData();                // 可选
    },

    render() {                           // 渲染 HTML
        this.container.innerHTML = `...`;
    },

    bindEvents() { /* 绑定事件 */ },
    async fetchData() { /* 加载远程数据 */ },
    refreshTheme() { /* 主题切换回调（可选） */ }
};
```

## 动态取色

`ColorThemeModule` 从头像提取调色板，写入 `--primary` / `--monet-1…4` 等 CSS 变量。可在控制台临时覆盖：

```javascript
document.documentElement.style.setProperty('--primary', '#6750A4');
document.documentElement.style.setProperty('--monet-1', '#6750A4');
```

实际部署推荐让 `ColorThemeModule` 统一管理，避免手动维护。

## 深色模式

主题保存在 `localStorage.theme`：

```javascript
localStorage.setItem('theme', 'dark');
localStorage.setItem('theme', 'light');
```

页面启动时自动读取，并通知动态色模块和 GitHub 模块重新渲染。

## 部署

纯静态站点，可直接部署到 GitHub Pages / Cloudflare Pages / Vercel / Netlify 或任意静态 HTTP 服务器。

## 兼容性

核心依赖：CSS Custom Properties、Grid / Flexbox、`backdrop-filter`、`color-mix()`（带 fallback）、`requestAnimationFrame`、`requestIdleCallback`（带 fallback）。不支持 `backdrop-filter` / `color-mix()` 的浏览器仍保持正常布局，仅玻璃材质和动态色效果降低。

---

## 致谢

本项目 UI 框架重构自 [ssbtt114514/ssbtt114514.github.io](https://github.com/ssbtt114514/ssbtt114514.github.io)，感谢原作者 ssbtt 提供的 Material You 视觉方案、液态玻璃材质与彩蛋设计。个人资料与「身份 / 经历」板块为 Zarijaden 原创内容。
