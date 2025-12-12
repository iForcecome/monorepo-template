# @repo/vite-config

Vite 配置预设，为 React 和 Vue 项目提供统一的构建配置。

## 安装

```bash
pnpm add -D @repo/vite-config vite
```

根据项目类型安装插件：

```bash
# React 项目
pnpm add -D @vitejs/plugin-react

# Vue 项目
pnpm add -D @vitejs/plugin-vue
```

## 使用

### React 项目

```typescript
// vite.config.ts
import { defineReactConfig } from '@repo/vite-config/react';

export default defineReactConfig({
  // 自定义配置
  server: {
    port: 4000,
  },
});
```

### Vue 项目

```typescript
// vite.config.ts
import { defineVueConfig } from '@repo/vite-config/vue';

export default defineVueConfig({
  // 自定义配置
  server: {
    port: 4000,
  },
});
```

### 高级用法：手动组合

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import { createReactConfig } from '@repo/vite-config';

const baseConfig = createReactConfig();

export default defineConfig({
  ...baseConfig,
  // 完全自定义配置
  plugins: [
    ...baseConfig.plugins,
    // 添加额外插件
  ],
});
```

## 包含的配置

### 基础配置

| 配置项               | 值       | 说明           |
| -------------------- | -------- | -------------- |
| `resolve.alias['@']` | `src`    | 路径别名       |
| `server.port`        | `3000`   | 开发服务器端口 |
| `server.host`        | `true`   | 允许外部访问   |
| `build.target`       | `es2022` | 构建目标       |
| `build.outDir`       | `dist`   | 输出目录       |

### 优化配置

- **代码分割**: 自动将 `node_modules` 分离为 `vendor` chunk
- **依赖预构建**: React/Vue 核心库预优化
- **警告限制**: chunk 大小警告阈值 1000KB

### React 配置

- 使用 `@vitejs/plugin-react`
- 预优化 `react` 和 `react-dom`

### Vue 配置

- 使用 `@vitejs/plugin-vue`
- 预优化 `vue`

## 自定义扩展

### 添加插件

```typescript
// vite.config.ts
import { defineReactConfig } from '@repo/vite-config/react';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineReactConfig({
  plugins: [visualizer()],
});
```

### 修改别名

```typescript
// vite.config.ts
import { defineReactConfig } from '@repo/vite-config/react';
import { resolve } from 'path';

export default defineReactConfig({
  resolve: {
    alias: {
      '@components': resolve(__dirname, 'src/components'),
      '@utils': resolve(__dirname, 'src/utils'),
    },
  },
});
```

### 环境变量

```typescript
// vite.config.ts
import { defineReactConfig } from '@repo/vite-config/react';

export default defineReactConfig({
  define: {
    __APP_VERSION__: JSON.stringify('1.0.0'),
  },
});
```

## 路径别名

默认配置了 `@` 指向 `src` 目录：

```typescript
// 使用示例
import Button from '@/components/Button';
import { formatDate } from '@/utils/date';
```

## 开发服务器

默认配置：

- 端口: `3000`
- 允许外部访问
- 不自动打开浏览器

可以通过配置修改：

```typescript
export default defineReactConfig({
  server: {
    port: 4000,
    open: true,
  },
});
```

## License

MIT
