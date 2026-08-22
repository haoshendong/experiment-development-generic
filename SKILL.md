---
name: experiment-development-generic
description: 用于会改变科学或工程决策的研究算法、优化、状态、runner、数值评估和可复现实验基础设施。按副作用分为 explore、change、run；run 通过项目提供的 run-gate adapter 完成彩排、机器预检、冻结与一次性授权。
---

# 实验开发（experiment-development-generic）

> 这是全局通用线副本。GIV3R 仓库内的实验开发一律以项目副本
> `GIV3R/.claude/skills/experiment-development` 为准（两者同名同号时期曾分叉，
> 父版本与回滚路径不同）；在 GIV3R 中不要引用本副本。

## 版本与迁移

| 字段 | 值 |
| --- | --- |
| 当前版本 | `V0.8.0` |
| 父版本 | `V0.5.0` |
| 生命周期 | `Active` |
| 变更类型 | `Minor` |
| 更新时间 | 2026-08-17 |
| 变更摘要 | 以 `explore / change / run` 取代五级流程；引入 contract version/iteration、预算、dry-run、机器 preflight、冻结与一次授权。 |
| 回滚 | 恢复专用快照 `/home/dhs/.codex/skill-backups/experiment-development/V0.5.0/`，再运行本 Skill 的静态验证。 |

新任务使用 V0.8.0。已经建立的 V0.5/V0.7 合同、运行记录、审阅结论和授权，始终按它们原本的 Skill 版本追溯；不得把旧任务原地重写为 V0.8.0，也不得把旧授权迁移为新授权。

## 先分流，再工作

只回答一个问题：动作是否会发生高副作用？

| 模式 | 允许 | 关键边界 |
| --- | --- | --- |
| `explore` | 只读代码、日志、冻结产物；最多写入 `/tmp` 下唯一输出根 | 不改项目状态，不建合同、版本或正式运行；结论标 `EXPLORATORY`。 |
| `change` | 一个 worktree 中的代码、配置、文档或测试变更；聚焦验证与一次 smoke | 不得启动高副作用计算、外部 Provider/model、GT/GNSS/标签解封或正式运行；发生即升级为 `run`。 |
| `run` | Solver/优化器、外部服务或模型、受控真值/标签输入、正式运行及其产物 | 必须使用该项目提供的可执行 run-gate adapter。 |

一个任务只能有一个 worktree 和一个写入 owner。项目 `AGENTS.md`、项目 adapter 的规则和公共 API 优先。本 Skill 不替代项目策略，也不把某一仓库的脚本、路径或命令套用到其他项目。

## change

先写清唯一变化、对照、不变量、输入与禁止输入、停止条件、预算及结果到动作映射；若结果不能改变任何决定则停止。实现者完成相称的构建、格式、lint、聚焦测试、数值复算、CLI/JSON/ABI/导入检查、`git diff --check` 与一次 smoke。默认不派 Advisor；只有 smoke 无法排除的数学、泄漏、GT、坐标或状态风险才可使用一个只读 Advisor。

## run：通用合同与项目 adapter

`run` 使用 [合同模板](references/contract-schema.md)、[目标模板](references/goal-template.md)、[顾问合同](references/reviewer-prompts.md) 和 [验证清单](references/verification-checklist.md)。合同只记录任务增量，子任务仅传 `skill: experiment-development@V0.8.0`、模式、合同路径和任务增量；不粘贴本 Skill 全文。

项目必须提供并声明一个可执行的 run-gate adapter，负责合同 schema、dry-run 回执、preflight、冻结、授权、状态与执行包装。adapter 未提供、不可执行或未通过 preflight 时记录 `PROJECT_ADAPTER_MISSING` 或 `PREFLIGHT_FAILURE` 并停止；不得用口头检查绕过。只有 GIV3R 项目可以使用其 `giv3r-run-gate` adapter；其他项目必须使用自身 adapter，不得复用该名称、路径或命令。

通用状态机为：

```text
draft → preflight_ready → frozen → authorized → running
running → first_side_effect → completed | execution_failed
running → preflight_failed
```

- `dry-run` 必须走正式模块加载、payload 解析、输入校验和失败路径；其 argv、cwd、env 与正式命令一致，副作用计数全零且回执为 pass。
- 机器 `preflight` 全绿前，不派 Advisor、不冻结、不授权。
- scope review 最多一次，只审科学问题与合同范围；机械问题由 adapter 拦截。`PASS` 才可冻结。
- `authorize` 只能发生在 `frozen`，且只允许一次执行。首次副作用前失败为 `PREFLIGHT_FAILURE`，授权不消耗；首次副作用后失败为 `EXECUTION_FAILURE`，授权已使用且不得自动重试。
- `freeze_digest` 至少绑定合同范围、精确命令、副作用预算、普通预算、身份及 dry-run 回执摘要，并排除 iteration、审阅结论、报告和状态。

## version、iteration 与预算

- `contract_version` 仅在科学范围、输入、算法行为、输出语义或科学门改变时提升；`version_changed_fields` 必须非空，且需要新的 review。
- `iteration` 从 1 开始；仅修复环境、路径、provenance、schema 或 dry-run 回执时递增，记录 `iteration_changed_fields`，不升 version，可复用同 version 的 review verdict。
- `max_tokens`、`max_agents`、`max_turns`、`wall_clock_minutes` 为必填预算。任一达到 80% 时只输出 checkpoint；达到 100% 时停止并交回主线程。
- 每任务最多一个 implementer 加一个 Advisor；Advisor 只读、使用最小且中立的证据包，不创建运行、不执行副作用，也不作路线决定。

## 交付

固定“结果→原因→下一步”，最多三个 blocker。记录：模式、contract_version/iteration、adapter 状态、review verdict、dry-run/smoke、首错、重试、实际 token/turn（可用时）、agent 数、未支持边界和下一授权门。未经明确授权，不合并、发布、打标签、改用户级配置或启动副作用。
