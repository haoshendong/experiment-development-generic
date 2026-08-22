# 实验合同模板（contract-schema）

用于 `experiment-development V0.8.0`。`explore` 不建合同；`change` 与 `run` 使用本模板作为通用最小层。项目可以增加字段，但不得放宽本文件或项目 `AGENTS.md` 的边界。

## 最小 JSON

```json
{
  "schema_version": 1,
  "type": "experiment_contract",
  "display_name_zh_cn": "清晰中文名",
  "short_name": "english-short-name",
  "mode": "change",
  "skill": {"name": "experiment-development", "version": "V0.8.0"},
  "contract_version": "V0.1.0",
  "iteration": 1,
  "version_changed_fields": ["scope"],
  "iteration_changed_fields": [],
  "worktree": {
    "path": "/abs/worktree",
    "branch": "topic/short-name",
    "base": "full-sha",
    "dirty_allowlist": []
  },
  "exact_command": {
    "cwd": "/abs/cwd",
    "env": {"KEY": "value"},
    "argv": ["/abs/executable", "--flag", "value"],
    "output_root": "/tmp/unique-output-root",
    "output_must_not_exist": true
  },
  "side_effect_budget": {
    "run_invocations": 1,
    "solver": 0,
    "external_service": 0,
    "model": 0,
    "ground_truth_read": 0,
    "label_read": 0,
    "retry": 0,
    "formal_run": 0
  },
  "identity": {
    "inputs": [{"path": "/abs/input", "sha256": "64-hex"}],
    "binaries": [{"path": "/abs/runner", "sha256": "64-hex"}]
  },
  "budget": {
    "max_tokens": 20000000,
    "max_agents": 2,
    "max_turns": 18,
    "wall_clock_minutes": 20
  },
  "review": {"required": false, "question": "run 或高风险 change 才填写"}
}
```

所有路径相对 `exact_command.cwd` 解释；项目可要求更严格的绝对路径。输出根必须在执行前不存在。

## run 增量与 adapter

`mode: "run"` 额外包含：

```json
{
  "run_gate": {
    "adapter_id": "project-defined-adapter",
    "contract_path": "/abs/contract.json",
    "state_path": "/abs/state.json",
    "dry_run_receipt_path": "/abs/dry-run-receipt.json"
  }
}
```

项目 adapter 必须可执行，并为本项目定义：合同扩展 schema、`preflight` / `freeze` / `authorize` / `begin` / `first-side-effect` / `complete` / `preflight-failure` 的调用方式，及状态持久化位置。它不得由模型叙述替代。

dry-run 回执至少具有 `status: "pass"`、`formal_argv`、`formal_cwd`、`formal_env` 和所有为零的 `side_effect_counts`；前三者必须分别等于正式命令的 argv、cwd、env。

## version 与 iteration

- 新科学范围、输入、算法行为、输出语义或科学门：提升 `contract_version`，填写非空 `version_changed_fields`，重新 review。
- 环境、路径、provenance、schema 或回执机械修复：`iteration += 1`，填写 `iteration_changed_fields`，不提升 version，也不重派 Advisor。
- 任何精确命令、身份、预算或 dry-run 摘要变化都必须由 adapter 重新 preflight；adapter 定义其 digest 的精确算法。
