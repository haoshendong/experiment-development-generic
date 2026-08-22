# experiment-development

实验开发（experiment-development）是一个面向研究与工程实验的 Codex Skill。它用 Research Execution Loop 将问题、最小可判别测试、运行记录和科学结论连成可复用的迭代。

## 安装

### 通过 GitHub 的 npx

仓库上线后可使用：

```bash
npx github:haoshendong/experiment-development
```

默认安装到 `$CODEX_HOME/skills/experiment-development`；如果没有设置 `CODEX_HOME`，则安装到 `~/.codex/skills/experiment-development`。若检测到旧目录 `experiment-development-generic`，安装器只警告，不会删除或覆盖它。

也可以指定目录：

```bash
npx github:haoshendong/experiment-development ./skills/experiment-development
```

### 从源码安装

```bash
git clone https://github.com/haoshendong/experiment-development.git
node experiment-development/bin/install.js
```

安装后重启 Codex，使其重新加载 Skills。

## 使用边界

- 从研究问题开始，先确认预期结果会改变什么决定，再建立最小的 Experiment Card。
- 只在用户当前请求与项目现有权限已经覆盖的范围内实施、运行和分析；本 Skill 不扩大任何授权，也不新增名为 `authorize` 的步骤。
- 运行后以 Run Capsule 保留可复现证据，再以 Scientific Check 界定能支持的科学结论。

完整规则见 [`SKILL.md`](SKILL.md)，模板见 [`references/`](references/)。

## 项目专用副本

如果仓库包含自己的实验 Skill，应优先遵循项目副本；本包不替代项目级规则。

## 版本

当前版本：`V1.0.0`，状态：`Active`。这是不兼容的 MAJOR 版本；静态、安装与独立四场景行为测试通过后生效。完整历史见 [`references/version-history.md`](references/version-history.md)。

## License

MIT
