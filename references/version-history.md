# 版本历史（version-history）

## V1.0.0

| 字段 | 值 |
| --- | --- |
| 名称 | 实验开发（experiment-development） |
| 状态 | Active |
| 父版本 | `V0.9.0`（GIV3R Review 设计父版本） |
| 更新时间 | 2026-08-23 |
| 变更类型 | MAJOR |
| 变更摘要 | 以 Research Execution Loop 组织实验设计、运行记录和科学检查。 |
| 变更原因 | 旧流程控制不再适合作为公共 Skill 的默认研究迭代方式。 |
| 兼容性 | 不兼容：改用 Research Execution Loop。 |
| 迁移要求 | 新任务不沿用旧流程规则；历史记录按其原版本追溯。 |
| 引用更新 | 当前公开内容只引用 Experiment Card、Run Capsule、Scientific Check 与本历史文件。 |
| 回滚 | 公共历史 commit `7412b86`；主线程后续建立 `V0.8.0` 标签。 |

V1.0.0 用 Research Question、Experiment Value Check、Experiment Card、Run Capsule 和 Scientific Check 替代旧的流程控制写法。静态、安装与独立四场景行为测试通过后生效，生命周期为 `Active`。

## 追溯：V0.9.0 与 V0.8.0

`V0.9.0` 是 GIV3R Review 设计父版本，并非本公共仓库的上一 Active 版本。本公共仓库上一 Active 是 `V0.8.0`。

V0.8.0 及其前身使用 `explore`、`change`、`run` 分流，以及 JSON contract、dry-run、preflight、freeze digest、authorize、contract version、iteration、默认 Advisor 和项目 adapter 等规则。这些历史规则不适用于新任务；仅通过 Git 历史或本说明追溯其旧运行记录。
