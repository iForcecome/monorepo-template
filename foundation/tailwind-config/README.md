# @repo/tailwind-config

Tailwind CSS 配置预设，提供统一的品牌色彩和主题配置。

## 安装

```bash
pnpm add -D @repo/tailwind-config tailwindcss
```

## 使用

### 基础用法

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';
import baseConfig from '@repo/tailwind-config';

const config: Config = {
  ...baseConfig,
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
};

export default config;
```

### 仅使用 Preset

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';
import { preset } from '@repo/tailwind-config';

const config: Config = {
  presets: [preset],
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  // 添加自定义配置
  theme: {
    extend: {
      colors: {
        custom: '#ff0000',
      },
    },
  },
};

export default config;
```

## 包含的配置

### 品牌色彩

```tsx
// 使用示例
<div className="bg-brand-500 text-brand-50">Brand Colors</div>
```

色彩范围：`brand-50` ~ `brand-950`

### 字体

默认 Sans-serif 字体栈：

- Inter
- System UI
- Apple System
- Segoe UI
- Roboto

### 动画

| 动画类名             | 效果     |
| -------------------- | -------- |
| `animate-fade-in`    | 淡入     |
| `animate-slide-up`   | 向上滑入 |
| `animate-slide-down` | 向下滑入 |

使用示例：

```tsx
<div className="animate-fade-in">Fade in animation</div>
```

### 暗色模式

支持 `class` 策略的暗色模式：

```tsx
<html className="dark">
  <div className="bg-white dark:bg-gray-900">Content</div>
</html>
```

## 自定义扩展

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';
import { preset } from '@repo/tailwind-config';

const config: Config = {
  presets: [preset],
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // 添加项目特定的颜色
        success: '#10b981',
        error: '#ef4444',
      },
      spacing: {
        // 添加自定义间距
        '72': '18rem',
        '84': '21rem',
      },
    },
  },
  plugins: [
    // 添加插件
  ],
};

export default config;
```

## License

MIT
