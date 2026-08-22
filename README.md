# experiment-development-generic

一个面向可复现实验的 Codex Skill，按副作用把工作分为 `explore`、`change` 和 `run`，并为正式运行提供合同、dry-run、机器预检、冻结和一次性授权边界。

## 安装

### 通过 GitHub 的 npx（当前可用）

```bash
npx github:haoshendong/experiment-development-generic
```

### npm registry（发布后可用）

```bash
npx experiment-development-generic
```

默认安装到 `$CODEX_HOME/skills/experiment-development-generic`；如果没有设置 `CODEX_HOME`，则安装到 `~/.codex/skills/experiment-development-generic`。

也可以指定目录：

```bash
npx github:haoshendong/experiment-development-generic ./skills/experiment-development-generic
```

### 从源码安装

```bash
git clone https://github.com/haoshendong/experiment-development-generic.git
cp -R experiment-development-generic ~/.codex/skills/
```

安装后重启 Codex，使其重新加载 Skills。

## 使用边界

- `explore`：只读调查，不能改变项目状态。
- `change`：在单一 worktree 中修改代码、配置、文档或测试，只做聚焦验证与 smoke。
- `run`：涉及求解器、外部模型、受控真值/标签或正式实验，必须由项目提供的 run-gate adapter 执行。

完整规则见 [`SKILL.md`](SKILL.md)，合同和检查模板见 [`references/`](references/)。

## 项目专用副本

如果仓库包含自己的实验 Skill，应优先遵循项目副本和项目 run-gate adapter；本包不替代项目级规则。

## 版本

当前版本：`V0.8.0`。版本号遵循 `MAJOR.MINOR.PATCH`；Skill 文档中的 `V` 前缀用于人类可读标识。

## License

MIT
