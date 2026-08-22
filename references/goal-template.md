# 实验目标模板（goal-template）

`explore` 不建 Goal。普通 `change` 直接闭合；显式审阅的 `change` 和所有 `run` 使用：

```text
目标：<中文名称>（<english-short-name>）
Skill：experiment-development V0.8.0；模式：change | run
决策：唯一问题、结果 A/B/不确定 → 动作、最小基线/反例、停止条件：
身份：repo/worktree、branch/base、脏路径 allow-list、唯一写入 owner：
合同：路径、contract_version、iteration、唯一变化、对照、不变量、非目标：
数据：允许/禁止输入、样本/holdout、GT/标签边界、共享与独立臂：
执行：聚焦测试与一次 smoke；run 的项目 adapter、dry-run 回执、preflight、精确命令、输出根：
副作用与预算：side_effect_budget；max_tokens/max_agents/max_turns/wall_clock_minutes：
评审：change 的风险问题或 run 的 scope review 问题；只读 Advisor：
交付：adapter 状态、review verdict、首错、重试、未支持边界、下一授权门：
```
