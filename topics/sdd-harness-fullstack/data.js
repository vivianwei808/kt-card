window.KB_TOPIC = {
 "slug": "sdd-harness-fullstack",
 "meta": {
  "slug": "sdd-harness-fullstack",
  "title": "SDD 规范驱动 + Harness 驾驭工程",
  "subtitle": "18 章课程的一张知识地图：从 Vibe Coding 到上线交付的完整工程闭环",
  "description": "基于《SDD 规范驱动 + Harness 驾驭工程 AI 全栈开发》18 章课件与 WanderChina 配套代码整理。从认知地基、工具选型、Prompt、OpenSpec 工作流、Harness 护栏，到全栈实战、Agent Teams、MCP 与 CLI、AI Native、知识保鲜、稳定期加固与面试表达。",
  "source": "课程课件第 2 至 18 章；WanderChina 项目代码与 openspec 文档",
  "updated": "2026-11-30",
  "accent": "#0f766e",
  "tags": [
   "SDD",
   "Harness",
   "Agent",
   "OpenSpec",
   "全栈"
  ]
 },
 "layers": [
  {
   "key": "M",
   "name": "认知地基",
   "en": "Mindset",
   "color": "#b45309",
   "desc": "Vibe Coding 的能力与代价、SDD 与 Harness 各管什么、三者怎么叠",
   "count": 10
  },
  {
   "key": "T",
   "name": "工具与选型",
   "en": "Tooling",
   "color": "#0f766e",
   "desc": "AI 编程工具六款对比、前后端技术栈、模型与部署方案的选型方法",
   "count": 8
  },
  {
   "key": "P",
   "name": "Prompt 工程",
   "en": "Prompt",
   "color": "#0369a1",
   "desc": "RCTC 四层结构、四种姿态、看病四步法与零件库的复用",
   "count": 8
  },
  {
   "key": "O",
   "name": "OpenSpec 工作流",
   "en": "Workflow",
   "color": "#1d4ed8",
   "desc": "explore / propose / apply / archive 四步、Spec 拆分粒度与四段式写法",
   "count": 11
  },
  {
   "key": "H",
   "name": "Harness 护栏",
   "en": "Harness",
   "color": "#b91c1c",
   "desc": "AGENTS.md 与技术栈锁定、七份规则文件、护栏漂移与机器门禁",
   "count": 9
  },
  {
   "key": "F",
   "name": "全栈实战",
   "en": "Fullstack",
   "color": "#be185d",
   "desc": "首页、JWT 鉴权、OpenAPI 契约、帖子与景点、缓存与并行合并",
   "count": 15
  },
  {
   "key": "A",
   "name": "Agent Teams",
   "en": "Agent Teams",
   "color": "#7c3aed",
   "desc": "Agent / Skill / Rule 三件套、六角色分工、通信协议与二阶段评审",
   "count": 14
  },
  {
   "key": "X",
   "name": "能力扩展",
   "en": "Extension",
   "color": "#0891b2",
   "desc": "MCP 协议与 Server、CLI 安全边界、三把钥匙的选型与协同",
   "count": 11
  },
  {
   "key": "I",
   "name": "AI Native",
   "en": "AI Native",
   "color": "#a16207",
   "desc": "Spring AI 接入、SSE 流式、RAG 检索增强、Function Calling 与语义搜索",
   "count": 12
  },
  {
   "key": "D",
   "name": "进化与交付",
   "en": "Delivery",
   "color": "#5b6472",
   "desc": "浏览器采集、双向对账、特征测试、安全加固、云端上线与面试表达",
   "count": 14
  }
 ],
 "cards": [
  {
   "id": "M-01",
   "layer": "M",
   "title": "Vibe Coding 是一种交互方式，六条特征都能对上",
   "oneliner": "Karpathy 提的 Vibe Coding 把自然语言当编程接口，用对话迭代逼近结果，代价是审阅者心态。",
   "mechanism": [
    "意图驱动：你描述做什么，模型决定怎么做。",
    "对话式交互：自然语言就是接口，可以全程语音输入需求。",
    "迭代逼近：多轮补充「颜色再深一点」「按钮再大些」。",
    "审阅者心态：只看输出效果，不逐行读实现。",
    "指数级加速：项目启动和原型验证极快，两小时从零到部署。",
    "容错包容：先让它跑起来，后面再优化。"
   ],
   "code": [
    "Karpathy 2023 年提出的原始表述：描述意图，AI 实现，你只管品尝和反馈",
    "行业佐证：GitHub 2025 年报 41% 代码由 AI 生成或辅助",
    "Cursor 两年做到 4 亿美元 ARR，月活 400 万",
    "Stack Overflow 2025 调研：76% 开发者日常使用 AI 工具"
   ],
   "reuse": [
    "做原型和验证创意时用满这六条，别提前套工程约束。",
    "进生产前逐条对照，哪条还在用就补哪条的护栏。"
   ],
   "interview": "Vibe Coding 是交互层的方法，特点是指令模糊、迭代快、不保证可维护，适合原型不适合长期项目。",
   "pitfall": "把 Vibe Coding 当成完整开发方法，项目一变大就还不起技术债。",
   "source": "第2章",
   "tags": [
    "Vibe Coding",
    "方法论",
    "原型"
   ]
  },
  {
   "id": "M-02",
   "layer": "M",
   "title": "翻车集中在四处：质量、约束、协作、知识传递",
   "oneliner": "同样的 Prompt 不同时间出不同代码，团队各写各的，上下文聊完就散，这三件事一起把项目拖垮。",
   "mechanism": [
    "输出质量不稳定：相同 Prompt 不同时间生成差异大，优质结果难复现。",
    "缺乏规范约束：没有统一代码标准和架构约束，代码混乱难维护。",
    "团队协作困难：每人跟 AI 的交互方式不同，产出风格迥异。",
    "知识传递断裂：对话上下文难沉淀，新人看不懂决策逻辑。",
    "数据佐证：无规范约束时 AI 代码缺陷率比人工高 40%，67% 开发者表示需要大量人工修改。",
    "纯 Vibe 项目维护成本是传统项目的 2.3 倍，首次 Code Review 通过率仅 28%。"
   ],
   "code": [
    "上线三个月内的检查项：68% 遇重大 Bug，42% 无任何测试，57% 没有设计文档或 Spec",
    "GitHub 调研：AI 代码缺陷率 +40%（无规范约束）",
    "Stack Overflow 2025：67% 开发者称 AI 代码需大量修改"
   ],
   "reuse": [
    "接手历史项目先按这四条体检，定位缺口在哪一层。",
    "给团队讲风险时用 2.3 倍维护成本和 28% 通过率，比形容词有说服力。"
   ],
   "interview": "Vibe Coding 的失效点在输入管理和输出约束，模型能力本身不是瓶颈。",
   "pitfall": "把翻车归因于模型不够强，换成更大的模型后同样的问题照旧出现。",
   "source": "第2章",
   "tags": [
    "Vibe Coding",
    "技术债",
    "团队协作"
   ]
  },
  {
   "id": "M-03",
   "layer": "M",
   "title": "SDD 把口头描述换成结构化 Spec",
   "oneliner": "先写 Spec 再写 Code，让 AI 在明确的接口、字段和验收标准里生成代码。",
   "mechanism": [
    "需求分析阶段明确功能需求与技术约束。",
    "Spec 文档编写覆盖 API、数据模型、UI 与测试四类规范。",
    "AI 基于 Spec 约束生成代码，生成范围被文档框住。",
    "Spec Review 做自动化校验加人工审查。",
    "迭代优化持续完善 Spec，输出质量随之提升。",
    "消除歧义的效果：同一个登录需求，Spec 方式把一次通过率从 35% 提到 78%。"
   ],
   "code": [
    "Spec 五类：API Spec / Data Model Spec / UI Spec / Test Spec / Business Logic Spec",
    "落地形式：openspec/specs/<capability>/spec.md",
    "验收格式：WHEN / THEN / AND 三段式",
    "团队共享：Spec 提交进 Git，Review 有据可依"
   ],
   "reuse": [
    "新功能先写 WHEN/THEN，再让 AI 动手，别倒过来补文档。",
    "Spec 里写清楚字段类型和错误码，前端就不用猜后端返回什么。"
   ],
   "interview": "SDD 是把设计先行原则用在 AI 编程上，用文档化规范替代模糊口头描述，约束生成范围。",
   "pitfall": "Spec 写成需求散文，没有可验证的 WHEN/THEN，AI 照样自由发挥。",
   "source": "第2章",
   "tags": [
    "SDD",
    "Spec",
    "方法论"
   ]
  },
  {
   "id": "M-04",
   "layer": "M",
   "title": "SDD 管得住规范，管不住模型上限和架构判断",
   "oneliner": "SDD 解决输入质量与一致性，模型能力上限、创意决策、复杂架构选型仍要人来定。",
   "mechanism": [
    "能解决：代码质量一致性，Spec 约束风格与架构模式。",
    "能解决：需求到代码的精确传递，减少误解。",
    "能解决：团队协作标准化，统一 Spec 模板。",
    "能解决：知识沉淀，Spec 是项目知识的结构化载体。",
    "能解决：质量可追溯，每段代码有对应 Spec。",
    "解决不了：模型本身不支持的范式、产品方向与 UX 直觉、技术选型与系统架构判断。"
   ],
   "code": [
    "边界判断：Spec 好但模型不支持某范式，生成结果依然做不到",
    "复杂架构决策仍归资深工程师，Spec 只记录结论",
    "产品方向与视觉调性不写进 Spec，留给人和设计"
   ],
   "reuse": [
    "向团队承诺时把 SDD 的边界讲清楚，避免被当成万能药。",
    "遇到模型能力天花板，先换模型或换方案，别继续加 Spec。"
   ],
   "interview": "SDD 约束的是与 AI 协作的方式，不改变模型能力，架构与产品判断仍在人这边。",
   "pitfall": "用更长的 Spec 去弥补模型不懂的能力，文档越写越厚，效果没有变化。",
   "source": "第2章",
   "tags": [
    "SDD",
    "边界",
    "架构决策"
   ]
  },
  {
   "id": "M-05",
   "layer": "M",
   "title": "Harness 是护栏：约定、自动化、验证三层",
   "oneliner": "SDD 指方向，Harness 保证不跑偏，用规则文件、钩子和测试把人工审查自动化。",
   "mechanism": [
    "约定层 Convention：用规则文件告诉 AI 团队的规矩，如技术栈、命名、目录结构。",
    "自动化层 Automation：pre-commit hook、ESLint、Prettier、CI 安全扫描自动检查。",
    "验证层 Validation：自动化测试加 AI Code Review，对照 Spec 验收标准逐条查。",
    "六大能力：规范约束、架构一致性守护、自动化测试集成、文档体系管理、协作流程规范、质量度量。",
    "引入后实测：合并冲突减少 60%，Code Review 时间缩短 45%。"
   ],
   "code": [
    "约定层：AGENTS.md + .qoder/rules/*.md + .cursorrules",
    "自动化层：ESLint / Prettier / pre-commit / CI",
    "验证层：JUnit + Vitest + Playwright + spec-reviewer",
    "模板库：.harness/templates/ 统一文档格式"
   ],
   "reuse": [
    "把团队里口口相传的约定先落成规则文件，护栏才有作用点。",
    "每加一条规则，配一条机器检查，否则规则会退化成标语。"
   ],
   "interview": "Harness 是把人工的规范检查、质量验收自动化，让 AI 输出始终落在工程标准内。",
   "pitfall": "只写规则文件不接 CI，规则靠 AI 自觉执行，等于没有护栏。",
   "source": "第2章",
   "tags": [
    "Harness",
    "护栏",
    "自动化"
   ]
  },
  {
   "id": "M-06",
   "layer": "M",
   "title": "三层关系：交互、方法论、工程保障",
   "oneliner": "Vibe Coding 是基座，SDD 是方法论升级，Harness 是工程保障，三者层层递进而非互相替代。",
   "mechanism": [
    "交互层 Vibe Coding：自然语言对话、意图理解、快速迭代。",
    "方法论层 SDD：Spec 文档体系，把需求规范化映射到代码。",
    "工程保障层 Harness：自动化约束、质量门禁、持续验证、协作规范。",
    "驾驶类比：会开车是 Vibe，有导航是 SDD，有护栏是 Harness。",
    "写作类比：能写字是 Vibe，有提纲是 SDD，有出版规范是 Harness。",
    "三层缺一层的结果：缺 SDD 会跑偏，缺 Harness 会退化，缺 Vibe 则失去迭代速度。"
   ],
   "code": [
    "演进时间线：2023 概念萌芽 → 2024 工具爆发 → 2025 问题暴露 → 2026 规范化落地",
    "课程项目三层落点：.qoder/ 是 Harness，openspec/ 是 SDD，对话本身是 Vibe",
    "统一公式：工程化 Vibe Coding = 需求对话 → Spec 生成 → 代码实现 → 护栏检查 → 验收对照"
   ],
   "reuse": [
    "给团队做培训时按三层讲，比罗列工具名更容易建立心智模型。",
    "项目卡住时先判断缺哪一层，别一上来就换工具。"
   ],
   "interview": "三者是递进关系：Vibe 提供交互效率，SDD 提供结构化约束，Harness 提供自动化保障。",
   "pitfall": "把三者当成三选一，用了 SDD 就丢掉快速对话，效率反而下降。",
   "source": "第2章",
   "tags": [
    "方法论",
    "SDD",
    "Harness"
   ]
  },
  {
   "id": "M-07",
   "layer": "M",
   "title": "五个常见误区，每个都对应一句反话",
   "oneliner": "学 SDD 就不用 Vibe、SDD 太重、Harness 只适合大团队，这些判断都反了。",
   "mechanism": [
    "误区一「学了 SDD 就不需要 Vibe Coding」：Vibe 是基础交互方式，SDD 是工程化升级，属于基础加增强。",
    "误区二「SDD 太重会降低效率」：初期投入高，长期省下调试与返工，Spec 复用率可达 70% 以上。",
    "误区三「Harness 只适合大团队」：个人开发者同样受益于自动约束，减少低级错误。",
    "误区四「写 Spec 比写代码还费时间」：好 Spec 让 AI 一次生成到位，总体效率提升 3 到 5 倍。",
    "误区五「有了 AI 就不需要工程规范」：AI 越强，规范越重要，越快的车越需要护栏。"
   ],
   "code": [
    "反驳素材：Spec 复用率 70%+，总体效率 3-5 倍",
    "反驳素材：个人项目接 Harness 后返工次数明显下降",
    "反驳素材：越强的模型越会放大模糊指令的偏差"
   ],
   "reuse": [
    "团队里有人抵触流程时，先对这五条逐一拆解。",
    "自己赶工期想跳过 Spec 时，回想误区四的结论。"
   ],
   "interview": "SDD 与 Harness 是对 Vibe Coding 的增强，不是替代，规范强度随项目生命周期调整。",
   "pitfall": "把流程当成目的，为了写 Spec 而写 Spec，产出没人读的文档。",
   "source": "第2章",
   "tags": [
    "认知",
    "误区",
    "团队"
   ]
  },
  {
   "id": "M-08",
   "layer": "M",
   "title": "三档模式对比：原型、中型项目、企业级",
   "oneliner": "纯 Vibe 换短期速度，SDD 换稳定，SDD+Harness 换可维护与协作，选哪档看项目要活多久。",
   "mechanism": [
    "纯 Vibe Coding：开发效率极高但只在短期，代码质量波动大，知识沉淀几乎为零，适合原型验证。",
    "SDD 模式：效率长期稳定，质量有约束，可追溯性中高，适合中型项目。",
    "SDD + Harness：效率高且持续，质量高且一致，架构清晰，知识体系化，适合企业级项目。",
    "判断依据是项目寿命：活不过两周的原型别上全套流程。",
    "长期运营的项目前期多花的时间，会在第三个月开始回本。"
   ],
   "code": [
    "原型档：直接对话，只保留 git 提交",
    "中型档：openspec/changes/ 加 Spec，测试按核心路径补",
    "企业档：七份 rules + CI 门禁 + 二阶段评审 + 覆盖率阈值"
   ],
   "reuse": [
    "立项时先定寿命和交付周期，再决定用哪一档。",
    "项目升级时逐档加约束，别一次上满导致团队抵触。"
   ],
   "interview": "模式选择取决于项目生命周期与协作规模，不是越重越好。",
   "pitfall": "给三天的验证性原型套完整 SDD 流程，时间全花在写文档上。",
   "source": "第2章",
   "tags": [
    "选型",
    "模式",
    "项目生命周期"
   ]
  },
  {
   "id": "M-09",
   "layer": "M",
   "title": "工程化五步：对话、Spec、实现、护栏、验收",
   "oneliner": "每一步都有明确输入和产出，环环相扣，缺一步质量就断在那一环。",
   "mechanism": [
    "第一步需求对话，Vibe Coding 的灵魂，把模糊想法问清楚。",
    "第二步 Spec 生成，SDD 的核心，把对话结论写成可验证的规范。",
    "第三步代码实现，AI 按 Spec 执行，人只做审核。",
    "第四步护栏检查，Harness 保障，自动跑规范和测试。",
    "第五步验收对照，拿 Spec 的验收标准逐条核对，形成质量闭环。"
   ],
   "code": [
    "对应指令：对话 → /opsx:propose → /opsx:apply → /harness:run verify → /opsx:review",
    "产出物：需求要点 → proposal/design/tasks → 代码与测试 → 检查报告 → 验收结论",
    "归档：完成后进 openspec/changes/archive/<date>-<name>/"
   ],
   "reuse": [
    "把五步当成检查表，任何功能交付前过一遍。",
    "卡在某一步时先确认上一步产出是否合格，多数问题出在上游。"
   ],
   "interview": "SDD+Harness 的完整链路是对话、Spec、实现、护栏、验收五步闭环。",
   "pitfall": "跳过验收对照直接上线，Spec 写得再好也没有被真正执行过。",
   "source": "第2章",
   "tags": [
    "工作流",
    "闭环",
    "验收"
   ]
  },
  {
   "id": "M-10",
   "layer": "M",
   "title": "输出质量等于输入质量的函数",
   "oneliner": "AI 做得对不对，取决于你把问题定义、上下文、验收标准给得多清楚。",
   "mechanism": [
    "人的第一项优势是问题定义，决定 AI 做什么。",
    "第二项是上下文构建，让 AI 理解运行环境与约束。",
    "第三项是结果验证，判断 AI 做对没做对。",
    "第四项是技术决策，在多个方案里选一个。",
    "第五项是成本控制，决定这次调用值不值。",
    "传统六人流水线跨角色传递会衰减，脑中 100% 到手上只剩 60%，AI 模式用规范消除衰减。"
   ],
   "code": [
    "效率对比：传统 6 人 21 到 38 个工作日，1 人加 AI 约 1 到 2 天",
    "三股推动力：AI 代码能力跃迁、全栈工具链成熟、迭代竞争压力",
    "交接原则：给新同事多少信息，就给 AI 多少信息"
   ],
   "reuse": [
    "AI 输出不满意时，先检查自己给的定义和验收标准。",
    "把五件事写进团队规范：谁定义、谁给上下文、谁验收、谁拍板、谁控成本。"
   ],
   "interview": "AI 不会替你定义问题，人的价值在定义、上下文、验收、决策和成本控制这五件事上。",
   "pitfall": "反复重写 Prompt 却不补上下文，同一段对话里越改越乱。",
   "source": "第4章",
   "tags": [
    "认知",
    "人机分工",
    "效率"
   ]
  },
  {
   "id": "T-01",
   "layer": "T",
   "title": "AI 编程工具分三层：插件、IDE、Agent",
   "oneliner": "插件层不改工作流，IDE 层把 AI 内置进编辑器，Agent 层独立执行任务，选型先确定要哪一层。",
   "mechanism": [
    "插件层无感融入，代表是 GitHub Copilot 与腾讯云 CodeBuddy，不改变原有工作流。",
    "IDE 层把 AI 原生内置，代表是 Cursor、Qoder、Trae，编辑器本身就是 AI 产品。",
    "Agent 层自主执行，代表是 Claude Code 与 OpenAI Codex，独立进程读写文件跑命令。",
    "层越高自主性越强，也越需要护栏约束。",
    "同一团队可以混搭：日常补全用插件，重构用 IDE，批量任务用 Agent。"
   ],
   "code": [
    "插件层：VS Code + GitHub Copilot",
    "IDE 层：Cursor / Qoder / Trae",
    "Agent 层：Claude Code / OpenAI Codex"
   ],
   "reuse": [
    "先按团队工作流定层，再在层内比价格和模型。",
    "引入 Agent 层时同步上线护栏，否则改动范围不可控。"
   ],
   "interview": "AI 编程工具按自主性分插件、IDE、Agent 三层，层越高越需要工程约束配套。",
   "pitfall": "按功能列表横向比工具，忽略层与工作流的匹配，买回来用不上。",
   "source": "第3章",
   "tags": [
    "工具",
    "选型",
    "工作流"
   ]
  },
  {
   "id": "T-02",
   "layer": "T",
   "title": "六款工具各有设计哲学，看定位不看参数",
   "oneliner": "Cursor 为 AI 重设计 IDE，Claude Code 做结对编程，Codex 走云端多 Agent，Qoder 强调团队协同。",
   "mechanism": [
    "Cursor：The AI-native IDE，推测解码让 Tab 补全毫秒级响应，Context Engine 做全库索引。",
    "Claude Code：AI Pair Programmer，ReAct 架构加 Tool Use，200K 上下文一次理解代码库。",
    "OpenAI Codex：Multi-Agent Cloud Coding，设计、编码、测试、审查多 Agent 分工，云端运行。",
    "Qoder：从助手到协同开发者，NEXT 预测下一步、Quest 任务分解、RepoWiki 仓库级记忆。",
    "Trae：Collaborate with Intelligence，完全免费内置自研模型，Builder 模式从零建项目。",
    "定价差异明显：Cursor 与 Claude Code 约每月 20 美元，Codex 约 200 美元。"
   ],
   "code": [
    "Cursor 三件套：Speculative Decoding / Context Engine / Composer",
    "Claude Code 三件套：ReAct / Tool Use / 200K 上下文",
    "Qoder 四模式：NEXT / Agentic Chat / Quest Mode / RepoWiki"
   ],
   "reuse": [
    "按项目阶段选主工具：早期原型用 Cursor，复杂重构用 Claude Code。",
    "工具的设计哲学决定它擅长什么，先读官方定位再试。"
   ],
   "interview": "工具差异在设计哲学与自主程度，Cursor 重 IDE 体验，Claude Code 重结对编程，Codex 重云端多 Agent。",
   "pitfall": "同时开三四个工具，上下文和规则各写一份，最后谁都不完整。",
   "source": "第3章",
   "tags": [
    "Cursor",
    "Claude Code",
    "Qoder",
    "工具"
   ]
  },
  {
   "id": "T-03",
   "layer": "T",
   "title": "RepoWiki 让 AI 先读懂仓库再动手",
   "oneliner": "仓库级记忆自动生成项目文档，AI 每次开工不用从零读代码。",
   "mechanism": [
    "RepoWiki 扫描仓库结构、模块职责和关键文件，生成可复用的仓库知识。",
    "知识以文档形式沉淀，随代码更新而更新，避免每次会话重新理解。",
    "Quest Mode 在其上做任务分解与追踪，大型项目不至于失控。",
    "NEXT 模式基于当前光标与上下文预测下一步编辑，减少重复输入。",
    "对多人协作的价值最大：新人不必逐个文件问「这里是干什么的」。"
   ],
   "code": [
    "Qoder Quest Mode：任务拆解加进度追踪",
    "Qoder NEXT：上下文预测下一步操作",
    "对照方案：手写 AGENTS.md 作为仓库导航"
   ],
   "reuse": [
    "接手陌生仓库时先生成一遍 RepoWiki，比直接问模型更快。",
    "把生成的仓库说明并入 AGENTS.md，让所有工具共享同一份导航。"
   ],
   "interview": "RepoWiki 把仓库知识文档化，减少每次会话的重复理解成本，属于仓库级记忆。",
   "pitfall": "仓库文档生成后不维护，代码改了文档还是旧的，比没有更误导。",
   "source": "第3章",
   "tags": [
    "Qoder",
    "RepoWiki",
    "上下文"
   ]
  },
  {
   "id": "T-04",
   "layer": "T",
   "title": "选 React + Next.js，理由是训练数据量",
   "oneliner": "AI 生成质量跟框架的训练语料强相关，主流框架生成得准，生僻框架常写出伪代码。",
   "mechanism": [
    "React 与 Next.js 的训练数据最多，达到百万级，复杂场景表现最稳。",
    "Vue 与 Nuxt 3 的数据约为 React 的三分之一，偶尔混淆 Options 与 Composition 写法。",
    "Angular 数据较少，2 到 17 版本混杂，新旧写法容易混。",
    "Svelte 与 Solid 数据极少，常写出伪代码或混入 React 语法。",
    "Next.js App Router 的文件系统路由是强约定，AI 看文件名就懂页面结构。"
   ],
   "code": [
    "结论栈：Next.js 14 + App Router + TypeScript + Tailwind CSS + shadcn/ui",
    "约定强度：文件路由 > 手动路由配置",
    "AI 友好度：强约定框架减少 AI 猜测成本"
   ],
   "reuse": [
    "选框架时把「AI 生成质量」列进决策维度，不只看生态。",
    "团队已有 Vue 经验时算清迁移成本，别为 AI 友好度强行翻栈。"
   ],
   "interview": "AI 编程场景下 React 训练语料最多、约定最强，生成质量最高，这是选型的第一理由。",
   "pitfall": "选冷门框架追求技术先进性，AI 生成质量差，返工时间远超收益。",
   "source": "第4章",
   "tags": [
    "前端",
    "选型",
    "Next.js"
   ]
  },
  {
   "id": "T-05",
   "layer": "T",
   "title": "组件库选型看 AI 能不能改源码",
   "oneliner": "shadcn/ui 把组件复制进项目，AI 能直接改；Ant Design 与 MUI 是黑箱，改样式成本高。",
   "mechanism": [
    "shadcn/ui 组件代码在本地，完全可控，AI 能直接读源码改源码。",
    "Tailwind 原子类让样式改动局部化，不牵动全局主题。",
    "Ant Design 装在 npm 里，想改内部样式要 override 一堆 CSS 或放弃。",
    "MUI 的 sx prop 体系独特，AI 容易写出一致性差的配置，调试成本高。",
    "判断标准：AI 生成的东西你一定会改，改不了就只能删了重来。"
   ],
   "code": [
    "推荐组合：Tailwind CSS 4 + shadcn/ui（base-nova / neutral）+ lucide-react",
    "禁止项：styled-components / emotion / vanilla-extract / MUI / Chakra / Ant Design",
    "原因：AI 需要能读能改的本地源码"
   ],
   "reuse": [
    "选组件库时先问一句：AI 能不能直接改这个组件的源码。",
    "设计 token 走 CSS 变量，改主题不动组件实现。"
   ],
   "interview": "AI 编程场景下组件库的可控性优先于开箱即用，可改源码的 shadcn/ui 更合适。",
   "pitfall": "用重型组件库图省事，后期每个视觉细节都要跟黑箱搏斗。",
   "source": "第4章",
   "tags": [
    "前端",
    "组件库",
    "shadcn"
   ]
  },
  {
   "id": "T-06",
   "layer": "T",
   "title": "后端选 Spring Boot，靠分层约束和大模型集成",
   "oneliner": "Spring Boot 的训练数据是 NestJS 的十倍以上，Controller、Service、Repository 的强制分层让 AI 天然按层写。",
   "mechanism": [
    "训练数据碾压：Spring Boot 代码量约为 NestJS 的 10 倍、Express 结构化代码的 2 到 3 倍。",
    "强制四层分层：Controller 接请求、Service 写逻辑、Repository 管数据，AI 不会把业务塞进 Controller。",
    "Spring AI 提供统一 ChatModel 接口，换模型改配置即可热切换。",
    "连接池、重试、超时由框架托管，AI 不用手写。",
    "FastAPI 适合 ML 服务，不适合作为 Web 业务后端。"
   ],
   "code": [
    "结论栈：Spring Boot 3.3.x + Spring AI + JPA + MySQL",
    "分层落点：controller / service / repository / dto",
    "对照：NestJS 装饰器加 DI，Express 几乎无约束"
   ],
   "reuse": [
    "选后端框架时把「分层约束强度」作为独立维度评估。",
    "用 Spring AI 统一模型接入，业务代码不出现具体厂商 SDK。"
   ],
   "interview": "Spring Boot 在 AI 编程场景胜出，靠的是训练数据量、强制分层和大模型原生集成三件事。",
   "pitfall": "选 Express 图轻量，AI 生成的结构五花八门，后期重构成本极高。",
   "source": "第4章",
   "tags": [
    "后端",
    "Spring Boot",
    "选型"
   ]
  },
  {
   "id": "T-07",
   "layer": "T",
   "title": "模型选型四维：中文、成本、速度、工具调用",
   "oneliner": "按任务而不是按排行榜选模型，同一个产品通常要配两三个模型形成互补。",
   "mechanism": [
    "中文能力决定理解景点名与文化背景的准确度。",
    "成本按 Token 计费，百炼的价格约为 GPT 的五分之一。",
    "速度看首字延迟，聊天场景 TTFT 应低于 400 毫秒。",
    "工具调用能力决定能否接 Function Calling，L5 的自定义函数依赖它。",
    "价格参考：DeepSeek V4-Pro 输入 0.5 美元每百万 Token，GPT-o3 为 10 美元，差 20 倍。",
    "组合策略：主链路用强模型，标签标题类任务换小模型省 80% 成本，兜底留一个备用模型。"
   ],
   "code": [
    "Model Portfolio：对话 qwen3-max / 生成 qwen3-turbo / 向量 text-embed-v3 / 兜底 qwen3-plus",
    "配置方式：Spring AI 改 base-url、api-key、model 三行",
    "限流：Redis + RateLimitService 控每分钟调用次数"
   ],
   "reuse": [
    "按任务列一张模型清单，写进技术方案，别在生产代码里散落模型名。",
    "上线前测一次首字延迟，别等用户抱怨才换模型。"
   ],
   "interview": "模型选型看中文、成本、速度和工具调用四维，按任务分工组合使用，不追求单一最强。",
   "pitfall": "全站只用一个最强模型，账单翻倍而体验没有提升。",
   "source": "第13章",
   "tags": [
    "模型选型",
    "成本",
    "Spring AI"
   ]
  },
  {
   "id": "T-08",
   "layer": "T",
   "title": "部署选型：把约束喂给 AI 再让它推荐",
   "oneliner": "Compose、K8s、Serverless、PaaS 四条路，约束不同答案就不同，泛问只能得到正确的废话。",
   "mechanism": [
    "单机 Docker Compose：一台服务器编排所有容器，适合个人与中小流量。",
    "Kubernetes：容器集群操作系统，管上百台机器，适合大规模高可用。",
    "Serverless：按请求触发按次计费，适合无状态和波动大的场景。",
    "PaaS 平台托管：推代码平台帮你跑，免运维，适合快速上线。",
    "选型 Prompt 要写清七件事：技术栈、团队规模、预算、流量特征、高可用要求、运维意愿、数据安全。",
    "没有约束就没有最优，只有都行。"
   ],
   "code": [
    "本项目结论：单机 Compose + Nginx + RDS 外置，月成本百元级",
    "排除 K8s 的理由：单人运维，集群带来的收益覆盖不了成本",
    "排除 Serverless 的理由：Next.js SSR 需要常驻 Node 运行时"
   ],
   "reuse": [
    "写选型 Prompt 时先列约束清单，再让 AI 对比，不要直接问「该用什么」。",
    "把排除理由写进 ADR，半年后回看才知道当时为什么这么定。"
   ],
   "interview": "部署选型是约束优化问题，先明确团队、预算、流量和运维能力，再在四条路里选。",
   "pitfall": "照抄大厂架构上 K8s，一个人维护集群，时间全花在运维上。",
   "source": "第16章",
   "tags": [
    "部署",
    "选型",
    "架构"
   ]
  },
  {
   "id": "P-01",
   "layer": "P",
   "title": "RCTC 四层：角色、上下文、任务、约束",
   "oneliner": "好 Prompt 都长这四个部分，缺一层 AI 就得多猜一层。",
   "mechanism": [
    "Role 角色回答「你是谁」，激活特定领域知识，可分 L1 职业身份、L2 加技能域、L3 加行为约束。",
    "Context 上下文回答「现在什么情况」，是对输出质量影响最大的要素。",
    "Task 任务回答「交付什么」，要求产出物明确、可分解、有验收。",
    "Constraints 约束回答「什么能做不能做」，覆盖技术、范围、格式、行为四个维度。",
    "上下文黄金法则：给 AI 的信息量等于给新同事交接的信息量。"
   ],
   "code": [
    "[R] 你是专注入境旅游市场的产品分析师",
    "[C] 144 免签落地，入境游增长 30% 以上，要做社区加 AI 平台",
    "[T] 输出调研报告：趋势数据 + 痛点地图 + 竞品不足 + 切入方向",
    "[约束] 每维度一节、关键数据加粗、Markdown 格式"
   ],
   "reuse": [
    "把团队常用任务的 RCTC 写成模板，新人直接填空。",
    "AI 答得泛时先补 Context，答得偏时先补 Constraints。"
   ],
   "interview": "RCTC 是 Prompt 的结构化骨架，角色定视角、上下文定背景、任务定产出、约束定边界。",
   "pitfall": "只写任务不写角色和上下文，AI 只能用通用视角给通用答案。",
   "source": "第5章",
   "tags": [
    "Prompt",
    "RCTC",
    "模板"
   ]
  },
  {
   "id": "P-02",
   "layer": "P",
   "title": "质量是乘法，任何一层为零结果归零",
   "oneliner": "五个阶段每步 60 分的 Prompt，最终只剩 7.8%，每步 90 分能到 59%。",
   "mechanism": [
    "SDD 五个阶段各有一次 Prompt：Specify、Plan、Tasks、Implement、Verify。",
    "每步质量相乘而非相加，前一步的损失会一路放大。",
    "五步各 60 分：0.6 的五次方约为 7.8%。",
    "五步各 90 分：0.9 的五次方约为 59%。",
    "两者相差约 7.5 倍，差距来自每一环的细节。",
    "结论：不要指望最后一步补救，前面的模糊会一直传下去。"
   ],
   "code": [
    "乘法定律：R 精准度 × C 完整度 × T 明确度 × 约束可执行度",
    "阶段映射：Specify → Plan → Tasks → Implement → Verify",
    "验收方式：每阶段结束对照产出物检查，不达标不进入下一阶段"
   ],
   "reuse": [
    "发现交付质量差时逐阶段回顾，找出分数最低的那一步。",
    "给团队定标准：每步 Prompt 至少 90 分才允许推进。"
   ],
   "interview": "Prompt 质量在 SDD 链路里是乘法关系，任何一环模糊都会放大成整体失败。",
   "pitfall": "在最后一步反复调 Prompt，前面阶段的模糊已经决定了上限。",
   "source": "第5章",
   "tags": [
    "Prompt",
    "质量",
    "SDD"
   ]
  },
  {
   "id": "P-03",
   "layer": "P",
   "title": "铁律一：信息分层，渐进投喂",
   "oneliner": "Prompt 超过 200 字就要分层，每层只传一个核心信息，确认后再给下一层。",
   "mechanism": [
    "AI 也会注意力稀释，六个需求同时砸进去，每个只做到 50 分。",
    "第一层给大纲，让 AI 出模块清单，人来确认。",
    "第二层展开单个模块的详细 Spec，AI 集中精力做到 90 分。",
    "第三层补验收标准和数据模型，质量可控。",
    "记忆点是「一次一件事，确认再下一层」，像引导飞行员降落，一条指令一次确认。"
   ],
   "code": [
    "反例：一次要求 6 个模块的完整 Spec，结果每个模块 50 分",
    "正例：先要 6 个模块的大纲，再逐个展开",
    "分层信号：Prompt 超过 200 字，或包含两个以上独立目标"
   ],
   "reuse": [
    "大任务先让 AI 出结构，再逐块深入，别一次要全套。",
    "每层结束做一次确认，偏差在层内纠正。"
   ],
   "interview": "渐进投喂是把复杂需求拆成多层 Prompt，每层聚焦一个焦点，避免注意力稀释。",
   "pitfall": "把所有要求和约束塞进一段长 Prompt，AI 顾此失彼。",
   "source": "第5章",
   "tags": [
    "Prompt",
    "分层",
    "策略"
   ]
  },
  {
   "id": "P-04",
   "layer": "P",
   "title": "铁律二：用 Example 代替形容词",
   "oneliner": "说「具体点」没用，给一个样例，AI 立刻知道你的标准长什么样。",
   "mechanism": [
    "AI 是模式匹配器，一个好样本胜过一百行文字描述。",
    "形容词的问题在于双方理解不同，「具体」在你这和 AI 那不是一个意思。",
    "给格式样例，AI 会照着样例的结构填充内容。",
    "给反例同样有效，明确说出哪种输出不要。",
    "记忆点：形容词是毒药，Example 是解药。"
   ],
   "code": [
    "反例：验收标准要具体可执行",
    "正例：验收标准按此格式，WHEN 用户按城市筛选景点 THEN 2 秒内返回 AND 按评分降序",
    "用法：请按此格式为其他模块编写"
   ],
   "reuse": [
    "把每次满意的输出存成样例，下次直接贴进 Prompt。",
    "团队维护一份输出样例库，比写规范文档快。"
   ],
   "interview": "给样例比给形容词有效，因为样例直接定义了输出的结构和粒度。",
   "pitfall": "反复强调「专业一点」「再具体些」，AI 只能靠猜。",
   "source": "第5章",
   "tags": [
    "Prompt",
    "示例",
    "标准"
   ]
  },
  {
   "id": "P-05",
   "layer": "P",
   "title": "铁律三：约束渐进收紧",
   "oneliner": "第一轮放开看 AI 的天花板，第二轮收方向，第三轮锁死边界。",
   "mechanism": [
    "第一轮宽松，只给目标不加限制，观察 AI 能想到哪些方案。",
    "第二轮中等，保留高价值方向，砍掉偏离的。",
    "第三轮严格，锁死技术边界与禁止项。",
    "太早加满约束会杀死好方案，AI 只会照做，不会提出更好的思路。",
    "记忆点：先让 AI 飞，再慢慢收缰绳。"
   ],
   "code": [
    "第一轮：设计 AI 助手功能，不限制能力边界",
    "第二轮：只保留 RAG 和多轮对话，去掉知识图谱",
    "第三轮：RAG 只索引景点和美食，禁止连接外部 API"
   ],
   "reuse": [
    "方案设计阶段先放开，评估完再收紧。",
    "代码生成阶段直接上最严约束，不需要发散。"
   ],
   "interview": "约束强度随阶段变化，前期发散后期收敛，过早收紧会失去更优方案。",
   "pitfall": "第一轮就把「只能做简单聊天」写死，高价值方案根本不会出现。",
   "source": "第5章",
   "tags": [
    "Prompt",
    "约束",
    "节奏"
   ]
  },
  {
   "id": "P-06",
   "layer": "P",
   "title": "四种姿态：发散、收敛、精确、对抗",
   "oneliner": "不同阶段用不同姿态，前期要认知地图，后期要图纸，收尾要人唱反调。",
   "mechanism": [
    "发散型问「有哪些可能」，R 精准加 T 开放，用于调研痛点。",
    "收敛型问「基于约束输出」，C 丰富加约束中等，用于 MVP 模块清单。",
    "精确型要求「严格按 Spec」，C 最富加约束最严，用于代码生成。",
    "对抗型让 AI 唱反调，R 设为挑战者，用于权限越权等质量验证。",
    "节奏是发散、收敛、精确、对抗，越到后期 AI 自由度越小。",
    "开车类比：高速自由选车道、城区限速、停车入位毫米级。"
   ],
   "code": [
    "对抗型模板：你是严苛的安全工程师，假设你是恶意用户，列出漏洞与 P0/P1/P2 分级",
    "精确型模板：严格按 Spec 实现，Controller 只做参数校验，禁止写业务逻辑",
    "收敛型模板：基于约束输出模块清单，6 个以内，附优先级与一句话价值"
   ],
   "reuse": [
    "按项目阶段选姿态，别全程用同一种。",
    "评审前切到对抗型，让 AI 主动找自己的漏洞。"
   ],
   "interview": "Prompt 姿态分四类，按阶段从发散到精确，收尾用对抗型做质量验证。",
   "pitfall": "全程用精确型，AI 只会执行不会提方案，错过更优设计。",
   "source": "第5章",
   "tags": [
    "Prompt",
    "姿态",
    "阶段"
   ]
  },
  {
   "id": "P-07",
   "layer": "P",
   "title": "看病四步法：先诊断再改 Prompt",
   "oneliner": "答非所问补上下文，输出太泛加验收，质量波动补约束，胡说八道加限制。",
   "mechanism": [
    "症状一答非所问，病因是 Context 不够，药方是补角色加背景。",
    "症状二输出太泛，病因是 Task 太模糊，药方是用 WHEN/THEN 锁死产出。",
    "症状三质量时好时坏，病因是约束缺失，药方是补格式与边界。",
    "症状四一本正经胡说，病因是 AI 在编，药方是加「只基于以下信息回答」。",
    "先判断是哪一种病，改一两句话就能救回来，不要整段重写。"
   ],
   "code": [
    "翻车案例：帮我设计帖子模块的 REST API，输出通用博客系统",
    "修复：加 [R] 精通 Spring Boot 的旅游社区工程师 [C] 面向外国游客需要城市标签",
    "结果：API 出现 cityTag 字段、i18n 支持、Multipart 图片上传"
   ],
   "reuse": [
    "Prompt 效果差时先分类症状，再对症改一句。",
    "把四类症状写进团队速查表。"
   ],
   "interview": "Prompt 调优先诊断再开药，不同症状对应不同的缺失层。",
   "pitfall": "每次不满意就整段重写，改了半天不知道哪句起了作用。",
   "source": "第5章",
   "tags": [
    "Prompt",
    "调优",
    "诊断"
   ]
  },
  {
   "id": "P-08",
   "layer": "P",
   "title": "增量修补、版本对比、零件库",
   "oneliner": "改 Prompt 像做手术，切口越小越好；迭代靠打分不靠感觉；常用模板攒成零件库。",
   "mechanism": [
    "增量修补三步：先夸做对的部分锁定方向，只改痛点一两句，再给一个参照样例。",
    "版本对比用三个维度打分：完整性、准确性、可执行性，各 1 到 5 分。",
    "总分 13 分以上算迭代有效，某个维度降分说明改过头了。",
    "零件库分四类：角色模板、验收模板、约束模板、Review 模板。",
    "约 70% 的 Prompt 可以从零件库拿出来改改就用。"
   ],
   "code": [
    "修补样例：API 结构很好，但缺少参数校验，参考 @Size(min=5,max=100) String title",
    "打分表：完整性 3→4、准确性 4→5、可执行性 2→4，总分 9→13",
    "零件库四类：角色 / 验收 / 约束 / Review"
   ],
   "reuse": [
    "每次改 Prompt 记录新旧打分，避免凭感觉判断。",
    "把验证过的模板存进仓库，团队共享。"
   ],
   "interview": "Prompt 迭代要靠可量化的对比和可复用的模板库，而不是每次重写。",
   "pitfall": "改了 Prompt 觉得「好像好一点」就用，问题被掩盖到联调阶段。",
   "source": "第5章",
   "tags": [
    "Prompt",
    "迭代",
    "模板库"
   ]
  },
  {
   "id": "O-01",
   "layer": "O",
   "title": "四步链路：探索、提案、执行、归档",
   "oneliner": "任何需求都走 explore → propose → apply → archive，不可跳步，每一步有明确产出。",
   "mechanism": [
    "explore 扫描项目现状，定位已有、缺失与过期信息，输出信息版图。",
    "propose 基于探索结果生成 proposal、design、tasks 三件套，等人签字。",
    "apply 按 tasks 逐条实现，受 Harness 约束，superpowers skills 自动触发。",
    "archive 把变更移入 changes/archive/<date>-<name>/，并把经验写进 knowledge/。",
    "跳过 propose 直接改代码是流程违规，发现后立刻停止、回退、从探索重来。"
   ],
   "code": [
    "/opsx:explore → /opsx:propose → /opsx:apply → /opsx:archive",
    "产出路径：openspec/changes/<name>/{proposal,design,tasks}.md",
    "归档路径：openspec/changes/archive/2026-06-08-auth-frontend-integration/",
    "例外：修 typo 或只改 .qoder/ 与 openspec/ 配置时可跳过 propose"
   ],
   "reuse": [
    "把四步写进团队规则文件，用 always_on 让 AI 每次遵守。",
    "新人第一天先跑一遍完整四步，理解每步产出。"
   ],
   "interview": "OpenSpec 四步是探索、提案、执行、归档，提案必须人签字，归档沉淀经验。",
   "pitfall": "直接对 AI 说「帮我加个功能」，AI 跳过探索和提案，改出来的东西对不上项目现状。",
   "source": "第4章",
   "tags": [
    "OpenSpec",
    "工作流",
    "opsx"
   ]
  },
  {
   "id": "O-02",
   "layer": "O",
   "title": "explore 是体检，只诊断不动手",
   "oneliner": "探索阶段的产出是信息版图，不是代码，Prompt 里写「只做诊断，不要写任何代码」。",
   "mechanism": [
    "explore 扫描 docs/、knowledge/、openspec/，摸清项目现状。",
    "输出三类结论：已经有的、还缺的、已经过期的。",
    "目的描述决定探索方向，只输入 /opsx:explore 不会进入想要的细分方向。",
    "探索阶段允许 AI 反问，人来拍板，形成多轮对话。",
    "明确写「只做诊断」能防止 AI 跳过诊断直接改代码。"
   ],
   "code": [
    "Prompt 写法：请扫描 service 层，列出哪些有测试、哪些没有，只做诊断不要写代码",
    "产出物：信息版图报告 / 盲点清单 / 依赖关系图",
    "对照错误做法：直接说「把测试补上」，AI 不看现状就动手"
   ],
   "reuse": [
    "任何优化类需求都从 explore 起步，先看清再动手。",
    "explore 的结论直接作为 propose 的输入，不要重新描述一遍。"
   ],
   "interview": "explore 阶段只产出认知不产出代码，目的是让后续提案建立在真实现状上。",
   "pitfall": "跳过探索直接提案，方案里包含项目已有的东西，或漏掉真正的阻塞项。",
   "source": "第4章",
   "tags": [
    "explore",
    "诊断",
    "现状"
   ]
  },
  {
   "id": "O-03",
   "layer": "O",
   "title": "propose 产出三件套，人签字才执行",
   "oneliner": "提案包含做什么、怎么做、分几步，三份文档齐全并经过人确认，才能进入执行。",
   "mechanism": [
    "proposal.md 写清 Why 和 What，即为什么改、改哪些。",
    "design.md 写技术方案与关键决策，每个决策附排除其他方案的理由。",
    "tasks.md 把实现拆成可勾选的条目，每条带验证方式。",
    "提案阶段人可以改动方案，例如把向量库换成 MySQL 全文检索做 MVP。",
    "propose 不等于 apply，方案必须被人确认后才可以执行。"
   ],
   "code": [
    "三件套：proposal.md / design.md / tasks.md",
    "tasks 格式：- [ ] 1.1 具体动作，带验证命令",
    "决策记录：design.md 里写 D1/D2 编号与排除理由"
   ],
   "reuse": [
    "评审时重点看 design 的排除理由，那是最能暴露判断质量的部分。",
    "tasks 拆到每条能在一次对话内完成，便于逐条验收。"
   ],
   "interview": "propose 阶段的三件套分别回答为什么做、怎么做、分几步做，人签字是执行的前置条件。",
   "pitfall": "三件套写成流水账，没有排除理由也没有验证方式，执行时全靠临场发挥。",
   "source": "第4章",
   "tags": [
    "propose",
    "三件套",
    "评审"
   ]
  },
  {
   "id": "O-04",
   "layer": "O",
   "title": "apply 按 tasks 逐条落地，一条一验证",
   "oneliner": "执行阶段严格对着 tasks 走，每条完成即验证，跑偏立刻回退。",
   "mechanism": [
    "按 tasks.md 顺序执行，不擅自扩大范围。",
    "每条任务完成即跑对应测试，绿灯才进入下一条。",
    "执行时受 Harness 规则约束，代码风格、分层、响应格式自动套用。",
    "superpowers skills 在合适阶段自动触发，例如测试失败时走迭代修复。",
    "出现偏离 design 的实现，需在交付说明里写清楚原因。"
   ],
   "code": [
    "执行入口：/opsx:apply",
    "验收方式：mvn -f backend/pom.xml test / cd frontend && npm test",
    "偏离记录：交付说明里写「偏离 design 的说明」"
   ],
   "reuse": [
    "任务拆得越细，apply 阶段越可控。",
    "一条任务一次提交，出问题好回滚。"
   ],
   "interview": "apply 阶段是对 tasks 的机械执行加逐条验证，范围由提案锁定。",
   "pitfall": "执行时顺手优化别的模块，diff 变大，评审和回滚都变难。",
   "source": "第4章",
   "tags": [
    "apply",
    "执行",
    "验证"
   ]
  },
  {
   "id": "O-05",
   "layer": "O",
   "title": "archive 归档，把踩过的坑变成资产",
   "oneliner": "变更完成后归档，同时把经验写进 knowledge/，下一次同类任务直接复用。",
   "mechanism": [
    "把 changes/<name>/ 移入 changes/archive/<date>-<name>/，保留完整决策链。",
    "踩坑写入 knowledge/ai-error-log.md，只增不删。",
    "经验写入 knowledge/lessons-learned.md，供后续任务参考。",
    "约定写入 knowledge/conventions.md，逐步沉淀为规则文件。",
    "归档后更新 exec-plans 里的完成状态。"
   ],
   "code": [
    "归档目录：openspec/changes/archive/2026-06-08-auth-frontend-integration/",
    "经验文件：knowledge/lessons-learned.md",
    "约定文件：knowledge/conventions.md"
   ],
   "reuse": [
    "每次归档写三条：做对了什么、踩了什么坑、下次怎么改。",
    "定期把反复出现的经验升级成 rules 文件。"
   ],
   "interview": "archive 不只是移动目录，更重要的是把经验沉淀成下一次可以直接用的知识。",
   "pitfall": "变更做完不归档，半年后没人说得清当时为什么这么设计。",
   "source": "第4章",
   "tags": [
    "archive",
    "知识沉淀",
    "复盘"
   ]
  },
  {
   "id": "O-06",
   "layer": "O",
   "title": "Spec 拆分三条标准：可测、数据清、可交付",
   "oneliner": "一份 Spec 对应一个能独立开发、独立测试、独立演示的单元，拆不对 AI 输出质量断崖下降。",
   "mechanism": [
    "独立可测试：做完能单独跑验收，不需要其他模块配合。",
    "数据边界清：消费的数据来自同一个源，不需要跨模块协调。",
    "可独立交付：做完页面上看得到效果，能给产品经理演示。",
    "反例是把六个组件塞进一份 Spec，AI 输出耦合、互相依赖、改一处全崩。",
    "拆对了每份 Spec 的 AI 转化率能到 90% 以上。"
   ],
   "code": [
    "首页六区块拆成六份 Spec：hero / feature-nav / city-grid / hot-posts / hot-spots / ai-launcher",
    "每份 Spec 输出：文件名 / 一句话描述 / 数据依赖 / 与其他单元依赖",
    "粒度判断：一份 A4 能讲完一个模块"
   ],
   "reuse": [
    "拆完自检三条标准，任一不满足就继续拆。",
    "数据依赖相同的模块可以合并，依赖不同的必须分开。"
   ],
   "interview": "Spec 拆分以独立可测、数据边界清晰、可独立交付三条为准，粒度直接决定 AI 输出质量。",
   "pitfall": "按页面元素拆，一个按钮一份 Spec，碎片化到 AI 无法理解上下文。",
   "source": "第6章",
   "tags": [
    "Spec",
    "拆分",
    "粒度"
   ]
  },
  {
   "id": "O-07",
   "layer": "O",
   "title": "拆分 Prompt 要说「有什么」，不说「怎么做」",
   "oneliner": "把页面包含的功能区域逐条列清楚，让 AI 按独立可测的标准拆，人只判断拆得对不对。",
   "mechanism": [
    "Prompt 里先列全页面包含的功能区域，每条带一句功能说明。",
    "明确拆分标准：每个单元可独立开发、独立测试、独立交付。",
    "要求输出四个字段：文件名、一句话描述、数据依赖、与其他单元依赖。",
    "输入越具体，AI 拆分越准确。",
    "人只做一件事：判断拆分粒度是否合适，不合适就要求重拆。"
   ],
   "code": [
    "Prompt 结构：功能清单 → 拆分标准 → 输出格式",
    "输出示例：homepage-hero / 品牌主视觉与搜索框 / 无数据依赖 / 无",
    "验收：每份 Spec 都能对应一个可演示的页面区域"
   ],
   "reuse": [
    "拆分 Prompt 存成模板，新页面直接替换功能清单。",
    "拆分结论写进 design.md，作为后续排计划的依据。"
   ],
   "interview": "拆分靠列清单加明确标准，AI 负责拆、人负责判断粒度。",
   "pitfall": "只给一句「帮我拆一下首页」，AI 拆出来的粒度完全不可控。",
   "source": "第6章",
   "tags": [
    "Spec",
    "拆分",
    "Prompt"
   ]
  },
  {
   "id": "O-08",
   "layer": "O",
   "title": "Spec 四段式：边界、场景、数据结构、验收",
   "oneliner": "每份 Spec 都按这四段写，一份 A4 就能支撑一个模块的开发。",
   "mechanism": [
    "模块边界写清包含什么、不包含什么，不包含的部分是防止 AI 善意蔓延的防火墙。",
    "核心场景用 WHEN/THEN/AND 格式，覆盖正常路径与异常路径。",
    "数据结构写清组件 Props 或接口字段的类型与约束。",
    "验收标准写成 ACCEPTANCE 清单，每条可量化、可测试。",
    "四段的顺序固定，先生成边界再展开场景，最后补验收。"
   ],
   "code": [
    "段落顺序：模块边界 → 核心场景 → 数据结构 → 验收标准",
    "场景格式：WHEN 用户按城市筛选景点 THEN 2 秒内返回 AND 按评分降序",
    "验收示例：创建后 200 毫秒内列表出现新帖"
   ],
   "reuse": [
    "把四段式做成 Markdown 模板，新模块直接复制。",
    "AI 生成的初稿按四段逐段审，哪段空就补哪段。"
   ],
   "interview": "Spec 四段式是边界、场景、数据结构、验收标准，四段齐了才算可执行的规范。",
   "pitfall": "只写正常路径，异常场景在联调时才发现，改一处牵动三层。",
   "source": "第6章",
   "tags": [
    "Spec",
    "模板",
    "WHEN/THEN"
   ]
  },
  {
   "id": "O-09",
   "layer": "O",
   "title": "changes 是提案区，specs 是真相区",
   "oneliner": "不能直接改 specs/，需求演化先在 changes/ 写提案，通过后合并进 specs/。",
   "mechanism": [
    "specs/ 是真相仓库，描述每个模块现在应该是什么样。",
    "changes/ 是变更管理区，记录要改什么、为什么改、影响哪些模块。",
    "提案通过后才合并进 specs/，形成可追溯的演化链。",
    "每个 change 对应一个独立 capability，命名与 change 名一致。",
    "精细粒度的好处：archive 时各归各位、零冲突，支持多个区块并行 apply。"
   ],
   "code": [
    "目录结构：openspec/specs/<capability>/spec.md 与 openspec/changes/<name>/",
    "capability 命名：change homepage-shell 对应 capability homepage-shell",
    "对照：把多个 change 写进一个 capability 会在 archive 时反复编辑同一文件"
   ],
   "reuse": [
    "需求变更一律走 changes，别直接动 specs。",
    "一个 change 一个 capability，评审和回滚都以 change 为单位。"
   ],
   "interview": "specs 是当前真相，changes 是变更提案，二者分离才能追溯需求演化。",
   "pitfall": "直接改 specs 图省事，改了什么、为什么改全无记录。",
   "source": "第4章",
   "tags": [
    "OpenSpec",
    "changes",
    "版本管理"
   ]
  },
  {
   "id": "O-10",
   "layer": "O",
   "title": "交叉 Review：拿 Spec 逐条对账",
   "oneliner": "判断标准来自 Spec 而不是感觉，用另一轮 AI 检查前一轮 AI 的产出。",
   "mechanism": [
    "Review 时逐条读 Spec 的 WHEN/THEN，标出已覆盖、未覆盖、超出 Spec 三类。",
    "已覆盖写描述，未覆盖写缺失原因，超出写风险。",
    "最后给出覆盖率百分比和 Action Items 清单。",
    "用另一轮 AI 检查前一轮的输出，避免自己检查自己的盲区。",
    "修复成本账：写完立即 Review 是 1 倍，联调时发现 60 倍，上线后 240 倍。"
   ],
   "code": [
    "输出格式：✅ 已覆盖 / ❌ 未覆盖 / ⚠️ 超出 Spec，最后给覆盖率与 Action Items",
    "Prompt：对照 @specs/homepage-hero.md 的每条 WHEN/THEN 输出覆盖情况",
    "分级：Critical 必先修 / Major 下批次前修 / Minor archive 前统一"
   ],
   "reuse": [
    "每份 Spec 交付后立刻跑一次交叉 Review，成本最低。",
    "覆盖率为 100% 才启动端到端测试，避免测了没做的东西。"
   ],
   "interview": "交叉 Review 以 Spec 为唯一判断标准，用另一轮 AI 复核，输出覆盖率与待办。",
   "pitfall": "让同一个会话自我检查，盲区一致，看不出漏掉的场景。",
   "source": "第6章",
   "tags": [
    "Review",
    "覆盖率",
    "质量"
   ]
  },
  {
   "id": "O-11",
   "layer": "O",
   "title": "Spec 打磨三轮加三把放大镜",
   "oneliner": "人是主编不是作者，AI 出初稿，人用边界、场景、数据结构三把放大镜揪出七八个修改点。",
   "mechanism": [
    "第一轮人给框架要求：边界、场景、字段、验收。",
    "第二轮 AI 几秒出八百字初稿，异常路径通常只覆盖 30% 到 40%。",
    "第三轮人用三把放大镜审：边界审「不包含」够不够清楚，场景审异常漏多少，数据结构审字段精度够不够。",
    "然后给精确指令，具体、可执行、有理由，一次改七八个点。",
    "五条心法：一个模块一份 Spec、异常清单必带、数字必给单位、枚举必列全、不确定标待确认。"
   ],
   "code": [
    "边界审：标签分类、子任务嵌套、批量删除到底做不做",
    "场景审：标题为空、超长、删别人的 Todo、重复点完成",
    "数据结构审：title 长度限制、priority 枚举值、dueDate 是否遗漏",
    "指令三要求：具体、可执行、有理由（防越权、性能要求）"
   ],
   "reuse": [
    "每次审 Spec 按三把放大镜走一遍，形成固定动作。",
    "不确定的先标 [待确认]，别让 AI 拍脑袋。"
   ],
   "interview": "Spec 打磨是人审 AI 初稿的三轮循环，重点补异常路径和字段约束。",
   "pitfall": "接受 AI 初稿直接开工，异常场景缺失，上线后逐个踩。",
   "source": "第4章",
   "tags": [
    "Spec",
    "审查",
    "异常路径"
   ]
  },
  {
   "id": "H-01",
   "layer": "H",
   "title": "五层结构化文档：做什么、怎么做、怎么连",
   "oneliner": "Product、Design、API、UI、Exec Plan 五层，每层给 AI 不同精度的约束。",
   "mechanism": [
    "Product Spec 定义做什么，含产品目标、功能清单、MVP 范围。",
    "Design Doc 定义怎么做，含技术架构、选型决策、ADR 记录。",
    "API Spec 定义怎么连，含接口契约、字段类型、错误码、WHEN/THEN 行为。",
    "UI Spec 定义长什么样，含页面结构、交互流程、组件状态。",
    "Exec Plan 定义先做什么，含任务拆分、优先级、依赖关系。",
    "四个注意：精确度大于完整度、可验证性大于描述性、分层引用大于全量加载、文档与代码同步演进。"
   ],
   "code": [
    "目录落点：docs/product-specs/ / design-docs/ / api-specs/ / ui-specs/ / exec-plans/",
    "精简版：openspec/specs/<capability>/spec.md 一份覆盖四段",
    "ADR 落点：docs/design-docs/tech-selection-adr.md"
   ],
   "reuse": [
    "新项目先建这五个目录，再开始写代码。",
    "文档之间用相对链接互相引用，不要复制粘贴。"
   ],
   "interview": "Harness 的文档体系分五层，从产品目标一路细化到可执行任务，每层精度递增。",
   "pitfall": "五层全写完才开工，文档量太大，实际没人维护。",
   "source": "第4章",
   "tags": [
    "Harness",
    "文档体系",
    "Spec"
   ]
  },
  {
   "id": "H-02",
   "layer": "H",
   "title": "AGENTS.md 是 AI 进仓库先读的那一页",
   "oneliner": "仓库拓扑、技术栈、禁止动作、硬规则集中在一份文件，所有 Agent 共享同一份导航。",
   "mechanism": [
    "开头写清仓库拓扑，包括父仓与 submodule 的职责划分。",
    "技术选型章节写锁定栈和决策维度优先级，并附排除理由。",
    "禁止动作单列一节，例如禁止把后端切到 Next.js API Routes。",
    "硬规则五条：先走 OpenSpec、业务改动落 submodule、TDD 不可绕过、YAGNI 与 DRY、完成后归档。",
    "末尾给快速入口，链接到规则文件、命令、配置。"
   ],
   "code": [
    "文件位置：仓库根目录 AGENTS.md",
    "章节：仓库拓扑 / 三层架构 / 技术选型约束 / 禁止动作 / 硬规则 / 快速入口",
    "分工：AGENTS.md 管「用什么」，rules 管「怎么写」，Spec 管「做什么」"
   ],
   "reuse": [
    "每个新仓库第一件事写 AGENTS.md，比写 README 优先级更高。",
    "禁止动作要写具体，写「不要用别的框架」没有约束力。"
   ],
   "interview": "AGENTS.md 是 AI 的顶层导航，回答用什么技术栈、不能做什么、必须遵守哪些硬规则。",
   "pitfall": "AGENTS.md 写成项目介绍，没有约束条款，AI 读完仍不知道边界在哪。",
   "source": "第4章",
   "tags": [
    "AGENTS.md",
    "Harness",
    "契约"
   ]
  },
  {
   "id": "H-03",
   "layer": "H",
   "title": "七份规则文件，按角色按需加载",
   "oneliner": "后端 Agent 只读后端、数据库、API 三份，前端只读前端、样式、API 三份，避免噪音。",
   "mechanism": [
    "coding-conventions 写 YAGNI、DRY、TDD 三条底线，全员加载。",
    "backend-conventions 写分层、DTO、异常、响应格式。",
    "frontend-conventions 写目录结构、组件分类、状态管理、BFF 边界。",
    "styling-conventions 写 Tailwind、shadcn、视觉原则与动效约束。",
    "database-conventions 写 BaseEntity、公共字段、命名、软删除。",
    "api-conventions 写响应格式、错误码体系、分页、安全，前后端都要加载。",
    "spec-driven-workflow 写不可跳步的流程，trigger 为 always_on。"
   ],
   "code": [
    "目录：.qoder/rules/*.md",
    "加载方式：Agent 文件里 rules 字段列出需要加载的文件",
    "长度控制：每份 50 到 80 行，一次读完抓住重点"
   ],
   "reuse": [
    "按角色配规则，别把所有规则塞进一个文件。",
    "api-conventions 是唯一前后端共享的一份，跨端契约放这里。"
   ],
   "interview": "规则文件按角色拆分并按需加载，避免无关规范占用上下文。",
   "pitfall": "所有规则写进 AGENTS.md，写前端时读一堆后端分层规范，注意力被稀释。",
   "source": "第8章",
   "tags": [
    "Harness",
    "规则",
    "按需加载"
   ]
  },
  {
   "id": "H-04",
   "layer": "H",
   "title": "三层规则体系：章程、手册、合同",
   "oneliner": "AGENTS.md 像公司章程，rules 像部门手册，Spec 像项目合同，越往下越具体。",
   "mechanism": [
    "第一层 AGENTS.md 回答「用什么」，技术栈、仓库拓扑、禁止动作、硬规则。",
    "第二层 rules 目录回答「怎么写」，七份规则文件覆盖编码原则、工作流和各端约定。",
    "第三层 Spec 回答「做什么」，capability spec 的 WHEN/THEN 验收标准。",
    "优先级从高到低：全局护栏、Agent 系统提示词、单次 Prompt 约定。",
    "Agent 系统提示词不能覆盖全局护栏，只能在其内细化。"
   ],
   "code": [
    "文件：AGENTS.md → .qoder/rules/*.md → openspec/specs/<capability>/spec.md",
    "优先级冲突处理：以更高层为准，低层只能收紧不能放宽",
    "实践：给 Agent 派任务前先扫一遍 AGENTS.md 的禁止动作"
   ],
   "reuse": [
    "出现规则冲突时按层级判断，不要临场协商。",
    "新增约定先想清楚属于哪一层，放错层会导致重复或遗漏。"
   ],
   "interview": "规则体系分三层，全局护栏高于 Agent 提示词，Agent 提示词高于单次 Prompt。",
   "pitfall": "在单次 Prompt 里要求 Agent 绕过规则，短期有效，长期把护栏架空。",
   "source": "第8章",
   "tags": [
    "Harness",
    "层级",
    "优先级"
   ]
  },
  {
   "id": "H-05",
   "layer": "H",
   "title": "规则从代码里抽，不从想象里编",
   "oneliner": "项目跑起来后代码里已经形成模式，规则文件是把这些隐含模式显式化，不是设计新规范。",
   "mechanism": [
    "第一步 Extract：从代码中抽取已经验证的模式，形成规则文件。",
    "第二步 Follow：Agent 自动加载并遵循，护栏开始起作用。",
    "第三步 Evolve：每做一个模块就验证并更新规则，规则跟项目一起成长。",
    "隐含模式的例子：BaseResponse 加 request_id、AuthException 走 GlobalExceptionHandler、Service 用 record 定义结果。",
    "规则文件是项目的活记忆，代码变规则也变。"
   ],
   "code": [
    "抽取来源：dto/response/BaseResponse.java、exception/GlobalExceptionHandler.java、lib/api/auth.ts",
    "规则落点：.qoder/rules/*.md",
    "更新时机：每个模块 archive 之后"
   ],
   "reuse": [
    "接手项目先扫一遍代码找重复模式，再写成规则。",
    "规则里贴一段真实代码作为范例，比抽象描述有效。"
   ],
   "interview": "规则文件是把代码里已经形成的模式显式化，随项目演进持续校准。",
   "pitfall": "凭空设计一套理想规范，跟代码实际写法对不上，AI 读完反而更混乱。",
   "source": "第8章",
   "tags": [
    "Harness",
    "规则抽取",
    "演进"
   ]
  },
  {
   "id": "H-06",
   "layer": "H",
   "title": "BaseEntity 把公共字段收在一处",
   "oneliner": "UUID 主键、创建更新时间、软删除标记统一放在抽象基类，业务实体只写业务字段。",
   "mechanism": [
    "字段包括 id（UUID）、createdAt、updatedAt、createdBy、deleted。",
    "生命周期用 @PrePersist 设置创建时间，@PreUpdate 更新时间。",
    "项目未启用 Auditing，因此不用 @CreatedDate 注解。",
    "继承策略：新业务实体 extends BaseEntity，已有且带状态枚举的实体暂不改造。",
    "抽象类标 @MappedSuperclass，不单独建表。"
   ],
   "code": [
    "@MappedSuperclass public abstract class BaseEntity",
    "@Id @GeneratedValue(strategy = GenerationType.UUID) private UUID id;",
    "@Column(name = \"is_deleted\") private boolean deleted = false;",
    "所有查询带 deleted = false 条件"
   ],
   "reuse": [
    "模块做到第三个时再抽基类，前两个照写。",
    "软删除字段统一命名，别一处 is_deleted 一处 deleted。"
   ],
   "interview": "BaseEntity 用 @MappedSuperclass 收拢公共字段，UUID 主键加软删除，业务实体只保留业务属性。",
   "pitfall": "每个实体各写一套时间字段和删除标记，查询时漏掉软删除条件。",
   "source": "第8章",
   "tags": [
    "Harness",
    "BaseEntity",
    "数据模型"
   ]
  },
  {
   "id": "H-07",
   "layer": "H",
   "title": "技术栈锁定要写理由和禁止项",
   "oneliner": "锁定 React 19 加 Next.js 16、Spring Boot 3.3、Postgres，并写明为什么排除其他方案。",
   "mechanism": [
    "决策维度按长期场景排序：可持续迭代、生态成熟度、约定强度、学习成本、AI 生成质量、部署敏捷度。",
    "每项选型附决定性理由，例如 Next.js 仅作薄 BFF，不承担业务逻辑。",
    "禁止动作单列，例如禁止把后端切到 Next.js API Routes、禁止换非 React 系框架。",
    "推翻锁定栈需要走 propose 流程，且要同时满足长期工程性维度。",
    "写清何时重新评估：业务定位变更、团队结构剧变、出现明确不可解瓶颈。"
   ],
   "code": [
    "锁定栈：React 19 + Next.js 16 + Tailwind 4 + shadcn/ui + Spring Boot 3.3 + Postgres",
    "薄 BFF 边界：允许 SSR 预取、聚合、裁剪、缓存读；禁止 Route Handlers 写业务",
    "验收方式：frontend/lib/backend.ts 首行 import 'server-only'"
   ],
   "reuse": [
    "选型文档里必须写排除理由，否则半年后会被重新讨论一遍。",
    "把「何时重新评估」写成触发条件，避免拍脑袋翻栈。"
   ],
   "interview": "技术栈锁定要包含选型理由、禁止动作和重新评估的触发条件三部分。",
   "pitfall": "只写选了什么不写为什么，团队里总有人想换回熟悉的技术。",
   "source": "第4章",
   "tags": [
    "Harness",
    "技术选型",
    "架构"
   ]
  },
  {
   "id": "H-08",
   "layer": "H",
   "title": "护栏会漂移，定期拿代码对账",
   "oneliner": "规则写着 PostgreSQL，代码跑的是 MySQL，always_on 规则每次注入都在误导 AI。",
   "mechanism": [
    "文档漂移指规则文件描述与代码实际不一致。",
    "典型例子：database-conventions 写 PostgreSQL 加 H2，实际生产是 MySQL，代码里一行 PostgreSQL 都没有。",
    "漂移的后果：AI 按 Postgres 方言生成 SQL，到 MySQL 直接报错。",
    "做法是每归档几个 change 就做一次对账，逐份规则核对代码现状。",
    "发现不一致后判断以谁为准，代码对就改文档，文档对就改代码。"
   ],
   "code": [
    "对账方式：/opsx:explore 读规则文件与代码，输出漂移清单",
    "对账结果表：规约文件 / 声明内容 / 代码现状 / 是否漂移",
    "本例结论：database-conventions 漂移，frontend、backend、api 三份一致"
   ],
   "reuse": [
    "把对账加进迭代节奏，每三到五个 change 做一次。",
    "对账只发现不一致，判断改哪边仍由人决定。"
   ],
   "interview": "规则文件会随代码演进而漂移，需要定期对账校准，否则护栏会误导 AI。",
   "pitfall": "规则写完就当永久有效，半年后规则和代码各说各话。",
   "source": "第15章",
   "tags": [
    "Harness",
    "文档漂移",
    "对账"
   ]
  },
  {
   "id": "H-09",
   "layer": "H",
   "title": "规则强、执行弱，补机器门禁才算闭环",
   "oneliner": "七条 always_on 规则加两个 Agent，但没覆盖率工具、没 pre-commit、没 CI，全靠人盯。",
   "mechanism": [
    "规则侧很强：七份 rules、spec-reviewer、test-agent 都已就位。",
    "执行侧几乎裸奔：没有 JaCoCo 覆盖率、没有 pre-commit hook、没人统计测试覆盖。",
    "结果是违规代码只要 AI 没拦住、人没看出来，照样合进主干。",
    "补法是把约定升级成机器执法：覆盖率阈值、提交钩子、CI 检查。",
    "原则：能自动拦的不要靠自觉，能卡在提交前的不留到上线后。"
   ],
   "code": [
    "门禁候选：JaCoCo 覆盖率阈值、pre-commit 跑 lint 与单测、CI 跑全量回归",
    "现状清单：.qoder/rules/ 七份、agents 两个、无 .github/workflows/",
    "补法顺序：先 pre-commit，再覆盖率，最后 CI"
   ],
   "reuse": [
    "每加一条规则就问：有没有机器检查能兜住它。",
    "门禁从最容易落地的一条开始，别一次上全套。"
   ],
   "interview": "护栏体系要规则与执行两侧配套，只有文档没有门禁，约束力接近于零。",
   "pitfall": "以为写了 always_on 规则就安全了，实际执行全靠 AI 自觉。",
   "source": "第15章",
   "tags": [
    "Harness",
    "门禁",
    "CI"
   ]
  },
  {
   "id": "F-01",
   "layer": "F",
   "title": "需求拆解三步法：清单、优先级、顺序",
   "oneliner": "先把要做的事穷举出来，再按 P0/P1/P2 排序，最后按依赖顺序分给 AI。",
   "mechanism": [
    "第一步列清单，不管大小先穷举，像装修前列出拆墙、水电、瓷砖、柜子、油漆。",
    "第二步排优先级：P0 是数据表，没数据其他都白搭；P1 是接口和页面；P2 是排行榜与缓存。",
    "第三步按依赖顺序分配：先数据表、再接口、最后页面。",
    "一上来就让 AI 写代码，它会把顺序搞反，做出没有数据支撑的页面。",
    "拆完的好处是每一步都小且具体，AI 执行又快又准。"
   ],
   "code": [
    "优先级分级：P0 数据表 / P1 接口与页面 / P2 排行榜与缓存",
    "顺序原则：存数据 → 查数据 → 展示数据",
    "输出物：任务清单加依赖关系图"
   ],
   "reuse": [
    "任何新模块开工前先出这份清单，再动代码。",
    "清单里标出并行项，为后续多会话开发做准备。"
   ],
   "interview": "需求拆解按穷举、排序、定依赖三步走，顺序错了 AI 会做出无法运行的功能。",
   "pitfall": "直接说「做个景点模块」，AI 从页面开始写，最后数据层推倒重来。",
   "source": "第9章",
   "tags": [
    "需求拆解",
    "优先级",
    "全栈"
   ]
  },
  {
   "id": "F-02",
   "layer": "F",
   "title": "explore 是多轮对话，AI 提问人拍板",
   "oneliner": "AI 发现景点需要归属城市但项目里没有 CityEntity，于是反问，人决定先建城市。",
   "mechanism": [
    "第一轮人给现状与目标，让 AI 分析字段、页面、开发顺序。",
    "AI 探索后反问关键决策，例如城市是否必填、先建城市还是景点一起做、要不要关联帖子。",
    "第二轮人逐条拍板，形成明确决策。",
    "AI 根据决策输出完整开发路线图，通常分四到五个阶段。",
    "分工是 AI 探索提问、人做选择，不需要会写代码但需要会做决策。"
   ],
   "code": [
    "第一轮输出：字段清单、页面清单、开发顺序建议、待决策问题",
    "第二轮输出：五阶段路线图，城市后端 → 景点后端 → 城市前端 → 景点列表 → 详情页",
    "决策记录：写进 design.md，后续 Agent 共享"
   ],
   "reuse": [
    "探索阶段主动要求 AI 列出待决策问题，别让它替你假设。",
    "每个决策写一句理由，避免后面反复讨论。"
   ],
   "interview": "explore 阶段是 AI 提问、人拍板的协作循环，决策质量决定路线图质量。",
   "pitfall": "人对 AI 的反问一律说「你看着办」，AI 自行假设，后面返工。",
   "source": "第9章",
   "tags": [
    "explore",
    "决策",
    "路线图"
   ]
  },
  {
   "id": "F-03",
   "layer": "F",
   "title": "并行开发的前提是契约先行",
   "oneliner": "多个会话各自独立上下文，不共享记忆，只能靠提前定死的接口契约协作。",
   "mechanism": [
    "每个会话是独立办公室，对话历史互不可见，不共享记忆。",
    "共享文件系统意味着多个会话写同一个文件会冲突，必须提前分好谁写哪些文件。",
    "每个会话独立消耗 Token，四会话约等于四倍成本，实际四到六个是上限。",
    "契约在 explore 阶段就定好，前端据此写 mock，后端据此写实现。",
    "并行能提速约 60%，串行五阶段五十分钟，并行最长路径约三十分钟。"
   ],
   "code": [
    "契约形式：TypeScript interface + JSON 示例",
    "并行条件：API 已锁死、文件写入不重叠、每个会话都加载 AGENTS.md",
    "集成步骤：切换数据源 → 联调验证 → 修复字段名与分页参数差异"
   ],
   "reuse": [
    "并行前先画文件归属表，谁改哪些文件写清楚。",
    "每个新会话第一条消息就 @AGENTS.md 和相关 Spec。"
   ],
   "interview": "多会话并行的前提是契约先行和文件写入隔离，否则集成阶段全是冲突。",
   "pitfall": "两个会话同时改同一个组件，合并时互相覆盖。",
   "source": "第9章",
   "tags": [
    "并行",
    "契约",
    "多会话"
   ]
  },
  {
   "id": "F-04",
   "layer": "F",
   "title": "三阶段并行：串行启动、并行展开、集成合并",
   "oneliner": "城市是一切前置必须先做，之后前端后端同时开工，最后统一联调。",
   "mechanism": [
    "阶段一串行启动，会话 A 先做 City 后端再做 Spot 实体与 CRUD，约二十分钟。",
    "阶段二并行展开，会话 A 做排行榜与关联表，会话 B 做城市前端与列表页，会话 C 做详情页，约十分钟。",
    "阶段三集成合并，代码合并到同一分支，前后端联调，修复集成问题，约十分钟。",
    "关键路径是 City → Spot 后端 → 前端，没有 CityEntity 景点的 cityId 无处可指。",
    "总计约四十分钟，串行需要五十分钟。"
   ],
   "code": [
    "文件写入不重叠、共享配置提前配好且并行期间不改",
    "会话命名清晰，方便切换与回溯",
    "合并后必须做集成验证，单独通过不等于合起来通过"
   ],
   "reuse": [
    "先画依赖图，标出串行段与并行段再开窗口。",
    "并行期间冻结共享配置，避免互相干扰。"
   ],
   "interview": "并行开发按依赖切成三段，前置串行、中段并行、末段集成，收益来自中段。",
   "pitfall": "把所有任务同时铺开，前置依赖没做完，后面的会话全在等。",
   "source": "第9章",
   "tags": [
    "并行",
    "依赖",
    "集成"
   ]
  },
  {
   "id": "F-05",
   "layer": "F",
   "title": "Mock 先行：契约不变，切换只改一行",
   "oneliner": "接口格式在 explore 阶段定死，前端先用假数据跑通 UI，后端就位后换数据源即可。",
   "mechanism": [
    "第一步定义 API 契约，确定 JSON 格式并写好 TypeScript 类型。",
    "第二步造 mock 数据，按契约造十五到二十条假数据，前端先跑通界面。",
    "第三步后端就位后把 import mock 换成 fetch API，契约没变所以改动很小。",
    "好处是前端不依赖后端进度，两个会话真正并行。",
    "前提是契约写得足够精确，字段命名和日期格式都在探索阶段定死。"
   ],
   "code": [
    "契约示例：interface Attraction { id, name, nameZh, description, cityId, coverImage, gallery, tags }",
    "mock 文件：mockSpots.ts，15 条假数据",
    "切换点：import mockSpots → fetch('/api/spots')"
   ],
   "reuse": [
    "任何前后端并行项目都用 mock 先行。",
    "契约里把命名风格和日期格式写死，减少集成问题。"
   ],
   "interview": "Mock 先行的价值在于用固定契约解耦前后端进度，集成时只换数据源。",
   "pitfall": "mock 字段随手写，和后端实体不一致，集成时全部返工。",
   "source": "第9章",
   "tags": [
    "Mock",
    "契约",
    "前后端"
   ]
  },
  {
   "id": "F-06",
   "layer": "F",
   "title": "四个字段永远不能返回前端",
   "oneliner": "密码哈希、盐值、邮箱验证码、内部自增 ID，任何一个返回都是 P0 级漏洞。",
   "mechanism": [
    "password_hash 泄露后可用彩虹表反推或撞库。",
    "salt 与 hash 组合后破解难度降一个数量级。",
    "verification_code 返回前端等于任何人都能替你验证邮箱。",
    "内部自增 user_id 暴露系统用户总量，方便枚举攻击。",
    "Spec 里直接写：Response 禁止包含这四个字段，违反即为 P0 bug。"
   ],
   "code": [
    "禁止字段：password_hash / salt / verification_code / 内部自增 id",
    "响应改用 UUID 主键，避免暴露用户总量",
    "验收：Response DTO 逐字段对照，不出现上述字段"
   ],
   "reuse": [
    "所有返回用户对象的接口都过一遍这份字段黑名单。",
    "DTO 与 Entity 分离，避免直接序列化实体。"
   ],
   "interview": "安全边界要求响应里绝不出现密码哈希、盐值、验证码和内部自增 ID。",
   "pitfall": "图省事直接返回 Entity，字段随实体演进而泄露。",
   "source": "第7章",
   "tags": [
    "安全",
    "鉴权",
    "DTO"
   ]
  },
  {
   "id": "F-07",
   "layer": "F",
   "title": "用户状态机：四种状态对应四种响应码",
   "oneliner": "active 返回 200 带 token，locked 返回 423，deleted 返回 401 假装不存在，未验证返回 403。",
   "mechanism": [
    "active 登录成功，返回完整 token。",
    "locked 密码连错五次锁定三十分钟，返回 423 Locked。",
    "deleted 返回 401 而不是 404，让攻击者猜不出账号是否存在。",
    "email_unverified 返回 403，提示先验证邮箱。",
    "核心原则：不区分密码错和账号不存在，避免账号枚举。"
   ],
   "code": [
    "状态枚举：active / locked / deleted / email_unverified",
    "连续失败：5 次锁定 30 分钟，返回 423，记录锁定日志",
    "同 IP 风控：5 分钟内超 20 次尝试返回 429，临时封禁 15 分钟"
   ],
   "reuse": [
    "鉴权模块先把状态机画出来，再写接口。",
    "所有失败分支的响应码写进 Spec 的 WHEN/THEN。"
   ],
   "interview": "用户状态机是鉴权的核心，四种状态对应四种响应码，删除态返回 401 防枚举。",
   "pitfall": "账号不存在返回 404，密码错返回 401，攻击者一测就知道哪些邮箱注册过。",
   "source": "第7章",
   "tags": [
    "鉴权",
    "状态机",
    "安全"
   ]
  },
  {
   "id": "F-08",
   "layer": "F",
   "title": "JWT 是带签名的明信片",
   "oneliner": "Header 说明算法，Payload 存用户信息，Signature 防篡改，但 Payload 只做 base64 编码不加密。",
   "mechanism": [
    "三段式结构：header.payload.signature，用点分隔。",
    "Payload 是 base64 编码不是加密，任何人都能解码看到内容。",
    "Signature 用 HMAC-SHA256 对 header.payload 加 Secret Key 计算，改了内容封印就对不上。",
    "Secret Key 相当于公章，必须存在服务端环境变量，绝不能放前端。",
    "最小必要原则：Payload 只放 userId、role、exp，不塞昵称头像手机号。"
   ],
   "code": [
    "Header：{\"alg\":\"HS256\",\"typ\":\"JWT\"}",
    "Payload：{userId: 123, role: \"USER\", exp: 1710000000}",
    "Signature：HMAC-SHA256(header.payload, SECRET_KEY)"
   ],
   "reuse": [
    "签 token 前对照最小必要原则，Payload 越短越好。",
    "JWT 必须配 HTTPS，否则 Token 在网络层明文传输。"
   ],
   "interview": "JWT 由头部、载荷、签名三段组成，载荷只是编码不是加密，安全性全靠签名和 HTTPS。",
   "pitfall": "把敏感字段放进 Payload，以为 JWT 自带加密。",
   "source": "第7章",
   "tags": [
    "JWT",
    "鉴权",
    "签名"
   ]
  },
  {
   "id": "F-09",
   "layer": "F",
   "title": "Token 验证三步，第三步最常被漏",
   "oneliner": "验签名防篡改、查过期防超时、查状态防绕过，少了第三步锁定用户的 token 照样能用。",
   "mechanism": [
    "第一步验签名，用同一个 Secret Key 重算签名并比对，不一致说明被篡改。",
    "第二步查过期，读 Payload 里的 exp 与当前时间比较，超时返回 401。",
    "第三步查状态，用 userId 查数据库确认用户仍是 active。",
    "只做前两步的后果：被锁定用户手里的 token 在过期前仍然有效，锁定形同虚设。",
    "三步对应 Spec 的三条 WHEN/THEN，缺一条就是漏洞。"
   ],
   "code": [
    "请求头：Authorization: Bearer <token>",
    "状态映射：locked → 423 / deleted → 401",
    "测试用例：锁定后带旧 token 请求受保护接口，应返回 423"
   ],
   "reuse": [
    "写鉴权中间件时把三步写成三个独立函数，便于单测。",
    "补一条回归测试：锁定用户的 token 必须失效。"
   ],
   "interview": "JWT 验证分验签、查过期、查用户状态三步，第三步保证封禁与注销能立刻生效。",
   "pitfall": "只验签名和过期，用户被锁定后旧 token 仍能访问。",
   "source": "第7章",
   "tags": [
    "JWT",
    "鉴权",
    "验证"
   ]
  },
  {
   "id": "F-10",
   "layer": "F",
   "title": "双 token：短命门禁卡加长命身份证",
   "oneliner": "access_token 十五分钟放内存，refresh_token 七天放 HttpOnly Cookie，过期自动续发。",
   "mechanism": [
    "access_token 像门禁卡，有效期短，每次请求都带，丢了风险小。",
    "refresh_token 像身份证，有效期长，存 HttpOnly Cookie 加服务端 DB，保管更严。",
    "流程：access 过期返回 401，前端带 refresh 调 /auth/refresh，服务端续发新 token 对。",
    "全程用户无感，不会看到「请重新登录」。",
    "单飞刷新：多个并发请求只触发一次刷新，避免刷新风暴。"
   ],
   "code": [
    "存储策略：access 放内存或 localStorage，refresh 放 HttpOnly Cookie",
    "接口：POST /api/auth/refresh 返回新 access_token 与 refresh_token",
    "并发控制：Promise 锁，同一时刻只有一次刷新在飞"
   ],
   "reuse": [
    "鉴权模块默认上双 token，别用单个七天 token。",
    "Cookie 必须配 HttpOnly、Secure、SameSite 三个属性。"
   ],
   "interview": "双 token 用短命 access 加长命 refresh 缩小泄露后的爆炸半径，并用单飞刷新避免并发风暴。",
   "pitfall": "只用一个 access_token 设七天有效期，泄露后攻击者能用整整七天。",
   "source": "第7章",
   "tags": [
    "JWT",
    "刷新",
    "安全"
   ]
  },
  {
   "id": "F-11",
   "layer": "F",
   "title": "OpenAPI 把契约从人脑搬到编译期",
   "oneliner": "后端改字段名，前端 tsc 立刻报错，不再等上线才发现登录白屏。",
   "mechanism": [
    "springdoc-openapi 扫描 Java Controller 自动生成 JSON Schema。",
    "openapi-typescript 读取 Schema 生成 TS 类型定义 schema.d.ts。",
    "tsc 编译时检查前端代码是否用了不存在的字段。",
    "关键前置改造：把 Map<String,Object> 换成正式的 Response DTO，否则编译器管不了 key。",
    "效果：后端把 access_token 改成 accessToken，前端编译报 TS2339，写代码阶段就拦住。"
   ],
   "code": [
    "管线：LoginResponse.java → api-docs.json → schema.d.ts",
    "命令：npm run generate:api-types",
    "报错示例：Property 'access_token' does not exist on type 'LoginResponse'. Did you mean 'accessToken'?"
   ],
   "reuse": [
    "跨语言前后端一律用 OpenAPI 生成类型，别手写 interface。",
    "把生成命令接进构建脚本，改完后端自动重新生成。"
   ],
   "interview": "OpenAPI 让前后端契约由机器强制同步，字段改名在编译期就暴露，不拖到运行时。",
   "pitfall": "后端继续用 Map 返回数据，Schema 里全是 additionalProperties，生成不出有用的类型。",
   "source": "第7章",
   "tags": [
    "OpenAPI",
    "契约",
    "TypeScript"
   ]
  },
  {
   "id": "F-12",
   "layer": "F",
   "title": "帖子模块：UGC 的字段设计与按需返回",
   "oneliner": "帖子只有标题、Markdown 正文、封面、标签、状态五个业务字段，列表不返回正文。",
   "mechanism": [
    "UGC 内容字段简单，核心是自由文本，类比朋友圈。",
    "PostEntity 继承 BaseEntity，业务字段为 authorId、title、content、coverImage、tags、status。",
    "tags 用 JSON 存储而非关联表，遵循 YAGNI。",
    "列表接口返回 PostSummary 不含正文，详情接口才返回完整 Markdown。",
    "写操作需要 JWT，读操作公开。"
   ],
   "code": [
    "端点：POST /api/posts、GET /api/posts、GET /api/posts/{id}",
    "响应：PostResponse 继承 BaseResponse，自带 request_id",
    "校验：标题为空返回 422 validation_error，未登录返回 401"
   ],
   "reuse": [
    "列表接口一律返回摘要，正文按需加载。",
    "业务字段用 record 定义 DTO，别直接返回 Entity。"
   ],
   "interview": "UGC 模块字段少而自由，设计重点是按需返回和写读权限分离。",
   "pitfall": "列表接口带全文，首页一次拉回几十篇正文，首屏明显变慢。",
   "source": "第8章",
   "tags": [
    "全栈",
    "CRUD",
    "帖子"
   ]
  },
  {
   "id": "F-13",
   "layer": "F",
   "title": "景点是 PGC，字段多且要动态查询",
   "oneliner": "结构化数据字段多，列表要支持城市筛选加多维度排序，用 JPA Specification 拼条件。",
   "mechanism": [
    "PGC 是平台维护的结构化数据，字段包括名称中英、描述、封面、图片集、标签、cityId、状态。",
    "cityId 必填，景点必须归属城市，因此 CityEntity 要先建。",
    "列表接口支持 cityId、sortBy、page、size 四个参数，不传就不加条件。",
    "用 JPA Specification 动态拼接，避免为每种组合写一个方法。",
    "排行榜数据量小，用 limit 参数即可，不需要游标分页。"
   ],
   "code": [
    "GET /api/spots?cityId=xxx&sortBy=rating&page=1&size=12",
    "GET /api/spots/ranking?by=rating&limit=10",
    "排序维度：rating / popularity / bookmarks"
   ],
   "reuse": [
    "筛选组合超过三种时直接上 Specification，别写一堆 if。",
    "排行榜这类小数据集用 limit，别过度设计分页。"
   ],
   "interview": "PGC 数据结构化程度高，查询用动态条件拼接，排行榜按数据量选简单分页。",
   "pitfall": "为每种排序写一个 Repository 方法，参数一多组合爆炸。",
   "source": "第9章",
   "tags": [
    "全栈",
    "查询",
    "JPA"
   ]
  },
  {
   "id": "F-14",
   "layer": "F",
   "title": "缓存就一个 if-else，配好依赖和过期",
   "oneliner": "先查 Redis，有就返回，没有就查库写回并设五分钟过期，数据变更时删掉旧键。",
   "mechanism": [
    "排行榜每次都全表排序，一百个请求跑一百趟数据库。",
    "加 spring-boot-starter-data-redis 依赖，配 host 与 port，Spring 自动装配 RedisTemplate。",
    "核心逻辑：cached 不为空直接返回，为空则查库、写缓存、设过期。",
    "键格式为 spot:ranking:{type}，避免不同榜单互相覆盖。",
    "验证方式看日志：第一次有 SQL 输出，第二次没有，说明命中缓存。",
    "效果从约 50 毫秒降到约 5 毫秒，快十倍。"
   ],
   "code": [
    "依赖：spring-boot-starter-data-redis",
    "配置：spring.data.redis.host / port",
    "键：spot:ranking:heat，TTL 5 分钟",
    "失效：景点数据变更时删除对应键"
   ],
   "reuse": [
    "读多写少、所有用户看同一份结果的场景优先加缓存。",
    "订单、支付、购物车这类强一致场景不要缓存。"
   ],
   "interview": "缓存策略是先查缓存再回源，配 TTL 和主动失效，适合读多写少的聚合查询。",
   "pitfall": "只加 TTL 不做主动失效，数据更新后用户仍看到旧榜单直到过期。",
   "source": "第9章",
   "tags": [
    "Redis",
    "缓存",
    "性能"
   ]
  },
  {
   "id": "F-15",
   "layer": "F",
   "title": "自修复四步：让红灯自己冒出来",
   "oneliner": "跑全量测试、分析根因、逐个修复、全量回归，四步循环到全绿。",
   "mechanism": [
    "第一步跑全量测试，不告诉 AI 哪些有问题，让它自己发现。",
    "第二步逐个分析根因，读测试与源码顺 import 链找问题，分类为类型冲突、字段不一致、组件重复。",
    "明确要求先分析不要改代码，防止跳过诊断直接乱改。",
    "第三步改一个测一个，绿了再下一个，不要一次全改完。",
    "第四步跑全量回归，还有红灯就回到第二步。",
    "本案结果：后端 47 个测试全通过，前端 86 个测试全通过。"
   ],
   "code": [
    "Prompt 1：跑 mvn test 与 npm test，列出失败用例与初步原因",
    "Prompt 2：逐个分析根因，先分析不要改代码",
    "Prompt 3：逐个修复，每修一个跑对应测试",
    "Prompt 4：全量回归，贴出命令与输出"
   ],
   "reuse": [
    "并行开发合并后第一件事就是跑全量回归。",
    "自修复只处理有明确对错信号的失败，方向性问题交给人。"
   ],
   "interview": "自修复靠四步循环处理有明确对错信号的失败，需求理解和架构缺陷不在其能力范围。",
   "pitfall": "一次让 AI 改完所有红灯，出问题时分不清是哪一步引入的。",
   "source": "第9章",
   "tags": [
    "自修复",
    "测试",
    "并行"
   ]
  },
  {
   "id": "A-01",
   "layer": "A",
   "title": "Agent 四部分：大脑、工具、记忆、循环",
   "oneliner": "LLM 负责理解生成，Tools 是手，Memory 是有限脑容量，Loop 是规划执行检查决策。",
   "mechanism": [
    "LLM 做理解与生成，相当于大脑。",
    "Tools 覆盖读写文件、执行命令、调用 API、搜索浏览，相当于手。",
    "Memory 就是上下文窗口，有上限，这是单 Agent 所有问题的根源。",
    "Autonomous Loop 按规划、执行、检查、决策四步循环。",
    "类比会用电脑的实习生：给任务能自己想步骤，但脑容量有限。"
   ],
   "code": [
    "四部分：LLM / Tools / Memory / Loop",
    "循环步骤：Plan → Act → Observe → Decide",
    "工具授权写进 Agent 文件的 tools 字段"
   ],
   "reuse": [
    "设计 Agent 时按四部分逐项配置，别只写提示词。",
    "上下文吃紧时先看 Loop 是否在重复读取已知信息。"
   ],
   "interview": "Agent 由模型、工具、记忆和自主循环组成，上下文窗口上限是它的根本约束。",
   "pitfall": "把 Agent 当成一个更长的 Prompt，四部分缺三，行为完全不可控。",
   "source": "第11章",
   "tags": [
    "Agent",
    "架构",
    "上下文"
   ]
  },
  {
   "id": "A-02",
   "layer": "A",
   "title": "单 Agent 做全栈的三个瓶颈",
   "oneliner": "上下文塞满就失忆，一双手只能串行，角色混杂导致自己审查自己。",
   "mechanism": [
    "瓶颈一上下文有限，信息塞满后 Agent 会偷偷改已完成的代码。",
    "瓶颈二串行执行，前端做完等后端，三个独立子需求不能同时跑。",
    "瓶颈三角色混杂，产品视角和实现视角混在一起，自己审查自己没有约束。",
    "换更大上下文只能延缓腐烂，128K 到 1M 只是让问题来得慢一点。",
    "开多个会话解决串行，但会话之间没有协调机制，进度同步全压在人身上。"
   ],
   "code": [
    "上下文腐烂信号：Agent 改动与当前任务无关的旧代码",
    "串行信号：三个互不依赖的子需求排队做",
    "角色混杂信号：同一个会话既写代码又给出验收结论"
   ],
   "reuse": [
    "出现这三个信号时考虑拆团队，不要继续加大 Prompt。",
    "拆团队前先确认子需求是否真的互不依赖。"
   ],
   "interview": "单 Agent 的瓶颈是上下文、串行和角色混杂，换模型解决不了这三件事。",
   "pitfall": "靠换 1M 上下文模型硬撑，四小时后照样开始失忆。",
   "source": "第11章",
   "tags": [
    "Agent",
    "瓶颈",
    "上下文"
   ]
  },
  {
   "id": "A-03",
   "layer": "A",
   "title": "多 Agent 三个天然优势，实测提升 90.2%",
   "oneliner": "每个 Agent 独立上下文避开腐烂，单角色避免决策冲突，并行解决串行。",
   "mechanism": [
    "独立上下文窗口，天然避开 Context Rot。",
    "每个 Agent 只做一个角色，天然避免隐性决策冲突。",
    "多个 Agent 并行干活，天然解决串行问题。",
    "Anthropic 实测多 Agent 研究系统比单 Agent 高 90.2%，代价是更多 Token。",
    "成立条件是子需求彼此独立，深度耦合的重构不适合拆。"
   ],
   "code": [
    "Anthropic 数据：多 Agent 研究系统 +90.2%",
    "适用结构：读多写少的广度型任务",
    "不适用：多个 Agent 同改一份代码的深度型任务"
   ],
   "reuse": [
    "拆团队前先画子需求边界，边界清晰才拆。",
    "把 Token 预算一起算进去，多 Agent 不是免费提速。"
   ],
   "interview": "多 Agent 的收益来自上下文隔离、角色专一和并行，前提是任务本身可拆。",
   "pitfall": "把强耦合的重构拆给三个 Agent，冲突比单 Agent 更多。",
   "source": "第11章",
   "tags": [
    "Agent Teams",
    "并行",
    "收益"
   ]
  },
  {
   "id": "A-04",
   "layer": "A",
   "title": "三件套：Agent 是谁，Skill 怎么做，Rule 不能做什么",
   "oneliner": "Agent 定身份和权限，Skill 给循环装方法论，Rule 给记忆划红线。",
   "mechanism": [
    "Agent 放在 .qoder/agents/，回答你是谁、能干什么，tools 字段做最小权限授权。",
    "Skill 放在 .qoder/skills/，回答这类事怎么做，靠 when-to-use 条件加载。",
    "Rule 放在 .qoder/rules/，回答什么事绝对不能做，trigger 为 always_on 全局生效。",
    "对应关系：Tools 配 Agent，Loop 配 Skill，Memory 配 Rule。",
    "岗位类比：Agent 是岗位 JD，Skill 是培训教材，Rule 是员工手册。"
   ],
   "code": [
    "Agent 示例：spec-reviewer.md，tools 只有 Read/Grep/Glob",
    "Skill 示例：test-driven-development，when-to-use 为任何改变运行时行为的代码",
    "Rule 示例：coding-conventions.md，trigger: always_on"
   ],
   "reuse": [
    "新增角色先写 Agent，再配 Skill，最后确认受哪些 Rule 约束。",
    "审查类角色的 tools 只给只读权限。"
   ],
   "interview": "三件套分别管身份权限、方法论和红线，一个按需调用、一个条件加载、一个全局生效。",
   "pitfall": "把方法论写进 Agent 提示词，所有角色都要复制一遍，改一处漏五处。",
   "source": "第11章",
   "tags": [
    "Agent",
    "Skill",
    "Rule"
   ]
  },
  {
   "id": "A-05",
   "layer": "A",
   "title": "渐进式披露：三级按需加载",
   "oneliner": "启动只加载名字和描述，触发时才读正文，执行到某步才读附件，给上下文省出干活的空间。",
   "mechanism": [
    "第一级启动时全量预加载，只放所有 Agent 与 Skill 的 name 和 description，十个角色加十个 Skill 约二十行。",
    "第二级任务触发时按需读全文，AI 根据 description 与 when-to-use 判断相关性。",
    "第三级执行中深探，Skill 引用的附加文件和脚本只在需要那一步才读。",
    "类比分层工作手册：先看目录，再翻某章，最后才看章末附录。",
    "上下文窗口是公共资源，渐进披露是节约机制。"
   ],
   "code": [
    "L1：name + description 进 system prompt",
    "L2：命中 when-to-use 后读 SKILL.md 正文",
    "L3：正文引用的脚本与附件按需读取"
   ],
   "reuse": [
    "写 Skill 时把触发条件写在 description 里，L2 才判断得准。",
    "附件默认不内联，引用路径即可。"
   ],
   "interview": "渐进式披露用三级加载把上下文留给真正的工作内容，description 就是索引。",
   "pitfall": "把所有 Skill 全文塞进系统提示词，上下文被文档占满。",
   "source": "第11章",
   "tags": [
    "上下文",
    "Skill",
    "加载"
   ]
  },
  {
   "id": "A-06",
   "layer": "A",
   "title": "description 写触发条件，不写岗位称号",
   "oneliner": "「代码审查专家」会乱触发，「实现完成后对照 Spec 逐条对账，输出覆盖率报告」不会。",
   "mechanism": [
    "description 是 AI 决定要不要派这个人的唯一依据。",
    "精准写法包含触发时机、动作和产出物三要素。",
    "模糊写法只有称号，代码风格、性能优化、重构建议都可能误触发。",
    "Skill 的 when-to-use 起同样作用，例如「任何会改变运行时行为的代码改动」。",
    "行业正在收敛到 AGENTS.md 与 SKILL.md 这套开放标准。"
   ],
   "code": [
    "好例子：Spec 合规审查员，在代码实现完成后对照原始 Spec 逐条对账，输出覆盖率与 Action Items",
    "坏例子：代码审查专家",
    "Skill 例子：when-to-use 为任务可独立或需并发或主上下文快满"
   ],
   "reuse": [
    "写完 description 自问：AI 在什么时刻该叫它，答不上就重写。",
    "把产出物写进 description，方便后续串联。"
   ],
   "interview": "description 决定 Agent 与 Skill 的触发时机，必须写清场景、动作和产出。",
   "pitfall": "description 写成职位名，AI 拿它当关键词匹配，触发完全随机。",
   "source": "第11章",
   "tags": [
    "Agent",
    "description",
    "触发"
   ]
  },
  {
   "id": "A-07",
   "layer": "A",
   "title": "六角色：产品、交互、前端、后端、测试、体验",
   "oneliner": "主流程五人链式传递，每人输出是下一人输入，体验 Agent 交付后在主线外做走查。",
   "mechanism": [
    "ProductManager 输入一句话需求，输出三份 Spec 与边界定义。",
    "UIDesigner 输入 Spec，输出页面流程与四种状态枚举。",
    "FrontendEngineer 输入 Spec 与设计稿，输出 React 组件与前端逻辑。",
    "BackendEngineer 输入 Spec 与数据模型，输出 API、Service、Repository。",
    "QAEngineer 输入 Spec 的 WHEN/THEN，输出 E2E 测试脚本。",
    "体验 Agent 不进流水线，交付后单独做 UX 走查。"
   ],
   "code": [
    "流水线：PM → UI → FE / BE → QA",
    "门禁：需求完整性检查、Spec 覆盖率检查",
    "体验 Agent：五维审查，视觉完成度、四态覆盖、无障碍、响应式、品牌一致性"
   ],
   "reuse": [
    "小团队可以从三角色起步：产品兼交互、前后端合一、测试独立。",
    "角色数量跟着子需求数量走，别为凑人数而拆。"
   ],
   "interview": "六角色按交付物划分，主流程五人链式传递，体验角色在主线外做质检。",
   "pitfall": "按技术名词切角色，React Agent、DB Agent、CSS Agent 各管一摊，接口全对不上。",
   "source": "第11章",
   "tags": [
    "Agent Teams",
    "角色",
    "流水线"
   ]
  },
  {
   "id": "A-08",
   "layer": "A",
   "title": "角色设计三原则：单一职责、按交付物切、接口清晰",
   "oneliner": "一个 Agent 只做一类事，按输出物而不是技术名词划分，上一人输出就是下一人输入。",
   "mechanism": [
    "原则一单一职责，让前端 Agent 兼写后端等于退回单 Agent 模式。",
    "原则二按交付物切，产品出 PRD、交互出流程、实现出代码、测试出 E2E 脚本。",
    "原则三接口清晰，Spec 是所有角色之间的合同，接口对不齐接力就失败。",
    "对比实验：单 Agent 做个人中心约 35 分钟、返工两次以上；团队约 12 分钟、零返工。",
    "团队模式下每个 Agent 上下文不到 500 行，输出更精准。"
   ],
   "code": [
    "正确切法：产品 Agent → PRD，实现 Agent → 代码，测试 Agent → E2E",
    "错误切法：React Agent / Node Agent / DB Agent / CSS Agent",
    "验收：每个角色的输出能被下一个角色直接当输入"
   ],
   "reuse": [
    "设计角色时先列交付物清单，再决定要几个人。",
    "出现两个角色产出重叠，说明切错了维度。"
   ],
   "interview": "角色按交付物划分并保持单一职责，Spec 作为角色之间的接口契约。",
   "pitfall": "按技术栈切角色，一个功能横跨四个 Agent，协调成本超过收益。",
   "source": "第11章",
   "tags": [
    "Agent Teams",
    "分工",
    "职责"
   ]
  },
  {
   "id": "A-09",
   "layer": "A",
   "title": "三种拓扑，本项目用流水线加局部对等",
   "oneliner": "流水线简单可预测，层级制灵活但编排者是瓶颈，对等协商适合审查不适合主流程。",
   "mechanism": [
    "流水线 Sequential，A 到 B 到 C 链式传递，简单可预测、调试容易，一环卡住全等。",
    "层级制 Hierarchical，Manager 统一调度 Worker，灵活可重试，Manager 是单点瓶颈。",
    "对等协商 Peer-to-Peer，Agent 互相辩论，多视角质量高，通信开销大。",
    "本项目主流程用流水线，在关键节点插入 spec-reviewer 做对等审查。",
    "兼顾流水线的可预测性与对等审查的多视角。"
   ],
   "code": [
    "主链：产品 → 交互 → 实现 → 测试",
    "质检点：spec-reviewer 双向对账 + 测试 Agent 跑 E2E",
    "选择依据：小项目用流水线，复杂决策用层级制，审查场景用对等"
   ],
   "reuse": [
    "先画主链，再决定哪几个节点加审查。",
    "审查节点只读不改，避免污染主流程。"
   ],
   "interview": "拓扑选择按任务结构定，链式任务用流水线，审查环节用对等，混合使用最常见。",
   "pitfall": "全流程用对等协商，Agent 之间反复讨论，Token 烧完还没产出。",
   "source": "第11章",
   "tags": [
    "Agent Teams",
    "拓扑",
    "编排"
   ]
  },
  {
   "id": "A-10",
   "layer": "A",
   "title": "六种编排模式，选最简单的那个",
   "oneliner": "顺序、编排者工人、扇出扇入、对话、图、反思，能流水线就别上图。",
   "mechanism": [
    "顺序流水线一条线走到底，简单脚本首选。",
    "编排者工人由大脑拆任务、多 Worker 执行、收集结果，代表是 Codex 与 Devin。",
    "扇出扇入多 Agent 同时做独立任务最后汇合，并行数据管道的常用形态。",
    "对话式让 Agent 轮流发言，代表是 AutoGen 与 ChatDev，容易死循环。",
    "图式用有向图传状态，支持条件分支，表达力强但配置复杂。",
    "反思式让 Agent 自审输出再修正，质量高但 Token 贵。",
    "本项目主模式是编排者工人，辅模式是扇出扇入，质检借反思思想。"
   ],
   "code": [
    "主：Orchestrator-Worker，人充当编排者不耗 Token",
    "辅：Fan-out / Fan-in，前后端并行开发",
    "质检：spec-reviewer 双向对账，本质是 Reflection"
   ],
   "reuse": [
    "选模式前先问：这个任务需要辩论吗，需要复杂分支吗。",
    "多数场景流水线加派发就够，别提前上图式。"
   ],
   "interview": "编排模式有六种，选择原则是简单优先，复杂模式只在结构真的复杂时使用。",
   "pitfall": "为了显得高级上 LangGraph，实际流程是线性的，配置成本全白花。",
   "source": "第11章",
   "tags": [
    "编排",
    "模式",
    "Agent Teams"
   ]
  },
  {
   "id": "A-11",
   "layer": "A",
   "title": "并行隔离用 git worktree，一工地三施工区",
   "oneliner": "三个子需求各开一个 worktree，互不覆盖，最后依次 merge 回主干。",
   "mechanism": [
    "不隔离的问题一：Agent A 和 Agent B 同时改一个文件，互相覆盖。",
    "问题二：两个 Agent 读同一份上下文，上下文腐烂加倍。",
    "问题三：一个 Agent 改了数据库，另一个 Agent 的测试假设失效。",
    "解法是给每条并行线开独立 worktree，目录隔离、分支隔离。",
    "合并顺序按依赖来，先合被依赖的，再合依赖方。"
   ],
   "code": [
    "git worktree add ../wanderchina-profile feature/user-profile",
    "git worktree add ../wanderchina-notifications feature/user-notifications",
    "git worktree add ../wanderchina-messages feature/user-messages"
   ],
   "reuse": [
    "并行任务超过两条就开 worktree，别在同一目录抢文件。",
    "worktree 目录名带功能名，方便切回。"
   ],
   "interview": "git worktree 给并行 Agent 提供目录级隔离，避免文件覆盖和上下文互相污染。",
   "pitfall": "多个会话在同一个目录并行开发，合并时冲突处理花的时间超过省下的。",
   "source": "第11章",
   "tags": [
    "git worktree",
    "并行",
    "隔离"
   ]
  },
  {
   "id": "A-12",
   "layer": "A",
   "title": "二阶段评审：Maker 做完，Checker 分开查",
   "oneliner": "spec-reviewer 查有没有做，测试 Agent 查做得对不对，两道都过才发合并交接单。",
   "mechanism": [
    "第一阶段 Spec 合规评审，由 spec-reviewer 做代码与 Spec 的双向对账。",
    "输出表格标出已覆盖、未覆盖、超出，任何未覆盖退回重做。",
    "第二阶段代码质量评审，由测试 Agent 跑 Playwright E2E，覆盖率到 100% 才启动。",
    "两个阶段看不同维度，一个看有没有做，一个看做得对不对。",
    "业界叫 Maker-Checker，主上下文不接收没过评审的代码。"
   ],
   "code": [
    "阶段一：spec-reviewer 只读，输出覆盖率与 Action Items",
    "阶段二：Playwright E2E 全绿才算通过",
    "门禁：任一项不过不发合并交接单"
   ],
   "reuse": [
    "评审角色只给只读权限，改动权留给提出方。",
    "两阶段顺序固定，先合规再质量。"
   ],
   "interview": "二阶段评审用不同角色从不同维度检查，避免自己检查自己的盲区。",
   "pitfall": "让写代码的 Agent 自己评审，覆盖率永远报 100%。",
   "source": "第11章",
   "tags": [
    "评审",
    "质量门禁",
    "Maker-Checker"
   ]
  },
  {
   "id": "A-13",
   "layer": "A",
   "title": "单兵还是团队：四个场景判断",
   "oneliner": "两分钟能做完、要等运行时结果、全局重构、Token 敏感，这四种情况直接单兵。",
   "mechanism": [
    "场景一任务小于五分钟，直接单兵，团队启动成本不划算。",
    "场景二强依赖运行时输出，要等结果才能继续，派发没有意义。",
    "场景三全局重构，需要共享上下文，不适合多 Agent。",
    "场景四 Token 成本敏感，多 Agent 等于多会话，消耗成倍。",
    "团队解决的是稳定性不是速度，快只是并行的副产品。"
   ],
   "code": [
    "启动成本：要建团队、写 Agent 文件、配 Skill 与 Rule",
    "判断标准：这个任务值得承担团队启动成本吗",
    "反例：改个 typo 也派三个 Agent"
   ],
   "reuse": [
    "每次想拆团队先问这四个问题。",
    "任务做完复盘一下，团队模式是否真的比单兵快。"
   ],
   "interview": "多 Agent 适合独立、可并行、需要多视角的任务，简单任务用单兵成本更低。",
   "pitfall": "所有任务都上团队，协调开销吞掉并行收益。",
   "source": "第11章",
   "tags": [
    "Agent Teams",
    "决策",
    "成本"
   ]
  },
  {
   "id": "A-14",
   "layer": "A",
   "title": "四条铁律：Spec 唯一、护栏一致、评审不省、先单兵",
   "oneliner": "团队越大越要单一真相源，护栏对所有 Agent 同等生效，评审不可省，复杂度配得上才扩编。",
   "mechanism": [
    "铁律一 Spec 仍是唯一真相源，三个 Agent 对同一条规则的理解必须一致。",
    "铁律二 Harness 护栏对所有 Agent 一视同仁，全局护栏高于 Agent 提示词。",
    "铁律三二阶段评审不可省，省掉评审的代价在上线后放大十倍。",
    "铁律四先单兵后团队，复杂度配得上才扩编。",
    "案例：产品说标签最多五个，前端做了限制，后端没校验，上线后被刷爆。"
   ],
   "code": [
    "Spec 写法：tagList 最大长度 5，超出返回 400",
    "优先级：AGENTS.md 与 rules > Agent 系统提示词 > 单次 Prompt",
    "派任务前扫一遍禁止动作清单"
   ],
   "reuse": [
    "每次扩编前对照四条铁律检查一遍。",
    "跨 Agent 的约束只写一处，写进 Spec 或 Rule。"
   ],
   "interview": "Agent Teams 的前提是 Spec 唯一真相源、护栏全局一致、评审不省、按复杂度扩编。",
   "pitfall": "每个 Agent 的系统提示词各写一套规则，同一个字段三种校验。",
   "source": "第11章",
   "tags": [
    "Agent Teams",
    "铁律",
    "治理"
   ]
  },
  {
   "id": "X-01",
   "layer": "X",
   "title": "三类能力缺口，对应三把钥匙",
   "oneliner": "查不到实时数据用 MCP，动不了系统用 CLI，能力散落各处用 Skill 打包。",
   "mechanism": [
    "缺口一实时信息获取，汇率天气机票每秒在变，训练数据追不上。",
    "缺口二系统操作执行，批量导出、构建脚本、定时同步，Agent 原本调不了。",
    "缺口三能力复用与分发，好能力沉淀不下来，六个 Agent 各做一遍。",
    "对应三把钥匙：MCP 看得见、CLI 做得了、Skill 用得上。",
    "三者互补，组合使用才是工程常态。"
   ],
   "code": [
    "MCP：连接外部数据与服务",
    "CLI：执行系统命令与文件操作",
    "Skill：把方法论打包成可加载文件"
   ],
   "reuse": [
    "遇到 Agent 做不到的事，先归类是看不见、做不了还是用不上。",
    "按缺口选钥匙，别一把钥匙打天下。"
   ],
   "interview": "Agent 的能力缺口分信息、操作、复用三类，分别由 MCP、CLI、Skill 补齐。",
   "pitfall": "让 Agent 硬编一个汇率，它不会说查不了，直接编一个数字。",
   "source": "第12章",
   "tags": [
    "MCP",
    "CLI",
    "Skill"
   ]
  },
  {
   "id": "X-02",
   "layer": "X",
   "title": "MCP 赢在标准，不在功能",
   "oneliner": "直接 HTTP、Function Calling、框架工具、MCP 四种方案，只有 MCP 做到了跨模型跨平台通用。",
   "mechanism": [
    "直接 HTTP 调用简单，但每个 API 一套定制代码。",
    "Function Calling 由模型厂商定义函数格式，跨模型不通用。",
    "LangChain Tools 封装在框架层，换框架就重写。",
    "MCP 是开放标准协议，任何 Client 能连任何 Server。",
    "时间线：2024 年 11 月 Anthropic 发布，2025 年 5 月 Gemini 原生支持，年底 OpenAI、微软、AWS、GitHub 相继跟进。",
    "2025 年 11 月活跃公开 MCP Server 超过一万个，同比增长 407%。"
   ],
   "code": [
    "类比：JDBC 统一数据库连接，MCP 统一 AI 连接外部能力",
    "标准地位：一年内从实验协议变成事实标准",
    "生态数据：10,000+ 公开 Server，+407%"
   ],
   "reuse": [
    "能力要给别人复用时选 MCP，只在自家进程内调用用 Function Calling。",
    "选型时把「跨工具通用」作为独立维度打分。"
   ],
   "interview": "MCP 的价值是标准化，让工具一次实现、多处复用，这一点是 Function Calling 做不到的。",
   "pitfall": "给自家后端加个查询接口也套 MCP Server，多了一层进程通信。",
   "source": "第12章",
   "tags": [
    "MCP",
    "标准",
    "选型"
   ]
  },
  {
   "id": "X-03",
   "layer": "X",
   "title": "MCP 三角色：宿主、连接器、服务端",
   "oneliner": "Host 决定什么时候用，Client 负责怎么连，Server 负责能干什么。",
   "mechanism": [
    "Host 是 AI 应用本身，例如 Qoder、Cursor、ChatGPT Desktop，用户直接交互的窗口。",
    "Client 是连接器，每个 Client 维护与一个 Server 的一对一连接。",
    "Server 是能力提供方，独立进程或远程服务，暴露可调用能力。",
    "类比手机、每个 App 的网络模块、每个 App 的后端服务。",
    "一个 Host 可以同时连多个 Server，各自独立运行互不影响。"
   ],
   "code": [
    "Host：Qoder 识别需求并分派调用",
    "Client：维护 1:1 连接",
    "Server：ExchangeRate / Weather / Attraction 各自一个"
   ],
   "reuse": [
    "设计时先分清谁决定用、谁负责连、谁提供能力。",
    "Server 内部实现对上完全透明，可随时替换。"
   ],
   "interview": "MCP 分宿主、连接器、服务端三角色，宿主决定何时用，连接器管连接，服务端提供能力。",
   "pitfall": "把 Host 和 Server 混在一个进程里写，失去解耦和独立替换的好处。",
   "source": "第12章",
   "tags": [
    "MCP",
    "架构",
    "三角色"
   ]
  },
  {
   "id": "X-04",
   "layer": "X",
   "title": "三类能力：Tools、Resources、Prompts",
   "oneliner": "Tools 是可调用函数，Resources 是可读数据，Prompts 是预置模板，底层走 JSON-RPC 2.0。",
   "mechanism": [
    "Tools 是 AI 可调用的函数，相当于遥控器上的按钮。",
    "Resources 是 AI 可读取的数据源，相当于书架上的资料。",
    "Prompts 是预定义的交互模板，相当于标准化工作流程单。",
    "通信底层用 JSON-RPC 2.0，轻量、无状态、标准化。",
    "启动流程：启动 Server、Host 配置连接、自动发现能力、按需调用。"
   ],
   "code": [
    "Tools：get_exchange_rate(\"USD\",\"CNY\")",
    "Resources：resource://rates/history 返回最近 30 天序列",
    "Prompts：prompt://travel-planner 预设旅行规划对话格式"
   ],
   "reuse": [
    "只读数据用 Resources，有副作用用 Tools，别把查询写成 Tool。",
    "Prompt 模板适合固化复杂对话流程。"
   ],
   "interview": "MCP 暴露三类能力，函数用 Tools、数据用 Resources、流程模板用 Prompts。",
   "pitfall": "所有能力都做成 Tool，只读数据也被当成动作调用。",
   "source": "第12章",
   "tags": [
    "MCP",
    "Tools",
    "协议"
   ]
  },
  {
   "id": "X-05",
   "layer": "X",
   "title": "双向通信与三步能力协商",
   "oneliner": "Server 可以反向请求 Host 的模型补全，握手三步确认双方能力后开始工作。",
   "mechanism": [
    "双向通信：Client 调 Server 的 Tool，Server 也可以向 Client 发 Sampling 请求 LLM 补全。",
    "传统 API 只能单向请求，MCP 允许能力提供方反向借模型。",
    "三步握手：Client 发 initialize 声明能力，Server 回 capabilities，Client 发 initialized 确认。",
    "只暴露对方需要的能力，遵循最小权限原则。",
    "传输层三种模式：stdio 本地进程、HTTP 加 SSE 远程、Streamable HTTP 高并发。"
   ],
   "code": [
    "握手：initialize → capabilities → initialized",
    "传输：stdio / HTTP+SSE / Streamable HTTP",
    "切换远程部署只改传输层，业务代码不动"
   ],
   "reuse": [
    "本地开发用 stdio，云端部署换 HTTP 传输。",
    "只声明用得到的能力，减少攻击面。"
   ],
   "interview": "MCP 支持双向通信和三步能力协商，传输层可在 stdio 与 HTTP 之间切换而不改业务代码。",
   "pitfall": "把 MCP 当成单向调用接口，忽略 Sampling 带来的反向能力。",
   "source": "第12章",
   "tags": [
    "MCP",
    "协议",
    "握手"
   ]
  },
  {
   "id": "X-06",
   "layer": "X",
   "title": "@Tool 一次编码，REST 与 MCP 双通道暴露",
   "oneliner": "Service 方法加 @Tool 注解，既是对外 REST 接口，也是 Agent 可调用的工具。",
   "mechanism": [
    "方法名就是 Agent 看到的工具标识，description 决定何时被调用。",
    "@ToolParam 定义输入参数，Agent 会自动校验输入合法性。",
    "Server 内部可以串联多个外部 API，对 Host 完全透明。",
    "天气缓存 TTL 三十分钟，汇率缓存六小时，按数据变化频率定。",
    "Server 是独立进程，有自己的生命周期和自治权。"
   ],
   "code": [
    "@Tool(description = \"Get current weather for a city.\")",
    "@ToolParam(description = \"City name\") String city",
    "缓存键：service:weather:{city}，TTL 30min",
    "缓存键：service:exchange-rate:{base}，TTL 6h"
   ],
   "reuse": [
    "description 写精准，它是被正确调用的概率。",
    "对外 API 有自己的限流，缓存放在 Server 内部最省事。"
   ],
   "interview": "Spring AI 的 @Tool 让一个方法同时对外提供 REST 和 MCP 两种通道，避免重复实现。",
   "pitfall": "description 写成方法名的直译，Agent 分不清两个相似工具该用哪个。",
   "source": "第12章",
   "tags": [
    "Spring AI",
    "MCP",
    "Tool"
   ]
  },
  {
   "id": "X-07",
   "layer": "X",
   "title": "MCP 连接配置三个字段各管什么",
   "oneliner": "command 是启动命令，args 是参数数组且必须绝对路径，env 注入密钥不进代码。",
   "mechanism": [
    "command 填启动 Server 的命令，npx、node、python 都可以。",
    "args 是启动参数数组，入口文件必须写绝对路径，工作目录不确定。",
    "env 以键值对注入环境变量，API Key 走这里，不硬编码。",
    "代码可以推 Git，密钥不进版本控制。",
    "Host 拿到配置后拼子进程、注入环境变量、走 stdio 通信。"
   ],
   "code": [
    "{\"command\":\"npx\",\"args\":[\"tsx\",\"/abs/path/travel-server.ts\"],\"env\":{\"EXCHANGE_RATE_API_KEY\":\"xxx\"}}",
    "安全实践：密钥全部通过 env 注入",
    "远程部署：只改传输方式，Server 业务代码一行不改"
   ],
   "reuse": [
    "所有 MCP 配置的 args 用绝对路径。",
    "密钥写 env，配置文件可以进仓库。"
   ],
   "interview": "MCP 配置靠 command、args、env 三字段，密钥通过 env 注入避免进版本库。",
   "pitfall": "args 写相对路径，换个工作目录 Server 就启动不了。",
   "source": "第12章",
   "tags": [
    "MCP",
    "配置",
    "安全"
   ]
  },
  {
   "id": "X-08",
   "layer": "X",
   "title": "MCP 是开发时能力，不是运行时中间件",
   "oneliner": "Agent 用它验证接口好不好使，用户请求走的仍是前端到 REST 到外部 API 的三层链路。",
   "mechanism": [
    "开发阶段 Agent 通过 @Tool 调 Service，验证 API 与数据格式。",
    "运行阶段用户查汇率走前端、后端 REST、外部 API，MCP 不在链路里。",
    "前端不直接调外部 API，密钥安全、缓存可控、数据转换统一。",
    "MCP 与 REST 互补，一个是开发时脚手架，一个是运行时骨架。",
    "AI 要调自家业务接口时优先 Function Calling，跨系统复用时才升级成 MCP Server。"
   ],
   "code": [
    "运行链路：前端 → 后端 REST → 外部 API",
    "开发链路：Agent → MCP Server → 外部 API",
    "升级条件：要把能力开放给其他 AI 应用复用时"
   ],
   "reuse": [
    "上线前确认 MCP 没有留在生产请求链路上。",
    "API Key 只存在后端，浏览器永远拿不到。"
   ],
   "interview": "MCP 服务于开发期验证，生产运行时用 REST 三层架构，两者互补不替代。",
   "pitfall": "把 MCP 当成生产中间件，多一跳进程通信还多一处密钥暴露面。",
   "source": "第12章",
   "tags": [
    "MCP",
    "架构",
    "REST"
   ]
  },
  {
   "id": "X-09",
   "layer": "X",
   "title": "CLI 给 Agent 装手，但有五条禁止区",
   "oneliner": "文件操作、进程管理、数据处理、网络请求都能做，代价是一条命令能毁掉整个环境。",
   "mechanism": [
    "CLI 四大能力：文件操作、进程管理、数据处理、网络请求。",
    "适合 AI 的原因：纯文本、可编程、可组合。",
    "禁止区：rm -rf /、sudo、把密钥写进日志、curl 管道执行、chmod 777。",
    "安全策略：检查退出码、限定沙箱目录、破坏前确认、操作可回滚、最小权限。",
    "三条原则：不确定就问、失败就停、能撤就留后路。"
   ],
   "code": [
    "禁止：rm -rf /，递归删除一条命令毁所有",
    "禁止：curl ... | bash，下载即执行",
    "实践：exit code 非零就停下来分析原因"
   ],
   "reuse": [
    "给 Agent 的 CLI 任务写清允许的目录范围。",
    "删除和覆盖操作一律先确认。"
   ],
   "interview": "CLI 是 Agent 的操作系统接口，能力最强风险也最高，必须配禁止区和回滚策略。",
   "pitfall": "给 Agent 无限制的 shell 权限，一次误删覆盖整个工作区。",
   "source": "第12章",
   "tags": [
    "CLI",
    "安全",
    "权限"
   ]
  },
  {
   "id": "X-10",
   "layer": "X",
   "title": "三把钥匙怎么选：先问 MCP，再问 CLI，最后问 Skill",
   "oneliner": "要外部实时数据选 MCP，要系统操作选 CLI，要教方法论选 Skill。",
   "mechanism": [
    "第一问需要获取外部实时数据吗，查汇率、调 API、读网页，是就用 MCP。",
    "第二问需要执行系统级操作吗，跑脚本、操作文件、构建测试，是就用 CLI。",
    "第三问在教 Agent 怎么做吗，方法论、评分标准、审核流程，是就用 Skill。",
    "优先级理由：外部数据依赖最明显，系统操作次之，方法论最隐蔽。",
    "Skill 像底层 buff，不管选了 MCP 还是 CLI，都可以再挂一个 Skill 增强。"
   ],
   "code": [
    "MCP：查实时汇率、读网页",
    "CLI：导出 CSV、构建项目、跑测试",
    "Skill：代码评审标准、TDD 流程"
   ],
   "reuse": [
    "选型时按三问顺序排查，别凭手感。",
    "多数任务需要组合，单用一把钥匙的场景很少。"
   ],
   "interview": "三把钥匙按数据、操作、方法三个维度选，Skill 可以和另外两把叠加使用。",
   "pitfall": "把 MCP 当 CLI 用，让信息管道去执行系统命令。",
   "source": "第12章",
   "tags": [
    "选型",
    "MCP",
    "CLI",
    "Skill"
   ]
  },
  {
   "id": "X-11",
   "layer": "X",
   "title": "看、诊、开方：三把钥匙串成一条指令",
   "oneliner": "MCP 打开浏览器看真实渲染，Skill 按规约逐文件诊断，CLI 调 propose 产出 Change。",
   "mechanism": [
    "第一步用浏览器 MCP 打开首页截图，看到代码描述不出的真实渲染结果。",
    "第二步用体验审查 Skill 的五个维度逐文件比对规约，视觉完成度、四态覆盖、无障碍、响应式、品牌一致性。",
    "第三步用 CLI 调 /opsx:propose，把诊断转成 proposal、design、spec、tasks 四件套。",
    "三个角色缺一不可：缺 MCP 看不到渲染错误，缺 Skill 只能凭感觉，缺 CLI 有报告没法落地。",
    "Agent 自己编排顺序，人只给目标不给步骤。"
   ],
   "code": [
    "诊断输出：2 个 Critical 加 4 个 Warning",
    "Critical 示例：所有 Region 侧边距用 px-6，规约要求 px-8 sm:px-12 lg:px-16",
    "产出：proposal/design/spec/tasks 四件套，接 /opsx:apply 即可执行"
   ],
   "reuse": [
    "体验审查类任务直接套用这条链路。",
    "诊断报告按 Critical 与 Warning 分级，先修 Critical。"
   ],
   "interview": "三把钥匙协同形成看、诊、开方的闭环，Agent 自主编排，人只给目标。",
   "pitfall": "只让 AI 读代码判断页面，代码写对但渲染错的问题永远发现不了。",
   "source": "第12章",
   "tags": [
    "MCP",
    "Skill",
    "协同"
   ]
  },
  {
   "id": "I-01",
   "layer": "I",
   "title": "AI 辅助开发与 AI 原生产品是两回事",
   "oneliner": "前十二章的 AI 服务开发者，本章开始 AI 服务终端用户，技术栈从 IDE 工具换成 Spring AI 与向量库。",
   "mechanism": [
    "AI 辅助开发的使用者是开发者，运行在 IDE，核心价值是提效。",
    "AI 原生产品的使用者是终端用户，运行在生产环境，核心价值是体验升级。",
    "AI Native 的四大优势是意图驱动、个性化、知识整合、持续进化。",
    "意图驱动让用户从点按钮变成说句话。",
    "知识整合靠向量检索和 RAG 实时召回，让 AI 有记忆和知识。",
    "施工顺序自下而上：先选模型，再建知识库，最后做应用。"
   ],
   "code": [
    "三层架构：接入层 Spring AI → 知识层向量库加 RAG → 应用层助手与推荐",
    "信任层贯穿三层：引用溯源、置信度提示、兜底路径、内容审核",
    "流程不变：explore → propose → apply → verify 四步照旧"
   ],
   "reuse": [
    "给产品加 AI 前先分清楚是提效工具还是产品能力。",
    "按接入层、知识层、应用层排施工顺序，别先做界面。"
   ],
   "interview": "AI 原生产品把 AI 放进生产链路服务终端用户，与辅助开发的 AI 工具在服务对象和瓶颈上不同。",
   "pitfall": "把 AI 助手做成开发工具的附属功能，用户根本看不到价值。",
   "source": "第13章",
   "tags": [
    "AI Native",
    "架构",
    "产品"
   ]
  },
  {
   "id": "I-02",
   "layer": "I",
   "title": "Spring AI 把模型切成可替换的后端",
   "oneliner": "业务代码只调 ChatClient，换模型改 base-url、api-key、model 三行配置。",
   "mechanism": [
    "业务代码用 ChatClient.prompt().user(...).call().content()，不出现厂商 SDK。",
    "application.yml 配 base-url、api-key、chat.options.model 三项。",
    "切百炼填 dashscope.aliyuncs.com，切 DeepSeek 填 api.deepseek.com，业务代码零改动。",
    "面向接口编程的思路与 JDBC、JPA 一致。",
    "生产环境还要补异常处理与 Fallback、限流防刷、API Key 安全三件事。"
   ],
   "code": [
    "配置：spring.ai.openai.base-url / api-key / chat.options.model",
    "密钥：yml 用 ${DASHSCOPE_API_KEY}，不硬编码",
    "限流：Redis 加 RateLimitService 控制每分钟调用次数"
   ],
   "reuse": [
    "所有模型调用走后端代理，浏览器永远看不到 API Key。",
    "主模型挂了自动 fallback 到备用模型。"
   ],
   "interview": "Spring AI 用统一 ChatClient 抽象屏蔽模型差异，换模型只改配置，业务代码不动。",
   "pitfall": "前端直接调大模型 API，密钥暴露，账单和安全都失控。",
   "source": "第13章",
   "tags": [
    "Spring AI",
    "模型接入",
    "配置"
   ]
  },
  {
   "id": "I-03",
   "layer": "I",
   "title": "AI 聊天选 SSE，不选 WebSocket",
   "oneliner": "一问一答的场景用单向推送就够，浏览器原生重连、普通 HTTP 穿透防火墙，复杂度低。",
   "mechanism": [
    "传统 HTTP 等三到五秒一次性返回，用户干等，体验差。",
    "流式输出首字在 0.5 秒出现，之后逐字显示，像打字机。",
    "SSE 是单向服务器到客户端，基于 HTTP 的 text/event-stream，浏览器原生支持自动重连。",
    "WebSocket 是双向独立协议，需要自己写重连，可能被企业防火墙拦截。",
    "AI 聊天用户不会在输出过程中插嘴，SSE 足够。"
   ],
   "code": [
    "后端：@GetMapping(produces = MediaType.TEXT_EVENT_STREAM_VALUE) 返回 Flux<String>",
    "关键调用：chatClient.prompt().user(message).stream().content()",
    "上下文：.advisors(new MessageChatMemoryAdvisor(chatMemory))",
    "前端：fetch 拿 response.body.getReader() 逐 chunk 追加"
   ],
   "reuse": [
    "通知推送和行情展示同样适合 SSE。",
    "聊天室和协作编辑才需要 WebSocket。"
   ],
   "interview": "AI 聊天用 SSE 因为它是单向推送且基于 HTTP，自动重连和防火墙穿透都省事。",
   "pitfall": "为了流式输出上 WebSocket，多写一套重连和心跳，收益为零。",
   "source": "第13章",
   "tags": [
    "SSE",
    "流式",
    "Spring AI"
   ]
  },
  {
   "id": "I-04",
   "layer": "I",
   "title": "RAG 是先搜后答，把幻觉压下来",
   "oneliner": "用户提问后先检索知识库，再把结果拼进 Prompt 让模型基于真实数据回答，并附引用来源。",
   "mechanism": [
    "不用 RAG 时模型凭记忆回答，知识截止、会幻觉、看不到私有数据。",
    "RAG 四步：检索、增强、生成、溯源。",
    "优势五条：消除幻觉、实时信息、来源可追溯、私有数据接入、成本比微调低约一百倍。",
    "业界基准：LLM 直答正确率 34%，基础 RAG 44%，先进 RAG 63%。",
    "不用重训模型，把数据灌进向量库数小时就能上线。"
   ],
   "code": [
    "离线五步：文档切片 → Embedding → 存向量库",
    "在线两步：问题向量化检索 Top-K → 结果注入 Prompt 生成",
    "切片经验值 500 到 1000 字，Top-K 取 5"
   ],
   "reuse": [
    "私有知识问答先上 RAG，别一想到定制就微调。",
    "Prompt 里强约束「只基于资料回答，无内容请说不知道」。"
   ],
   "interview": "RAG 通过先检索再生成让回答基于真实数据，能溯源，成本远低于微调。",
   "pitfall": "检索结果不注入 Prompt，或者注入了但没要求引用，幻觉管控形同虚设。",
   "source": "第13章",
   "tags": [
    "RAG",
    "检索",
    "幻觉"
   ]
  },
  {
   "id": "I-05",
   "layer": "I",
   "title": "向量库选型先跑通再优化",
   "oneliner": "原型阶段用 Chroma 轻量嵌入式，数据量到百万级再考虑 Milvus 或 Qdrant。",
   "mechanism": [
    "Embedding 把文本映射成语义指纹，意思相近的文本向量距离近。",
    "推荐通义千问 text-embedding-v3 或 BGE，中文场景表现好。",
    "Chroma 安装只需 pip install，门槛极低，适合原型到中等规模。",
    "Milvus 是分布式集群，适合百万级以上。",
    "Pinecone 是云托管零运维，Qdrant 用 Docker 部署。",
    "原则是数据量没到就别提前上分布式。"
   ],
   "code": [
    "选型：Chroma + text-embedding-v3",
    "三种向量维度示例：北京旅游与首都景点距离近，Python 编程距离远",
    "代码结构：配置层 RagConfig、知识层 KnowledgeBuilder/Search/Scheduler、集成层 AiChatService"
   ],
   "reuse": [
    "先做单机原型验证检索质量，再评估分布式。",
    "长文档用 TokenTextSplitter 切片，分批写入防 API 限流。"
   ],
   "interview": "向量库选型看数据规模，原型用 Chroma，百万级再上 Milvus 或 Qdrant。",
   "pitfall": "一上来搭集群，检索质量还没验证，运维成本先压上来。",
   "source": "第13章",
   "tags": [
    "向量库",
    "Embedding",
    "选型"
   ]
  },
  {
   "id": "I-06",
   "layer": "I",
   "title": "RAG 三个旋钮：切片大小、Top-K、Prompt 模板",
   "oneliner": "切片五百到一千字，Top-K 取五，Prompt 强约束基于资料回答并给出引用。",
   "mechanism": [
    "切片太小丢上下文，太大检索不准，经验值五百到一千字。",
    "Top-K 等于一容易漏信息，等于二十噪声多，经验值五。",
    "Prompt 模板要写三句话：基于资料回答、无内容说不知道、给出引用来源。",
    "进阶路线：Naive RAG 加混合检索与重排，再演进到 GraphRAG 与 Agentic RAG。",
    "本项目当前是 Naive RAG，下一步优先叠加混合检索加重排，性价比最高。"
   ],
   "code": [
    "旋钮一：chunk 大小 500 到 1000 字",
    "旋钮二：Top-K = 5",
    "旋钮三：SystemMessage 加引用约束",
    "降级：Chroma 异常时退回普通聊天，不让整个助手崩溃"
   ],
   "reuse": [
    "调 RAG 效果按这三个旋钮顺序调，别一次全改。",
    "每次调完跑同一组问题对比答案。"
   ],
   "interview": "RAG 调优先调切片和 Top-K，再用 Prompt 约束引用，进阶加混合检索和重排。",
   "pitfall": "只调模型不调检索，检索结果不对，换什么模型都答不准。",
   "source": "第13章",
   "tags": [
    "RAG",
    "调优",
    "检索"
   ]
  },
  {
   "id": "I-07",
   "layer": "I",
   "title": "Function Calling 调自家业务，MCP 接外部系统",
   "oneliner": "查景点查帖子这类应用内函数用 Spring AI 注册 @Bean 就够，开放给别人复用再升级 MCP。",
   "mechanism": [
    "Function Calling 是模型内置能力，函数注册在应用进程内，紧耦合。",
    "MCP 是开放标准协议，Client 与 Server 独立进程，松耦合。",
    "跨平台能力上 MCP 通用，Function Calling 依赖具体框架。",
    "本项目要调的是自家后端的查景点和查帖子，用 Function Calling 成本最低。",
    "未来要把查景点开放给其他 AI 应用，再升级为 MCP Server。"
   ],
   "code": [
    "Function Calling：Spring AI @Bean 注册函数",
    "MCP：独立 Server 进程加 JSON-RPC 连接",
    "类比：Function Calling 是内置模块，MCP 是 USB 标准"
   ],
   "reuse": [
    "先在应用内用 Function Calling，有跨系统复用需求再抽 MCP。",
    "函数 description 仍决定调用准确率。"
   ],
   "interview": "Function Calling 适合应用内集成，MCP 适合跨系统复用，两者是同一思路的不同层次。",
   "pitfall": "所有内部函数都包成 MCP Server，多一层进程通信，调试也变复杂。",
   "source": "第13章",
   "tags": [
    "Function Calling",
    "MCP",
    "选型"
   ]
  },
  {
   "id": "I-08",
   "layer": "I",
   "title": "语义搜索解决关键词搜索的三个致命缺陷",
   "oneliner": "「适合冬天去的暖和地方」关键词搜不到，向量检索能按意思匹配。",
   "mechanism": [
    "关键词搜索用 LIKE 匹配字面，字面没有就零结果。",
    "「便宜又好吃的北京小吃」只能匹配北京，形容词被忽略。",
    "「第一次来中国怎么玩」平台有大量攻略却搜不到。",
    "语义搜索把问题和文档都向量化，在向量空间里找意思最近的内容。",
    "类比关键词管理员翻目录找字，语义管理员理解意思。"
   ],
   "code": [
    "关键词缺陷示例：WHERE content LIKE '%暖和%'",
    "语义方案：问题 Embedding → 向量检索 → Top-K 结果",
    "同 Embedding 模型索引和查询，避免向量空间不一致"
   ],
   "reuse": [
    "用户会用自然语言描述需求时优先上语义搜索。",
    "精确匹配场景如订单号查询继续用关键词。"
   ],
   "interview": "语义搜索用向量相似度匹配意思，解决关键词搜索对同义表达和意图描述无效的问题。",
   "pitfall": "索引用一个 Embedding 模型，查询用另一个，向量空间不一致导致检索质量崩塌。",
   "source": "第13章",
   "tags": [
    "语义搜索",
    "Embedding",
    "检索"
   ]
  },
  {
   "id": "I-09",
   "layer": "I",
   "title": "信息有保鲜期，按更新频率选方案",
   "oneliner": "汇率按小时用 MCP 实时查，门票按月用 LLM 驱动采集，景点简介按年才更新一次。",
   "mechanism": [
    "五档保鲜期：实时数据几小时、高频变化一到两周、中频一到三个月、低频六到十二个月、几乎不变数年。",
    "错误的自信比诚实的无知更危险，AI 用旧数据回答会直接损害信任。",
    "自我进化指知识层持续更新，不是重新训练模型。",
    "模型层更新成本百万美元级，知识层更新只要 API 加存储。",
    "五步链路：数据采集、数据清洗、结构化提取、向量化入库、效果验证。"
   ],
   "code": [
    "实时数据：MCP 实时查询",
    "高/中/低频：LLM 驱动采集加增量入库",
    "两个坑：脏数据入库比没数据更糟，insert 而非 upsert 会造成新旧数据并存"
   ],
   "reuse": [
    "给每类数据标保鲜期，再定更新机制。",
    "入库用 upsert 并记录 updatedAt，方便回滚。"
   ],
   "interview": "知识保鲜按更新频率分层，实时走 MCP，中低频走采集加增量入库，避免一刀切。",
   "pitfall": "所有数据都定期全量重建知识库，成本高还容易引入脏数据。",
   "source": "第14章",
   "tags": [
    "知识保鲜",
    "RAG",
    "采集"
   ]
  },
  {
   "id": "I-10",
   "layer": "I",
   "title": "传统爬虫输在选择器，LLM 采集赢在语义",
   "oneliner": "网站一改版选择器全废，LLM 读 Markdown 抽字段不依赖 class 名。",
   "mechanism": [
    "传统爬虫写死 CSS 选择器，class 一改名脚本报废。",
    "动态渲染的页面静态 HTML 是空壳，requests 拿不到数据。",
    "反爬升级后出现 403、IP 封禁、指纹检测。",
    "LLM 驱动采集三层：Crawl4AI 把 HTML 转 Markdown，LLM 把 Markdown 抽成 JSON，浏览器自动化处理登录翻页。",
    "长期成本对比：传统爬虫初始便宜但每月每站要花两三天维护，LLM 采集初始贵但 Token 持续降价。"
   ],
   "code": [
    "单页 Markdown 约 3000 到 5000 Token，单次提取总成本约 5000 到 8000 Token",
    "按通义千问-Max 价格算，单次约 0.1 到 0.2 元，20 个景点约 2 到 4 元",
    "选型树：有 API 用 API，静态页用 Crawl4AI，需登录用 Browser Use"
   ],
   "reuse": [
    "能用公开 API 的优先用 API，别自己爬。",
    "采集 Prompt 要求输出 JSON，方便直接入库。"
   ],
   "interview": "LLM 采集抗改版、懂语义，长期维护成本低于写死选择器的传统爬虫。",
   "pitfall": "爬公开个人信息或高频请求，踩法律红线和 DDoS 风险。",
   "source": "第14章",
   "tags": [
    "爬虫",
    "采集",
    "LLM"
   ]
  },
  {
   "id": "I-11",
   "layer": "I",
   "title": "浏览器自动化：Snapshot 模式优先，截图兜底",
   "oneliner": "Accessibility Snapshot 是结构化 DOM，Token 约为截图的十分之一，遇到验证码再切视觉模式。",
   "mechanism": [
    "Browser Use 四层：LLM 大脑、Agent 协调者、Playwright 手眼、真实浏览器。",
    "Agent Loop 四步：观察截图快照、思考差距、行动点击输入、验证再次快照。",
    "Snapshot 模式快且省 Token，作为首选。",
    "Vision 模式把截图给模型看，适合验证码和复杂布局。",
    "稳定性三坑：页面加载慢要 wait_for，弹窗要先关闭，Token 高就切 Snapshot。"
   ],
   "code": [
    "工具：navigate_page / click / fill / take_snapshot / take_screenshot / evaluate_script",
    "配置：{\"mcpServers\":{\"playwright\":{\"command\":\"npx\",\"args\":[\"@playwright/mcp\"]}}}",
    "原则：任务具体、给容错空间、结果要求结构化"
   ],
   "reuse": [
    "数据藏在登录和交互后面时，用浏览器自动化。",
    "任务描述写清提取前几个结果，别让 Agent 漫无目的浏览。"
   ],
   "interview": "浏览器自动化适合需交互的数据采集，Snapshot 模式省 Token，Vision 模式处理视觉场景。",
   "pitfall": "每次都用截图，Token 消耗高且模型看不清小字。",
   "source": "第14章",
   "tags": [
    "浏览器自动化",
    "采集",
    "Playwright"
   ]
  },
  {
   "id": "I-12",
   "layer": "I",
   "title": "采集合规三条红线",
   "oneliner": "尊重 robots.txt、不采集个人信息、控制请求频率，三条踩任何一条都可能出事。",
   "mechanism": [
    "采集前先读 robots.txt，检查允许与禁止路径。",
    "个人信息受法律保护，只采集景点公开信息。",
    "高频请求等同 DDoS 风险，间隔两到五秒并加限流。",
    "案例对照：LinkedIn 诉 hiQ 公开数据不违反联邦法，旅游平台案系统性爬商业数据判赔五百万。",
    "Clearview AI 爬生物信息在多国被罚。",
    "本项目安全的原因：公开信息、无个人信息、小规模低频率、用于产品不转卖。"
   ],
   "code": [
    "请求间隔：2 到 5 秒",
    "采集范围：景点公开信息，20 个景点",
    "禁止项：手机号、邮箱、人脸等个人信息"
   ],
   "reuse": [
    "采集前先做合规检查，再写代码。",
    "记录数据来源和采集时间，方便追溯。"
   ],
   "interview": "数据采集要守 robots、隐私和频率三条红线，合规风险不比技术难度低。",
   "pitfall": "只盯技术上能不能爬到，忽略数据用途和频率带来的法律风险。",
   "source": "第14章",
   "tags": [
    "合规",
    "采集",
    "安全"
   ]
  },
  {
   "id": "D-01",
   "layer": "D",
   "title": "功能齐全只说明能跑，质量过关才是经得起改",
   "oneliner": "七个核心 Service 零测试、密钥明文、文档漂移、规则强 CI 弱，四个隐患都藏在能跑的外表下。",
   "mechanism": [
    "隐患一核心 Service 无测试，AuthService、PostService、JwtService 等七个类零覆盖。",
    "隐患二硬编码密钥，application.yml 明文 JWT secret，MySQL 密码默认 123456。",
    "隐患三文档漂移，规约写 PostgreSQL，代码跑 MySQL。",
    "隐患四规则强 CI 弱，七条 always_on 规则但没有 workflow、没有 hook。",
    "增量期比做没做出来，稳定期比经不经得起改。"
   ],
   "code": [
    "体检入口：/opsx:explore 扫描 service 层、配置、rules 与代码现状",
    "四个维度：代码质量、测试覆盖、性能安全、工程护栏",
    "优化类需求也走 SDD，explore 诊断 → propose 排计划 → apply 逐条 TDD"
   ],
   "reuse": [
    "功能堆完后专门安排一次体检，别边做边以为质量自然会有。",
    "优化类 Prompt 里写「只做诊断，不要写任何代码」。"
   ],
   "interview": "稳定期的核心是把能跑的项目变成经得起迭代的项目，先体检再定优化顺序。",
   "pitfall": "优化时随手改命名顺手抽层，一下午改二十个文件，测试没补几个还引入 bug。",
   "source": "第15章",
   "tags": [
    "迭代优化",
    "质量",
    "体检"
   ]
  },
  {
   "id": "D-02",
   "layer": "D",
   "title": "spec-reviewer 双向对账：查漏加抓超纲",
   "oneliner": "正向看 Spec 每条有没有实现，反向看代码每处有没有 Spec 依据，工具只有只读三件套。",
   "mechanism": [
    "正向对账从 Spec 到代码，逐条找实现，找不到标为未覆盖。",
    "反向对账从代码到 Spec，冒出没要求的功能就是超纲。",
    "超纲实现没评审、没验收、没测试，是代码库腐烂的主要来源。",
    "spec-reviewer 的 tools 只有 Read、Grep、Glob，交出诊断书不动代码。",
    "输出覆盖率表与按严重度分级的 Action Items。"
   ],
   "code": [
    "工具授权：Read, Grep, Glob",
    "输出三态：✅ 已覆盖 / ❌ 未覆盖 / ⚠️ 超纲",
    "严重度：Critical 必先修 / Major 下批次前修 / Minor archive 前统一"
   ],
   "reuse": [
    "每个 change 完成后跑一次双向对账，别等上线后补。",
    "Critical 项由人亲眼过一遍再签字。"
   ],
   "interview": "双向对账同时查遗漏和超纲，只读 Agent 输出诊断，修改决定权在人。",
   "pitfall": "只做正向查漏，代码里多出来的功能长期没人发现。",
   "source": "第15章",
   "tags": [
    "Review",
    "对账",
    "质量"
   ]
  },
  {
   "id": "D-03",
   "layer": "D",
   "title": "特征测试三步：读懂行为、跑绿、故意改坏",
   "oneliner": "给存量代码补测试要锁定它现在实际怎么做，没红过的测试不算数。",
   "mechanism": [
    "第一步用 explore 让 AI 读源码，讲清 token 怎么生成、过期怎么算、黑名单怎么拦。",
    "第二步基于理解生成测试并跑绿，测的是当前行为而不是想象中的行为。",
    "第三步故意把过期时间从 2 小时改成 20 小时重跑，断言变红才证明测试真在守。",
    "验证完改回原值，保留这份测试作为回归保护。",
    "对着实现直接生成测试容易复述实现，甚至把 bug 一起锁进去。"
   ],
   "code": [
    "工具：JUnit 5 + Mockito",
    "断言示例：assertThat(minutes).isBetween(115L, 120L)",
    "改坏验证：expected between 115 and 120 but was 1200，说明测试有效"
   ],
   "reuse": [
    "新增测试后做一次改坏验证，确认它能挡住回归。",
    "断言写窗口而不是精确值，避开时间抖动。"
   ],
   "interview": "存量代码补测试要先理解行为再生成测试，并用故意改坏验证测试的保护力。",
   "pitfall": "AI 按实现代码逐行翻译成断言，实现里的 bug 被测试固化下来。",
   "source": "第15章",
   "tags": [
    "测试",
    "特征测试",
    "TDD"
   ]
  },
  {
   "id": "D-04",
   "layer": "D",
   "title": "三层测试体系，塌陷的底座是 Service 单测",
   "oneliner": "Controller 与 Repository 测得很全，真正承载业务规则的 Service 层一个测试都没有。",
   "mechanism": [
    "单元测试覆盖单个 Service 逻辑，依赖全 mock，用 JUnit 5 加 Mockito。",
    "集成测试覆盖真实持久层与 HTTP 层，用 @DataJpaTest 加 H2 和 @WebMvcTest。",
    "端到端测试覆盖用户视角完整链路，用 Playwright。",
    "原则是能用单元测试覆盖的逻辑不放进集成测试。",
    "本案七个零测试 Service 包括 AuthService、JwtService、TokenBlacklistService、PostService、CommentService、VoteService、BookmarkService。"
   ],
   "code": [
    "补测优先级：认证相关 > 内容写操作 > 互动类",
    "测试位置：backend/src/test/java/.../service/",
    "跑法：mvn -f backend/pom.xml test"
   ],
   "reuse": [
    "新模块先写 Service 单测，再写 Controller 测试。",
    "按优先级分批补，别一次铺七个类。"
   ],
   "interview": "测试金字塔的底座应该是 Service 单元测试，只测外围会让核心业务逻辑裸奔。",
   "pitfall": "拿测试类数量当质量指标，数量不少但关键逻辑全没覆盖。",
   "source": "第15章",
   "tags": [
    "测试",
    "金字塔",
    "Service"
   ]
  },
  {
   "id": "D-05",
   "layer": "D",
   "title": "安全审计四个后端靶子加两个前端命门",
   "oneliner": "后端查硬编码密钥、弱默认密码、SQL 注入、越权，前端查富文本 XSS 与 Token 存储。",
   "mechanism": [
    "硬编码 JWT secret 要挪到环境变量或密钥管理服务。",
    "MySQL 密码的默认 123456 要去掉，缺失时直接启动失败。",
    "JPA 参数化天然防注入，但要查有没有手写 JPQL 拼用户输入。",
    "越权与 IDOR 要查改帖删帖是否校验当前用户等于资源 owner。",
    "前端 react-markdown 默认不渲染原始 HTML，加了 rehype-raw 就必须配 rehype-sanitize 白名单。",
    "refresh_token 放 Cookie 要配 HttpOnly、Secure、SameSite，防 XSS 与 CSRF。"
   ],
   "code": [
    "配置：${JWT_SECRET} 与 ${MYSQL_PASSWORD}，无默认值",
    "校验：WHERE id = ? AND ownerId = currentUser",
    "Cookie：HttpOnly + Secure + SameSite=Lax"
   ],
   "reuse": [
    "上线前按这六项过一遍，别靠运气。",
    "AI 给的漏洞清单要人判真伪、定优先级，它是体检医生不是主刀。"
   ],
   "interview": "安全审计覆盖密钥管理、注入、越权和前端渲染与 Token 存储，AI 扫描后由人定优先级。",
   "pitfall": "只看后端不查前端，富文本 XSS 从渲染口进来。",
   "source": "第15章",
   "tags": [
    "安全",
    "审计",
    "XSS"
   ]
  },
  {
   "id": "D-06",
   "layer": "D",
   "title": "容器间不能写 localhost",
   "oneliner": "Docker Compose 里每个容器是独立网络身份，前端调后端要写服务名，不是 127.0.0.1。",
   "mechanism": [
    "localhost 指向容器自己，前端容器里写 localhost:8080 找不到后端。",
    "Compose 里用服务名做主机名，DNS 由 Docker 网络解析。",
    "Nginx 是唯一公网入口，负责 HTTPS 终止和路径分流。",
    "SSR 前端必须保留 Node 容器，不能当纯静态文件部署。",
    "数据库放在 VPC 内网，只对 ECS 私网 IP 开放白名单。"
   ],
   "code": [
    "分流规则：/ 到 Next.js:3000，/api 到 Spring Boot:8080",
    "后端配置：数据库地址用 RDS 内网地址",
    "容器网络：Compose service 名即主机名"
   ],
   "reuse": [
    "本地和线上用不同环境变量，别把 localhost 写死在代码里。",
    "上线前用 curl 从容器内部验证服务名可达。"
   ],
   "interview": "容器间通信用 Compose 服务名而非 localhost，因为 localhost 在容器里指向自己。",
   "pitfall": "本地联调通过一上线就 502，代码里写死了 localhost:8080。",
   "source": "第16章",
   "tags": [
    "Docker",
    "部署",
    "网络"
   ]
  },
  {
   "id": "D-07",
   "layer": "D",
   "title": "上线的三样东西有先后",
   "oneliner": "先买 ECS 拿公网 IP，域名 A 记录才有 IP 可绑，最后买 RDS 配白名单。",
   "mechanism": [
    "ECS 是地皮，一开通就有公网 IP，代码跑在上面。",
    "域名是门牌号，A 记录把域名指向 ECS 的公网 IP。",
    "RDS 是中央仓库，数据独立托管，自动备份。",
    "地域选海外节点可免 ICP 备案且延迟低，目标用户在境外时尤其重要。",
    "判断走不走 opsx：能 git add 的配置才走，买机器和配 DNS 是运维动作。"
   ],
   "code": [
    "实例：2 核 4G，Ubuntu 24.04 LTS，5Mbps 带宽",
    "内存账：前端 200 到 400MB，JVM 500 到 700MB，Redis 50 到 100MB，Nginx 20 到 50MB",
    "白名单：只放行 ECS 私网 IP 访问 RDS 3306"
   ],
   "reuse": [
    "先算内存再选规格，JVM 是内存大户。",
    "新机第一件事做 SSH 加固，再挂域名。"
   ],
   "interview": "上线顺序是服务器、域名解析、数据库，域名 A 记录依赖公网 IP，所以顺序不能反。",
   "pitfall": "先买域名却没 IP 可绑，或者开了 8080 与 6379 的公网端口。",
   "source": "第16章",
   "tags": [
    "部署",
    "ECS",
    "DNS"
   ]
  },
  {
   "id": "D-08",
   "layer": "D",
   "title": "新机安全加固：先确认密钥能登录再禁密码",
   "oneliner": "顺序反了会把自己锁在门外，ufw 只开 22、80、443，数据库和 Redis 端口绝不对外。",
   "mechanism": [
    "第一步配 SSH 密钥登录并验证能登录。",
    "第二步确认无误后禁用密码登录和 root 登录。",
    "第三步 ufw 只开放 22、80、443 三个端口。",
    "第四步装 fail2ban 挡暴力破解。",
    "6379 和 8080 绝不对公网开放，只走内网或反向代理。"
   ],
   "code": [
    "防火墙：ufw allow 22/tcp、80/tcp、443/tcp",
    "SSH：PasswordAuthentication no、PermitRootLogin no",
    "端口红线：6379 与 8080 不对外"
   ],
   "reuse": [
    "每次加固留一个已登录的会话作退路。",
    "新机上线前跑一遍端口扫描确认只开了三扇门。"
   ],
   "interview": "新机加固顺序是先验证密钥登录再禁用密码，防火墙只开必要端口。",
   "pitfall": "一上来就禁密码，密钥没配好，服务器再也无法登录。",
   "source": "第16章",
   "tags": [
    "安全",
    "部署",
    "SSH"
   ]
  },
  {
   "id": "D-09",
   "layer": "D",
   "title": "简历用方法加量化加关键词改写",
   "oneliner": "把「参与开发 AI 助手」改成「基于 RAG 实现问答，响应从 3 秒降到 1 秒」。",
   "mechanism": [
    "公式是用什么方法、把什么指标从 A 提到 B。",
    "没有业务数据时用真实可测的技术指标：覆盖率、镜像体积、响应时间、构建时长。",
    "技术栈要覆盖 JD 关键词，RAG、MCP、Playwright、Docker 都要露出来。",
    "不写讲不清的东西，没做过线上监控就别写可观测体系。",
    "包装是把真实经历翻译成岗位语言，编造是给自己埋雷。"
   ],
   "code": [
    "改写例一：RAG 问答，冷启动响应 3 秒到 1 秒",
    "改写例二：AI Code Review 加自动测试，覆盖率 40% 到 85%",
    "改写例三：Docker 多阶段构建，镜像 500MB 到 200MB"
   ],
   "reuse": [
    "每条简历经历写完后自问：面试官追问数据怎么测的，我答得上来吗。",
    "从项目里真实跑出指标，不编业务数字。"
   ],
   "interview": "简历表达靠方法、量化结果和技术关键词三件事，数字必须经得起追问。",
   "pitfall": "写 DAU 十万，面试官问一句怎么统计的就露馅。",
   "source": "第17章",
   "tags": [
    "简历",
    "面试",
    "量化"
   ]
  },
  {
   "id": "D-10",
   "layer": "D",
   "title": "90 秒项目介绍四层：是什么、技术栈、方法论、贡献",
   "oneliner": "功能清单谁都会背，能区分候选人的是方法、取舍和独立贡献。",
   "mechanism": [
    "第一层一句话说清项目做了什么、解决谁的问题。",
    "第二层报技术栈，前端 Next.js 与 React，后端 Spring AI，数据 MySQL 与 Redis。",
    "第三层说方法论，用 SDD+Harness 管理 AI 全栈开发，Spec 定边界、AI 实现、Review 与测试保质量。",
    "第四层点明自己重点负责哪几块。",
    "准备三类追问：技术考基础、工程考方法、反思考系统视野。",
    "反思题答「我觉得没什么问题」最差，能看见边界才加分。"
   ],
   "code": [
    "反思答法：核心功能已上线，但按生产要求还需补监控告警、灰度、DB migration、AI 评测集",
    "五个 STAR 故事：RAG、工具调用、自动化测试、安全修复、云端部署",
    "每个故事准备「重做一次会怎么改」"
   ],
   "reuse": [
    "对着镜子把核心功能各讲三分钟，卡壳的地方就是没吃透的地方。",
    "每个 STAR 故事写一份文字稿，控制在一分钟内。"
   ],
   "interview": "项目介绍按是什么、技术栈、方法论、个人贡献四层讲，重点放在方法论和取舍。",
   "pitfall": "背功能列表，面试官追问为什么这么设计就答不上来。",
   "source": "第17章",
   "tags": [
    "面试",
    "STAR",
    "项目表达"
   ]
  },
  {
   "id": "D-11",
   "layer": "D",
   "title": "定位成 AI 应用工程，别硬包装算法",
   "oneliner": "没有论文和训练经验就避开算法岗，把大模型、RAG、工具调用和全栈系统结合的能力讲透。",
   "mechanism": [
    "自我定位话术：我不是算法训练方向，定位是 AI 全栈与 Agent 应用开发。",
    "优势是能把大模型、RAG、工具调用和传统全栈系统结合，并用 SDD+Harness 保证交付质量。",
    "定位准能避开被当算法岗问穿的坑。",
    "企业要的是复合工程师，同时理解模型能力、业务流程和工程边界。",
    "三类人都要回答同样三件事：用项目证明能干活、用方法证明有工程能力、用上线证明真做完。"
   ],
   "code": [
    "在校生：用作品集替代实习经历，课程项目加个人项目加开源 PR",
    "校招生：JD 当考纲，简历过 ATS，项目面讲独立贡献",
    "在职者：把旧经验翻译成 AI 语境，做 30-60-90 天计划"
   ],
   "reuse": [
    "按自己的起点选打法，别照搬别人的简历。",
    "面试前先确定定位话术，整场回答围绕它展开。"
   ],
   "interview": "校招生走 AI 应用工程方向更稳，有完整落地项目，没有论文短板。",
   "pitfall": "把自己包装成算法专家，被追问训练细节时答非所问。",
   "source": "第17章",
   "tags": [
    "面试",
    "定位",
    "求职"
   ]
  },
  {
   "id": "D-12",
   "layer": "D",
   "title": "SDD+Harness 讲成护城河，但别说满",
   "oneliner": "它解决的不是能不能生成，而是生成后能不能维护、能不能验收，不能消灭 bug。",
   "mechanism": [
    "普通 Vibe Coding 边聊边写，快但容易漂。",
    "SDD+Harness 先写唯一真相源，AI 生成围绕 Spec 走。",
    "Spec 到代码正向 Review 找漏，代码到 Spec 反向 Review 抓超纲。",
    "测试把核心路径锁住，让回归能被发现。",
    "成熟表达是：SDD+Harness 不能消灭 bug，但能把 bug 暴露得更早，把返工控制在更小范围。"
   ],
   "code": [
    "答题结构：先讲区别、再讲机制、最后留分寸",
    "关键词：唯一真相源、双向对账、质量门禁、可追溯",
    "分寸话术：把问题暴露得更早，不是彻底消除"
   ],
   "reuse": [
    "被问「这和普通 AI 编程有什么区别」时直接套这段。",
    "讲方法不堆工具名，避免变成工具介绍。"
   ],
   "interview": "SDD+Harness 的价值在可控与可验收，早暴露问题而不是承诺零缺陷。",
   "pitfall": "说「用了 SDD 就不会出 bug」，一句话失去全部可信度。",
   "source": "第17章",
   "tags": [
    "面试",
    "方法论",
    "表达"
   ]
  },
  {
   "id": "D-13",
   "layer": "D",
   "title": "课程四样资产：项目、方法、习惯、方向",
   "oneliner": "带走的是一个能讲的全栈项目、一套可迁移的方法、一组协作习惯和几个深挖方向。",
   "mechanism": [
    "一个完整项目覆盖前后端、数据库、AI 能力、测试与部署，可继续改也可写进简历。",
    "一套 SDD+Harness 方法可迁移到电商、教育、金融、企业内部工具。",
    "一组协作习惯是探索、提案、执行、归档的循环。",
    "一组深挖方向包括 AI 应用、工程质量、职业发展。",
    "工具会变，闭环不会过时，这是课程设计的核心。"
   ],
   "code": [
    "深挖方向：RAG / Agent / MCP / 评测",
    "深挖方向：测试 / CI / 安全 / 可观测",
    "深挖方向：作品集 / 简历 / 面试表达"
   ],
   "reuse": [
    "结课后选一个深挖方向继续做，别同时铺三条。",
    "把项目当长期资产维护，而不是结课就放着。"
   ],
   "interview": "课程交付的是工程闭环能力，工具更新不影响方法论的适用性。",
   "pitfall": "把课程当工具教程，工具一换就觉得白学。",
   "source": "第18章",
   "tags": [
    "总结",
    "职业发展",
    "方法"
   ]
  },
  {
   "id": "D-14",
   "layer": "D",
   "title": "从 Vibe 到规范交付，三个词概括整门课",
   "oneliner": "Vibe Coding 给速度，SDD 给锚点，Harness 给护栏，合起来把 AI 变成可管理的生产力。",
   "mechanism": [
    "认知先行：工具越强，认知不清时项目越容易失控。",
    "Vibe Coding 快而灵活，问题是需求飘、代码超纲、测试缺失。",
    "SDD 解决需求和实现之间没有锚点，Spec 既是边界也是测试种子和 Review 依据。",
    "Harness 把规则、目录约定、角色、MCP、CLI、测试和归档装进可执行流程。",
    "AI 全栈开发不是少了工程流程，而是更需要工程流程。"
   ],
   "code": [
    "成长路线：认知 → 工具 → 需求 → 初始化 → 功能 → Agent → 进化 → 加固 → 部署 → 职业",
    "结论：AI 写得越快，越要守住边界与验收"
   ],
   "reuse": [
    "向别人介绍这套方法时按三个词讲，最容易被记住。",
    "每次想跳过流程时回想：AI 写得越快，边界越重要。"
   ],
   "interview": "课程主线是从随性生成走向规范交付，速度、锚点和护栏三者缺一不可。",
   "pitfall": "只记住工具和命令，换一套工具就没法复述方法。",
   "source": "第18章",
   "tags": [
    "总结",
    "方法论",
    "认知"
   ]
  }
 ]
};
