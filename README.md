<p align="center"><img src="images/icon.svg" alt="Research Copilot 访研搭档品牌图标" width="72"></p>

# Research Copilot 访研搭档｜可追溯证据的 AI 用户研究工作台

<strong>Research Copilot（访研搭档）</strong> 是一个面向用户研究员、UX 研究员和产品经理的证据可追溯用户研究工作台原型。项目支持研究设计、CSV 与文本资料导入、主客观材料区分、证据定位、候选洞察编辑、人工确认、产品机会和研究报告，并可选择接入 DeepSeek 进行围绕当前证据的多轮对话。工作区支持 JSON 导入与导出，研究报告可下载为 Markdown。

<strong>English:</strong> Research Copilot is an evidence-backed user research workspace prototype for UX researchers and product managers. It supports CSV and text import, evidence-linked insights, human review, optional DeepSeek chat, JSON workspace backup and restore, and Markdown report export. Its public demo uses simulated records and offline guidance rather than live AI analysis.

<strong>[体验公开离线工作台](https://yyyyskbfxx.github.io/AI-Demo/research.html)</strong> · <strong>[阅读完整产品案例](https://yyyyskbfxx.github.io/AI-Demo/research-project.html)</strong> · <strong>[查看模拟研究材料](docs/sample-research/)</strong>

> 项目状态：可运行的用户研究交互原型，不是自动完成研究结论的生产级工具。README 更新于 2026-12-17。

## 项目概览

| 项目 | 说明 |
| --- | --- |
| 目标用户 | 用户研究员、UX 研究员、产品经理及研究方法学习者 |
| 核心问题 | 让访谈原话、任务观察、评分、研究解释与最终判断保持可追溯关系 |
| 输入资料 | CSV 文件、TXT 文本、逐行粘贴文本 |
| 核心机制 | 支持与相反证据、候选/确认/暂缓/驳回状态、人工编辑与报告汇总 |
| 技术栈 | 原生 HTML、CSS、JavaScript、Node.js 18+ |
| 可选模型 | 火山方舟 DeepSeek，通过服务端 `/api/research-chat` 调用 |
| 本地保存 | 当前浏览器的 `localStorage`，支持 JSON 工作区备份与恢复 |
| 内置示例 | 6 位虚构参与者、24 条模拟记录 |

## Three.js 动态证据网络

页头使用本地打包的 Three.js 0.187.0 展示动态证据网络：研究记录节点连接到洞察中心，光点沿证据路径移动，指针视差用于增强空间感。资料导入、证据编辑和报告流程仍保留 DOM 交互。

场景遵循 `prefers-reduced-motion`，WebGL 不可用时自动隐藏，不影响任何研究功能。Three.js MIT 许可证见 [`docs/vendor/THREE-LICENSE.txt`](docs/vendor/THREE-LICENSE.txt)。

## 为什么选择证据驱动的工作流

手工整理用户研究材料时，访谈原话、客观任务表现和研究者解释容易混在一起，结论也可能失去原始出处。Research Copilot 将每条候选洞察与支持证据、相反证据、适用范围和研究者判断放在同一张卡片中；点击证据编号即可回到原记录。

产品机会和研究报告不会自动接收所有 AI 内容：研究者需要先确认洞察，再决定是否保留机会。这个流程适合需要提高材料整理效率、同时保留证据核对和最终判断权的研究者。

## 核心功能

### 1. 研究设计

输入研究内容、研究目的、范围样本和评价维度，生成可编辑的研究方案草稿。当前方案由固定结构模板组织，不调用大模型；研究问题、材料建议和复核要求均可继续修改。

### 2. 主客观资料导入与检查

- 主观资料和客观资料可以分别导入。
- CSV 预览支持字段映射、参与者 ID 识别和缺失检查。
- TXT 或粘贴文本可按行导入；带 `P01：` 等前缀的文本可识别参与者。
- 没有共同参与者 ID 的资料仍可分别整理，但不能进行个人层面对照。

### 3. 证据定位与候选洞察

- 原始材料支持搜索、选择和定位。
- 洞察卡包含标题、观察、可能解释、支持证据、相反证据、限制和研究者判断。
- 研究者可手动关联或移除证据，编辑内容，并将状态设为候选、确认、暂缓或驳回。
- “生成候选洞察”当前按功能或资料来源聚合尚未关联的记录，不执行语义级 AI 归纳。

### 4. 多轮对话与人工写入

公开 GitHub Pages 版提供基于当前卡片的离线引导。运行 Node 服务并配置模型后，可围绕当前洞察及其关联记录进行多轮对话；模型建议需要预览确认后才会追加到当前字段，不会自动覆盖卡片。

### 5. 产品机会与研究报告

只有已确认洞察可以生成候选产品机会；报告只汇总研究者确认的洞察和保留的机会，同时列出材料范围、证据编号、相反案例和待验证问题。

## AI 与离线能力边界

| 功能 | 公开离线版 | 配置模型后的 Node 版 |
| --- | --- | --- |
| 研究方案 | 固定结构模板 | 固定结构模板 |
| 候选洞察生成 | 按功能或来源聚合未关联记录 | 同样为规则聚合 |
| 证据定位、编辑和人工复核 | 支持 | 支持 |
| 多轮对话 | 关键词引导与当前证据摘录 | DeepSeek 围绕当前洞察和证据回答 |
| 自动修改洞察 | 不支持 | 不支持，需预览确认 |
| 数据保存 | 浏览器本地存储 | 浏览器本地存储 |

因此，Research Copilot 当前不是“导入访谈后自动生成完整研究结论”的全自动 AI 工具。它的主要价值是证据结构化、人工复核流程和可继续扩展的模型对话接口。

## 页面展示

以下图片使用虚构参与者与模拟材料，点击图片可查看完整尺寸。

### 研究设计

<p align="center"><a href="images/research-plan.png"><img src="images/research-plan.png" alt="Research Copilot 研究设计页用于填写研究目的、样本和评价维度" width="780"></a></p>

### 资料导入与字段检查

<p align="center"><a href="images/material-import.png"><img src="images/material-import.png" alt="Research Copilot 资料导入页提供文本预览、字段映射和参与者识别" width="780"></a></p>

### 分析工作区与证据追溯

<p align="center"><a href="images/analysis-workspace.png"><img src="images/analysis-workspace.png" alt="Research Copilot 分析工作区并排显示研究材料、证据洞察和 AI 对话" width="780"></a></p>

## 工作区备份与报告导出

“研究设计”页提供工作区导入与导出：JSON 备份包含研究方案、资料、洞察、产品机会、对话和报告。导入前会校验文件格式并要求确认，因为恢复备份会替换当前工作区。

“结论与报告”页除复制报告外，还可以将当前可编辑报告下载为 `.md` 文件。备份和下载均由浏览器本地完成，不需要新增服务端存储。

## 快速开始

### 离线体验

直接用浏览器打开 `docs/index.html`，或访问[公开离线工作台](https://yyyyskbfxx.github.io/AI-Demo/research.html)。工作区保存在当前浏览器中；清理站点数据会删除本地工作区，建议定期导出 JSON 备份。

### 运行可选模型对话

需要 <strong>Node.js 18 或更高版本</strong>。不需要执行 `npm install`，Three.js 已随仓库本地打包。

```bash
git clone https://github.com/YYYYskbfxx/Research-Copilot.git
cd Research-Copilot
cp .env.example .env
npm start
```

Windows 用户可手动复制 `.env.example` 为 `.env`。在 `.env` 中填写方舟配置：

```dotenv
ARK_API_KEY=你的火山方舟_API_Key
ARK_BASE_URL=https://ark.cn-beijing.volces.com/api/v3
ARK_MODEL=deepseek-v4-1-flash-economy-261017
PORT=5196
HOST=127.0.0.1
```

打开 `http://127.0.0.1:5196`。如果账号使用其他模型，请填写控制台提供的准确模型 ID。使用系统代理的 Node 24 环境可先设置 `NODE_USE_ENV_PROXY=1`。

<strong>不要提交 `.env`。</strong> GitHub Pages 只能运行离线页面，不能调用本机 Node API。模型对话会把当前洞察及关联记录发送给所配置的模型服务，请勿在公开演示中输入真实访谈、个人数据或企业内部资料。

## 源码与模拟材料

- [`docs/research.js`](docs/research.js)：研究方案、资料导入、证据引用、卡片编辑、报告与对话界面。
- [`server.mjs`](server.mjs)：静态文件服务和可选模型对话接口。
- [`docs/sample-research/`](docs/sample-research/)：可公开的模拟 CSV，包括访谈摘录、任务观察和试用后评分。
- [`docs/index.html`](docs/index.html)：独立工作台页面。

## 常见问题 FAQ

### Research Copilot 会自动生成用户研究结论吗？

当前不会。候选洞察生成采用规则聚合，实时模型主要用于围绕当前洞察和证据进行多轮讨论。研究者需要核对证据并决定是否确认结论。

### 支持哪些用户研究资料格式？

支持 CSV 文件，以及 TXT 或逐行粘贴文本。CSV 提供字段映射；文本可按行导入，并识别简单的参与者编号前缀。

### 工作区保存在哪里？如何备份？

工作区默认保存在当前浏览器的 `localStorage`，没有账号同步或服务端项目数据库。可在“研究设计”页导出 JSON 备份，并在之后导入恢复；报告可单独下载为 Markdown。公开演示不要放入敏感或真实受访者资料。

### 模型可以直接改写洞察吗？

模型可以给出建议，但用户必须预览并确认后，建议才会追加到当前字段。所有卡片仍可继续人工编辑。

### 内置示例是真实研究吗？

不是。内置材料包含 6 位虚构参与者和 24 条模拟记录，只用于展示研究流程，不代表真实实习项目、研究结论或产品效果。

## 相关项目

- [AI-Demo 产品原型作品集](https://github.com/YYYYskbfxx/AI-Demo)
- [MindMirror：CBT 社交媒体反思 Agent](https://github.com/YYYYskbfxx/MindMirror-Web-Agent)
- [Tripwise：旅行路线规划与行中 Plan B 原型](https://github.com/YYYYskbfxx/Tripwise)
