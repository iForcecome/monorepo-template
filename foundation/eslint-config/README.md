# @repo/eslint-config

ESLint 配置预设，为 monorepo 中的不同项目类型提供统一的代码规范。

## 特性

- 支持 TypeScript
- 集成 Prettier
- 支持 React / Vue / Next.js / Nest.js
- 使用 ESLint v9 Flat Config
- 零配置开箱即用

## 安装

```bash
pnpm add -D @repo/eslint-config eslint typescript
```

根据项目类型安装可选依赖：

```bash
# React 项目
pnpm add -D eslint-plugin-react eslint-plugin-react-hooks eslint-plugin-react-refresh

# Vue 项目
pnpm add -D eslint-plugin-vue vue-eslint-parser

# Next.js 项目
pnpm add -D @next/eslint-plugin-next eslint-plugin-react eslint-plugin-react-hooks

# Nest.js 项目
# 无需额外依赖
```

## 使用

### React 项目

```javascript
// eslint.config.mjs
import { defineConfig } from '@repo/eslint-config';

export default defineConfig({ react: true });
```

### Vue 项目

```javascript
// eslint.config.mjs
import { defineConfig } from '@repo/eslint-config';

export default defineConfig({ vue: true });
```

### Next.js 项目

```javascript
// eslint.config.mjs
import { defineConfig } from '@repo/eslint-config';

export default defineConfig({ next: true });
```

### Nest.js 项目

```javascript
// eslint.config.mjs
import { defineConfig } from '@repo/eslint-config';

export default defineConfig({ nest: true });
```

### 自定义配置

```javascript
// eslint.config.mjs
import { defineConfig } from '@repo/eslint-config';

export default defineConfig(
  { react: true },
  // 添加自定义规则
  {
    rules: {
      'no-console': 'off',
    },
  }
);
```

### 高级用法：组合配置

```javascript
// eslint.config.mjs
import { base, typescript, prettier, react } from '@repo/eslint-config';

export default [
  ...base(),
  ...typescript(),
  ...react(),
  ...prettier(),
  {
    // 自定义配置
  },
];
```

## 包含的规则

### 基础规则

- ESLint 推荐规则
- 警告 console.log（允许 warn 和 error）
- 警告 debugger

### TypeScript 规则

- TypeScript 推荐规则
- 一致的类型导入
- 未使用变量警告（忽略 `_` 前缀）

### React 规则

- React 推荐规则
- React Hooks 规则
- React Refresh 规则（Vite HMR）

### Vue 规则

- Vue 3 推荐规则
- 关闭多词组件名称要求

### Next.js 规则

- Next.js 推荐规则
- Core Web Vitals 规则

### Nest.js 规则

- 关闭接口名称前缀检查
- 关闭显式函数返回类型检查

## 忽略的文件

默认忽略以下目录：

- `node_modules`
- `dist`, `build`, `out`
- `.next`, `.nuxt`, `.output`
- `.cache`, `.temp`, `.tmp`
- `coverage`

## License

MIT
