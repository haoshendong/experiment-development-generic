---
name: experiment-development
description: 用于会改变科学或工程决策的研究算法、优化、评估、实验基础设施与结果分析。以最小可判别实验、后置复现记录和科学检查推进研究问题；不用于纯行为保持重构。
---

# 实验开发（experiment-development）

| 字段 | 值 |
| --- | --- |
| 当前版本 | `V1.0.0` |
| 父版本 | `V0.9.0`（GIV3R Review 设计父版本） |
| 生命周期 | `Active` |
| 变更类型 | `MAJOR` |
| 兼容性 | 不兼容；新任务采用 Research Execution Loop。 |
| 回滚 | 见 [版本历史](references/version-history.md)。 |

## Research Execution Loop

1. 明确 **Research Question**：结果必须能改变一个研究或工程决定。
2. 做 **Experiment Value Check**：若没有决策价值，先缩小问题或停止。
3. 写 **Experiment Card**：结果将改变路线、进入 claim、成本较高或后续需要复用时，读取并落盘 [Experiment Card](references/experiment-card.md)；其他简单诊断可内联。
4. 只在用户当前请求与项目现有权限已经覆盖的范围内编码、运行并分析；使用项目既有的安全、数据、计算和发布规则。
5. 对产生可解释结果、或其失败会影响后续判断的运行，写 **Run Capsule**：读取 [Run Capsule](references/run-capsule.md)，记录复现所需的事实及证据边界。
6. 做 **Scientific Check**：读取 [Scientific Check](references/scientific-check.md)，检查公平性、有效性和结论强度。
7. 更新假设，并选择下一项最高决策价值实验。

证据标签只可使用 `EXPLORATORY`、`DECISION_READY`、`CLAIM_READY`、`INCONCLUSIVE` 或 `INVALID`。它们描述证据强度，不是运行状态机；标签语义和必须携带的结论范围见 [Scientific Check](references/scientific-check.md)。

## 边界与协作

本 Skill 不扩大用户授权，也不创建名为 `authorize` 的额外步骤。外部发布、付费或外部服务、受限数据和不可逆操作仍服从用户、平台、项目 `AGENTS.md` 与公共 API；先按这些已有规则确认可做范围。

默认不派 Research Critic。只有路线级结果、异常或矛盾结果、或准备升级为论文 claim 时，才请求其评估替代解释、有效性威胁、最低成本证伪和支持/不支持边界。Research Critic 不给流程 `PASS`/`BLOCK`，也不取代研究决策。

固定汇报顺序：**结果 → 原始证据 → 解释/推断 → 下一步最高价值实验**。

旧版本规则只用于追溯，见 [版本历史](references/version-history.md)。
