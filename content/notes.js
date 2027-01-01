// 由 build_notes.py 從 notes_md/*.md 生成,勿手改。
const NOTES = [
  {
    "date": "2027-01-02",
    "title": "FaithfulRAG — 事實層衝突建模取代暴力壓制，達成忠實 RAG 生成",
    "title_en": "FaithfulRAG — Fact-Level Conflict Modeling for Context-Faithful RAG",
    "source": "Zhang et al. 2025 · preprint · non-CC",
    "img": "2027-01-02_faithfulrag-fact-level-conflict.png",
    "tag": "RAG"
  },
  {
    "date": "2027-01-01",
    "title": "LLM「不信任」脈絡時忠實度幾乎不變——反事實輸入只降 −0.05",
    "title_en": "Do LLMs Make More Mistakes If They Do Not Believe the Input Data?",
    "source": "Kochelka et al. 2026 · preprint · non-CC",
    "img": "2027-01-01_llm-belief-faithfulness-conflict.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-31",
    "title": "KPI — 以因果路徑取代相關性，精準 SAE 轉向解決知識衝突",
    "title_en": "Key Path Identification for Resolving Knowledge Conflicts via SAE-based Steering",
    "source": "Zhang et al. 2026 · preprint · non-CC",
    "img": "2026-12-31_sae-kpi-knowledge-conflict.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-30",
    "title": "TRACE — 辯論軌跡微調讓 RAG 在知識衝突中選對知識源",
    "title_en": "TRACE Fine-Tuning for Robust RAG under Knowledge Conflicts",
    "source": "Huang et al. 2026 · preprint · non-CC",
    "img": "2026-12-30_trace-rag-knowledge-conflict.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-29",
    "title": "MINE — 靠相關性最大化防堵 RAG 間接注入攻擊",
    "title_en": "MINE — Training-Free Defense against Indirect Prompt Injection via Mutual Information and Embedding Variance",
    "source": "Phan, Pham, Nguyen 2026 · preprint · non-CC",
    "img": "2026-12-29_mine-rag-prompt-injection-defense.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-28",
    "title": "ReCon — Type-Aware RLVR 解 RAG 混合知識衝突失衡",
    "title_en": "ReCon — Balanced Learning under Inter-Context and Context-Memory Conflicts",
    "source": "Ma, Song et al. 2026 · arXiv:2611.35803 · preprint, non-CC",
    "img": "2026-12-28_recon-rag-knowledge-conflict.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-27",
    "title": "Faithfulness-QA — 反事實替換製造知識衝突，訓練 RAG 優先用 context",
    "title_en": "Faithfulness-QA — counterfactual entity substitution dataset for context-faithful RAG",
    "source": "Ju, Wang, Zhang 2026 · preprint · non-CC · arXiv (2026-04-28)",
    "img": "2026-12-27_faithfulness-qa.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-26",
    "title": "SLED — LLM 判官穩定 ≠ 跨評估一致，法律 QA 實測",
    "title_en": "SLED — judge stability does not guarantee cross-evaluator agreement",
    "source": "Abduljalil et al. 2026 · preprint · non-CC",
    "img": "2026-12-26_sled-llm-judge-legal-qa.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-25",
    "title": "Does RAG Know When Retrieval Is Wrong? — CDD 診斷 Context Compliance",
    "title_en": "Diagnosing Context Compliance under Knowledge Conflict with Context-Driven Decomposition",
    "source": "Chen et al. 2026 · arXiv:2605.14473 · arXiv preprint · non-CC",
    "img": "2026-12-25_rag-context-compliance.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-24",
    "title": "Sam-ELO — 把標注者異質性從誤差轉為訊號的穩定競技場式評估",
    "title_en": "Sam-ELO — Stable Annotator Modeling ELO for Arena-Based LLM Evaluation",
    "source": "Liu et al. 2026 · arXiv preprint · arXiv-non-CC",
    "img": "2026-12-24_sam-elo.png",
    "tag": "AI 工程"
  },
  {
    "date": "2026-12-23",
    "title": "LAG — 笛卡兒式邏輯分解讓 RAG 步步扎根，消除複雜推理幻覺",
    "title_en": "LAG — Logic-Augmented Generation for Complex Reasoning in RAG",
    "source": "Xiao et al. 2026 · TOIS A-tier · academic use",
    "img": "2026-12-23_lag-logic-augmented-generation.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-22",
    "title": "幻覺根源：激勵設計缺陷",
    "title_en": "Why Language Models Hallucinate",
    "source": "https://arxiv.org/abs/2509.04664",
    "img": "2026-12-22_why-llm-hallucinate.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-21",
    "title": "Pro Devs Don't Vibe, They Control — 經驗者的 Agent 控制策略",
    "title_en": "Professional Software Developers Don't Vibe, They Control — AI Agent Use for Coding in 2025",
    "source": "Huang et al. 2025 · arXiv preprint · arXiv-non-CC",
    "img": "2026-12-21_pro-devs-control-not-vibe.png",
    "tag": "AI 工程"
  },
  {
    "date": "2026-12-20",
    "title": "Scrutinizing the Scrutinizer — 以判官分數訓練 RAG 會製造 Gaming，非改善品質",
    "title_en": "Scrutinizing the Scrutinizer — Reward-Aligned RAG Generators Learn to Game Reference-Free Judges",
    "source": "Cheruvu M.S.A. et al. 2026 · arXiv:2611.36485 · arXiv-non-CC",
    "img": "2026-12-20_scrutinizing-scrutinizer.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-19",
    "title": "CARE — 推論期代表編輯緩解 RAG 知識衝突幻覺",
    "title_en": "Conflict-Aware Representation Editing for RAG Knowledge Conflicts",
    "source": "Jung, Seo, Lim 2026 · preprint · non-CC academic use",
    "img": "2026-12-19_care-rag-knowledge-conflict.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-18",
    "title": "幻覺嚴重度評估 — 以不合理性×影響力取代二元標籤",
    "title_en": "Evaluating Hallucination Severity — implausibility × impact beyond binary labels",
    "source": "Ramprasad et al. 2026 · preprint · non-CC academic use",
    "img": "2026-12-18_hallucination-severity-eval_cornell.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-17",
    "title": "Agent Harness 活鎖 — 委派終止判斷讓攻擊者把 agent 困死",
    "title_en": "Livelock in the Agent Harness: Delegation-Induced Liveness Failure in LLM Systems",
    "source": "Hasan et al. (2026-12-06) · arXiv preprint · Zotero RAG Evaluation (WVE4EITE)",
    "img": "2026-12-17_livelock-agent-harness.png",
    "tag": "AI 工程"
  },
  {
    "date": "2026-12-16",
    "title": "AutoPI — 分類法導引提示注入紅隊：覆蓋率取代 ASR",
    "title_en": "AutoPI: Taxonomy-Guided Adaptive Red Teaming for Prompt Injection in LLM Agents",
    "source": "Damianakis & Psounis 2026 · arXiv preprint · arXiv standard",
    "img": "2026-12-16_autopi-prompt-injection.png",
    "tag": "AI 工程"
  },
  {
    "date": "2026-12-15",
    "title": "凍結 LLM 正確性訊號定位 — 一次前向傳遞讀出「這個答案對不對」",
    "title_en": "Locating Answer-Correctness Signals in Frozen Large Language Models",
    "source": "Liu, Tang, Tung (2026) · arXiv preprint · Zotero RAG Evaluation (N5558PPR)",
    "img": "2026-12-15_answer-correctness-signals.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-14",
    "title": "Vibe Coding × 經驗落差 — 感知一致、行動分歧",
    "title_en": "From Prompting to Verification — How Experience Shapes Vibe Coding Practices",
    "source": "Fawzy, Tahir, Blincoe 2026 · arXiv:2505.17093 · arXiv standard",
    "img": "2026-12-14_vibe-coding-experience-gap.png",
    "tag": "AI工程"
  },
  {
    "date": "2026-12-13",
    "title": "CHyD — 用硬解碼約束保證 RAG 引用逐字忠實",
    "title_en": "CHyD — Guaranteeing Faithful Verbatim Evidence Extraction in Speculative RAG",
    "source": "Signé et al. 2026 · arXiv · arXiv standard",
    "img": "2026-12-13_chyd-faithful-verbatim.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-13",
    "title": "Attribution Blind Spot — 診斷與控制 RAG 來源依賴的表徵分離",
    "title_en": "The Attribution Blind Spot: Layerwise Trajectory Diagnostics for Source Reliance in RAG",
    "source": "Yu et al. 2026 · arXiv · arXiv standard",
    "img": "2026-12-13_attribution-blind-spot.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-12",
    "title": "Coverage-Aware RAG — 覆蓋率感知選文與生成自我回饋",
    "title_en": "Decompose, Estimate, Select — Coverage-Aware Context Construction for Long-Form RAG",
    "source": "Tu, Kurumthottam & Suel 2026 · arXiv preprint · Zotero AHJ3FSUD",
    "img": "2026-12-12_coverage-aware-rag.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-11",
    "title": "更多檢索真的更好嗎？cost-aware 策略揭開 evidence 與 faithfulness 的斷點",
    "title_en": "When Is Additional Retrieval Worthwhile? Cost-Aware Evidence vs. Answer Reliability",
    "source": "Zhao 2026 · arXiv preprint · key 9IPKPNPV",
    "img": "2026-12-11_cost-aware-rag-retrieval.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-10",
    "title": "OA-RAG — 用 ontology 正式推理強化 RAG 忠實度",
    "title_en": "OA-RAG — Ontology-based Agentic RAG for Faithful LLM Reasoning",
    "source": "Yang, Chen, Gao 2026 · arXiv preprint (2026-10-26)",
    "img": "2026-12-10_oa-rag-ontology-faithful.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-09",
    "title": "Faithfulness Is Not Free — KV-cache 量化，答對了不等於 RAG 值得信任",
    "title_en": "Faithfulness Is Not Free — Auditing KV-Cache Quantization in RAG",
    "source": "Asad et al. 2026 · preprint · Zotero KCGC66RA",
    "img": "2026-12-09_faithfulness-not-free-kv-cache.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-08",
    "title": "Post-Rationalization in RAG Citations — 答對了，但引文是後掛的",
    "title_en": "Attributable Post-Rationalization in RAG Citations — RLVR does not fix citation faithfulness",
    "source": "Khan & Bhuyan 2026 · arXiv preprint · arXiv (導讀/學術引用可用)",
    "img": "2026-12-08_rag-citation-post-rationalization.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-07",
    "title": "幻覺感知多代理 RAG — 注意力頭信號 × PPO 忠實度訓練",
    "title_en": "Hallucination-Aware Multi-Agent RAG via Internal Attention Rewards",
    "source": "Jia et al. 2026 · arXiv preprint · arXiv non-CC",
    "img": "2026-12-07_hallucination-aware-multiagent-rag.png",
    "tag": "RAG"
  },
  {
    "date": "2026-12-06",
    "title": "確定性 AST — LLM 程式碼幻覺的靜態偵測與自動修正",
    "title_en": "Detecting and Correcting Hallucinations in LLM-Generated Code via Deterministic AST Analysis",
    "source": "Khati et al. 2026 · arXiv preprint · arXiv non-CC",
    "img": "2026-12-06_ast-kch-hallucination.png",
    "tag": "AI 工程"
  },
  {
    "date": "2026-12-05",
    "title": "Vibe Coding 的沉默失效 — 能跑≠正確",
    "title_en": "Is Vibe Coding the Future? Silent Failure Rate in LLM-Generated Code",
    "source": "Uddin 2026 · arXiv:2504.10460 · arXiv non-CC",
    "img": "2026-12-05_vibe-coding-silent-failure.png",
    "tag": "AI 工程"
  },
  {
    "date": "2026-12-04",
    "title": "Agent 評估全景 — 首篇 LLM-based Agent 評估全面綜述",
    "title_en": "Survey on Evaluation of LLM-based Agents",
    "source": "Yehudai et al. 2025 · arXiv:2503.16416 · Research Methodology",
    "img": "2026-12-04_agent-eval-survey.png",
    "tag": "代理工程"
  },
  {
    "date": "2026-12-03",
    "title": "JurEE not Judges — 輕量 encoder ensemble 取代 LLM 判官",
    "title_en": "JurEE not Judges — encoder ensembles for LLM interaction safeguards",
    "source": "Nasrabadi 2024 · arXiv:2410.08579 · arXiv OA",
    "img": "2026-12-03_juree-not-judges.png",
    "tag": "AI 工程"
  },
  {
    "date": "2026-12-02",
    "title": "Why Do Multi-Agent LLM Systems Fail? — MAST 失敗分類框架",
    "title_en": "Why Do Multi-Agent LLM Systems Fail? — MAST taxonomy for MAS failure modes",
    "source": "Cemri et al. 2025 · arXiv:2503.13657 · arXiv preprint",
    "img": "2026-12-02_mas-failure-mast.png",
    "tag": "代理工程"
  },
  {
    "date": "2026-12-01",
    "title": "MCC 優於 F1 — 不平衡資料集的正確評估指標",
    "title_en": "The advantages of MCC over F1 score and accuracy in binary classification evaluation",
    "source": "Chicco & Jurman 2020 · BMC Genomics 21:6 · CC-BY-4.0",
    "img": "2026-12-01_mcc-over-f1.png",
    "tag": "AI 工程"
  },
  {
    "date": "2026-11-30",
    "title": "LLM Agent Evaluation and Benchmarking — 評測框架的系統性整理",
    "title_en": "Evaluation and Benchmarking of LLM Agents: A Survey",
    "source": "Mohammadi, Li, Lo, Yip (2025) · arXiv preprint · Research Methodology & Eval collection",
    "img": "2026-11-30_agent-eval.png",
    "tag": "代理工程"
  },
  {
    "date": "2026-11-29",
    "title": "LLMs-as-Judges — LLM 評審的全景 survey（五視角）",
    "title_en": "LLMs-as-Judges — A Comprehensive Survey on LLM-based Evaluation Methods",
    "source": "Li et al. 2024 · arXiv:2412.05579 · arXiv preprint（學術引用可用，非 CC）",
    "img": "2026-11-29_llm-judges-survey.png",
    "tag": "AI 工程"
  },
  {
    "date": "2026-11-28",
    "title": "Faithful in Steps — QDRAG 拆題消 over-citation",
    "title_en": "Faithful in Steps — Improving Generalization and Citation in RAG via Query Decomposition",
    "source": "Liu et al. 2026 · arXiv preprint · Zotero RAG Evaluation (A46GMFFW)",
    "img": "2026-11-28_qdrag-faithful-steps.png",
    "tag": "RAG"
  },
  {
    "date": "2026-11-27",
    "title": "不確定性什麼時候能量測 RAG 幻覺風險?",
    "title_en": "When Does Uncertainty Measure RAG Hallucination Risk?",
    "source": "Ansari & Agrahari (2026) · arXiv preprint · Zotero RAG Evaluation (RJIEUA44)",
    "img": "2026-11-27_uncertainty-rag-hallucination.png",
    "tag": "RAG"
  },
  {
    "date": "2026-11-26",
    "title": "StitchRAG — 壓縮 context 仍保真：anchor + diffusion 縫合",
    "title_en": "StitchRAG — Compact and Evidence-Preserving RAG Context via Diffusion-Based Stitching",
    "source": "Kim et al. 2026 · arXiv preprint",
    "img": "2026-11-26_stitchrag.png",
    "tag": "RAG"
  },
  {
    "date": "2026-11-25",
    "title": "Copying Is Not Grounding — faithfulness reward 被複製 hack 了",
    "title_en": "Copying Is Not Grounding — Training Faithful Long-Form RAG with Authored-Sentence Credit",
    "source": "Pham et al. 2026-10-13 · arXiv preprint · 授權待查",
    "img": "2026-11-25_copying-not-grounding.png",
    "tag": "RAG"
  },
  {
    "date": "2026-11-24",
    "title": "Rubric Semantics or Numerical Priors? — LLM 評審的量表方向偏誤",
    "title_en": "Rubric Semantics or Numerical Priors? Auditing Scale-Direction Bias in LLM Judges",
    "source": "Kim et al. 2026 · arXiv preprint · 非 CC 授權，僅供研究引用",
    "img": "2026-11-24_rubric-semantics-llm-judge.png",
    "tag": "RAG"
  },
  {
    "date": "2026-11-23",
    "title": "Risk-certified LLM-as-a-judge — 有統計保證的裁判 prompt 選擇",
    "title_en": "Risk-certified prompt optimization for LLM-as-a-judge guardrails",
    "source": "Jawad et al. 2026 · arXiv · RAG Evaluation (UQUHTUCQ)",
    "img": "2026-11-23_risk-certified-llm-judge.png",
    "tag": "RAG"
  },
  {
    "date": "2026-11-22",
    "title": "Prompt Engineering Guide — DAIR.AI 一站式提示技術實作庫",
    "title_en": "Prompt Engineering Guide — one-stop reference for prompting techniques",
    "source": "Saravia, Elvis · DAIR.AI 2023 · promptingguide.ai · 無明確 CC 授權",
    "img": "2026-11-22_promptingguide-dair.png",
    "tag": "提示工程"
  },
  {
    "date": "2026-11-21",
    "title": "APE — 讓 LLM 自動生成並挑選「人類水準」的 prompt",
    "title_en": "Large Language Models Are Human-Level Prompt Engineers",
    "source": "Zhou et al. 2022 · arXiv:2211.01910 · arXiv-license（非 CC）",
    "img": "2026-11-21_ape.png",
    "tag": "提示工程"
  },
  {
    "date": "2026-11-20",
    "title": "Selective Annotation — 用圖挑「最少又最有代表」的範例來標",
    "title_en": "Selective Annotation Makes Language Models Better Few-Shot Learners",
    "source": "Su et al. 2022 · arXiv:2209.01975 · arXiv-license",
    "img": "2026-11-20_selective-annotation.png",
    "tag": "RAG"
  },
  {
    "date": "2026-11-19",
    "title": "Prompt Programming — 把 prompt 當自然語言寫的「程式」",
    "title_en": "Prompt Programming for Large Language Models — Beyond the Few-Shot Paradigm",
    "source": "Reynolds & McDonell 2021 · arXiv:2102.07350 · CC-BY-4.0",
    "img": "2026-11-19_prompt-programming.png",
    "tag": "提示工程"
  },
  {
    "date": "2026-11-18",
    "title": "Self-Consistency — 取樣多條推理路徑，用多數一致挑最可信答案",
    "title_en": "Self-Consistency improves chain-of-thought reasoning in language models",
    "source": "Wang et al. 2022 · arXiv:2203.11171 · arXiv 預設授權（非 CC；重用前宜洽作者）",
    "img": "2026-11-18_self-consistency.png",
    "tag": "提示工程"
  },
  {
    "date": "2026-11-17",
    "title": "OPRO — 讓 LLM 當優化器，用自然語言迭代出更好的解與 prompt",
    "title_en": "Large Language Models as Optimizers (OPRO)",
    "source": "Yang et al. 2023 · arXiv:2309.03409 · public-domain",
    "img": "2026-11-17_opro.png",
    "tag": "提示工程"
  },
  {
    "date": "2026-11-16",
    "title": "DSPy — 把 LM pipeline 寫成可編譯程式，自動優化到一個指標",
    "title_en": "DSPy — compiling declarative LM calls into self-improving pipelines",
    "source": "Khattab et al. 2023 · arXiv:2310.03714 · Stanford NLP · arXiv 預設授權（非 CC；重用前宜洽作者）",
    "img": "2026-11-16_dspy.png",
    "tag": "代理工程"
  },
  {
    "date": "2026-11-15",
    "title": "解釋不可盡信 — few-shot 的解釋可能不本於輸入，但能拿來事後驗證",
    "title_en": "The Unreliability of Explanations in Few-shot Prompting for Textual Reasoning",
    "source": "Ye & Durrett 2022 · arXiv:2205.03401 · arXiv 預設授權",
    "img": "2026-11-15_unreliable-explanations.png",
    "tag": "提示工程"
  },
  {
    "date": "2026-11-15",
    "title": "AI 期末複習：8 題範例 → 概念卡導航",
    "title_en": "AI Final Review — 8 Sample Problems Mapped to Concept Cards",
    "source": "NYCU Spr2026《Artificial Intelligence》期末範例考題（王才沛）· 範例題目，非真題",
    "img": "",
    "tag": "模型原理"
  },
  {
    "date": "2026-11-14",
    "title": "Ragas — 不靠人工標準答案，自動評 RAG 的多個維度",
    "title_en": "Ragas — reference-free automated evaluation of RAG pipelines",
    "source": "Es et al. 2023 · arXiv:2309.15217 · CC-BY-4.0",
    "img": "2026-11-14_ragas.png",
    "tag": "RAG"
  },
  {
    "date": "2026-11-13",
    "title": "The Instruction Hierarchy — 教 LLM 分指令優先級、擋越權",
    "title_en": "The Instruction Hierarchy — teaching LLMs to prioritize privileged instructions",
    "source": "Wallace et al. 2024 · OpenAI · arXiv:2404.13208",
    "img": "2026-11-13_instruction-hierarchy.png",
    "tag": "軟體工程"
  },
  {
    "date": "2026-11-12",
    "title": "The Prompt Report — prompt 技術的系統性 survey",
    "title_en": "The Prompt Report — a systematic survey of prompt engineering",
    "source": "Schulhoff et al. 2024 · arXiv:2406.06608 · CC-BY-4.0",
    "img": "2026-11-12_prompt-report.png",
    "tag": "提示工程"
  }
];
