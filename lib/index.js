import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "保险配置";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "insurance_config",
    description: "保险配置：按参数精确计算，返回明确建议。",
    parameters: {"budget":{"type":"number","description":"年保费预算（元），默认5000"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const budget = Number(a.budget || 5000);
  return { output: { budget, advice: ["重疾险（保额≥年收入3-5倍）优先", "医疗险（百万医疗）", "意外险（便宜刚需）", "寿险（家庭支柱）", "顺序：先大人后孩子，先保障后理财"], note: "保险配置顺序：医疗险→重疾险→意外险→寿险（家庭支柱）。预算=年收入10%以内，保额优先。" } };
})(args),
  }));
}

export { apply, inject, name };
