# 运行胶囊（Run Capsule）

每次产生可解释结果、或其失败会影响后续判断的运行后记录。它是后置复现记录，不是运行前门禁。

```text
Experiment Card：<路径或内联标识>
Code identity：<commit；若有未提交改动则写 diff 路径或摘要>
Command：<实际执行命令与 cwd>
Config / input：<配置、输入版本、样本和随机种子>
Environment：<相关解释器、依赖、硬件或容器身份>
Evidence：<stdout、数值结果、图表和日志路径>
Failures / retries：<首错、已发生的重试及原因；无则明确无>
Evidence boundary：<该运行能证明什么，不能证明什么>
```

记录实际发生的事实，不以推测补全缺失环境或结果。
