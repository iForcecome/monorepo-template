# @repo/stylelint-config

Stylelint 配置预设，为 CSS/SCSS 提供统一的代码规范。

## 安装

```bash
pnpm add -D @repo/stylelint-config stylelint
```

## 使用

### 基础配置

```javascript
// stylelint.config.mjs
export { default } from '@repo/stylelint-config';
```

### Tailwind CSS 项目

```javascript
// stylelint.config.mjs
export { tailwind as default } from '@repo/stylelint-config';
```

### Vue 项目

```javascript
// stylelint.config.mjs
import config from '@repo/stylelint-config';

export default {
  ...config,
  extends: [...(config.extends || []), 'stylelint-config-recommended-vue'],
  overrides: [
    {
      files: ['**/*.vue'],
      customSyntax: 'postcss-html',
    },
  ],
};
```

### 自定义配置

```javascript
// stylelint.config.mjs
import config from '@repo/stylelint-config';

export default {
  ...config,
  rules: {
    ...config.rules,
    // 添加或覆盖规则
    'color-hex-length': 'long',
  },
};
```

## 包含的规则

### 基础规则

- **stylelint-config-standard**: Stylelint 官方推荐规则
- **stylelint-config-recess-order**: CSS 属性自动排序（遵循 Recess 顺序）
- **stylelint-prettier**: 集成 Prettier 格式化

### 禁用的规则

| 规则                        | 原因                                             |
| --------------------------- | ------------------------------------------------ |
| `selector-class-pattern`    | 允许任意 class 命名模式（支持 BEM、Tailwind 等） |
| `no-descending-specificity` | 避免误报，特别是使用 CSS Modules 时              |
| `custom-property-pattern`   | 允许任意 CSS 变量命名                            |
| `selector-id-pattern`       | 允许任意 ID 命名                                 |

### Tailwind CSS 特殊支持

Tailwind 配置额外支持以下 at-rules 和 functions：

**At-rules:**

- `@tailwind`
- `@apply`
- `@layer`
- `@config`
- `@variants`
- `@responsive`
- `@screen`

**Functions:**

- `theme()`
- `screen()`

## CSS 属性排序

使用 Recess 顺序自动排序 CSS 属性：

```css
/* 排序前 */
.example {
  color: red;
  position: absolute;
  display: flex;
}

/* 排序后 */
.example {
  position: absolute;
  display: flex;
  color: red;
}
```

## 支持的文件类型

- `.css`
- `.scss`
- `.sass`
- `.less`
- `.vue` (需要 `postcss-html`)

## License

MIT
