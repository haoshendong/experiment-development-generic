# 验证清单（verification-checklist）

## 分流与实现

- `explore`：无合同、版本、正式运行或 Advisor；不改项目状态，输出标 `EXPLORATORY`。
- `change`：一个 worktree/owner；完成适用的构建、格式、lint、聚焦测试、CLI/JSON/ABI/导入检查、`git diff --check` 与一次 smoke；默认 0 Advisor。
- `run`：项目 adapter dry-run → 机器 preflight 成功 → 最多一次 scope review → freeze → 一次 authorize → begin → 一次执行 → first-side-effect / complete。

## run 机械门

- adapter 已由项目声明、可执行且与项目 `AGENTS.md` 一致；否则停止为 `PROJECT_ADAPTER_MISSING`。
- worktree、branch、base/head、脏路径 allow-list、输入/二进制身份、cwd/env/argv、输出根、预算和 dry-run 回执均经 adapter 检查。
- 任一机械检查失败：不得派 Advisor、不得 freeze、不得 authorize；修复通常是 iteration，而非 contract version。
- 首次副作用前失败为 `PREFLIGHT_FAILURE` 且授权未消耗；首次副作用后失败为 `EXECUTION_FAILURE` 且授权已使用；禁止自动重试。

## 不可降级边界与元测试

- 隔离 GT/标签与 holdout、输入白名单、禁用 silent fallback/自动 solver 切换、记录首副作用和重试、独立臂及正式运行原子记录；项目可增加更严约束。
- `Review` 与 `Frozen` 分离；生命周期状态不得单独阻塞执行快照。
- adapter 的元测试至少证明：preflight 失败时 Advisor 数为 0；dry-run 失败不消耗授权；iteration 不升 version 且不新 review；版本/命令/身份/预算变化会失效 preflight；同合同得到稳定 digest。

## 交付

固定“结果→原因→下一步”，最多三个 blocker；记录 mode、contract_version/iteration、adapter 状态、review verdict、dry-run/smoke、首错、重试、Token/turn、Agent 数、未支持边界和下一授权门。
