# 我的待办清单 ✨

一个简洁高效的跨平台桌面待办事项应用，使用 Tauri + Vue 3 构建。

## ✨ 特性

- ✅ **跨平台支持**：Windows、macOS、Linux
- ✅ **轻量高效**：安装包仅 3.2 MB，内存占用低
- ✅ **功能完善**：任务优先级、标签、截止日期、搜索过滤
- ✅ **界面精美**：现代化 UI 设计，支持深色主题
- ✅ **数据安全**：本地存储，隐私可靠

## 📦 安装

### macOS

打包文件位于：`src-tauri/target/release/bundle/dmg/我的待办清单_0.1.0_aarch64.dmg`

1. 双击打开 DMG 文件
2. 拖拽应用到 Applications 文件夹
3. 首次运行：右键点击应用 → 打开

### Windows / Linux

在对应系统上运行：
```bash
npm run tauri build
```

## 🚀 开发

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run tauri dev
```

### 生产构建
```bash
npm run tauri build
```

## 💡 使用

1. **添加任务**：在顶部输入框输入，选择优先级，按 Enter
2. **完成任务**：点击复选框标记完成
3. **删除任务**：悬停任务，点击垃圾桶图标
4. **搜索过滤**：使用搜索框和过滤按钮

## 🛠 技术栈

- **Tauri** - 跨平台框架（Rust）
- **Vue 3** - 前端框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Pinia** - 状态管理

## 📊 性能

- 📦 安装包：3.2 MB
- ⚡ 启动时间：< 1 秒
- 💾 内存占用：~ 50 MB

## 📝 版本

当前版本：**0.1.0**

---

© 2026 SYK | 使用 [Tauri](https://tauri.app/) 构建
