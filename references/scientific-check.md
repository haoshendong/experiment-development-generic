# 科学检查（Scientific Check）

在解释运行结果、比较方案或升级结论前使用。逐项说明已检查的证据，无法确认时降低结论标签。每个标签都必须携带结论范围：它支持哪个决定或 claim，以及不支持哪些外推。

## 证据标签

| 标签 | 语义 |
| --- | --- |
| `EXPLORATORY` | 初步观察或方向性信号，尚不足以支撑明确命名的局部决策或 claim。 |
| `DECISION_READY` | 对一个明确命名的局部决策已经足够；不自动支持更广泛外推或 claim。 |
| `CLAIM_READY` | 已有公平基线、正确指标、无已知泄漏，以及与 claim 相称的不确定性分析或复验；不设通用固定样本数。 |
| `INCONCLUSIVE` | 现有证据不能区分关键解释，或不足以确定下一项结论。 |
| `INVALID` | 已知存在会破坏解释的泄漏、指标、实现或比较问题，不能据此得出结论。 |

- **Baseline fairness**：对照是否只改变目标因素，预算、数据、初始化和选择规则是否一致。
- **Metric correctness**：指标、方向、聚合、单位和统计口径是否回答 Experiment Card 的问题。
- **Data / GT leakage**：区分用于模型或窗口选择的 validation 与未触碰的 test。可用 validation 做选择，但同一选择数据上的最佳结果不能作确认性 claim；这不会自动使独立 test 无效。检查训练、调参、筛选和报告是否错误使用测试数据、真值或标签。
- **Cherry-picking**：是否只挑选有利种子、样本、窗口、图或失败重试。
- **Uncertainty / replication need**：方差、样本量、敏感条件和独立复现需求是否足以支撑结论。
- **Conclusion boundary**：写出支持的结论、不支持的外推，以及对应证据标签。

路线级、异常/矛盾结果或论文 claim 前，可请求 Research Critic 提供：alternative explanation、validity threats、cheapest falsification、supported/unsupported boundary。它只扩展科学审视，不提供流程结论。
