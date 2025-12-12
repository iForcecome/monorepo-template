# @repo/tsconfig

TypeScript 配置预设，为 monorepo 中的不同项目类型提供统一的 TypeScript 配置。

## 安装

```bash
pnpm add -D @repo/tsconfig
```

## 使用

### React 项目

```json
{
  "extends": "@repo/tsconfig/react.json",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"]
}
```

### Vue 项目

```json
{
  "extends": "@repo/tsconfig/vue.json",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"]
}
```

### Next.js 项目

```json
{
  "extends": "@repo/tsconfig/next.json",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
```

### Nest.js 项目

```json
{
  "extends": "@repo/tsconfig/nest.json",
  "compilerOptions": {
    "outDir": "./dist",
    "baseUrl": "./"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### Node.js 工具脚本

```json
{
  "extends": "@repo/tsconfig/node.json",
  "compilerOptions": {
    "outDir": "./dist"
  },
  "include": ["src"]
}
```

### Vite 配置文件（tsconfig.node.json）

```json
{
  "extends": "@repo/tsconfig/vite-node.json",
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "composite": true
  },
  "include": ["vite.config.ts"]
}
```

## 配置说明

| 配置文件         | 适用场景      | 主要特性                 |
| ---------------- | ------------- | ------------------------ |
| `base.json`      | 基础配置      | 严格模式、ES2022         |
| `react.json`     | React + Vite  | JSX: react-jsx, DOM 类型 |
| `vue.json`       | Vue + Vite    | JSX: preserve, DOM 类型  |
| `next.json`      | Next.js       | Next.js 插件支持         |
| `nest.json`      | Nest.js 后端  | 装饰器、CommonJS         |
| `node.json`      | Node.js 脚本  | NodeNext 模块            |
| `vite-node.json` | Vite 配置文件 | Bundler 模式、Node 类型  |

## License

MIT
