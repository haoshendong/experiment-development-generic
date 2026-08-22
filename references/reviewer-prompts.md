# 评审顾问合同（reviewer-prompts）

Advisor 只读、全新上下文、一次只回答一个科学问题；不编辑、提交、创建正式运行、启动副作用或作路线判断。

## 何时派发

- `explore`：0 Advisor。
- `change`：默认 0；仅合同显式 `review.required=true`，且是数学、泄漏、GT、坐标或状态风险。
- `run`：项目 adapter 的机器 preflight 成功后，最多一个 scope review。机械项失败、adapter 缺失或 dry-run 失败时不得派发。

主线程只提供合同路径、adapter preflight 回执、范围 diff 摘要和精确问题；不提供完整会话、其他 reviewer 结论或实现者叙述。

```text
Review execution: COMPLETE | UNFINISHED
Verdict: PASS | BLOCK
Scope frozen: YES | NO
Task mode: scope-review
Bound to: Skill V0.8.0; contract version/iteration; adapter preflight digest; owner/dirty paths; budget
Decisive evidence: <精确路径或复核结果>
Blockers: None | <最多 3 项>
Supported boundary / Unsupported boundary / Next gate:
```

`PASS` 才允许按项目 adapter 冻结。`BLOCK` 仅因科学问题；机械问题由 adapter preflight 拦截。证据不足、超时、空输出、步骤上限或上游错误为 `UNFINISHED`，不自动重试。iteration 的机械修复复用同一 contract_version 的 verdict；新 version 必须重新 review。
