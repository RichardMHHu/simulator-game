---
name: drawio-diagrams
description: 使用Draw.io创建和编辑各种类型的图表，包括流程图、架构图和HTML产品原型
---

# Draw.io 图表绘制技能

## 技能说明

本技能使Claude能够根据用户需求创建不同类型的图表和原型。使用此技能时：

### 图表类型识别与提示词加载

根据用户请求识别图表类型并使用对应的提示词：

1. **流程图** - 使用 `flowchart_prompt.md`
   - 关键词："流程图", "flowchart", "工作流", "审批流程", "业务流程"
   - 加载提示词：`/Users/ambrose/.claude/skills/drawio-skills/flowchart_prompt.md`
   - 参考示例：`/Users/ambrose/.claude/skills/drawio-skills/examples/voice_learning_app_flowchart.drawio`

2. **架构图** - 使用 `draw_architecture_prompt.md`
   - 关键词："架构图", "architecture", "系统架构", "技术架构", "网络架构"
   - 加载提示词：`/Users/ambrose/.claude/skills/drawio-skills/draw_architecture_prompt.md`
   - 参考示例：
     - `/Users/ambrose/.claude/skills/drawio-skills/examples/sample_architecture.drawio`
     - `/Users/ambrose/.claude/skills/drawio-skills/examples/english_vocabulary_backend_architecture.drawio`

3. **HTML产品原型** - 使用 `prototype_prompt.md`
   - 关键词："原型", "prototype", "产品原型", "界面设计", "UI原型"
   - 加载提示词：`/Users/ambrose/.claude/skills/drawio-skills/prototype_prompt.md`
   - 参考示例：
     - `/Users/ambrose/.claude/skills/drawio-skills/examples/voice_learning_app_prototype.html`
     - `/Users/ambrose/.claude/skills/drawio-skills/examples/voice_english_app_prototype.html`

### 工作流程

1. **分析用户需求**
   - 从关键词中识别图表类型
   - 加载对应的提示词文件
   - 阅读相关的示例文件作为参考

2. **应用专业指令**
   - 遵循加载的提示词中的角色定义和核心能力
   - 使用指定的绘图标准和样式指南
   - 应用Draw.io文件的适当XML格式要求

3. **生成输出**
   - 为图表创建完整的、可导入的Draw.io XML文件
   - 为原型生成完整的HTML文件
   - 遵循提示词中指定的文件结构和命名约定

4. **质量保证**
   - 确保所有ID都是唯一且非空的
   - 验证XML格式合规性
   - 检查所有必需元素都存在
   - 根据提示词中提供的检查清单进行验证

### 文件管理

- 图表输出保存为 `.drawio` 文件
- 原型输出保存为 `.html` 文件
- 使用基于图表用途的描述性文件名
- 同时包含生成的文件和说明文字

## 使用示例

### 示例1：流程图请求
**用户输入**："请帮我设计一个用户注册的流程图"

**技能执行过程**：
1. 识别关键词："流程图" → 流程图类型
2. 加载 `flowchart_prompt.md`
3. 参考 `voice_learning_app_flowchart.drawio` 示例
4. 按照流程图提示词规范生成流程图
5. 输出为 `user_registration_flowchart.drawio`

### 示例2：架构图请求
**用户输入**："设计一个微服务架构图"

**技能执行过程**：
1. 识别关键词："架构图" → 架构图类型
2. 加载 `draw_architecture_prompt.md`
3. 参考架构图示例
4. 按照架构图提示词规范生成架构图
5. 输出为 `microservices_architecture.drawio`

### 示例3：HTML原型请求
**用户输入**："制作一个电商网站的原型"

**技能执行过程**：
1. 识别关键词："原型" → 原型类型
2. 加载 `prototype_prompt.md`
3. 参考HTML原型示例
4. 按照原型提示词规范生成完整HTML原型
5. 输出为 `ecommerce_prototype.html`

## 技术要求

### XML格式规范（适用于Draw.io文件）
- 必须包含XML声明：`<?xml version="1.0" encoding="UTF-8"?>`
- 使用带有适当属性的 `<mxfile>` 作为根元素
- 确保所有元素ID都是唯一且非空的
- 遵循每个提示词中的具体样式指南
- 对特殊字符使用适当的HTML实体编码

### HTML标准规范（适用于原型）
- 使用HTML5语义结构
- 包含移动优先方法的响应式CSS
- 实现现代JavaScript (ES6+)
- 确保跨浏览器兼容性
- 遵循可访问性指南

## 质量检查清单

交付任何输出前，请验证：

- [ ] 正确识别图表类型并加载相应提示词
- [ ] 已审阅参考示例以确保一致性
- [ ] XML格式有效（适用于Draw.io文件）
- [ ] 所有ID都是唯一且描述性的
- [ ] 样式遵循加载的提示词指南
- [ ] 文件命名适当且具有描述性
- [ ] 输出文件完整且功能正常
- [ ] 提供支持性文档