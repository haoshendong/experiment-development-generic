# 实验卡（Experiment Card）

当结果将改变路线、准备进入 claim、成本较高或后续需要复用时落盘使用。其他简单、可立即闭合的诊断可以内联记录同样的信息。

```text
Question：<唯一研究问题>
Hypothesis：<可被结果推翻的预期>
Decision value：<结果将改变的具体决定；若无则停止>
Cheapest discriminating test：<最低成本且能区分主要假设的测试>
Change：<唯一变化及不变量>
Baseline：<公平对照、版本和配置>
Metrics：<指标、方向、聚合和判据>
Outcome → Action：<每种结果对应的下一动作>
Budget / Stop：<时间、计算、样本或失败停止条件>
```

不要把计划写成流程审批。实验卡是为减少无决策价值的工作，并使对照和停止条件可被复用。
