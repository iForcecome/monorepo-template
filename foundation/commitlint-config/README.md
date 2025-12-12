# @repo/commitlint-config

Commitlint 配置预设，基于 Conventional Commits 规范。

## 安装

```bash
pnpm add -D @repo/commitlint-config @commitlint/cli
```

## 使用

### 配置文件

```javascript
// commitlint.config.mjs
export { default } from '@repo/commitlint-config';
```

### 配合 Husky 使用

1. 安装 Husky:

```bash
pnpm add -D husky
pnpm exec husky init
```

2. 创建 commit-msg hook:

```bash
echo "npx --no -- commitlint --edit \$1" > .husky/commit-msg
```

3. 确保 hook 可执行:

```bash
chmod +x .husky/commit-msg
```

## Commit Message 格式

```
<type>(<scope>): <subject>

<body>

<footer>
```

### 示例

```bash
# 添加新功能
git commit -m "feat: 添加用户登录功能"
git commit -m "feat(auth): 添加 JWT 认证"

# 修复 bug
git commit -m "fix: 修复用户列表分页问题"
git commit -m "fix(api): 修复接口超时问题"

# 文档更新
git commit -m "docs: 更新 README 安装说明"

# 代码格式调整
git commit -m "style: 格式化代码缩进"

# 重构
git commit -m "refactor: 重构用户模块代码"

# 性能优化
git commit -m "perf: 优化列表渲染性能"

# 测试
git commit -m "test: 添加用户模块单元测试"

# 构建/依赖
git commit -m "build: 升级 vite 到 6.0.0"

# CI 配置
git commit -m "ci: 添加 GitHub Actions 工作流"

# 其他
git commit -m "chore: 更新依赖版本"
```

## 支持的 Type

| Type       | 说明      | 示例                   |
| ---------- | --------- | ---------------------- |
| `feat`     | 新功能    | feat: 添加用户导出功能 |
| `fix`      | Bug 修复  | fix: 修复登录失败问题  |
| `docs`     | 文档变更  | docs: 更新 API 文档    |
| `style`    | 代码格式  | style: 格式化代码      |
| `refactor` | 重构      | refactor: 重构路由模块 |
| `perf`     | 性能优化  | perf: 优化查询性能     |
| `test`     | 测试      | test: 添加单元测试     |
| `build`    | 构建/依赖 | build: 升级依赖版本    |
| `ci`       | CI 配置   | ci: 更新 CI 流程       |
| `chore`    | 其他      | chore: 更新 .gitignore |
| `revert`   | 回退      | revert: 回退 feat: xxx |

## 规则说明

| 规则                   | 级别    | 说明                     |
| ---------------------- | ------- | ------------------------ |
| `type-enum`            | error   | Type 必须是上述类型之一  |
| `type-case`            | error   | Type 必须小写            |
| `type-empty`           | error   | Type 不能为空            |
| `scope-case`           | error   | Scope 必须小写           |
| `subject-empty`        | error   | Subject 不能为空         |
| `subject-full-stop`    | error   | Subject 不能以句号结尾   |
| `header-max-length`    | error   | Header 最大长度 100 字符 |
| `body-leading-blank`   | warning | Body 前需要空行          |
| `footer-leading-blank` | warning | Footer 前需要空行        |

## 完整示例

```bash
# 简单提交
git commit -m "feat: 添加用户注册功能"

# 带 scope 的提交
git commit -m "fix(auth): 修复 token 过期问题"

# 多行提交
git commit -m "feat(user): 添加用户管理模块

- 添加用户列表页面
- 添加用户详情页面
- 添加用户编辑功能

Closes #123"
```

## 自定义配置

```javascript
// commitlint.config.mjs
import base from '@repo/commitlint-config';

export default {
  ...base,
  rules: {
    ...base.rules,
    // 添加自定义 scope
    'scope-enum': [2, 'always', ['api', 'ui', 'docs', 'deps']],
  },
};
```

## License

MIT
