# @repo/prettier-config

Prettier 代码格式化配置，为 monorepo 提供统一的代码风格。

## 安装

```bash
pnpm add -D @repo/prettier-config prettier
```

## 使用

### 方式一：通过 package.json

```json
{
  "prettier": "@repo/prettier-config"
}
```

### 方式二：通过 prettier.config.mjs

```javascript
export { default } from '@repo/prettier-config';
```

### 方式三：扩展配置

```javascript
import baseConfig from '@repo/prettier-config';

export default {
  ...baseConfig,
  // 覆盖或扩展配置
  printWidth: 120,
};
```

## 配置说明

| 选项            | 值         | 说明               |
| --------------- | ---------- | ------------------ |
| `semi`          | `true`     | 使用分号           |
| `singleQuote`   | `true`     | 使用单引号         |
| `tabWidth`      | `2`        | 缩进 2 个空格      |
| `trailingComma` | `'es5'`    | ES5 兼容的尾逗号   |
| `printWidth`    | `100`      | 每行最大 100 字符  |
| `arrowParens`   | `'always'` | 箭头函数始终带括号 |
| `endOfLine`     | `'auto'`   | 自动检测换行符     |

## 插件

- **prettier-plugin-tailwindcss**: 自动排序 Tailwind CSS class

## License

MIT
