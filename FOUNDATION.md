# Foundation 配置体系

本项目使用 `foundation/` 目录管理所有开发工具和规范配置，提供统一的团队标准。

## 📦 包含的配置模块

### 1. TypeScript 配置 (`@repo/tsconfig`)

- **位置**: `foundation/tsconfig/`
- **用途**: 统一 TypeScript 编译配置
- **变体**: base, react, vue, next, nest, node

### 2. Prettier 配置 (`@repo/prettier-config`)

- **位置**: `foundation/prettier-config/`
- **用途**: 代码格式化规范
- **特性**: 集成 Tailwind CSS 插件

### 3. ESLint 配置 (`@repo/eslint-config`)

- **位置**: `foundation/eslint-config/`
- **用途**: 代码规范检查
- **变体**: base, react, vue, next, nest
- **特性**: 使用 ESLint v9 Flat Config，集成 Prettier

### 4. Tailwind CSS 配置 (`@repo/tailwind-config`)

- **位置**: `foundation/tailwind-config/`
- **用途**: 统一样式预设
- **特性**: 品牌色彩、字体、动画预设

### 5. Stylelint 配置 (`@repo/stylelint-config`)

- **位置**: `foundation/stylelint-config/`
- **用途**: CSS/SCSS 规范检查
- **变体**: base, tailwind

### 6. Vite 配置 (`@repo/vite-config`)

- **位置**: `foundation/vite-config/`
- **用途**: 构建工具配置
- **变体**: react, vue

### 7. Commitlint 配置 (`@repo/commitlint-config`)

- **位置**: `foundation/commitlint-config/`
- **用途**: Git 提交信息规范
- **标准**: Conventional Commits

## 🚀 快速开始

### 安装依赖

```bash
pnpm install
```

### 构建 foundation 包

```bash
# 开发模式（监听变化）
pnpm stub

# 生产构建
pnpm build
```

### 运行应用

```bash
# 开发所有应用
pnpm dev

# 开发特定应用
pnpm --filter @repo/react dev
pnpm --filter @repo/vue dev
pnpm --filter @repo/next dev
pnpm --filter @repo/nest dev
```

### 代码检查

```bash
# ESLint 检查
pnpm lint

# ESLint 自动修复
pnpm lint:fix

# TypeScript 类型检查
pnpm check-types

# Prettier 格式化
pnpm format

# Prettier 检查
pnpm format:check
```

## 📝 Git 提交规范

本项目使用 Conventional Commits 规范，配合 Husky 和 Commitlint 自动检查。

### 提交格式

```
<type>(<scope>): <subject>
```

### 支持的 type

- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档变更
- `style`: 代码格式（不影响功能）
- `refactor`: 重构
- `perf`: 性能优化
- `test`: 测试相关
- `build`: 构建系统或外部依赖变更
- `ci`: CI 配置变更
- `chore`: 其他不修改 src 或测试文件的变更

### 示例

```bash
git commit -m "feat: 添加用户登录功能"
git commit -m "fix(api): 修复接口超时问题"
git commit -m "docs: 更新 README"
```

## 🔄 版本管理

使用 Changesets 管理版本和发布。

### 创建变更记录

```bash
pnpm changeset
```

### 更新版本

```bash
pnpm version
```

### 发布到 npm

```bash
pnpm release
```

## 📂 项目结构

```
monorepo-template/
├── foundation/              # 配置包
│   ├── eslint-config/
│   ├── prettier-config/
│   ├── tsconfig/
│   ├── stylelint-config/
│   ├── tailwind-config/
│   ├── vite-config/
│   └── commitlint-config/
├── apps/                    # 应用程序
│   ├── react/              # React + Vite
│   ├── vue/                # Vue + Vite
│   ├── next/               # Next.js
│   └── nest/               # Nest.js
├── packages/                # 业务共享包（待添加）
├── .github/                 # CI/CD 配置
├── .husky/                  # Git Hooks
└── .changeset/              # 版本管理
```

## 🛠️ 开发工作流

### 1. 开发新功能

```bash
# 1. 创建分支
git checkout -b feat/new-feature

# 2. 开发
pnpm dev

# 3. 提交（自动触发 lint-staged 和 commitlint）
git add .
git commit -m "feat: 添加新功能"

# 4. 推送
git push origin feat/new-feature
```

### 2. 发布新版本

```bash
# 1. 创建 changeset
pnpm changeset

# 2. 更新版本
pnpm version

# 3. 提交版本变更
git add .
git commit -m "chore: version packages"

# 4. 推送到 main（自动触发 CI/CD）
git push origin main
```

## 🔧 配置自定义

### 扩展 ESLint 配置

```javascript
// apps/react/eslint.config.mjs
import { defineConfig } from '@repo/eslint-config';

export default defineConfig(
  { react: true },
  {
    rules: {
      // 自定义规则
      'no-console': 'off',
    },
  }
);
```

### 扩展 Tailwind 配置

```typescript
// apps/next/tailwind.config.ts
import type { Config } from 'tailwindcss';
import baseConfig from '@repo/tailwind-config';

const config: Config = {
  ...baseConfig,
  content: ['./app/**/*.tsx'],
  theme: {
    extend: {
      // 自定义主题
    },
  },
};

export default config;
```

## 📚 更多文档

每个配置包都有独立的 README 文档：

- [ESLint 配置](./foundation/eslint-config/README.md)
- [Prettier 配置](./foundation/prettier-config/README.md)
- [TypeScript 配置](./foundation/tsconfig/README.md)
- [Stylelint 配置](./foundation/stylelint-config/README.md)
- [Tailwind 配置](./foundation/tailwind-config/README.md)
- [Vite 配置](./foundation/vite-config/README.md)
- [Commitlint 配置](./foundation/commitlint-config/README.md)

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feat/amazing-feature`)
3. 提交变更 (`git commit -m 'feat: 添加某个功能'`)
4. 推送到分支 (`git push origin feat/amazing-feature`)
5. 创建 Pull Request

## 📄 License

MIT
