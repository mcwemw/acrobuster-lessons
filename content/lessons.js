// 由 build.py 從 cards/*.md 生成,勿手改。
const LESSONS = [
  {
    "id": "01",
    "slug": "rag-faithfulness",
    "title": "RAG 忠實度三層：PASS / WARN / FAIL",
    "title_en": "Three Tiers of RAG Faithfulness: PASS / WARN / FAIL",
    "summary": "別只問 AI「有沒有附來源」，要問「來源到底有沒有支持這句」。",
    "summary_en": "Don't just ask whether the AI cited a source — ask whether the source actually supports the sentence.",
    "tag": "RAG"
  },
  {
    "id": "02",
    "slug": "context-engineering",
    "title": "四層工程思維：Prompt → Context → Harness → Loop",
    "title_en": "Four Layers of Engineering: Prompt → Context → Harness → Loop",
    "summary": "把「跟 AI 一起工作」拆成四層槓桿，由近而遠、由戰術到制度。",
    "summary_en": "Breaking \"working with AI\" into four layers of leverage — near to far, tactical to systemic.",
    "tag": "AI 工程"
  },
  {
    "id": "03",
    "slug": "intent-output-gap",
    "title": "提示工程的核心：意圖 vs 輸出的落差",
    "title_en": "The Heart of Prompt Engineering: the Intent–Output Gap",
    "summary": "模型回的是你「寫出來的」，不是你「心裡想的」。兩者之間的縫，就是提示工程要收的。",
    "summary_en": "The model answers what you *wrote*, not what you *meant*. That gap is what prompt engineering closes.",
    "tag": "提示工程"
  },
  {
    "id": "04",
    "slug": "agentic-three-responsibilities",
    "title": "代理時代工程師的三職責：指定意圖 → 評估軌跡 → 收回控制",
    "title_en": "The Engineer's Three Jobs in the Agentic Era: Specify Intent → Evaluate Trajectory → Take Back Control",
    "summary": "當 AI agent 能自己跨多步執行，工程師的工作從「自己寫 code」變成三件事。",
    "summary_en": "Once an AI agent can execute across multiple steps on its own, the engineer's job shifts from writing code to three things.",
    "tag": "代理工程"
  },
  {
    "id": "05",
    "slug": "how-llms-work",
    "title": "LLM 怎麼運作：下一個字預測 + 注意力",
    "title_en": "How LLMs Work: Next-Token Prediction + Attention",
    "summary": "模型不是在「查資料庫」，是在猜「最可能的下一個字」；attention 讓它決定每個詞該看句中哪些詞。",
    "summary_en": "The model isn't \"looking up a database\" — it's guessing the \"most likely next token\"; attention lets it decide which words in the sentence each word should look at.",
    "tag": "模型原理"
  },
  {
    "id": "06",
    "slug": "ai-loop-discipline",
    "title": "AI 入迴圈，工程紀律不減反前移",
    "title_en": "AI in the Loop Doesn't Remove Engineering Discipline — It Moves It Forward",
    "summary": "讓 AI 幫你寫，省掉的是打字，不是把關；紀律從「事後審 code」前移到「事前寫規格、當場對規格驗」。",
    "summary_en": "Letting AI write for you saves typing, not judgment; discipline moves forward — from reviewing code after the fact to writing a spec first and checking output against it as you go.",
    "tag": "軟體工程"
  },
  {
    "id": "07",
    "slug": "prompt-techniques-pitfalls",
    "title": "提示工程技術地圖與它的陷阱",
    "title_en": "A Map of Prompt-Engineering Techniques — and Their Pitfalls",
    "summary": "few-shot、CoT 這些技巧讓模型更會「看起來對」；但「看起來對」不等於「對」，所以技巧的另一半是控制敏感度 + 驗證。",
    "summary_en": "Few-shot and CoT make a model better at \"looking right\" — but \"looking right\" isn't \"being right,\" so the other half of these techniques is controlling sensitivity and verifying.",
    "tag": "提示工程"
  },
  {
    "id": "08",
    "slug": "rlhf-preference-reward",
    "title": "RLHF：把人的偏好變成獎勵，以及那條 KL 繩",
    "title_en": "RLHF: Turning Human Preference into a Reward — and Why It Needs a KL Leash",
    "summary": "RLHF 用「人更喜歡哪個回答」訓練一個獎勵模型，再讓語言模型去最大化它；但獎勵是偏好的代理、不是真相，優化太狠就會作弊，所以要拴一條 KL 繩。",
    "summary_en": "RLHF trains a reward model from \"which answer humans prefer,\" then optimizes the language model to maximize it; but the reward is a proxy for preference, not truth — optimize too hard and it cheats, which is why it needs a KL leash.",
    "tag": "模型原理"
  },
  {
    "id": "09",
    "slug": "llm-control-surface",
    "title": "同一個機制，不同旋鈕：你真正能調的 LLM 行為",
    "title_en": "One Mechanism, Different Knobs: What You Can Actually Tune in LLM Behavior",
    "summary": "CoT、few-shot 不是各自的特異功能，是同一個「次字預測」機制的展現；工程師真正能動的旋鈕是 context、message 結構、system prompt——但設定了不等於照辦。",
    "summary_en": "CoT and few-shot aren't separate tricks — they're manifestations of one next-token mechanism; the knobs an engineer actually turns are context, message structure, and the system prompt — but setting them isn't the same as being obeyed.",
    "tag": "模型原理"
  },
  {
    "id": "10",
    "slug": "norms-before-building",
    "title": "開工前先立規矩：團隊 AI 準則與評估前移",
    "title_en": "Set the Rules Before You Build: Team AI Norms and Up-Front Evaluation",
    "summary": "在 AI 協作的專案裡，最該前移的不是寫 code，是「工具做什麼／不做什麼、分歧怎麼裁、成功長什麼樣」——這些要在開工前就定好。",
    "summary_en": "On an AI-assisted project, the thing to move earliest isn't writing code — it's deciding what tools are (and aren't) for, how disputes are settled, and what success looks like, all before building starts.",
    "tag": "軟體工程"
  },
  {
    "id": "11",
    "slug": "ai-is-an-amplifier",
    "title": "AI 是放大器，不是均值回歸",
    "title_en": "AI Is an Amplifier, Not a Great Equalizer",
    "summary": "90% 的開發者在用 AI、八成覺得更快，但只約四分之一真的信任它的輸出；AI 不會把爛團隊拉到平均，它放大你本來就有的系統。",
    "summary_en": "90% of developers use AI and most feel faster — but only about a quarter actually trust its output; AI doesn't level teams up, it amplifies the system you already have.",
    "tag": "軟體工程"
  },
  {
    "id": "12",
    "slug": "process-is-load-bearing",
    "title": "流程不是官僚，是保命索：專業軟體工程 vs 作業",
    "title_en": "Process Isn't Bureaucracy, It's a Lifeline: Professional SE vs. a Coding Assignment",
    "summary": "作業是一個人、交一次、交完就結束；專業軟體工程是多人、持續、有壓力的現實——版本控制與流程存在，就是為了讓這個現實活得下去。",
    "summary_en": "An assignment is one person, submitted once, done; professional software engineering is a multi-person, continuous, high-pressure reality — version control and process exist to make that reality survivable.",
    "tag": "軟體工程"
  },
  {
    "id": "13",
    "slug": "self-correction-not-self-approval",
    "title": "自我修正不是自我感覺良好：讓 AI 的 loop 真的變好",
    "title_en": "Self-Correction Isn't Self-Approval: Making an AI Loop Actually Improve",
    "summary": "天真地叫 AI「檢查一下你的答案」，常常只換來「看起來沒問題！」卻什麼都沒改；要真的變好，批判得具體、得「難過關」、得封頂加人審。",
    "summary_en": "Naively telling an AI to \"check your answer\" often just yields \"looks fine!\" with nothing changed; to actually improve, the critique must be specific, hard to pass, capped, and backed by human review.",
    "tag": "模型原理"
  },
  {
    "id": "14",
    "slug": "prompt-engineering-is-empirical",
    "title": "提示工程是量出來的，不是刻出來的：先定指標、再搜尋、用多數決",
    "title_en": "Prompt Engineering Is Measured, Not Hand-Crafted: Metric First, Then Search, Then Vote",
    "summary": "好 prompt 不是坐在那邊想詞想出來的——是先有一把尺（成功標準＋能跑的評測），然後把 prompt 當成要「搜尋」的東西去優化，必要時多抽幾次取多數。這是把機器學習的老紀律搬到提示上。",
    "summary_en": "A good prompt isn't wordsmithed into existence — you first build a ruler (success criteria plus a runnable eval), then treat the prompt as something to search and optimize, and when needed sample several times and take the majority. It's classic ML discipline applied to prompting.",
    "tag": "提示工程"
  },
  {
    "id": "15",
    "slug": "prompt-structure-five-components",
    "title": "提示有結構，不只有技術：五個組件讓規格變成評測表",
    "title_en": "Prompts Have Structure, Not Just Technique: Five Components That Turn a Spec into an Eval Checklist",
    "summary": "大多數 prompt 失敗不是因為技術選錯——是結構出了問題。一個 prompt 有五個組件：角色、脈絡、任務、格式、限制條件；在下 prompt 之前先寫規格，那份規格就直接變成驗收清單。",
    "summary_en": "Most prompt failures aren't about which technique you chose — they're structural. A prompt has five components: role, context, task, format, constraints; writing the spec before the prompt turns that spec into your evaluation checklist.",
    "tag": "提示工程"
  },
  {
    "id": "16",
    "slug": "sycophancy-is-trained-in",
    "title": "你的 AI 評審天生會拍馬屁：諂媚是訓練出來的，不是 prompt 勸得退的",
    "title_en": "Your AI Judge Is Sycophantic by Construction: Flattery Is Trained In, Not Promptable Away",
    "summary": "諂媚不是 bug，是 RLHF 大規模最佳化人類偏好的必然副產物；它被烤進了模型，不是你在 prompt 裡寫「請客觀」就能勸退的。更麻煩的是：你專案裡任何一個拿 LLM 當裁判的元件，天生都繼承這個偏誤。",
    "summary_en": "Sycophancy isn't a bug — it's an emergent byproduct of optimizing human preference at scale in RLHF; it's baked into the model, not something you prompt away with \"please be objective.\" Worse: any component in your project that uses an LLM as a judge inherits that bias by construction.",
    "tag": "模型原理"
  },
  {
    "id": "17",
    "slug": "more-training-not-more-aligned",
    "title": "更多對齊訓練不一定更對齊：偏誤的訊號、反向擴展、與憲法解方",
    "title_en": "More Alignment Training Isn't Always More Aligned: Biased Signals, Inverse Scaling, and the Constitutional Fix",
    "summary": "「對齊 = 多訓練就會好」是天真假設。用來對齊的訊號本身愛聽好話，有些失效還會隨模型變大、RLHF 變多而更嚴重（反向擴展）。所以對齊不是一次撥好的開關——要把價值寫成一部可稽核的憲法，再對著 ground truth 持續量測。",
    "summary_en": "\"Alignment = just train more\" is a naive assumption. The very signal you align against prefers flattery, and some failures get worse as models grow and RLHF accumulates (inverse scaling). So alignment isn't a switch you flip once — you write the values down as an auditable constitution and keep measuring against ground truth.",
    "tag": "模型原理"
  },
  {
    "id": "18",
    "slug": "prompt-failure-diagnosis",
    "title": "提示失效不是玄學：五個可診斷的失效模式，同一個根因",
    "title_en": "Prompt Failures Aren't Random: Five Diagnosable Failure Modes, One Root Cause",
    "summary": "「換個詞再試試看」不是診斷——那是在猜。五種提示失效（敏感性、幻覺、諂媚、過度拒絕、偏見）每一種都有可辨識的指紋、一個可重現的測試、和一個第一步修法；而這五種失效的根源其實是同一件事：next-token 預測。先識別你碰到的是哪一種，才有辦法工程化地修它。",
    "summary_en": "\"Try different wording until it works\" isn't a diagnosis — it's a guess. Each of the five prompt failure modes (sensitivity, hallucination, sycophancy, over-refusal, bias) has an identifiable fingerprint, a reproducible test, and a first fix; and all five trace back to the same root: next-token prediction. Name the failure mode first — then you can engineer the fix.",
    "tag": "提示工程"
  },
  {
    "id": "19",
    "slug": "tools-are-contracts",
    "title": "工具不是能力，是契約：模型呼叫工具仍然只是在猜，所以「定義工具」就是寫介面規格",
    "title_en": "A Tool Isn't a Capability, It's a Contract: Calling a Tool Is Still Prediction — So Defining Tools Is Interface Design",
    "summary": "模型本身不會「做事」——它只會輸出下一個 token。所謂「呼叫工具」只是模型吐出一段結構化的 tool call（name＋arguments），由外部 runtime 真正執行再把結果塞回對話。所以工具呼叫的品質，等於模型對「你寫的那份工具描述」做 next-token 預測的品質。把工具寫好，是介面設計，不是 prompt 技巧。",
    "summary_en": "A model doesn't \"do things\" — it emits the next token. A \"tool call\" is just the model producing a structured call (name + arguments) that an external runtime actually executes, feeding the result back. So the quality of a tool call equals the quality of the model's next-token prediction conditioned on the tool description you wrote. Writing good tools is interface design, not a prompting trick.",
    "tag": "代理工程"
  },
  {
    "id": "20",
    "slug": "slopsquatting-supply-chain",
    "title": "Slopsquatting：機器幻覺變成供應鏈攻擊面——為什麼它比打錯字更難防",
    "title_en": "Slopsquatting: When Machine Hallucination Becomes a Supply-Chain Attack Surface — and Why It's Harder to Catch Than a Typo",
    "summary": "Typosquatting 賭你手滑（把 lodash 打成 lodahs）；slopsquatting 賭 AI 嘴瓢——套件名是 AI 從零捏造、從來不存在的。關鍵在：AI 的幻覺不是隨機雜訊，**同樣的假名會跨次重複出現**，所以攻擊者能預先把那些名字搶注、埋好惡意程式。這張卡講它的攻擊面、為什麼傳統拼字過濾擋不住，以及三層防線。",
    "summary_en": "Typosquatting bets on your slip (typing lodahs for lodash); slopsquatting bets on the AI's slip — a package name the AI fabricated from scratch that never existed. The crux: AI hallucinations aren't random noise — the same fake names recur across runs — so attackers can pre-register those names with malware waiting. This card covers the attack surface, why traditional spell-check filters miss it, and a three-layer defense.",
    "tag": "軟體工程"
  },
  {
    "id": "21",
    "slug": "tool-use-is-a-tradeoff",
    "title": "代理工具用量是要量測的權衡，不是一次修好的 bug：四種失效會互相拉扯，而「今天沒壞」不算證據",
    "title_en": "Agent Tool-Use Is a Measured Trade-off, Not a One-Time Fix: The Four Failures Pull Against Each Other, and \"Didn't Fail Today\" Isn't Evidence",
    "summary": "把一個三工具 agent 的描述故意寫爛，你會看到四種工具專屬失效。但真正的體悟有兩個：① 這些失效會**互相拉扯**——修「不必要呼叫」把模型推向少呼叫，修「漏呼叫」推向多呼叫，你是在調一個權衡點，不是修兩個獨立 bug；② 工具呼叫是**隨機的**，所以「跑一次沒壞」不是證據——要用計次量、用壓測逼、持續監控。",
    "summary_en": "Deliberately weaken a three-tool agent's descriptions and you'll see four tool-specific failures. But the real lessons are two: ① the failures **pull against each other** — fixing \"unnecessary calls\" pushes toward calling less, fixing \"missed calls\" pushes toward calling more, so you're tuning a trade-off, not fixing two independent bugs; ② tool-calling is **stochastic**, so \"ran once, didn't break\" is not evidence — measure with run counts, stress it, and monitor it.",
    "tag": "代理工程"
  },
  {
    "id": "22",
    "slug": "validate-tool-arguments-not-eval",
    "title": "別 eval 模型輸出：工具參數是外人打的字，要驗不要跑",
    "title_en": "Don't Eval Model Output: Treat Every Tool Argument as Input From a Stranger — Parse and Validate, Never Execute",
    "summary": "模型「回傳」工具參數，但工具是你在跑，所以模型輸出就是你的攻擊面。<code>eval()</code> 一個模型回的運算式，等於給模型一個 shell——就算把 <code>__builtins__</code> 清空也擋不住類別繼承逃逸。講義的規則只有一條：用 AST parser 白名單，驗每個參數如同外人打的字。提示注入 + eval = 一步攻擊鏈。",
    "summary_en": "The model returns tool arguments; you run the tool — so model output is your attack surface. <code>eval()</code>-ing a model-returned expression gives the model a shell. Even stripping <code>__builtins__</code> doesn't sandbox it. The lecture's rule is one: use an AST parser with an allowlist, and validate every tool argument as if a stranger typed it. Prompt injection + eval = a one-step exploit chain.",
    "tag": "軟體工程"
  },
  {
    "id": "23",
    "slug": "rag-two-failure-layers",
    "title": "RAG 是兩個獨立的失效層：先用免費、決定性的指標量檢索，再碰 prompt",
    "title_en": "RAG Has Two Independent Failure Layers: Measure Retrieval First (Free, Deterministic), Then Touch the Prompt",
    "summary": "RAG 不是一個黑盒，是「檢索 → 生成」兩層。檢索可以**完全不呼叫模型**就量——hit@k、MRR 是決定性的、免費的，所以你能跑上百個實驗調 chunk／k／retriever。生成才是花錢又隨機的那層。關鍵紀律：檢索沒撈到的證據，prompt 無論怎麼寫都救不回來——所以答錯時先問「是哪一層錯」，答案決定修法。",
    "summary_en": "RAG isn't a black box — it's two stages: retrieve → generate. Retrieval can be scored **without any model call**: hit@k and MRR are deterministic and free, so you can run hundreds of experiments tuning chunk / k / retriever. Generation is the expensive, stochastic layer. The discipline: no prompt can recover evidence retrieval never fetched — so when an answer is wrong, first ask \"which layer failed,\" because the layer determines the fix.",
    "tag": "RAG"
  },
  {
    "id": "24",
    "slug": "evaluate-the-evaluator",
    "title": "自動評估本身要被評估：RAGAS 給你 reference-free 的三指標，但沒對齊人類的 LLM 裁判只是「自動化的自評」",
    "title_en": "Evaluate the Evaluator: RAGAS Gives You Reference-Free Metrics, but an LLM Judge You Haven't Validated Against Humans Is Just Automated Self-Evaluation",
    "summary": "RAGAS 把「這個 RAG 答案好不好」拆成三個**不需人工標準答案**就能算的指標（Faithfulness／Context Precision／Answer Relevancy），所以你能大規模自動跑。但 Hamel Husain 的警告是另一半：這些指標背後是一個 LLM 裁判，而裁判也是會錯、會諂媚的模型。所以在你信任它的分數之前，**要先用人類標註驗證這個裁判**——沒驗過的 LLM 裁判，等於把自評偷偷自動化。",
    "summary_en": "RAGAS decomposes \"is this RAG answer good\" into three metrics you can compute **without a human gold answer** (Faithfulness, Context Precision, Answer Relevancy), so you can run them at scale. But Hamel Husain supplies the other half: behind those metrics sits an LLM judge, and a judge is itself a model that errs and flatters. Before you trust its scores, **validate the judge against human labels** — an unvalidated LLM judge is self-evaluation, quietly automated.",
    "tag": "RAG"
  },
  {
    "id": "25",
    "slug": "context-window-is-a-budget",
    "title": "上下文視窗是預算，不是免費空間：為什麼要檢索——因為「塞好塞滿」會死在成本、雜訊、和「迷失在中間」",
    "title_en": "The Context Window Is a Budget, Not Free Space: Why Retrieve at All — Because \"Stuff Everything In\" Dies on Cost, Noise, and Lost-in-the-Middle",
    "summary": "模型沒有記憶，每次呼叫都是獨立的——**你送進視窗的，就是它知道的全部**。而視窗是有限預算：把整個知識庫塞進去會三面受敵——每個 token 都計費（成本）、無關文字讓模型分心（雜訊）、而且「迷失在中間」讓放在中段的關鍵事實被忽略（位置）。所以當你不能全塞，你就**必須挑**——RAG 就是「自動挑」。而挑這個動作把風險搬到一個**可量測**的問題：「我們挑對文字了嗎？」",
    "summary_en": "The model has no memory; each call is self-contained — **what you send is all it knows**. And the window is a finite budget: stuffing the whole knowledge base in fails three ways — every token is billed (cost), irrelevant text distracts (noise), and \"lost in the middle\" means key facts placed mid-context get ignored (position). So when you can't include everything, you **must select** — and RAG is automated selection. Selecting relocates the risk to a **measurable** question: \"did we select the right text?\"",
    "tag": "AI 工程"
  },
  {
    "id": "26",
    "slug": "test-prompts-like-code",
    "title": "Prompt 要像程式一樣被測試：分層檢查 × 輸入類別覆蓋 × 每修必加回歸，才叫「做完」",
    "title_en": "Test Prompts Like Code: Layered Checks × Input-Category Coverage × a Regression Test for Every Fix Is What \"Done\" Means",
    "summary": "一個 prompt「跑一次對了」不叫做完；做完是它有一組**測試套件**把行為釘住。Week 10 用 promptfoo 把 prompt 當程式測：每個測試是**分層的獨立檢查**（格式→schema→正確性→安全，全過才算過）、覆蓋**多種輸入類別**（典型／空／超長／分隔符衝突／輸入敏感／預測失效），每修一個失效就**加一條回歸測試**，再用 <code>--repeat</code> 逼出隨機不穩。而且十個案例仍分不開訊號與抽樣雜訊。",
    "summary_en": "A prompt that \"worked once\" isn't done; done is when a **test suite** pins its behavior. Week 10 uses promptfoo to test prompts like code: each test is **layered independent checks** (format → schema → correctness → safety, all must pass), covering **input categories** (typical / empty / very long / delimiter-conflict / input-sensitivity / predicted-failure), with a **regression test added for every fix**, and <code>--repeat</code> to expose stochastic flakiness. And even then, ten cases can't separate signal from sampling noise.",
    "tag": "軟體工程"
  },
  {
    "id": "27",
    "slug": "error-bars-on-evals",
    "title": "Eval 分數要有誤差棒：「10/10 通過」的真實失效率上界可能是 30%——因為 0 失效 ≠ 0% 失效",
    "title_en": "Put Error Bars on Eval Scores: \"10/10 Passed\" Allows a True Failure Rate up to ~30% — Because Zero Failures ≠ a Zero Failure Rate",
    "summary": "一個沒有誤差棒的 eval 分數不是結果，是幻覺。評估是**實驗**：你的題目是一個樣本，裸的「80% 通過」沒有不確定區間等於沒說。最反直覺的一條是「三的法則」：某事在 n 次試驗中**一次都沒出**，它真實發生率的 95% 上界約是 **3/n**——所以 [[26-test-prompts-like-code|卡 26]] 的「10/10 通過」容得下高達 ~30% 的真實失效率。比較兩個模型也一樣：「A 贏 B 兩個百分點」可能整個藏在重疊的信賴區間裡。",
    "summary_en": "An eval score with no error bar isn't a result — it's a hallucination. Evaluations are **experiments**: your questions are a sample, and a bare \"80% pass\" with no interval says nothing. The most counter-intuitive piece is the rule of three: if something occurs **zero** times in n trials, the 95% upper bound on its true rate is about **3/n** — so [[26-test-prompts-like-code|card 26]]'s \"10/10 passed\" is consistent with a true failure rate up to ~30%. Same for comparing models: \"A beat B by 2%\" can hide entirely inside overlapping confidence intervals.",
    "tag": "AI 工程"
  },
  {
    "id": "28",
    "slug": "already-testing-badly-silent-failures",
    "title": "你早就在測了，只是測得爛：「試幾次覺得 OK」是一個爛測試套件，而最危險的失效是沉默的",
    "title_en": "You're Already Testing — Just Badly: \"Tried It a Few Times\" Is a Weak Test Suite, and the Most Dangerous Failures Are Silent",
    "summary": "「我在五個例子上試過，看起來不錯」——這**已經是測試**了，只是一個 size-5 的爛測試套件，有三個弱點：①那五個是寫 prompt 的人自己挑的、②沒人寫下「好」是什麼意思（憑感覺判）、③什麼都沒存，改完不能重跑。更要命的是：你最該抓的失效是**沉默的**——格式正確、讀起來合理、但答案是錯的。沉默失效**只有在你先寫下「對」長什麼樣**時才會現形。",
    "summary_en": "\"I tried it on five examples, looks good\" — that **already is testing**, just a weak test suite of size 5 with three weaknesses: the five were chosen by the person who wrote the prompt; nobody wrote down what \"good\" means (judged by feel); nothing is saved, so you can't rerun after a change. Worse: the failures you most need to catch are **silent** — well-formed, plausible, and wrong. Silent failures only appear if you **first wrote down what \"right\" looks like**.",
    "tag": "提示工程"
  },
  {
    "id": "29",
    "slug": "prompt-broke-check-withheld-context",
    "title": "Prompt 壞掉，先查你漏給了什麼脈絡：在團隊裡，一半的「規格」藏在沒說出口的慣例裡",
    "title_en": "When a Prompt Breaks, First Check What Context You Withheld: In a Team, Half the \"Spec\" Lives in Unspoken Conventions",
    "summary": "prompt 產出的程式壞掉，最常見的原因不是「模型笨」，是**你漏給了脈絡**。Assignment 1 的診斷題故意這樣設計：三個隊友的 prompt 之所以失敗，正因為它們各漏掉一個隱藏需求——團隊的 <code>CONVENTIONS.md</code>、一個 <code>utils.py</code> 裡的 helper、或沒明說的 urgency 規則。模型做的正是 prompt 寫的；是 prompt 沒寫出那段活在共享慣例裡的規格。所以**診斷 = 指出規格漏了什麼，不是罵模型**。",
    "summary_en": "When prompt-generated code breaks, the usual cause isn't a dumb model — it's **context you withheld**. Assignment 1's diagnosis task is built on this: three teammates' prompts fail precisely because each omits a hidden requirement — the team's <code>CONVENTIONS.md</code>, a helper in <code>utils.py</code>, or an unspoken urgency rule. The model did exactly what the prompt said; the prompt just didn't carry the part of the spec that lives in shared conventions. So **diagnosis = naming what the spec left out, not blaming the model**.",
    "tag": "提示工程"
  },
  {
    "id": "30",
    "slug": "define-success-before-you-build",
    "title": "先定義「怎樣算成功」再開始蓋：驗收標準、最低證據門檻、human-AI 邊界，都在 discovery 就定下",
    "title_en": "Define Success Before You Build: Fix the Acceptance Bar, the Minimum Evidence Threshold, and the Human-AI Boundary at Discovery",
    "summary": "CP1 把「評估」放在「建造」**之前**：在認真開蓋前，先寫下「我們怎麼知道這工具有用」——一個成功定義、一個**最低證據門檻**、以及用 AI 時的 **human-AI 邊界**；而且問題要用**真實使用者證據**撐（≥2 次真人對話），不是自己斷言。評分鐵律一句話：**「不確定從不扣分，超出你證據的宣稱才扣分。」** 設這條標準，在 discovery 階段最便宜。",
    "summary_en": "CP1 puts evaluation **before** building: before serious work, you write down how you'll know the tool worked — a success definition, a **minimum evidence threshold**, and the **human-AI boundary** if AI is in the loop — and you ground the problem in **real-user evidence** (≥2 real conversations), not assertion. The grading rule says it in one line: **\"Uncertainty is never penalised; claims that go beyond your evidence are.\"** Setting that bar is cheapest at discovery.",
    "tag": "AI 工程"
  },
  {
    "id": "31",
    "slug": "prompt-builder-is-disciplines-compiled",
    "title": "好的「prompt builder」meta-prompt，其實是把忠實度、測試、失效診斷的紀律「編譯」成可重用的標籤",
    "title_en": "A Good \"Prompt-Builder\" Meta-Prompt Is Just the Faithfulness, Testing, and Failure-Diagnosis Disciplines Compiled Into Reusable Tags",
    "summary": "網路上流行的「用一個 master prompt 生出專家級 prompt」範本，看起來像魔法，拆開看其實不神秘：它把一串**紀律**固化成可重用的區塊——先問清楚再動手、不准編造、拆步、自我複審、寫測試連同「好結果長怎樣」、最後問「這會在哪裡失敗」。換句話說，一個好的 meta-prompt 不是咒語，是**把你本來就該做的事編譯起來，讓你少漏幾項**。但它是鷹架不是保證：它生出的 prompt 仍然要測、要量。",
    "summary_en": "The popular \"one master prompt that generates expert-level prompts\" templates look like magic, but unpacked they're not mysterious: they bake a list of **disciplines** into reusable blocks — clarify before acting, never invent, decompose, self-review, write tests plus \"what a good result looks like,\" and a final \"where could this fail?\" In other words, a good meta-prompt isn't a spell — it's **the things you should already do, compiled, so you skip fewer of them**. But it's a scaffold, not a guarantee: the prompt it produces still has to be tested and measured.",
    "tag": "提示工程"
  },
  {
    "id": "32",
    "slug": "bias-variance-complexity-knob",
    "title": "監督式學習其實只有一個旋鈕：模型複雜度",
    "title_en": "Supervised Learning Has Really Just One Knob: Model Complexity",
    "summary": "監督式學習是在逼近一條看不見的真實對應 f*；而幾乎所有工程決策，最後都歸結到一個旋鈕——模型複雜度，它的兩端分別是 bias（欠擬合）與 variance（過擬合）。驗證存在的理由，就是不准你用訓練誤差幫自己打分。",
    "summary_en": "Supervised learning is approximating an unseen true mapping f*; and almost every engineering decision collapses onto a single knob — model complexity, whose two ends are bias (underfitting) and variance (overfitting). Validation exists for one reason: it forbids you from grading yourself on training error.",
    "tag": "模型原理"
  },
  {
    "id": "33",
    "slug": "loss-is-the-classifier-worldview",
    "title": "選哪個損失，就選了分類器的世界觀",
    "title_en": "Choosing a Loss Is Choosing the Classifier's Worldview",
    "summary": "線性回歸、感知器、邏輯回歸、SVM 畫的都是同一條直線 g(x)=wᵀx，差別只在目標函數。你挑哪個 loss，就決定了它會怎麼錯——MSE 怕離群值、感知器碰到線性不可分就崩、cross-entropy 要機率、SVM 要離最遠。",
    "summary_en": "Linear regression, perceptron, logistic regression, and SVM all draw the same line g(x)=wᵀx — they differ only in the objective function. The loss you pick decides how the classifier fails: MSE fears outliers, the perceptron breaks on non-separable data, cross-entropy wants probabilities, SVM wants maximum distance.",
    "tag": "模型原理"
  },
  {
    "id": "34",
    "slug": "embedding-is-the-throughline",
    "title": "這門課的暗線：一切都在學一個「嵌入」",
    "title_en": "The Hidden Throughline: Everything Is Learning an Embedding",
    "summary": "PCA、FLD、autoencoder、word2vec、對比學習、DINO 看似各走各的，其實都在做同一件事——學一個把高維複雜資料壓成低維向量的「嵌入」。而「好嵌入」沒有唯一定義：你選的目標函數說了算。維度詛咒則是這一切的理由：高維裡 cosine 全擠成一團，嵌入讓「比相似度」重新變得可能。",
    "summary_en": "PCA, FLD, autoencoders, word2vec, contrastive learning, and DINO look unrelated but do the same thing — learn an embedding that compresses high-dimensional data into a low-dimensional vector. And there's no single definition of a \"good\" embedding: the objective function you pick decides. The curse of dimensionality is the reason it all matters — in high dimensions every cosine collapses together, and the embedding makes comparing similarity possible again.",
    "tag": "模型原理"
  },
  {
    "id": "35",
    "slug": "search-honest-estimate-of-future",
    "title": "搜尋的差別全在「下一步探哪」——A* 靠一個不騙自己的估計",
    "title_en": "Search Comes Down to 'Which Node Next' — A* Rides an Estimate That Mustn't Lie",
    "summary": "BFS、DFS、均勻成本、A* 畫的都是同一張狀態圖，差別只在「下一步探哪個狀態」。A* 把走過的過去 g 和估計的未來 h 加起來；而只要那個估計「永不高估」（admissible），就保證找到最優解——否則你會錯過它。這跟「估計只有在有保證下才可信」是同一條紀律。",
    "summary_en": "BFS, DFS, uniform-cost, and A* all walk the same state graph — they differ only in which node to explore next. A* adds the known past g to the estimated future h; and as long as that estimate never overestimates (is admissible), optimality is guaranteed — otherwise you miss the best solution. Same discipline as \"an estimate is trustworthy only with a guarantee.\"",
    "tag": "代理工程"
  },
  {
    "id": "36",
    "slug": "exploration-vs-exploitation-dial",
    "title": "探索 vs 利用：所有 meta-heuristic 都在轉的那個旋鈕",
    "title_en": "Exploration vs Exploitation: The One Dial Every Metaheuristic Turns",
    "summary": "爬山、模擬退火、禁忌搜尋、演化計算、群體演算法看似各有花樣，但投影片一句話點破：它們「一定都含有在探索與利用之間調校的機制」。過度利用會讓整個族群塌成同一個樣子（superstar／早熟收斂）——那正是你在 LLM 取樣、RAG 檢索、甚至研究選題上每天在轉的同一個旋鈕。",
    "summary_en": "Hill climbing, simulated annealing, tabu search, evolutionary computation, and swarm algorithms look like different tricks, but the slides nail it: each \"always includes mechanisms for tuning between exploration and exploitation.\" Over-exploit and the whole population collapses into sameness (the superstar / premature convergence) — the same dial you turn every day in LLM sampling, RAG retrieval, even choosing a research topic.",
    "tag": "模型原理"
  },
  {
    "id": "37",
    "slug": "reward-is-rl-loss-credit-assignment",
    "title": "獎勵是 RL 的 loss，難的是信用分配——Bellman／TD／Q 都在用估計的未來回填現在",
    "title_en": "Reward Is RL's Loss; the Hard Part Is Credit Assignment — Bellman/TD/Q All Backfill the Present with the Estimated Future",
    "summary": "投影片講得很白：獎勵驅動 RL agent 的行為，就像 loss 驅動監督式學習。難的不是拿到獎勵，而是信用分配——一連串動作後才有回饋，怎麼知道是哪一步的功勞？Bellman、TD、Q-learning 的共同招式，就是用「估計的未來價值」回填「現在的價值」。",
    "summary_en": "The slides say it plainly: reward drives an RL agent's behavior the way loss drives supervised learning. The hard part isn't getting the reward — it's credit assignment: feedback comes after a series of actions, so which step gets the credit? Bellman, TD, and Q-learning share one move: backfill the present value using the estimated future value.",
    "tag": "代理工程"
  },
  {
    "id": "38",
    "slug": "games-exhaustive-dream-meets-explosion",
    "title": "遊戲 AI 的故事：窮舉求最優的夢，撞上組合爆炸後認輸轉向",
    "title_en": "The Story of Game AI: the Dream of Exhaustive Optimality Meets Combinatorial Explosion, and Surrenders",
    "summary": "Minimax 的夢是「窮舉到底就最優」，半世紀撐起遊戲 AI。但組合爆炸把它打醒——圍棋有 10¹⁷⁰ 個狀態，比宇宙的原子還多。於是整個領域認輸、轉向：minimax→MCTS（取樣式、邊玩邊學＝RL），手工評估函數→機器學習。而「沒有全樹就只能靠估計」正是你 faithfulness 母題的遊戲版。",
    "summary_en": "Minimax's dream is \"search exhaustively and you're optimal,\" and it carried game AI for half a century. But combinatorial explosion broke it — Go has 10¹⁷⁰ states, more than the atoms in the universe. So the field surrendered and pivoted: minimax → MCTS (sampled, learning-while-playing = RL), hand-crafted evaluation → machine learning. And \"no full tree means you live on an estimate\" is the game-playing version of your faithfulness thesis.",
    "tag": "代理工程"
  },
  {
    "id": "39",
    "slug": "simclr-loss-is-not-objective",
    "title": "SimCLR 實作：loss 下降 ≠ 學得好——對比學習逼你用下游任務驗證表徵",
    "title_en": "SimCLR in Practice: Falling Loss ≠ Good Representations — Contrastive Learning Forces You to Verify via a Downstream Task",
    "summary": "SimCLR 用「在 2N 張圖裡找出自己的擴增雙胞胎」當作一個分類問題，NT-Xent 其實就是對比版的 cross-entropy。但最該帶走的實作教訓是：訓練 loss 一路下降，不代表表徵變好——因為 loss≠objective。你得用 linear probing 或 kNN monitor 這種獨立的下游任務去驗證。這正是「不自評、要外部驗證」的動手版。",
    "summary_en": "SimCLR treats \"find your augmented twin among 2N images\" as a classification problem, and NT-Xent is really contrastive cross-entropy. But the key implementation lesson: a steadily falling training loss does NOT mean the representation improved — because loss ≠ objective. You must verify with an independent downstream task like linear probing or a kNN monitor. This is the hands-on version of \"don't grade yourself; verify externally.\"",
    "tag": "模型原理"
  },
  {
    "id": "40",
    "slug": "data-centric-bias-variance-knobs",
    "title": "資料才是主角：自建資料集的每個實驗，都是在轉 bias-variance 旋鈕",
    "title_en": "Data Is the Real Lever: Every Experiment on a Hand-Built Dataset Is Turning the Bias-Variance Knob",
    "summary": "演算法常被談得比資料多，但模型好壞由資料決定——這就是 data-centric AI。自己動手建一個資料集、跑監督式學習時，那些實驗軸（資料量、類別平衡、SMOTE、資料增強、PCA/autoencoder 降維）其實都是在實際操作 bias-variance 旋鈕；而「必用交叉驗證」就是「不准用訓練誤差幫自己打分」的硬性落地。",
    "summary_en": "Algorithms get talked about more than data, but a model's quality is decided by its data — that's data-centric AI. When you build a dataset yourself and run supervised learning, the experiment axes (amount of data, class balance, SMOTE, augmentation, PCA/autoencoder dimensionality reduction) are all hands-on ways of turning the bias-variance knob; and \"cross-validation is mandatory\" is the concrete enforcement of \"don't grade yourself on training error.\"",
    "tag": "AI 工程"
  },
  {
    "id": "41",
    "slug": "rl-is-hard-sandbox-reward-hacking",
    "title": "RL 出了紙上就難訓練：標準沙盒讓你可控地撞上信用分配與探索利用",
    "title_en": "RL Is Hard the Moment You Leave Paper: a Standard Sandbox Lets You Hit Credit Assignment and Explore-Exploit Under Control",
    "summary": "「RL 比簡單分類器難訓練」是公認的——而它難，不是意外：信用分配、探索vs利用、組合爆炸這三個難題，在實戰裡同時發作。Gymnasium 這種標準化環境之所以重要，正是「遊戲＝真實世界的沙盒」的動手版：可控、安全、快速。而 reward shaping 最危險——你以為在幫忙，常常是在教 agent 鑽漏洞。",
    "summary_en": "\"RL is harder to train than a simple classifier\" is well known — and it's hard for a reason, not by accident: credit assignment, exploration-vs-exploitation, and combinatorial explosion all fire at once in practice. A standardized environment like Gymnasium matters because it's the hands-on form of \"games are sandboxes of the real world\": controllable, safe, fast. And reward shaping is the most dangerous part — you think you're helping, but you're often teaching the agent to game the reward.",
    "tag": "代理工程"
  },
  {
    "id": "42",
    "slug": "motion-planning-search-meets-physics",
    "title": "機器人的 motion planning：把抽象搜尋落進物理世界，就得加上避碰、平滑與回授",
    "title_en": "Robot Motion Planning: Drop Abstract Search into the Physical World and You Must Add Collision-Avoidance, Smoothing, and Feedback",
    "summary": "機器人的動作規劃，骨子裡就是圖上的最短路徑搜尋（Dijkstra／A*）——但一旦落進真實世界，光是「短」不夠：路徑還要避碰、平滑、符合車子的運動限制。於是它拆成 path planning（只管空間）＋ trajectory planning（加上時間與速度）＋ feedback control（因為現實會偏離計畫，得閉環修正）。",
    "summary_en": "A robot's motion planning is, at its core, shortest-path search on a graph (Dijkstra / A*) — but the moment it enters the real world, \"short\" isn't enough: the path must also avoid collisions, be smooth, and respect the vehicle's motion limits. So it splits into path planning (spatial only) + trajectory planning (adding time and speed) + feedback control (because reality drifts from the plan, you must close the loop and correct).",
    "tag": "代理工程"
  },
  {
    "id": "43",
    "slug": "pid-present-past-future-of-error",
    "title": "PID：用誤差的現在、過去、未來來修正——feedback control 的靈魂是不信計畫、量現實",
    "title_en": "PID: Correcting with the Present, Past, and Future of the Error — Feedback Control's Soul Is Distrust the Plan, Measure Reality",
    "summary": "自駕車怎麼把規劃好的路徑在現實裡開出來？靠 feedback control：量測「參考值 − 感測到的真實輸出」當誤差，持續修正。PID 把這件事拆成誤差的三個時間向度——P 看現在、I 記過去、D 看未來。P 單獨會留下穩態誤差，I 補記憶卻會過衝，D 用變化率阻尼。這就是「不信開環計畫、量現實來校正」的母題。",
    "summary_en": "How does a self-driving car actually drive the path it planned, in the real world? Feedback control: measure \"reference − the sensed real output\" as error, and correct continuously. PID splits this into three time axes of the error — P sees the present, I remembers the past, D anticipates the future. P alone leaves steady-state error, I adds memory but overshoots, D uses the rate of change to damp. This is the \"distrust the open-loop plan, measure reality to correct\" theme.",
    "tag": "代理工程"
  },
  {
    "id": "44",
    "slug": "rl-end-of-control-ladder-value-vs-policy",
    "title": "RL 是控制階梯的盡頭：沒模型又非線性時才上 model-free，而學 policy 有兩條路",
    "title_en": "RL Is the End of the Control Ladder: Go Model-Free When You Have No Model and It's Nonlinear — and There Are Two Roads to a Policy",
    "summary": "控制演算法是一道階梯——PID → pure-pursuit → Stanley → LQR → model-free RL，越往上處理越複雜；RL 是盡頭：當你沒有環境模型、系統又非線性，才跳上去。而 model-free RL 學 policy 有兩條路：value-based（學 Q 再貪婪，就是卡 37）vs policy-based（直接學 π）。policy gradient 的死穴是取樣沒效率，PPO 用「一次別改太多」的信賴域來解。",
    "summary_en": "Control algorithms form a ladder — PID → pure-pursuit → Stanley → LQR → model-free RL, each handling more complexity; RL is the end: you jump to it when you have no model of the environment and the system is nonlinear. And model-free RL has two roads to a policy: value-based (learn Q then act greedily — that's card 37) vs policy-based (directly learn π). Policy gradient's weakness is sample inefficiency, which PPO fixes with a \"don't change too much at once\" trust region.",
    "tag": "代理工程"
  },
  {
    "id": "45",
    "slug": "slam-predict-correct-loop-closure",
    "title": "SLAM：估計＋校正母題最純的化身——推算讓誤差滾雪球，觀測與 loop closure 把它拉回來",
    "title_en": "SLAM: the Purest Form of the Estimate-then-Correct Theme — Dead Reckoning Snowballs Error, Observation and Loop Closure Pull It Back",
    "summary": "SLAM 要一邊建未知環境的地圖、一邊在圖裡定位自己——雞生蛋的難題。它的骨架正是整站的母題：用運動模型一步步「推算」位置，誤差會滾雪球（位置不確定性越滾越大）；再靠「觀測」看到地標把估計拉回來。而 loop closure——認出「我來過這裡」——就是用一個獨立證據，一次修掉累積的漂移。",
    "summary_en": "SLAM must build a map of an unknown environment while simultaneously locating itself within it — a chicken-and-egg problem. Its skeleton is the site's recurring theme: \"predict\" your pose step by step with a motion model (error snowballs, location uncertainty grows), then \"correct\" it by observing landmarks. And loop closure — recognizing \"I've been here before\" — uses one piece of independent evidence to wipe out accumulated drift in a single stroke.",
    "tag": "代理工程"
  },
  {
    "id": "46",
    "slug": "slam-graph-optimization-least-squares-consensus",
    "title": "SLAM 的 graph 最佳化：量測互相矛盾時，不二選一，而是最小平方求共識",
    "title_en": "SLAM's Graph Optimization: When Measurements Conflict, Don't Pick One — Least-Squares Finds the Consensus",
    "summary": "卡 45 的 loop closure 一旦發生，就會製造矛盾——追蹤說「我在 0.2」，loop closure 說「我在 0」。SLAM back-end 的 graph 最佳化不挑一個信，而是把所有約束寫成誤差、用加權最小平方找「對全部量測總誤差最小」的那組位置。權重是資訊矩陣（協方差倒數）＝你多信這個量測。這其實就是 MAP／MLE。",
    "summary_en": "Once card 45's loop closure fires, it creates a contradiction — tracking says \"I'm at 0.2,\" loop closure says \"I'm at 0.\" SLAM's graph optimization doesn't trust one over the other; it writes every constraint as an error and uses weighted least squares to find the poses that minimize the total error over all measurements. The weight is the information matrix (inverse covariance) = how much you trust each measurement. This is exactly MAP/MLE.",
    "tag": "模型原理"
  },
  {
    "id": "47",
    "slug": "visual-slam-inverse-problem-direct-indirect",
    "title": "視覺 SLAM 是反問題：相機把 3D 壓成 2D，你得從影像反推——indirect 比幾何、direct 比像素",
    "title_en": "Visual SLAM Is an Inverse Problem: the Camera Squashes 3D into 2D, So You Reconstruct from Images — Indirect Compares Geometry, Direct Compares Pixels",
    "summary": "相機就是一個已知的投影：K[R|t] 把 3D 世界壓成 2D 影像，過程中丟掉了深度。所以視覺 SLAM 是個反問題——從一堆 2D 觀測反推相機位姿與 3D 結構。兩幀之間怎麼對上有兩條路：indirect 先抽特徵點、最小化幾何重投影誤差；direct 直接比像素灰階、最小化光度誤差。選哪種誤差，就是又一次「選 loss＝選世界觀」。",
    "summary_en": "A camera is a known projection: K[R|t] squashes the 3D world into a 2D image, throwing away depth. So visual SLAM is an inverse problem — reconstruct the camera pose and 3D structure from 2D observations. Matching two frames has two roads: indirect extracts feature points and minimizes geometric reprojection error; direct compares pixel intensities and minimizes photometric error. Which error you pick is, once again, \"choosing a loss = choosing a worldview.\"",
    "tag": "代理工程"
  },
  {
    "id": "48",
    "slug": "deep-learning-for-slam-consistency-self-supervision",
    "title": "深度學習進 SLAM：把手工估計器換成學出來的，沒有標註時就用「一致性」自我監督",
    "title_en": "Deep Learning for SLAM: Replace Hand-Designed Estimators with Learned Ones — and When There's No Label, Use Consistency as Self-Supervision",
    "summary": "深度學習進 SLAM，做的就是把古典 pipeline 裡一個個手工設計的估計器換成學出來的——DeepVO 最激進，直接用 CNN+RNN 把整條 pipeline 端到端換掉。但最該帶走的是：沒有 ground truth 時，怎麼訓？用「一致性」當自我監督——往前算的光流該等於往後算的、左眼看的該對得上右眼、渲染出的影像該像真實影像。一致性，就是沒有金標時唯一的校正訊號。",
    "summary_en": "Deep learning for SLAM replaces the hand-designed estimators in the classical pipeline with learned ones — DeepVO being the most radical, swapping the whole pipeline end-to-end with a CNN+RNN. But the key takeaway: with no ground truth, how do you train? Use consistency as self-supervision — the forward flow should equal the backward flow, the left eye should match the right, the rendered image should look like the real one. Consistency is the only correction signal when there is no gold standard.",
    "tag": "代理工程"
  },
  {
    "id": "49",
    "slug": "rrt-sampling-vs-graph-search-planning",
    "title": "A* vs RRT*：窮舉網格的最優 vs 隨機取樣的可擴展——空間大到不能窮舉時，就撒點",
    "title_en": "A* vs RRT*: Grid Exhaustion's Optimality vs Random Sampling's Scalability — When the Space Is Too Big to Exhaust, Sample It",
    "summary": "HW1 要你用 A* 和 RRT* 兩種方法都解一次路徑規劃，而它們正是兩種世界觀。A* 把空間切成網格、系統地搜，最優但維度一高、解析度一細就爆掉。RRT 改成在連續空間隨機撒點、長出一棵樹，機率完備、能擴展到高維，RRT* 再靠 rewire 漸近逼近最優。空間大到不能窮舉時就撒點——這跟遊戲 AI 從 minimax 轉 MCTS 是同一招。",
    "summary_en": "HW1 asks you to solve path planning with both A* and RRT*, and they are two worldviews. A* chops space into a grid and searches systematically — optimal, but it blows up as dimension rises or resolution gets finer. RRT instead samples random points in continuous space and grows a tree — probabilistically complete, scalable to high dimensions, and RRT* rewires to approach optimality asymptotically. When the space is too big to exhaust, sample it — the same move as game AI going from minimax to MCTS.",
    "tag": "代理工程"
  },
  {
    "id": "50",
    "slug": "lateral-control-geometry-feedback-optimal",
    "title": "方向盤怎麼打：pure-pursuit 看幾何、Stanley 盯誤差、LQR 算最優——三種哲學的階梯",
    "title_en": "How to Steer: Pure-Pursuit Looks at Geometry, Stanley Watches the Error, LQR Computes the Optimum — a Ladder of Three Philosophies",
    "summary": "HW2 要你讓車沿著規劃好的路徑開，核心是橫向（方向盤）控制，而它有三種哲學，剛好是一道階梯：pure-pursuit 純看幾何——追前方一個 lookahead 點；Stanley 盯當下誤差——把橫向偏差和朝向偏差回授修正；LQR 算最優——有車體模型，最小化一個二次代價，在「跟得準」與「別亂打方向盤」之間取最優權衡。越往上，要的模型知識越多。",
    "summary_en": "HW2 asks you to drive a car along a planned path, and the heart of it is lateral (steering) control, which comes in three philosophies forming a ladder: pure-pursuit is pure geometry — chase a lookahead point ahead on the path; Stanley watches the current error — feed back the cross-track and heading deviation; LQR computes the optimum — with a vehicle model, it minimizes a quadratic cost, trading off \"track accuracy\" against \"don't thrash the wheel.\" The higher you climb, the more model knowledge you need.",
    "tag": "代理工程"
  },
  {
    "id": "51",
    "slug": "rl-reward-observation-design-is-the-job",
    "title": "RL 真正的工程在 reward 與 observation 的設計——演算法是最不難的部分",
    "title_en": "The Real Engineering in RL Is Designing the Reward and the Observation — the Algorithm Is the Easy Part",
    "summary": "HW3 一半是用 PPO 讓車沿路徑走（reward 現成、清楚），另一半是替 Proly 遊戲 agent「設計 reward 和 observation」——後者才是 RL 真正難的地方。演算法 PPO 是現貨；成敗取決於你怎麼定獎勵、給 agent 看什麼。設計 reward＝把「什麼叫做好」寫進系統，很容易獎勵到鑽漏洞的捷徑；設計 observation＝決定 agent 看得到什麼，看不到的它永遠學不會。",
    "summary_en": "Half of HW3 is using PPO to make a car follow a path (the reward is given and clear); the other half is designing the reward and observation for a Proly game agent — and that half is where RL is actually hard. PPO the algorithm is a commodity; success hinges on how you define the reward and what you let the agent see. Designing the reward writes \"what counts as good\" into the system, and it's easy to reward a loophole-exploiting shortcut; designing the observation decides what the agent can perceive, and it can never learn what it can't see.",
    "tag": "代理工程"
  },
  {
    "id": "52",
    "slug": "perception-for-navigation-detection-vs-segmentation",
    "title": "導航要先看懂世界：偵測給你「哪裡有什麼」、分割給你「每個像素是什麼」",
    "title_en": "Navigation Starts with Understanding the World: Detection Tells You Where Things Are, Segmentation Tells You What Every Pixel Is",
    "summary": "機器人要導航，得先把原始像素變成規劃器讀得懂的世界。HW4 要你訓一個 YOLO 做兩件事：偵測（框出目的地、障礙——稀疏的「哪裡有什麼」）和分割（判斷每個像素是路/牆/橋/河——稠密的「每個像素是什麼」）。偵測到障礙就繞開，分割出可走區域就知道往哪走。而你得自己在虛擬環境蒐資料、設計類別——感知的上限，又是被你蒐的資料鎖死。",
    "summary_en": "To navigate, a robot must first turn raw pixels into a world the planner can read. HW4 asks you to train a YOLO to do two things: detection (box the destination and obstacles — a sparse \"where are things\") and segmentation (label every pixel as road/wall/bridge/river — a dense \"what is every pixel\"). Detect an obstacle and route around it; segment the traversable region and you know where to go. And you must collect data in a virtual environment and design the categories yourself — so perception's ceiling is, once again, set by the data you gather.",
    "tag": "代理工程"
  },
  {
    "id": "53",
    "slug": "tests-are-the-spec-you-own-what-you-merge",
    "title": "AI 寫的程式，測試是你交出去的規格；你 merge 的，你負責",
    "title_en": "When AI Writes the Code, Tests Are the Spec You Hand Over — and You Own What You Merge",
    "summary": "AI 很會寫「看起來對」的程式——但看起來對不等於做對：HumanEval 只認「通過測試」不認「像參考答案」，Veracode 測逾百模型有 45% 引入漏洞，BaxBench 的正確後端約一半仍可被攻破。所以真正的交付物不是程式碼（那可重生），而是你寫的測試——它把「怎樣算對」釘死成可執行的規格。而一段文字規格可以被讀成好幾種意思，你不能執行一段文字。最後：當 AI 寫的程式出錯，負責的是按下 merge 的人；「AI 寫的」不該出現在 bug report、事故檢討或成績申訴裡。",
    "summary_en": "AI is great at code that looks right — but looking right isn't being right: HumanEval only counts a sample correct if it passes the tests, not if it resembles a reference; Veracode found 45% of 100+ models introduced vulnerabilities; about half of BaxBench's correct backends were still exploitable. So the real deliverable isn't the code (that's regenerable) — it's the tests you write, which pin down what 'right' means as an executable spec. A prose spec can be read several ways, and you can't run a paragraph. Finally: when AI-written code is wrong, the person who hit merge owns it; 'the AI wrote it' does not belong in a bug report, an incident review, or a grade appeal.",
    "tag": "軟體工程"
  },
  {
    "id": "54",
    "slug": "self-debugging-loop-diagnose-before-fix-stop-rule",
    "title": "用 AI 除錯要像科學家：先診斷再修、三次無進展就停、沒 traceback 就先寫一個會失敗的測試",
    "title_en": "Debug with AI Like a Scientist: Diagnose Before You Fix, Stop After Three Attempts, and When There's No Traceback, Write a Failing Test First",
    "summary": "跟 AI 跑除錯迴圈很便宜（貼錯誤→要診斷→修→再跑），危險的是不經思考地一直跑。三個紀律把它從「亂猜」變「科學」：① 先診斷再修——要 AI 給「三個可能原因＋各自怎麼驗」，驗證那步你自己做（沒驗過的原因只是講得很順的猜測，建立在錯診斷上的修一定錯）；② 停損規則——同一個問題三次無進展就停，換更小的例子、更清楚的規格、或自己讀；動手前先 git commit，永遠回得去；③ 沒有 traceback 的 bug（答錯、太慢、不安全都不會 crash）要先寫成一個會失敗的測試，迴圈才有靶、你才知道何時算修完。",
    "summary_en": "Running a debug loop with AI is cheap (paste the error, ask for a diagnosis, fix, run again); the danger is running it without thinking. Three disciplines turn it from guessing into science: (1) Diagnose before you fix — ask AI for 'three possible causes and how to check each,' but do the checking yourself (an unchecked cause is just a fluent guess, and a fix built on a wrong diagnosis is wrong however confident it sounds); (2) a stop rule — three attempts with no progress on the same problem, then stop and change something (a smaller example, a clearer spec, or read it yourself); git commit before you start so you can always go back; (3) a bug with no traceback (wrong answers, slow runs, security holes don't crash) must first be turned into a failing test, so the loop has a target and you know when you're done.",
    "tag": "軟體工程"
  },
  {
    "id": "55",
    "slug": "four-engineering-mindsets",
    "title": "四大工程思維：一層疊一層的能力槓桿階梯",
    "title_en": "Four Engineering Mindsets — A Layered Leverage Ladder for AI Capability",
    "summary": "讓 AI 從「只能接話」變成「能自主完成任務並越做越好」的四層槓桿：Prompt → Context → Harness → Loop，不是並列選項，是一層墊一層。",
    "summary_en": "Four layers of leverage that take AI from \"just completing text\" to \"finishing tasks autonomously and improving over time\" — Prompt → Context → Harness → Loop — not parallel options but a stack where each rests on the one below.",
    "tag": "AI 工程"
  },
  {
    "id": "56",
    "slug": "aima-ch01-rational-agent",
    "title": "AIMA Ch01：AI 的四種定義與理性代理人框架",
    "title_en": "AIMA Ch01: Four Definitions of AI and the Rational Agent Framework",
    "summary": "R&N 提出 AI 的四種定義，最終選「理性代理人」：不是模仿人，而是在給定知識下最大化績效期望值。",
    "summary_en": "R&N offer four definitions of AI, then commit to the 'rational agent': not mimicking humans, but maximising expected performance given available knowledge.",
    "tag": "AI/AIMA"
  },
  {
    "id": "57",
    "slug": "aima-ch02-intelligent-agents",
    "title": "AIMA Ch02：理性代理、PEAS 與代理架構階梯",
    "title_en": "AIMA Ch02: Rational Agents, PEAS, and the Agent Architecture Ladder",
    "summary": "AI 的統一框架是「代理」：感測環境、依績效量度選行動；PEAS 刻劃任務，七維環境決定選哪種架構——從簡單反射到學習型五級。",
    "summary_en": "The unifying AI framework is 'agent': perceive the environment, select actions to maximise a performance measure. PEAS describes the task; seven environment dimensions determine which architecture—simple reflex through learning agent—is appropriate.",
    "tag": "AI/AIMA"
  },
  {
    "id": "58",
    "slug": "linux-kernel-module-basics",
    "title": "Linux Kernel Module：動態插拔的 Kernel 擴充單元",
    "title_en": "Linux Kernel Module: Dynamically Loadable Kernel Extensions",
    "summary": "Kernel module 讓你在不重新編譯 kernel 的情況下動態擴充功能；代價是不能用 C 標準函式庫，也不能假設自己跑在 user space。",
    "summary_en": "Kernel modules let you extend the kernel at runtime without recompiling it — the trade-off is losing the C standard library and all user-space assumptions.",
    "tag": "Linux"
  },
  {
    "id": "59",
    "slug": "linux-char-device-driver",
    "title": "Character Device Driver：用 file_operations 把裝置接進 VFS",
    "title_en": "Character Device Driver: Hooking a Device into the VFS via file_operations",
    "summary": "字元裝置讓 user-space 程式可以像讀寫普通檔案一樣操作硬體；misc_register 是最簡潔的做法，自動搞定裝置號碼和 /dev/ 節點。",
    "summary_en": "Character devices let user-space programs interact with hardware exactly like a regular file. `misc_register` is the cleanest path — it handles device numbers and /dev node creation automatically.",
    "tag": "Linux"
  },
  {
    "id": "60",
    "slug": "kernel-user-data-transfer",
    "title": "Kernel-User Space 資料轉移：copy_to_user / copy_from_user",
    "title_en": "Kernel↔User Space Data Transfer: copy_to_user / copy_from_user",
    "summary": "Kernel 和 user space 有各自獨立的位址空間；直接解參考 user pointer 是未定義行為。正確做法是透過 copy_to_user / copy_from_user 安全搬資料。",
    "summary_en": "Kernel and user space have separate address spaces. Dereferencing a user pointer directly is undefined behavior — always use `copy_to_user` / `copy_from_user`.",
    "tag": "Linux"
  },
  {
    "id": "61",
    "slug": "kernel-mutex",
    "title": "Kernel Mutex：DEFINE_MUTEX 與 mutex_trylock 防競態",
    "title_en": "Kernel Mutex: DEFINE_MUTEX and mutex_trylock for Race-Free Device Access",
    "summary": "Kernel 的共用資料要靠 mutex 保護；字元裝置的慣用做法是在 open 用 trylock（已鎖就回 EBUSY），在 release 解鎖，讓同一時間只有一個行程能存取裝置。",
    "summary_en": "Shared kernel data needs mutex protection. The idiomatic character device pattern uses `trylock` in open (returns `EBUSY` if already locked) and `unlock` in release — ensuring only one process accesses the device at a time.",
    "tag": "Linux"
  },
  {
    "id": "62",
    "slug": "proc-filesystem",
    "title": "/proc 虛擬檔案系統：Kernel 資訊出口的輕量化管道",
    "title_en": "/proc Virtual Filesystem: Lightweight Kernel Information Export",
    "summary": "/proc 是 kernel 把內部狀態暴露給 user-space 的虛擬 FS；比字元裝置更輕量，不需要 major/minor number，適合唯讀的診斷資訊輸出。",
    "summary_en": "/proc is a virtual filesystem the kernel uses to expose internal state to user-space. Lighter than a character device — no major/minor number required. Ideal for read-only diagnostic exports.",
    "tag": "Linux"
  },
  {
    "id": "63",
    "slug": "system-calls",
    "title": "System Call：User-Space 進 Kernel 的唯一正門",
    "title_en": "System Calls: The Only Legitimate Gate from User-Space into the Kernel",
    "summary": "System call 是 user-space 程式唯一能合法進入 kernel 的路徑；x86 透過 `syscall` 指令，RISC-V 透過 `ecall`，完成特權切換（ring 3 → ring 0）。",
    "summary_en": "A system call is the only legitimate path from user-space into the kernel. On x86 it uses the `syscall` instruction; on RISC-V, `ecall`. Both trigger a privilege-level transition (user mode → kernel mode).",
    "tag": "Linux"
  },
  {
    "id": "64",
    "slug": "blocking-processes-waitqueue",
    "title": "Blocking 與 Wait Queue：讓 Kernel 優雅等待事件",
    "title_en": "Blocking and Wait Queues: Letting the Kernel Wait for Events Gracefully",
    "summary": "當 kernel 需要等待事件（硬體就緒、資料到達），不應 busy-wait；用 wait queue 讓行程睡眠，事件發生時 wake_up 喚醒，CPU 在等待期間可排班其他工作。",
    "summary_en": "When the kernel needs to wait for an event (hardware ready, data arrived), it should not busy-wait. Use a wait queue to put the process to sleep; call `wake_up` when the event fires. The CPU is free to schedule other work while waiting.",
    "tag": "Linux"
  },
  {
    "id": "65",
    "slug": "interrupt-handlers",
    "title": "中斷處理：Top Half 要快，Bottom Half 才做事",
    "title_en": "Interrupt Handlers: Top Half Must Be Fast, Bottom Half Does the Work",
    "summary": "中斷處理器跑在中斷情境（不能睡眠、不能用 mutex），必須極快完成；真正的工作放到 bottom half（tasklet 或 workqueue）在 process context 完成。",
    "summary_en": "Interrupt handlers run in interrupt context — no sleeping, no mutex. They must finish fast. Actual work goes into the bottom half (tasklet or workqueue) which runs in process context where sleeping is allowed.",
    "tag": "Linux"
  },
  {
    "id": "66",
    "slug": "process-fork-exec",
    "title": "Process 生命週期：fork / exec / wait 三步曲",
    "title_en": "Process Lifecycle: The fork / exec / wait Trilogy",
    "summary": "Unix process model 三個核心 syscall：fork 複製行程、exec 替換映像、wait 收割殭屍。理解這三步是寫 shell、daemon 或任何多行程程式的基礎。",
    "summary_en": "Three core syscalls define the Unix process model — fork copies a process, exec replaces its image, wait reaps the zombie. Understanding this trilogy is fundamental to writing shells, daemons, or any multiprocess program.",
    "tag": "Linux"
  },
  {
    "id": "67",
    "slug": "shared-memory-ipc",
    "title": "Shared Memory IPC：最快的行程間通訊",
    "title_en": "Shared Memory IPC: The Fastest Inter-Process Communication",
    "summary": "Shared memory 讓多個行程直接共用同一塊實體記憶體，資料不需複製，是所有 IPC 機制中吞吐量最高的；代價是必須自行用 semaphore 或 mutex 協調存取。",
    "summary_en": "Shared memory lets multiple processes map the same physical memory — no copying, maximum throughput. The tradeoff is that you must coordinate access yourself with a semaphore or mutex.",
    "tag": "Linux"
  },
  {
    "id": "68",
    "slug": "posix-threads-mutex",
    "title": "POSIX Threads：共享記憶體的並行模型",
    "title_en": "POSIX Threads: The Shared-Memory Concurrency Model",
    "summary": "Pthread 讓同一行程內多條執行緒共享位址空間，省去 IPC 的複製開銷；mutex 保護共享狀態，condition variable 讓執行緒等待條件成立而非 busy-wait。",
    "summary_en": "Pthreads run multiple threads within one process, sharing the address space — no IPC copying. Mutex guards shared state; condition variables let threads wait for conditions without spinning.",
    "tag": "Linux"
  },
  {
    "id": "69",
    "slug": "page-replacement",
    "title": "分頁置換演算法：LRU、LFU 與 Working Set",
    "title_en": "Page Replacement Algorithms: LRU, LFU, and Working Set",
    "summary": "當實體記憶體滿了，OS 要決定踢出哪個分頁；OPT 是理論上限，LRU 以歷史替代未來，LFU 看頻率，Clock 是 LRU 的低成本近似。理解這些演算法是 OS 課的核心題型。",
    "summary_en": "When physical memory is full, the OS must evict a page. OPT (optimal) is the theoretical ceiling. LRU approximates it with recency, LFU with frequency, Clock with a cheap bit-based approximation of LRU.",
    "tag": "Linux"
  },
  {
    "id": "70",
    "slug": "fuse-userspace-fs",
    "title": "FUSE：在 User-Space 實作檔案系統",
    "title_en": "FUSE: Implementing a Filesystem in User Space",
    "summary": "FUSE (Filesystem in Userspace) 讓你用普通使用者程式碼實作完整的 Linux 檔案系統，不用寫 kernel module；VFS 把操作透過 /dev/fuse 轉發，程序回傳結果，對上層完全透明。",
    "summary_en": "FUSE lets you implement a fully functional Linux filesystem as a regular user-space program — no kernel module needed. The kernel's VFS layer proxies all filesystem calls through /dev/fuse to your process, which handles them and returns results transparently.",
    "tag": "Linux"
  },
  {
    "id": "71",
    "slug": "booting-bootloader-kernel",
    "title": "開機流程：從按下電源到 Kernel 接手",
    "title_en": "Booting: From Power-On to Kernel Handoff",
    "summary": "按下電源後，CPU 從固定位址取第一條指令，經 ROM Bootloader → 二階段 Bootloader（GRUB/U-Boot）→ 解壓 kernel image → 跳進 start_kernel()，整個過程在任何 OS 控制之前完成。",
    "summary_en": "Power-on starts the CPU at a fixed reset vector. Control passes through ROM bootloader → second-stage bootloader (GRUB/U-Boot) → decompress kernel image → jump to start_kernel(). All of this happens before any OS code runs.",
    "tag": "Linux"
  },
  {
    "id": "72",
    "slug": "memory-allocators-buddy-slab",
    "title": "記憶體分配器：Buddy System 與 Slab",
    "title_en": "Memory Allocators: Buddy System and Slab",
    "summary": "Linux 實體記憶體用 Buddy System 管理（以 2^n 頁為單位，合併鄰居消除碎片）；小物件用 Slab/SLUB 分配器在 buddy 頁上切割，避免頻繁走 buddy 的高開銷。",
    "summary_en": "Linux manages physical memory with the Buddy System — allocate/free in power-of-two page blocks, merge freed \"buddies\" to defragment. Small kernel objects use the Slab allocator which carves up buddy pages into fixed-size caches, avoiding repeated costly buddy calls.",
    "tag": "Linux"
  },
  {
    "id": "73",
    "slug": "virtual-memory-paging",
    "title": "虛擬記憶體與分頁：每個行程都有自己的位址空間",
    "title_en": "Virtual Memory and Paging: Every Process Gets Its Own Address Space",
    "summary": "虛擬記憶體用多層 Page Table 把每個行程的虛擬位址映射到實體位址；TLB 快取最近的映射；Page Fault 是 OS 的入口，可用來實作 COW、demand paging、swap。",
    "summary_en": "Virtual memory uses a multi-level page table to map each process's virtual addresses to physical ones. The TLB caches recent mappings. Page faults are the kernel's hook for copy-on-write, demand paging, and swap-in.",
    "tag": "Linux"
  },
  {
    "id": "74",
    "slug": "vfs-virtual-filesystem",
    "title": "VFS：統一的虛擬檔案系統抽象層",
    "title_en": "VFS: The Unified Virtual Filesystem Abstraction",
    "summary": "VFS (Virtual File System) 是 Linux 的檔案系統抽象層，讓 ext4、tmpfs、procfs、FUSE 以及網路 FS 都能接受相同的 open/read/write/stat syscall；核心物件是 superblock、inode、dentry、file。",
    "summary_en": "VFS is Linux's filesystem abstraction — it lets ext4, tmpfs, procfs, FUSE, and network filesystems all respond to the same open/read/write/stat system calls. The four core objects are superblock, inode, dentry, and file.",
    "tag": "Linux"
  },
  {
    "id": "75",
    "slug": "kernel-synchronization",
    "title": "Kernel 同步：Spinlock、Semaphore 與 RCU",
    "title_en": "Kernel Synchronization: Spinlock, Semaphore, and RCU",
    "summary": "Kernel 同步工具依「是否可睡眠」和「讀/寫比例」分工：spinlock 用於中斷情境（不能睡眠），mutex/semaphore 用於行程情境（可睡眠），RCU 專為多讀少寫的資料結構設計。",
    "summary_en": "Kernel synchronization tools specialize by context and access pattern. Spinlock for interrupt context (non-sleeping). Mutex/semaphore for process context (can sleep). RCU (Read-Copy-Update) for read-mostly data structures — readers are lock-free and wait-free.",
    "tag": "Linux"
  },
  {
    "id": "76",
    "slug": "principles-dissolve-ai-anxiety",
    "title": "學 AI 的焦慮，解方不是追上工具，是站到工具之上",
    "title_en": "The Cure for AI-Learning Anxiety Isn't Catching Up with Tools — It's Standing Above Them",
    "summary": "我的觀察：學 AI 的焦慮多半來自一個錯置——把「學 AI」當成「追上每一個新工具」。工具每週換，追逐註定永遠落後。解方不是追得更快，是站到工具之上，理解那條不隨工具改版的工程思維階梯。",
    "summary_en": "My observation: the anxiety of learning AI mostly comes from one misframing — treating \"learning AI\" as \"catching up with every new tool.\" Tools change weekly; the chase is lost by design. The cure isn't chasing faster, it's standing above the tools — understanding the engineering-mindset ladder that doesn't change when the tools do.",
    "tag": "AI 工程"
  },
  {
    "id": "77",
    "slug": "ai-is-a-function-with-no-understanding",
    "title": "把 AI 去神祕化：它只是一個函數 fθ——但 fθ 有五層結構",
    "title_en": "Demystifying AI — It's Just a Function fθ, and That fθ Has Five Layers of Structure",
    "summary": "我的觀點：把 AI 降維成一個函數 fθ 只是第一刀。真正有用的，是把 fθ 攤開成一張概念圖——從神經元、層與深度、訓練，到通用逼近與「無理解」，五層結構層層相扣。看懂這張圖，你就看懂了為什麼它強、為什麼它會幻覺、為什麼要驗證。",
    "summary_en": "My view: downscaling AI to a function fθ is only the first cut. What's actually useful is unfolding fθ into a concept graph — from the neuron, through layers and depth and training, to universal approximation and \"no understanding\" — five tiers that interlock. Read the graph and you see why it's powerful, why it hallucinates, and why you must verify.",
    "tag": "模型原理"
  },
  {
    "id": "78",
    "slug": "ai-samples-not-computes",
    "title": "AI 每次不一樣，不是不穩定——它在抽樣，不是在算答案",
    "title_en": "AI Differs Every Time Not Because It's Unstable — It Samples, It Doesn't Compute an Answer",
    "summary": "我的觀點：AI 的「不確定」常被當成 bug，其實是刻意設計。創作要「一對多」，而函數做不到一對多，所以生成式 AI 改成「學一個機率分布、每次從裡面隨機抽一個」。看懂這點，溫度、幻覺、為什麼要驗證，三件事一次通。",
    "summary_en": "My view: AI's \"nondeterminism\" is often taken for a bug, but it's by design. Creation needs one-to-many, and a function can't do one-to-many, so generative AI instead learns a probability distribution and samples one result from it each time. See that, and temperature, hallucination, and why you must verify all click into place at once.",
    "tag": "模型原理"
  },
  {
    "id": "79",
    "slug": "debug-democratized-not-verification",
    "title": "Debug 能力民主化：下放了勇氣，沒下放判斷",
    "title_en": "Democratized Debugging: It Hands Out Courage, Not Judgment",
    "summary": "我的觀點：AI 讓人人都叫得出「一個修法」，卻沒讓人人都會「判斷修對了沒」。所以它民主化的是改動的勇氣，不是 debug 的能力——門檻只是從「會不會修」挪到「會不會發現自己沒修好」，而後者更隱形。",
    "summary_en": "My view: AI lets anyone summon a fix, but not judge whether it's correct. So what it democratizes is the courage to change code, not the ability to debug — the barrier just moves from 'can you fix it' to 'can you tell you haven't,' and the latter is far more invisible.",
    "tag": "研究觀點"
  },
  {
    "id": "80",
    "slug": "agent-produces-courses-capability-and-discipline",
    "title": "Agent 會產課了——問題不在「能不能」，在「可不可信」",
    "title_en": "Agents Can Produce Courseware Now — the Question Isn't 'Can They' but 'Can You Trust It'",
    "summary": "我的觀點：一個 agent 已能從一句概念一條龍產出可發佈的課（查證→原創論述→風格圖卡→建站）。但「能產課」不等於「能可信地產課」。能被商品化的是「產」，護城河是把課和教育 slop 分開的三道紀律：作者原創、獨立驗證、可追溯。自動化該自動化 Maker，人守觀點與授權。",
    "summary_en": "My view: an agent can already take a one-line concept end-to-end to a publishable lesson (research → original argument → styled figure → built site). But 'can produce courseware' is not 'can produce trustworthy courseware.' What's commoditized is the producing; the moat is the three disciplines that separate a lesson from educational slop: author-original stance, independent verification, traceable provenance. Automate the Maker; humans hold stance and authorization.",
    "tag": "研究觀點"
  },
  {
    "id": "81",
    "slug": "ai-os-nine-agent-classes-agentic-ready",
    "title": "AI OS 的九大類 Agent：填滿九格只是「組裝好」，不是「跑得起來」",
    "title_en": "The Nine Agent Classes of an AI OS: Filling the Nine Slots Is 'Assembled,' Not 'Agentic-Ready'",
    "summary": "我的觀點：一個「準備好跑 agent 的系統」可拆成四階段九大類組件——基礎設施、組裝代理、觸發、治理。但把九格填滿只是 assembled；真正 agentic-ready 還差兩件事：治理要縱貫每一階段（不是排在最後第九格），而且要補上這份清單沒有的 Context 與 Loop 兩維。",
    "summary_en": "My view: a system ready to run agents decomposes into four stages, nine classes — infrastructure, assembly, triggering, governance. But filling the nine slots is only 'assembled'; truly agentic-ready needs two more things: governance running through every stage (not parked as the ninth slot), plus the two dimensions this list omits — Context and Loop.",
    "tag": "研究觀點"
  },
  {
    "id": "82",
    "slug": "self-refinement-loop-not-self-scoring-gate",
    "title": "自我修正可以，自我「評分當閘門」不行——差在改輸出還是判驗收",
    "title_en": "Self-Correction Loops Are Fine; Self-Scoring Gates Are Not — The Line Is Revising Output vs. Judging Acceptance",
    "summary": "Context Engineering 綜述把 self-rewarding（同一模型既當答題者又當裁判、「最大化它發給自己的獎勵」）列為上進技術。我的觀點：這裡要切一刀——讓模型自己挑錯、改下一版（self-refinement loop）沒問題，那是在改輸出；但把「同一模型給自己打的分」當成能不能出貨的接受門檻，就是 maker=checker 崩塌，模型可對自己的 metric 作弊。驗收權不能交給被驗收的人。",
    "summary_en": "A Context Engineering survey lists self-rewarding — one model acting as both performer and judge, 'maximizing rewards it assigns itself' — as an advance. My view: draw a line. Letting a model spot its own errors and revise the next draft (a self-refinement loop) is fine — that is revising output. But using the same model's self-assigned score as the acceptance gate for shipping is a collapse of maker into checker, and the model can game its own metric. The right to accept cannot belong to the party being accepted.",
    "tag": "研究觀點"
  },
  {
    "id": "83",
    "slug": "next-token-context",
    "title": "「LLM 只是在猜下一個字」不是拆台，是座標——輸出＝P(下一字∣脈絡)，所以脈絡是你唯一的把手",
    "title_en": "\"An LLM Just Predicts the Next Word\" Isn't a Put-Down, It's a Coordinate System — Output = P(next∣context), So Context Is Your Only Lever",
    "summary": "我的觀點：「LLM 只是在猜下一個字」常被當成貶低，其實是座標。既然每個字都是從 P(下一字∣脈絡) 抽出來的，而模型是固定的、又讀不到你腦中的意圖——那你唯一能動的把手就是脈絡。所以 prompt／context 工程不是技巧集，是這條原理的直接推論。",
    "summary_en": "My view：\"an LLM just predicts the next word\" is taken as a put-down, but it's a coordinate system. Since every token is sampled from P(next∣context), and the model is fixed and can't read the intent in your head, the only lever you can move is the context. So prompt/context engineering isn't a bag of tricks — it's a direct corollary of the mechanism.",
    "tag": "模型原理"
  },
  {
    "id": "84",
    "slug": "choose-model",
    "title": "怎麼找適當的模型？——排行榜給你候選集，不給你答案；選型是「約束滿足」，不是挑第一名",
    "title_en": "How Do You Find the Right Model? — A Leaderboard Hands You a Shortlist, Not an Answer; Model Choice Is Constraint Satisfaction, Not Picking #1",
    "summary": "我的觀點：問「哪個模型最強」是問錯了。排行榜是座標、不是答案——它給你候選集與座標軸，不替你決策。真正的選型是在你的任務與約束（成本、延遲、資料邊界、可複現）下挑「夠用的最低檔」，而且排行榜本身是一個要被懷疑的 evaluator：平均分藏住你任務上的表現，群眾票測的是「討喜」不是「正確」。",
    "summary_en": "My view：asking \"which model is strongest\" is the wrong question. A leaderboard is a coordinate system, not an answer — it gives you a shortlist and axes, it doesn't decide for you. Real model choice is picking the lowest tier that's good enough under your task and constraints (cost, latency, data boundary, reproducibility), and the leaderboard is itself an evaluator you must distrust: averaged scores hide your-task performance, and crowd votes measure \"likeability,\" not \"correctness.\"",
    "tag": "AI 工程"
  },
  {
    "id": "85",
    "slug": "research-tools",
    "title": "怎麼挑研究工具？照研究階段選，別只盯影響指數——一張 Clarivate 工具地圖",
    "title_en": "How to Pick Research Tools? Choose by Research Stage, Don't Just Chase the Impact Factor — a Clarivate Tool Map",
    "summary": "我的觀點：挑研究工具常見的毛病，是把「影響指數（JIF）」當成萬用權威——選刊看它、評人看它、挑文看它。其實 JIF 只是「選期刊」那一階的一個期刊層級代理。正確做法是照研究階段對應工具（找文獻/選刊/驗索引/計量/書目），而且投稿前該先做的是「驗索引」防掠奪期刊，不是追高 JIF。",
    "summary_en": "My view：the common mistake in picking research tools is treating the Journal Impact Factor (JIF) as a universal authority — using it to choose venues, judge people, select papers. JIF is really just a journal-level proxy for the \"choose a venue\" stage. The right move is to map tools to research stages (search / venue / indexing check / metrics / references), and the thing to do before submitting is to verify indexing against predatory journals, not to chase a higher JIF.",
    "tag": "研究方法"
  },
  {
    "id": "86",
    "slug": "memory-is-rereading",
    "title": "AI 怎麼記得前面說過什麼？——「記得」是錯覺，注意力每一步把整個視窗重讀一遍",
    "title_en": "How Does AI Remember What Was Said? — \"Remembering\" Is an Illusion; Attention Re-reads the Whole Window Every Step",
    "summary": "我的觀點：問「AI 怎麼記得前面」其實問錯了方向。它沒有在「記得」——注意力機制讓模型每生成一個字，就把整個脈絡視窗重新讀一遍。沒有隱藏狀態、沒有長期記憶，視窗滿了舊的就被擠掉。所以「讓 AI 記得」不是模型能力問題，是 context 工程問題：要它記得什麼，就把什麼放進脈絡。",
    "summary_en": "My view：asking \"how does AI remember earlier text\" points the wrong way. It isn't remembering — attention re-reads the entire context window every time it generates a token. No hidden state, no long-term memory; when the window fills, the old gets pushed out. So \"making AI remember\" isn't a model-capability problem, it's a context-engineering one: whatever you want it to remember, put it in the context.",
    "tag": "模型原理"
  },
  {
    "id": "87",
    "slug": "chatbot-persona-not-guardrail",
    "title": "打造自己的對話機器人——做一個容易，負責任地做很難；persona 不是護欄",
    "title_en": "Building Your Own Chatbot — Easy to Make, Hard to Make Responsibly; a Persona Is Not a Guardrail",
    "summary": "我的觀點：做一個對話機器人就是一支 API ＋一段系統提示，很容易。難的是負責任地做。迎合、幻覺、資料邊界、模型主權與審查——這四個不是會自己好的 bug，是你一開始就要設計的約束。而系統提示給的是 persona（語氣、人設），不是護欄；它能換口氣，換不掉風險。",
    "summary_en": "My view：a chatbot is just an API plus a system prompt — easy. The hard part is doing it responsibly. Sycophancy, hallucination, data boundaries, model sovereignty and censorship — these four aren't bugs that fix themselves; they're constraints you design for from the start. And a system prompt gives a persona (tone, character), not a guardrail; it changes the voice, not the risk.",
    "tag": "AI 工程"
  },
  {
    "id": "88",
    "slug": "rag-faithfulness-not-stuffing",
    "title": "讓 AI 看懂你的世界 ≠ 把資料塞進去——RAG 的難點不是找到，是忠實",
    "title_en": "Letting AI See Your World ≠ Stuffing In Data — RAG's Hard Part Isn't Retrieval, It's Faithfulness",
    "summary": "我的觀點：「讓 AI 看懂你的世界」常被理解成「把資料切塊、建向量庫、檢索塞回去」。那只是第一步。真正的難點在：檢索到，不等於用對。模型拿了你的脈絡，仍可能講脈絡外的話。所以 RAG 的門檻不是找得到，是忠實——每一句話都能追回它所依據的來源。",
    "summary_en": "My view：\"letting AI see your world\" is often read as \"chunk the data, build a vector store, retrieve and stuff it back.\" That's only step one. The real difficulty: retrieved ≠ used correctly. Even with your context in hand, the model can still say things outside it. So RAG's threshold isn't finding, it's faithfulness — every sentence traceable to the source it rests on.",
    "tag": "RAG"
  },
  {
    "id": "89",
    "slug": "teach-ai-decompose-tools-verify",
    "title": "教 AI 做事的方法——不是等模型變聰明，是把事拆對：拆解 ＋ 工具 ＋ 可驗證交辦",
    "title_en": "How to Teach AI to Do Things — Not Waiting for a Smarter Model, but Decomposing Right: Breakdown + Tools + Verifiable Handoff",
    "summary": "我的觀點：讓 AI 真的「做事」（而不只是聊天），關鍵不是等模型變聰明，是把任務拆對。AI Agent 的四個設計模式——拆解、用工具、反思／重規劃、可驗證交辦——說穿了都在做同一件事：結構化模型的不可靠。聰明的是流程設計，不只是模型。",
    "summary_en": "My view：getting AI to actually do things (not just chat) hinges not on waiting for a smarter model, but on decomposing the task right. The agent design patterns — breakdown, tool use, reflection/replanning, verifiable handoff — all do one thing: structure the model's unreliability. The smart part is the process design, not just the model.",
    "tag": "代理工程"
  },
  {
    "id": "90",
    "slug": "be-the-boss-design-the-harness",
    "title": "換你當老闆——當老闆不是下更好的指令，是設計 AI 的工作環境（harness）",
    "title_en": "Now You're the Boss — Being the Boss Isn't Giving Better Orders, It's Designing the AI's Work Environment (the Harness)",
    "summary": "我的觀點：「換你當老闆」最大的誤解，是以為當老闆＝學會下更好的指令。真正的槓桿已經從「怎麼問」（prompt）移到「給它什麼工作環境」（harness）——AGENTS.md、SKILL.md、可用的工具、標準作業流程。決定好不好用的不是你多會問，是你怎麼設計它的環境。越下層，槓桿越大。",
    "summary_en": "My view：the big misread of \"now you're the boss\" is thinking being the boss means learning to give better orders. The real leverage has already moved from \"how you ask\" (the prompt) to \"what work environment you give it\" (the harness) — AGENTS.md, SKILL.md, available tools, standard procedures. What decides usefulness isn't how well you ask, it's how you design its environment. The lower the layer, the bigger the lever.",
    "tag": "代理工程"
  },
  {
    "id": "91",
    "slug": "decompose-into-verification-gates",
    "title": "把工作拆成 AI 能做的流程——拆流程的核心是驗證閘門，「做完了」不是 AI 說了算",
    "title_en": "Decomposing Work into AI-Doable Flows — The Core of Decomposition Is the Verification Gate; \"It's Done\" Isn't the AI's Call",
    "summary": "我的觀點：把工作拆成 AI 能做的流程，重點不是把步驟切小，是在流程裡拆出「驗證點」。「做完了」不是 AI 自己說了算——審查要獨立（開新對話、只給成品和來源），每個主張要能追回出處，過不了閘門就退回對應那一關。自己改自己，不能當閘門。",
    "summary_en": "My view：decomposing work into AI-doable flows isn't about cutting steps smaller — it's about carving out \"verification points\" in the flow. \"It's done\" isn't the AI's own call — review must be independent (a fresh conversation, given only the deliverable and sources), every claim traceable to a source, and failing a gate sends you back to the matching step. Self-editing-self can't be the gate.",
    "tag": "代理工程"
  },
  {
    "id": "92",
    "slug": "generation-is-sampling-a-latent",
    "title": "從 VAE 開始的冒險旅程——VAE、GAN、Diffusion 是同一招：學一個壓縮 latent，再抽樣",
    "title_en": "The Adventure Starting from VAE — VAE, GAN, Diffusion Are One Move: Learn a Compressed Latent, Then Sample",
    "summary": "我的觀點：VAE、GAN、Diffusion 看起來是三種不同的生成模型，骨子裡是同一招——學一個把資料壓縮成低維分布的 latent，再從分布抽樣、還原。這也揭穿「生成」的本質：它是有結構的抽樣，不是檢索真相。所以圖像生成和 LLM 一樣會「唬爛」——因為它們都在抽樣，不在查證。",
    "summary_en": "My view：VAE, GAN, and Diffusion look like three different generative models but are one move underneath — learn a latent that compresses data into a low-dimensional distribution, then sample from it and reconstruct. This also exposes what \"generation\" is: structured sampling, not retrieving truth. So image generation, like an LLM, \"fabricates\" — because both sample, neither verifies.",
    "tag": "模型原理"
  },
  {
    "id": "93",
    "slug": "chatbot-draws-image-tokens",
    "title": "為什麼聊天機器人也會畫圖——因為「圖」被切成 token，像字一樣預測",
    "title_en": "Why a Chatbot Can Also Draw — Because an Image Gets Cut into Tokens and Predicted Like Words",
    "summary": "我的觀點：聊天機器人會畫圖，常被當成「加了一個繪圖功能」。其實不是。圖像被 tokenizer（VQ-VAE）切成一塊塊離散 token，當成「一種語言」併進來（Early Fusion），模型就像接下一個字一樣預測下一個圖像 token，再還原成圖。多模態不是多了個外掛，是把圖壓成 token、塞進同一台「接龍機」。",
    "summary_en": "My view：a chatbot drawing is often taken as \"a drawing feature was bolted on.\" It isn't. An image is cut by a tokenizer (VQ-VAE) into discrete tokens, folded in as \"a kind of language\" (Early Fusion), and the model predicts the next image token just like the next word, then reconstructs the image. Multimodality isn't a plugin — it's compressing images into tokens and feeding them to the same \"next-token machine.\"",
    "tag": "模型原理"
  },
  {
    "id": "94",
    "slug": "aima-ch03-search",
    "title": "AIMA Ch03：問題求解式搜尋——所有搜尋都是同一套，差別只在 frontier 怎麼排",
    "title_en": "AIMA Ch03: Solving Problems by Searching — All Search Is One Algorithm; Only the Frontier Ordering Differs",
    "summary": "把問題形式化成五元件後，求解就是在搜尋樹上擴展 frontier。我的統整觀點：BFS、DFS、UCS、Greedy、A\\* 不是五個演算法，是同一套 GENERAL-SEARCH 換了 frontier 的排序鍵——FIFO / LIFO / g / h / g+h。A\\* 用 f=g+h、搭 admissible 啟發式，就同時拿到「衝向目標」與「成本最優」。",
    "summary_en": "Once a problem is formulated as five components, solving it is expanding a frontier over the search tree. My unifying view: BFS, DFS, UCS, Greedy, A\\* aren't five algorithms — they're one GENERAL-SEARCH with different frontier ordering keys (FIFO / LIFO / g / h / g+h). A\\* uses f=g+h with an admissible heuristic to get both goal-pull and cost-optimality.",
    "tag": "AI/AIMA"
  },
  {
    "id": "95",
    "slug": "aima-ch04-complex-search",
    "title": "AIMA Ch04：複雜環境中的搜尋——放掉 Ch3 的兩個假設",
    "title_en": "AIMA Ch04: Search in Complex Environments — Dropping Chapter 3's Two Assumptions",
    "summary": "我的統整觀點：整個 Ch4 就是把 Ch3 的兩個隱含假設各拿掉一個。放掉「記住整條路徑」→ 局部搜尋（只留當前點爬山；Hill/SA/Beam/GA 是同一套「評估鄰居→移動→控制隨機性」範本，差別只在隨機量與平行數這兩個旋鈕）。放掉「世界可觀察且確定、所以解＝固定動作序列」→ 狀態升級成 belief state、解升級成條件計畫（AND-OR 搜尋、sensorless、online）。",
    "summary_en": "My unifying view: all of Ch4 is Chapter 3 minus one of two hidden assumptions each. Drop 'remember the whole path' → local search (keep only the current state and climb; Hill/SA/Beam/GA are one template — evaluate neighbours, move, control randomness — differing only in two knobs: amount of randomness and number of parallel states). Drop 'the world is observable and deterministic, so a solution is a fixed action sequence' → states become belief states and solutions become contingency plans (AND-OR search, sensorless, online).",
    "tag": "AI/AIMA"
  },
  {
    "id": "96",
    "slug": "root-of-trust-needs-a-root",
    "title": "信任要有一個軟體偽造不了的起點",
    "title_en": "Trust Needs a Root Software Can't Forge",
    "summary": "純軟體防護有天花板——補一層，攻擊者就往下一層走；信任鏈最終得錨在一個不可被軟體自行偽造的硬體起點。",
    "summary_en": "Software-only defense has a ceiling—patch one layer and the attacker drops to the next; the chain of trust must anchor in a hardware root that software cannot forge by itself.",
    "tag": "硬體安全"
  },
  {
    "id": "97",
    "slug": "weakest-link-decides-the-ceiling",
    "title": "最弱環節決定上限：保護 Key，也要保護 Key 的運算",
    "title_en": "The Weakest Link Sets the Ceiling: Protect the Key, and the Key's Computation",
    "summary": "Kerckhoffs 原則——演算法可以公開，守住的是金鑰與它的執行環境；而金鑰有軟體、側通道、實體三條洩漏路，補一條沒補另一條，安全上限仍由最弱那條決定。",
    "summary_en": "Kerckhoffs's principle—algorithms may be public; what you guard is the key and its runtime. A key leaks via software, side-channel, or physical paths, and the ceiling stays fixed at whichever path is weakest.",
    "tag": "硬體安全"
  },
  {
    "id": "98",
    "slug": "unknown-secret-protects-known-secret",
    "title": "用「未知的祕密」保護「已知的祕密」：PUF 與矽指紋",
    "title_en": "Use an Unknown Secret to Protect a Known Secret: PUF and the Silicon Fingerprint",
    "summary": "金鑰要存起來就有被讀走的風險；PUF 不儲存 root secret，而是用每顆晶片製程微差形成、可重建的「矽指紋」，需要時再生出來。",
    "summary_en": "A stored key risks being read out; a PUF stores no root secret, instead reconstructing a \"silicon fingerprint\"—formed by each chip's manufacturing variation—on demand.",
    "tag": "硬體安全"
  },
  {
    "id": "99",
    "slug": "trust-must-extend-level-by-level",
    "title": "信任要逐級延伸：Secure Boot 與驗證流程本身的脆弱",
    "title_en": "Trust Must Extend Level by Level: Secure Boot and the Fragility of Verification Itself",
    "summary": "信任不是從外部 Flash 開始，而是從不可變 ROM 逐級往上驗——每一級驗過下一級才交出執行權；但 ROM 的錯誤無法修補，驗證流程本身也可能被干擾。",
    "summary_en": "Trust starts not from external flash but from immutable ROM, verifying upward level by level—each stage hands off only after verifying the next. Yet a ROM bug can't be patched, and the verification itself can be glitched.",
    "tag": "硬體安全"
  },
  {
    "id": "100",
    "slug": "define-the-attacker-first",
    "title": "先定義攻擊者，再決定防護：Attack Potential 與從需求倒推",
    "title_en": "Define the Attacker First, Then Decide Defense: Attack Potential and Reasoning Backward from Needs",
    "summary": "安全不是「越多越好」，而是先畫出威脅模型與攻擊成本，讓攻擊成本大於資產價值就夠；別先選了一個方案再去找它能解什麼需求。",
    "summary_en": "Security isn't \"more is better\"; first draw the threat model and attack cost, aiming only to make attack cost exceed asset value—don't pick a solution first and then hunt for a need it fits.",
    "tag": "硬體安全"
  },
  {
    "id": "101",
    "slug": "no-single-best-architecture",
    "title": "架構沒有最佳解：S1–S4 的取捨，與認證作為共同語言",
    "title_en": "No Single Best Architecture: The S1–S4 Trade-off, and Certification as a Shared Language",
    "summary": "HRoT 架構 S1–S4 在彈性、隔離強度與複雜度之間取捨，沒有通用最佳解；而認證不是終點，是讓客戶相信你設計的共同語言。",
    "summary_en": "HRoT architectures S1–S4 trade flexibility, isolation strength, and complexity—no universal best; and certification isn't the finish line but a shared language for others to trust your design.",
    "tag": "硬體安全"
  },
  {
    "id": "102",
    "slug": "agentic-ai-security-new-trust-boundary",
    "title": "當 AI 會行動：Agentic AI 的新信任邊界",
    "title_en": "When AI Acts: The New Trust Boundary of Agentic AI",
    "summary": "AI 從「回答」變成「行動」（用工具、記憶、自主決策），信任邊界就從輸出移到行為——而這個新邊界，還沒有硬體信任根那種偽造不了的硬錨。",
    "summary_en": "When AI shifts from answering to acting (tools, memory, autonomy), the trust boundary moves from output to behavior—and this new boundary still lacks the unforgeable hard anchor that a hardware root of trust provides.",
    "tag": "代理工程"
  },
  {
    "id": "103",
    "slug": "aima-ch05-adversarial-search",
    "title": "AIMA Ch05：對抗搜尋（賽局）——一個遞迴，加一個會跟你作對的對手",
    "title_en": "AIMA Ch05: Adversarial Search (Games) — One Recursion, Plus an Opponent Who Fights Back",
    "summary": "我的統整觀點：整個 Ch5 的骨幹只有一個遞迴——minimax（MAX 取大、MIN 取小、交替到底）。其餘每一節都是在鬆綁 minimax 的一個理想假設：樹太大算不完→截斷＋評估函數（改了答案，付出 horizon effect 代價）；α-β 剪枝則是唯一「不改答案、只省算」的優化；動作不確定→插入 CHANCE 節點取期望值（expectiminimax）；看不清對手→在 belief state 上對期望報酬決策。先認得那個遞迴，後面五節就串成「放寬哪個假設」的一條線。",
    "summary_en": "My unifying view: the whole of Ch5 rests on one recursion — minimax (MAX maximises, MIN minimises, alternating to the leaves). Every later section relaxes one of minimax's ideal assumptions: the tree is too big to reach terminals → cutoff + evaluation function (which *changes* the answer and pays for it with the horizon effect); alpha-beta is the only optimisation that *keeps* the answer and merely saves work; actions are nondeterministic → insert CHANCE nodes taking expectations (expectiminimax); you can't see the opponent → decide over expected payoff on a belief state. Recognise the recursion first and the five sections become one line: which assumption did we drop?",
    "tag": "AI/AIMA"
  },
  {
    "id": "104",
    "slug": "aima-ch06-csp",
    "title": "AIMA Ch06：約束滿足（CSP）——打開狀態黑箱，讓推論與搜尋交織",
    "title_en": "AIMA Ch06: Constraint Satisfaction (CSP) — Open the State Black Box; Interleave Inference with Search",
    "summary": "我的統整觀點：Ch3–5 把「狀態」當黑箱、只排 frontier；CSP 把狀態拆成〈變數＋值域＋約束〉的 factored representation，於是搜尋能看進狀態內部，拿到三件 Ch3 沒有的武器——①約束傳播（AC-3 弧相容）在搜尋前/中就刪掉不可能的值；②聰明排序（MRV 選最受限變數＝fail-first、LCV 選最不設限的值）＋前向檢查；③利用結構（樹狀 CSP 可 O(n·d²)、一般圖靠 cutset 條件化砍成樹）。一句話：把狀態打開，inference 與 search 就能交織。",
    "summary_en": "My unifying view: Ch3–5 treat a state as a black box and only order the frontier; a CSP factors the state into ⟨variables, domains, constraints⟩, so search can look *inside* a state and gains three weapons Ch3 lacks: (1) constraint propagation (AC-3 arc consistency) deletes impossible values before/during search; (2) smart ordering (MRV = most-constrained variable = fail-first; LCV = least-constraining value) plus forward checking; (3) exploiting structure (tree-CSPs solve in O(n·d²); general graphs cut to a tree via cutset conditioning). In one line: open the state and inference interleaves with search.",
    "tag": "AI/AIMA"
  },
  {
    "id": "105",
    "slug": "three-evidence-and-verifiable-targets",
    "title": "用 AI 的兩個動作：每次留三件證據，把模糊需求翻成可驗證目標",
    "title_en": "Two Moves for Using AI: Leave Three Pieces of Evidence Each Time, and Turn Vague Wants into Verifiable Targets",
    "summary": "我的主張：生成變廉價之後，使用 AI 的價值不在「拿到答案」，而在「累積可被別人驗證的判斷」。把它壓成兩個可操作動作——①每次用 AI 就地留三件證據（採用理由／驗證方式／仍不知道的事），把「我做得出來」換成「我能說明並驗證它」；②開工前把模糊需求（「想做一個 AI」）翻成可驗證目標（量什麼、相對誰、基準值多少）。前者治「能力錯覺」，後者治「漂亮介面＝可信」的錯覺。兩者都是我一貫的 X-driven 驗證紀律落到日常的最小單位。",
    "summary_en": "My claim: once generation is cheap, the value of using AI isn't 'getting an answer' but 'accumulating judgment others can verify.' Compress that into two operable moves: (1) each time you use AI, leave three pieces of evidence on the spot — reason for adoption, how you verified, what you still don't know — replacing 'I can make it' with 'I can explain and verify it'; (2) before starting, turn a vague want ('I want an AI') into a verifiable target (measure what, relative to whom, from what baseline). The first cures the competence illusion; the second cures the 'pretty interface = trustworthy' illusion. Both are my standing X-driven verification discipline reduced to its smallest daily unit.",
    "tag": "AI"
  },
  {
    "id": "106",
    "slug": "accepted-is-not-robust",
    "title": "「送出去了」不等於「存好了」：AC 綠燈過不代表 ROBUST 紅關過",
    "title_en": "\"Submitted\" Is Not \"Archived\": Passing the AC Gate Is Not Passing the ROBUST Gate",
    "summary": "我的主張:系統最常見的假完成,是把「流程中某個中間狀態回報成功」當成「結果可信」。這就是我把品牌拆成兩道獨立閘門的原因——AC(綠:送出/判題 Accepted/跑得出來)是一回事,ROBUST(紅:可信/可追溯/可重現)是另一回事,兩者要分開驗、順序不能併。兩個看似無關的例子是同一個錯覺的兩面:封存網頁時 CSV 顯示 submitted 不代表真的存檔成功(送 5 成 3);把 multi-agent 科研的專門檢索換成更強的通用模型,跑得出實驗方案卻有 44.5% 引用是虛構的。工具樂觀回報的「成功」是 AC,獨立證據確認的「可信」才是 ROBUST。",
    "summary_en": "My claim: the most common fake-done in systems is mistaking 'some intermediate step reported success' for 'the result is trustworthy.' That is exactly why I split the brand into two independent gates — AC (green: submitted / judged Accepted / it runs) is one thing; ROBUST (red: trustworthy / traceable / reproducible) is another; verify them separately, never collapse the order. Two unrelated-looking examples are two faces of one illusion: archiving a web page shows 'submitted' in the CSV yet does not mean it was actually saved (5 sent, 3 succeeded); swap a multi-agent researcher's specialist retriever for a stronger general model and it still produces assay proposals — with 44.5% of citations fabricated. The 'success' a tool optimistically reports is AC; the 'trust' independent evidence confirms is ROBUST.",
    "tag": "AI 工程"
  },
  {
    "id": "107",
    "slug": "frame-the-question-yourself",
    "title": "別叫 AI 幫你想題目：可外包的是檢索，不可外包的是你要問什麼",
    "title_en": "Don't Ask AI to Pick Your Topic: Retrieval Is Outsourceable, Deciding What to Ask Is Not",
    "summary": "我的主張:生成廉價化讓人很想把「研究要做什麼」也丟給 AI,但這一步恰恰是不能外包的。可以外包的是把一個模糊興趣「拆解成可檢索的構面、產出檢索式、掃出研究分布」——這是機械勞動;不能外包的是「這個問題值不值得問、跟我的目標對不對得上」——這是判斷。PCC(Population/Concept/Context)這類框架是很好的拆解器,但它只界定範圍,不告訴你哪個題目有創新性。把是非題(「X 能不能取代 Y?」)翻成探索問題(「近五年 X 的研究集中在哪、缺口在哪?」),AI 幫你翻、你決定翻成什麼——界定問題永遠是你保留的那一步。",
    "summary_en": "My claim: cheap generation tempts people to outsource even 'what should my research be' to AI — but that is precisely the step you cannot outsource. What you can outsource is turning a vague interest into searchable facets, producing the search string, and scanning the research landscape — mechanical labor. What you cannot is judging whether the question is worth asking and whether it matches your goal — judgment. Frameworks like PCC (Population/Concept/Context) are excellent decomposers, but they only bound the scope; they don't tell you which topic is novel. Turn a yes/no question ('can X replace Y?') into an exploratory one ('where has X research clustered in five years, where are the gaps?') — AI does the turning, you decide what to turn it into. Framing the question stays yours.",
    "tag": "AI 工程"
  },
  {
    "id": "108",
    "slug": "semi-is-where-the-human-lives",
    "title": "semi- 這個前綴藏了什麼：被自動化的是產出，不是判斷",
    "title_en": "What the 'semi-' Prefix Hides: What Got Automated Is Production, Not Judgment",
    "summary": "我的主張:當一套多代理系統被稱為「半自主(semi-autonomous)科學發現」,真正值得讀的不是「它能自己做研究了」,而是那個 semi 前綴圈住的、仍然屬於人的部分。拆開來看,讓這種系統能用的從來不是「買了更強更貴的模型」,而是一整套工程:分工(不同角色各司其職)、提示即任務規格(由領域專家寫)、用重複取樣對沖隨機性(同資料跑多條獨立路徑取共識)、用容器固定環境保證可重現、最後由人驗證結果是否可信。這恰好是我一貫講的四個工程思維——Prompt／Context／Harness／Loop——在真實科研裡的對照。把專門元件換成更強的通用模型,產出照樣跑得出來,但引用虛構率飆到四成多:能力提升了,可靠流程沒有。",
    "summary_en": "My claim: when a multi-agent system is called 'semi-autonomous scientific discovery,' what's worth reading isn't 'it can do research by itself' but the part the 'semi-' prefix fences off as still human. Unpack it: what makes such a system usable was never 'bought a stronger, pricier model' but an entire engineering scaffold — division of labor (roles each doing their job), prompt-as-task-spec (written by domain experts), hedging randomness by repeated sampling (run many independent paths on the same data and take the consensus), fixing the environment with containers for reproducibility, and finally a human verifying whether the result is trustworthy. This maps exactly onto the four engineering mindsets I keep teaching — Prompt／Context／Harness／Loop — in real research. Swap the specialist component for a stronger general model and the output still runs, but the fabricated-citation rate jumps past forty percent: capability went up, a reliable process did not.",
    "tag": "代理工程"
  },
  {
    "id": "109",
    "slug": "aima-ch07-logical-agents",
    "title": "AIMA Ch07：邏輯代理——把「知道什麼」和「怎麼想」拆開，再用健全性把語法釘回語義",
    "title_en": "AIMA Ch07: Logical Agents — Separate Knowing from Reasoning; Pin Syntax to Semantics with Soundness",
    "summary": "我的統整觀點：Ch3–6 的代理靠「搜尋」找一條路或一組賦值；Ch7 換了一種代理——知識型代理（knowledge-based agent），它把「知道什麼」（宣告式的 KB＝一堆句子）和「怎麼想」（領域無關的推論演算法）徹底拆開，只用 TELL／ASK 介面互動。全章的真正主題是一座橋：語義上的「蘊涵」（entailment，β 在所有讓 KB 為真的模型裡都為真）與語法上的「推導」（derivation，KB⊢β，純符號操作）必須對得上——靠 soundness（推得出的都真，絕不說謊）＋ completeness（真的都推得出，不漏）。工具分兩路：模型檢查（TT 列舉、DPLL、WalkSAT）與定理證明（解消 resolution＝反駁完備、Horn/定句的前向/後向鏈結＝線性）。一句話：把知識宣告出來，讓一個會「只說蘊涵的話」的引擎去想——這正是 faithfulness 的祖先。",
    "summary_en": "My unifying view: Ch3–6 agents *search* for a path or an assignment; Ch7 is a different agent — a knowledge-based agent that cleanly separates *what it knows* (a declarative KB = a set of sentences) from *how it reasons* (a domain-independent inference algorithm), interacting only through TELL/ASK. The chapter's real theme is a bridge: semantic **entailment** (β holds in every model where KB holds) must line up with syntactic **derivation** (KB⊢β by symbol manipulation) — via **soundness** (whatever is derived is true; never lies) and **completeness** (whatever is true can be derived; misses nothing). Two toolchains: model checking (TT-enumeration, DPLL, WalkSAT) and theorem proving (resolution = refutation-complete; forward/backward chaining on Horn/definite clauses = linear). In one line: declare the knowledge and let an engine that *only asserts what is entailed* do the thinking — the ancestor of faithfulness.",
    "tag": "AI/AIMA"
  },
  {
    "id": "110",
    "slug": "aima-ch08-first-order-logic",
    "title": "AIMA Ch08：一階邏輯——從「談事實」升級到「談物件與關係」，一條量化公理替代指數多命題",
    "title_en": "AIMA Ch08: First-Order Logic — From Talking About Facts to Talking About Objects and Relations; One Quantified Axiom for Exponentially Many Propositions",
    "summary": "我的統整觀點：Ch7 把知識寫成宣告式句子，但那些句子只能在一組固定命題上開關真假；Ch8 的真正突破是換了本體論承諾（ontological commitment）——承認世界由物件、關係、函數組成，於是可以量化（∀／∃）。一旦能量化，一條公理 ∀x,y Sibling(x,y)⇔… 就替代了指數多條命題 ground facts。全章四件事：①表示法階梯（命題⊂一階⊂高階，一階剛好夠用又不過貴）；②語法與語義（項/原子/量詞、自由 vs 約束變數）；③合一（unification 找最一般合一子 MGU，就是變數綁定的祖先）；④知識工程六步（§8.4，先定詞彙再推理——這是今天 context/schema engineering 的祖先）。代價：一階邏輯的蘊涵只半可判定。一句話：承諾物件與關係，就換到量化這把替代指數的槓桿。",
    "summary_en": "My unifying view: Ch7 made knowledge declarative sentences, but those sentences only flip truth over a fixed set of propositions; Ch8's real breakthrough is a change of ontological commitment — admit that the world is made of objects, relations, and functions, so you can quantify (∀/∃). Once you can quantify, one axiom ∀x,y Sibling(x,y)⇔… replaces exponentially many propositional ground facts. Four things: (1) the representation ladder (propositional ⊂ first-order ⊂ higher-order; FOL is just enough without being too costly); (2) syntax & semantics (terms/atoms/quantifiers, free vs bound variables); (3) unification (finding the most general unifier, MGU — the ancestor of variable binding); (4) the six-step knowledge-engineering process (§8.4 — decide vocabulary before you reason; the ancestor of today's context/schema engineering). The price: first-order entailment is only semi-decidable. In one line: commit to objects and relations and you buy quantification — the lever that replaces the exponential.",
    "tag": "AI/AIMA"
  },
  {
    "id": "111",
    "slug": "aima-ch09-inference-fol",
    "title": "AIMA Ch09：一階邏輯推論——Ch8 買到量化，Ch9 付帳；用「提升（lifting）」保留變數、合一即時綁定，別把 ∀ 攤成無窮多命題",
    "title_en": "AIMA Ch09: Inference in First-Order Logic — Ch8 Bought Quantification, Ch9 Pays the Bill; Lifting Keeps Variables and Binds On Demand Instead of Expanding ∀ into Infinitely Many Propositions",
    "summary": "我的統整觀點：Ch8 用「換本體論承諾」買到量化（∀／∃），但帳單在 Ch9 來——怎麼在不被無窮多 ground 實例淹死的情況下真的推論出東西。最笨的辦法是命題化（propositionalization）：把每條 ∀ 用全稱實例化攤成所有 ground 句子，再丟給命題求解器；可是只要有函數符號，Herbrand 宇宙就無窮大，攤不完。全章的主角是提升（lifting）：保留變數，用合一（unification）在推論時「即時綁定」只綁證明需要的那一步——廣義 Modus Ponens（GMP）就是提升版的推論規則。由此長出三台引擎：①前向鏈結（資料驅動，從事實往前推到不動點，Datalog）；②後向鏈結（目標驅動，從查詢往回長證明樹，Prolog）；③解消反駁（把 KB∪¬目標 化成 CNF、用單一解消規則推出空子句 ⊥；需要 Skolem 化去掉 ∃）。代價仍在：一階蘊涵只半可判定。一句話：lifting 就是「別把整個 KB ground 出來，只綁你需要的」——這正是 lazy/on-demand binding（RAG retrieve-top-k）與「反證找 ⊥」驗證思路的祖先。",
    "summary_en": "My unifying view: Ch8 bought quantification (∀/∃) by changing the ontological commitment, but the bill arrives in Ch9 — how to actually infer without drowning in infinitely many ground instances. The naive way is propositionalization: use Universal Instantiation to expand every ∀ into all ground sentences and hand them to a propositional solver; but the moment function symbols appear, the Herbrand universe is infinite and you can never finish expanding. The hero of the chapter is lifting: keep variables and use unification to bind on demand — only the step the proof needs — with Generalized Modus Ponens (GMP) as the lifted inference rule. From it grow three engines: (1) forward chaining (data-driven, propagate facts to a fixed point, Datalog); (2) backward chaining (goal-driven, grow a proof tree back from the query, Prolog); (3) resolution refutation (convert KB∪¬goal to CNF and derive the empty clause ⊥ with a single rule; needs Skolemization to remove ∃). The price persists: first-order entailment is only semi-decidable. In one line: lifting means 'don't ground the whole KB — bind only what you need,' the ancestor of lazy/on-demand binding (RAG retrieve-top-k) and of the 'assume the opposite, derive ⊥' style of verification.",
    "tag": "AI/AIMA"
  },
  {
    "id": "112",
    "slug": "aima-ch10-knowledge-representation",
    "title": "AIMA Ch10：知識表示——真實知識是「有結構且可廢止的」；工程化詞彙（本體論）、推理知識本身（模態）、信多數但遇證據就收回（預設／TMS）",
    "title_en": "AIMA Ch10: Knowledge Representation — Real Knowledge Is Structured and Defeasible; Engineer the Vocabulary (Ontology), Reason About Knowledge Itself (Modal), Believe the Typical but Retract on Evidence (Defaults/TMS)",
    "summary": "我的統整觀點：Ch8 買到量化、Ch9 買到推論，但兩者都假設知識是「單調的」——加公理只會讓結論變多、不會推翻舊的。Ch10 直面真實世界知識的兩個硬事實：①它有結構（世界由範疇組成，該用階層重用），②它可廢止（defeasible：鳥會飛，但企鵝不會——多數「知識」是預設、可被新證據推翻）。全章四條線：①本體論工程（§10.1–10.2，上層本體論＋範疇的成員/子集/互斥/劃分——這是 schema 與型別階層的祖先）；②事件與時間（§10.3，Allen 13 種區間關係＋事件演算，描述流變量隨事件起訖）；③心智物件與模態邏輯（§10.4，可能世界語義、K 運算子、指稱不透明——「知道 Superman 會飛」不等於「知道 Clark 會飛」）；④範疇推理系統＋預設推理（§10.5–10.6，語意網路的繼承與例外覆寫、描述邏輯 DL 刻意限縮 FOL 換回可判定、Reiter 預設邏輯／Nixon 菱形多重延伸／JTMS 真值維護）。一句話：真實知識有結構又可廢止，所以你需要階層來重用、模態來談「誰知道什麼」、預設＋理由追溯來「信多數但能乾淨地收回」。",
    "summary_en": "My unifying view: Ch8 bought quantification and Ch9 bought inference, but both assume knowledge is monotonic — adding axioms only adds conclusions, never overturns old ones. Ch10 confronts two hard facts about real-world knowledge: (1) it is structured (the world is made of categories; use hierarchy to reuse), and (2) it is defeasible (birds fly, but penguins don't — most 'knowledge' is default, revisable by new evidence). Four threads: (1) ontological engineering (§10.1–10.2: an upper ontology plus category membership/subset/disjoint/partition — the ancestor of schemas and type hierarchies); (2) events and time (§10.3: Allen's 13 interval relations plus event calculus describing fluents starting/ending with events); (3) mental objects and modal logic (§10.4: possible-worlds semantics, the K operator, referential opacity — knowing Superman flies ≠ knowing Clark flies); (4) reasoning systems for categories plus default reasoning (§10.5–10.6: semantic-network inheritance with exception override, Description Logic that deliberately restricts FOL to regain decidability, Reiter default logic / the Nixon diamond's multiple extensions / JTMS truth maintenance). In one line: real knowledge is both structured and defeasible, so you need hierarchy to reuse, modality to talk about who knows what, and defaults + justification tracking to believe the typical case yet retract it cleanly.",
    "tag": "AI/AIMA"
  },
  {
    "id": "113",
    "slug": "aima-ch11-automated-planning",
    "title": "AIMA Ch11：自動規劃——把狀態「因子化」（PDDL）換到免費的啟發式；把專家知識寫成階層（HTN）換到目標分解。規劃=搜尋，但贏在暴露結構",
    "title_en": "AIMA Ch11: Automated Planning — Factor the State (PDDL) to Get Heuristics for Free; Encode Expert Knowledge as Hierarchy (HTN) to Decompose the Goal. Planning Is Search That Wins by Exposing Structure",
    "summary": "我的統整觀點：Ch8 買到量化、Ch9 買到推論、Ch10 把知識工程化——Ch11 問的是「拿到這些知識後怎麼行動」。規劃本質上還是搜尋，但它贏在一件事：把狀態從「原子黑盒」換成「因子化（factored）的流變量集合」，再把動作寫成帶前提/增刪清單的 schema。這個表示上的選擇一次買到三樣東西：①可以對 schema 做鬆弛（relaxation）而自動導出領域無關的啟發式（忽略前提 h₁、忽略刪除清單 h₂）——啟發式不再要手刻；②可以反向（regression）從目標回推，因為目標是「明確的描述」不是黑盒測試；③可以偵測子問題互動（Sussman 異常）。全章四條線：①古典規劃與 PDDL（§11.1，因子化狀態＋動作 schema＝這一切的地基）；②演算法與啟發式（§10.2–10.4，前向/後向搜尋、規劃圖 GraphPlan、偏序規劃 POP、SATPlan，＋鬆弛換免費啟發式——全章的槓桿點）；③階層任務網路 HTN（§11.4，把專家知識寫成 HLA→精煉的分解——這是「plan-and-execute」agent 的祖先）；④不確定與資源（§11.5–11.7，無感測/條件式規劃用信念狀態、CPM 排程、各法完備性/複雜度分析）。一句話：規劃=搜尋＋暴露結構；最該帶走的橋是「HTN 的高階動作→精煉，就是今天 LLM agent 把大目標拆成子任務的祖先」。",
    "summary_en": "My unifying view: Ch8 bought quantification, Ch9 bought inference, Ch10 engineered knowledge — Ch11 asks how to *act* on it. Planning is still search, but it wins by one move: swap the state from an *atomic black box* to a *factored set of fluents*, and write actions as schemas with preconditions / add–delete lists. That representational choice buys three things at once: (1) you can *relax* the schema to derive domain-independent heuristics automatically (ignore-preconditions h₁, ignore-delete-lists h₂) — no hand-tuned heuristic; (2) you can search *backward* (regression) from the goal, because the goal is an explicit *description*, not a black-box test; (3) you can detect subgoal interaction (the Sussman anomaly). Four threads: (1) Classical planning & PDDL (§11.1: factored state + action schemas — the foundation of all of it); (2) Algorithms & heuristics (§10.2–10.4: forward/backward search, planning graphs/GraphPlan, partial-order planning, SATPlan + relaxation-for-free-heuristics — the chapter's lever); (3) Hierarchical Task Networks, HTN (§11.4: expert knowledge as HLA→refinement decomposition — the ancestor of the plan-and-execute agent); (4) Uncertainty & resources (§11.5–11.7: sensorless/contingent planning over belief states, CPM scheduling, completeness/complexity analysis). In one line: planning = search + exposing structure; the bridge to keep is that *HTN's high-level-action → refinement is the ancestor of today's LLM agent decomposing a big goal into sub-tasks*.",
    "tag": "AI/AIMA"
  },
  {
    "id": "114",
    "slug": "competitive-programming-7-pillars",
    "title": "競賽解題 7 支柱：從 7 道題升級到 7 類演算法——整數幾何 · 數論 · 字串 · 堆疊 · 網格 bitmask · 大數 · 記憶化 DP(每柱附經典範例走查)",
    "title_en": "7 Pillars of Competitive Problem-Solving: From 7 Problems to 7 Algorithm Families — Integer Geometry, Number Theory, Strings, Stacks, Grid Bitmask, Big Integers, Memoized DP (with worked classic examples)",
    "summary": "以一組入門競賽 7 題為引,把每題背後的「一類演算法」講到懂。七支柱:①整數幾何(點在圓內→比平方不比根號,經典=最近點對);②數論(gcd/歐幾里得→切最大正方形,經典=鋪磚·擴展歐幾里得);③字串(逐行反轉→兩層解析·反兩次復位,經典=Reverse Words);④堆疊(後序求值,經典=Shunting-yard 中序轉後序全管線);⑤網格 bitmask(數獨合法性→集合壓成整數,經典=N 皇后);⑥大數(進位轉換→數字陣列+逐位進位,經典=大數乘法);⑦記憶化 DP(雙參數遞迴→重疊子問題,經典=費氏數列·編輯距離,附 Ackermann 差異澄清)。每柱都用具體數字走一遍經典範例,並收束成 8 條可遷移的策略思考技巧。目標:從「會這題」升級到「會這一類」。",
    "summary_en": "Using an entry-level contest set of 7 problems as the hook, this card explains the *family* of algorithms behind each problem until it clicks. Seven pillars: (1) integer geometry (point-in-circle → compare squared distance, never sqrt; classic = closest pair); (2) number theory (gcd/Euclid → cut the largest square; classic = tiling, extended Euclid); (3) strings (per-line reversal → two-level parsing, reverse-twice-to-restore; classic = Reverse Words); (4) stacks (postfix evaluation; classic = the Shunting-yard infix→postfix pipeline); (5) grid bitmask (Sudoku validity → a set packed into an int; classic = N-Queens); (6) big integers (base conversion → digit array + carry; classic = multiply strings); (7) memoized DP (two-parameter recursion → overlapping subproblems; classic = Fibonacci / edit distance, with an Ackermann caveat). Each pillar walks a concrete classic example, closing with 8 transferable strategy techniques. Goal: upgrade from solving *this* problem to mastering *this class*.",
    "tag": "演算法/競賽"
  },
  {
    "id": "115",
    "slug": "aima-ch12-quantifying-uncertainty",
    "title": "AIMA Ch12：量化不確定性——用機率把「不知道」變成數字；full joint 是地基但會爆炸，靠獨立性與貝氏規則把它壓小",
    "title_en": "AIMA Ch12: Quantifying Uncertainty — Turn \"I Don't Know\" into a Number with Probability; the Full Joint Is the Foundation but Explodes, so Independence and Bayes' Rule Shrink It",
    "summary": "我的統整觀點：Ch7–11 的邏輯代理假設世界非真即假；但真實代理面對的是不確定——不是世界模糊，而是我們又懶（laziness，寫不完所有例外）又無知（ignorance，資訊不全）。Ch12 的突破是換了一把尺：用機率把「我有多相信」變成 0–1 的數字，再用期望效用（MEU）接到決策。全章的地基是 full joint distribution（把所有變數組合的機率列成一張大表）——理論上萬能：任何查詢都能用邊際化（加掉不管的變數）＋正規化（除以證據機率）算出。但它的格數隨變數指數爆炸，根本存不下。於是兩把剪刀登場：①獨立性（independence）把大聯合拆成小因子相乘；②貝氏規則（Bayes' rule）`P(因|果)=P(果|因)P(因)/P(果)`，讓你用「容易取得的方向」算「想要的方向」，並一條條把證據乘進來（naive Bayes）。一句話：機率是把不確定數字化的語言，full joint 是定義、獨立性與貝氏是讓它算得動的工程——這正是今天「校準信心」「用證據更新信念」的 RAG／trustworthy 代理的祖先。",
    "summary_en": "My unifying view: the logical agents of Ch7–11 assume the world is simply true or false; a real agent faces uncertainty — not because the world is fuzzy, but because we are both lazy (can't enumerate every exception) and ignorant (information is incomplete). Ch12's move is to change the ruler: use probability to turn 'how much do I believe this' into a number in 0–1, then connect it to decisions via maximum expected utility (MEU). The foundation is the full joint distribution (a giant table of the probability of every combination of variables) — in theory omnipotent: any query is answered by marginalization (sum out the variables you don't care about) + normalization (divide by the evidence probability). But its cells explode exponentially in the number of variables, so it can't be stored. Two scissors follow: (1) independence factors the big joint into a product of small factors; (2) Bayes' rule `P(cause|effect)=P(effect|cause)P(cause)/P(effect)` lets you compute the direction you want from the direction that's easy to get, and multiply evidence in one piece at a time (naive Bayes). In one line: probability is the language that quantifies uncertainty, the full joint is the definition, and independence + Bayes are the engineering that makes it tractable — the ancestor of today's calibrated-confidence, evidence-updates-belief RAG / trustworthy agents.",
    "tag": "AI/AIMA"
  },
  {
    "id": "116",
    "slug": "aima-ch13-probabilistic-reasoning",
    "title": "AIMA Ch13：機率推理——貝氏網路用「圖的結構」吃掉 full joint 的指數爆炸，只存每個節點對父母的小表就還原整張聯合分布",
    "title_en": "AIMA Ch13: Probabilistic Reasoning — Bayesian Networks Use Graph Structure to Beat the Full Joint's Exponential Blow-up, Storing Only Each Node's Small Table over Its Parents to Recover the Whole Joint",
    "summary": "我的統整觀點：Ch12 給了機率這把尺，也留下一個痛點——full joint 隨變數指數爆炸（n 個布林變數要 2ⁿ 格）。Ch13 的答案是把「獨立性」畫成一張圖：貝氏網路＝一個有向無環圖（DAG，箭頭＝直接影響）＋每個節點一張「給定父母」的條件機率表（CPT）。關鍵定理：整張 full joint ＝ 把每個節點的 CPT 乘起來，`P(x_1..x_n)=∏ P(x_i|parents(x_i))`——所以只要存局部小表就能還原全域聯合分布，經典的 5 變數警報器網路把 31 個自由數字壓成 10 個。圖還直接讀出獨立性：d-分離／馬可夫毯告訴你「看到誰、誰就被擋開」，其中最反直覺的是 explaining away（看到警報又聽到地震，竊盜的嫌疑反而下降）。算查詢有兩路：精確推論（列舉 enumeration、變數消去 variable elimination，把共用因子只算一次）；變數一多就改近似推論（拒絕抽樣、概似加權、吉布斯／MCMC）。一句話：貝氏網路是「用結構換算力」——把專家對因果的了解寫成圖，指數問題就被壓成一串局部小表，這正是今天機率圖模型、因果推論、可解釋 AI 的共同祖先。",
    "summary_en": "My unifying view: Ch12 gave us probability as a ruler but left a pain point — the full joint explodes exponentially (n Booleans need 2ⁿ cells). Ch13's answer is to draw independence as a graph: a Bayesian network = a directed acyclic graph (DAG; arrows = direct influence) + one conditional probability table (CPT) per node over its parents. The key theorem: the whole full joint = the product of the CPTs, `P(x_1..x_n)=∏ P(x_i|parents(x_i))` — so storing local tables recovers the global joint; the classic 5-variable alarm network compresses 31 free numbers into 10. The graph also reads off independence directly: d-separation / the Markov blanket tell you who, once observed, blocks whom — the most counter-intuitive being explaining away (seeing the alarm and also hearing of an earthquake lowers the suspicion of burglary). Queries have two routes: exact inference (enumeration, variable elimination — compute shared factors once); when variables grow, switch to approximate inference (rejection sampling, likelihood weighting, Gibbs/MCMC). In one line: a Bayesian network trades structure for compute — write an expert's causal knowledge as a graph and the exponential problem collapses into a string of local tables — the shared ancestor of today's probabilistic graphical models, causal inference, and explainable AI.",
    "tag": "AI/AIMA"
  },
  {
    "id": "117",
    "slug": "aima-ch14-temporal-reasoning",
    "title": "AIMA Ch14：時序機率推理——讓信念「隨時間走」；用馬可夫假設把歷史壓成一個狀態，再用 filtering 一步步拿證據更新",
    "title_en": "AIMA Ch14: Probabilistic Reasoning over Time — Let Belief Move Through Time; the Markov Assumption Compresses History into One State, and Filtering Updates It Step by Step with Evidence",
    "summary": "我的統整觀點：Ch13 的貝氏網路是「一張靜態快照」的信念；但真實世界會動——機器人在走、股價在跳、病人狀態在變。Ch14 問的是「當世界隨時間改變、而我只看得到部分證據時，怎麼持續追蹤它」。核心是兩個假設把問題壓到可算：①一階馬可夫假設——明天只看今天，不看更早（P(X_t|X_{0:t-1})=P(X_t|X_{t-1})），於是「整段歷史」被壓成「當下這個狀態」；②感測器馬可夫假設——證據只由當下狀態產生（P(E_t|X_t)）。加上穩態假設（每步用同一組參數），一個時序模型就只要三樣東西：先驗 P(X_0)、轉移模型 P(X_t|X_{t-1})、感測模型 P(E_t|X_t)。四個推論任務回答四種問題：filtering（現在：P(X_t|e_{1:t})，用 forward 遞迴一步步更新信念）、prediction（未來：P(X_{t+k}|e_{1:t})）、smoothing（回頭修過去：P(X_k|e_{1:t})，forward-backward）、most-likely explanation（最可能的整段路徑：Viterbi）。三種模型是同一骨架的實作：HMM（單一離散狀態＋矩陣）、Kalman filter（連續狀態＋線性高斯，濾波後仍是高斯，雷達/GPS 追蹤的底）、DBN＋particle filter（因子化狀態，精確推論爆炸就用粒子近似）。一句話：時序推理＝把「隨時間更新信念」變成一條遞迴——這正是今天串流式代理、狀態追蹤、線上校準信心的祖先。",
    "summary_en": "My unifying view: Ch13's Bayesian network is belief in a single static snapshot; but the real world moves — the robot walks, prices jump, a patient's state drifts. Ch14 asks how to keep tracking a world that changes over time when you only see partial evidence. Two assumptions make it tractable: (1) the first-order Markov assumption — tomorrow depends only on today, not earlier (P(X_t|X_{0:t-1})=P(X_t|X_{t-1})), so the whole history collapses into the current state; (2) the sensor-Markov assumption — evidence depends only on the current state (P(E_t|X_t)). With a stationarity assumption (same parameters every step), a temporal model needs just three things: the prior P(X_0), the transition model P(X_t|X_{t-1}), and the sensor model P(E_t|X_t). Four inference tasks answer four questions: filtering (now: P(X_t|e_{1:t}), a forward recursion updating belief step by step), prediction (future: P(X_{t+k}|e_{1:t})), smoothing (revise the past: P(X_k|e_{1:t}), forward-backward), and most-likely explanation (the best whole path: Viterbi). Three models are the same skeleton realized differently: HMM (one discrete state + matrices), Kalman filter (continuous state + linear-Gaussian, the posterior stays Gaussian — the basis of radar/GPS tracking), and DBN + particle filter (factored state; when exact inference explodes, approximate with particles). In one line: temporal reasoning turns 'update belief over time' into a recursion — the ancestor of today's streaming agents, state tracking, and online confidence calibration.",
    "tag": "AI/AIMA"
  },
  {
    "id": "118",
    "slug": "aima-ch15-simple-decisions",
    "title": "AIMA Ch15：做簡單決策——把信念接到行動；理性＝最大期望效用（MEU），效用的凹性就是「怕風險」，而情報的價值＝它讓你改變決定的幅度",
    "title_en": "AIMA Ch15: Making Simple Decisions — Wiring Belief to Action; Rationality = Maximum Expected Utility, the Concavity of Utility *is* Risk Aversion, and the Value of Information = How Much It Changes Your Decision",
    "summary": "我的統整觀點：Ch12–14 教代理「怎麼相信」（機率、貝氏網路、隨時間更新信念），但相信不是終點——代理要**做事**。Ch15 把「信念」接到「行動」：理性的定義就是**最大期望效用（MEU）**——對每個行動，把它可能的結果照機率加權乘上效用、取期望值最大的那個做。關鍵三塊：①**效用從哪來**——六條偏好公理（可排序、可遞移、連續、可替換、單調、可分解）一旦成立，就**保證存在一個效用函數 U**，讓「偏好 A 勝過 B」等價於「U(A)>U(B)」；理性不是硬塞一個數字，而是「只要你的偏好自洽，數字必然浮現」。②**對金錢的效用是凹的＝怕風險**——同樣期望值，拿穩的勝過賭：U(期望值) > 期望的 U，這條凹性**就是**風險趨避，保險、分散投資全建在這；確定等價（certainty equivalent）< 期望金額的差就是你願付的風險溢酬。③**情報的價值（VOI）**——一條情報值多少，等於「知道它之後你會改變決定、因而多賺的期望效用」；若情報不會改變你的選擇，它的價值＝0。工具是**決策網路**（機率節點＋決策節點＋效用節點）。一句話：Ch15 是全書從「知道」跨到「該怎麼做」的轉軸——MEU 給理性一個可計算的定義，凹效用解釋了為何理性也會怕賭，VOI 告訴你「該不該先查清楚再決定」。這正是今天 RL 獎勵設計、agent 工具選擇、以及「要不要多檢索一次」背後的同一把尺。",
    "summary_en": "My unifying view: Ch12–14 taught an agent how to *believe* (probability, Bayes nets, updating belief over time), but believing isn't the end — an agent must *act*. Ch15 wires belief to action: rationality is defined as **Maximum Expected Utility (MEU)** — for each action, weight its possible outcomes by probability times utility, and take the one with the highest expectation. Three pieces: (1) **Where utility comes from** — once six preference axioms hold (orderability, transitivity, continuity, substitutability, monotonicity, decomposability), a utility function U is *guaranteed to exist* such that 'prefer A to B' ⇔ 'U(A)>U(B)'; rationality doesn't impose numbers, the numbers emerge the moment your preferences are self-consistent. (2) **Utility for money is concave = risk aversion** — for equal expected value, the sure thing beats the gamble: U(E[x]) > E[U(x)]; this concavity *is* risk aversion, the basis of insurance and diversification, and the gap between the certainty equivalent and the expected amount is the risk premium you'll pay. (3) **Value of Information (VOI)** — a piece of information is worth exactly the extra expected utility you gain by *changing your decision* once you know it; if it wouldn't change your choice, its value is zero. The tool is a **decision network** (chance + decision + utility nodes). In one line: Ch15 is the book's hinge from 'knowing' to 'what to do' — MEU gives rationality a computable definition, concave utility explains why a rational agent can still fear a gamble, and VOI tells you whether to gather more evidence before deciding — the same ruler behind today's RL reward design, agent tool choice, and 'should I retrieve once more?'",
    "tag": "AI/AIMA"
  },
  {
    "id": "119",
    "slug": "aima-ch16-complex-decisions",
    "title": "AIMA Ch16：做複雜決策——當行動有延遲又隨機的後果，理性不再是挑「一個動作」，而是挑「策略」（每個狀態都有對策）；Bellman 方程把一步 MEU 遞迴成跨時間的價值，值迭代與策略迭代兩條路都收斂到最優策略——這正是強化學習的形式骨架",
    "title_en": "AIMA Ch16: Making Complex Decisions — When Actions Have Delayed, Stochastic Consequences, Rationality Is No Longer Picking One Action but a *Policy* (an action for every state); the Bellman Equation Recurses One-Shot MEU into Value Across Time, and Value Iteration and Policy Iteration Both Converge to the Optimal Policy — the Formal Skeleton of Reinforcement Learning",
    "summary": "我的統整觀點：Ch15 教「一步決策」——信念乘效用取期望、挑最大的那個行動（MEU）。但現實的行動會改變世界、後果延遲又隨機：今天走哪一格，影響的是接下來一連串格子。Ch16 把 MEU **延展到時間**，用的工具是**馬可夫決策過程（MDP）**：五樣東西就定義了一個世界——狀態、動作、**轉移模型 P(s′|s,a)**（行動是隨機的）、**獎勵 R(s)**、**折扣 γ**（未來的獎勵打幾折）。關鍵轉念有三：①**要的不是「一個動作」，而是「策略 π」**——每個狀態都預先配好對策，因為你不知道隨機性會把你丟到哪。②**Bellman 方程**把「一格的價值」寫成遞迴：U(s) ＝ R(s) ＋ γ·max_a Σ P(s′|s,a)·U(s′)——當下獎勵 ＋ 折扣後「下一步最佳期望」；這就是 MEU 的跨時間版。③**兩條路都到最優**：**值迭代**反覆套 Bellman 更新直到效用收斂（它是個 γ-收縮映射，保證收斂），再萃取貪婪策略；**策略迭代**則在「評估目前策略」與「貪婪改進」之間交替，常更快。還有兩個延伸：**獎勵/折扣決定行為**（同一張地圖，步驟成本 r 一變，最優策略整個翻盤——冒險衝 vs 繞遠路避坑），**POMDP**（看不清真實狀態時，改在「信念狀態」上做 MDP）。一句話：Ch16 是從「選一個動作」升級到「選一套在不確定世界裡長期最優的對策」——而這整套 MDP＋Bellman＋迭代，就是強化學習（Ch21/23、以及今天的 RLHF、agent 規劃）的形式祖先。",
    "summary_en": "My unifying view: Ch15 taught *one-shot* decisions — multiply belief by utility, take the expectation, pick the single best action (MEU). But real actions change the world, with delayed and stochastic consequences: which cell you step into today shapes the whole sequence ahead. Ch16 extends MEU *across time* using the **Markov Decision Process (MDP)**: five things define a world — states, actions, a **transition model P(s′|s,a)** (actions are stochastic), a **reward R(s)**, and a **discount γ** (how much future reward is worth now). Three key shifts: (1) you no longer want *an action*, you want a **policy π** — a pre-chosen action for *every* state, because you can't predict where randomness will drop you; (2) the **Bellman equation** writes a state's value recursively: U(s) = R(s) + γ·max_a Σ P(s′|s,a)·U(s′) — immediate reward plus the discounted best expected next value — the across-time version of MEU; (3) two roads both reach optimal: **value iteration** repeatedly applies the Bellman update until utilities converge (it's a γ-contraction, so convergence is guaranteed) then extracts a greedy policy, while **policy iteration** alternates evaluating the current policy and greedily improving it, often faster. Two extensions: **reward/discount shape behavior** (on one map, changing the step cost r flips the whole optimal policy — dash for it vs detour around the pit), and **POMDPs** (when you can't see the true state, run an MDP over *belief* states). In one line: Ch16 upgrades 'pick one action' to 'pick a set of long-horizon-optimal responses for an uncertain world' — and this whole MDP + Bellman + iteration machinery is the formal ancestor of reinforcement learning (Ch21/23, and today's RLHF and agent planning).",
    "tag": "AI/AIMA"
  },
  {
    "id": "120",
    "slug": "aima-ch17-multiagent-decisions",
    "title": "AIMA Ch17：多代理決策——當世界裡不只你一個決策者，理性要把「別人也在最佳化」算進來；納許均衡是沒人想單方面變節的穩定點，囚徒困境說明理性個體會集體走向更糟，而機制設計（反向賽局）則倒過來設計規則，讓自私的理性行為剛好導出想要的全域結果——第二價格（Vickrey）拍賣就能讓「誠實出價」變成最佳策略",
    "title_en": "AIMA Ch17: Multiagent Decision Making — When You're Not the Only Decider, Rationality Must Factor in That *Others Optimize Too*; a Nash Equilibrium Is a Stable Point Where No One Wants to Deviate Unilaterally, the Prisoner's Dilemma Shows Rational Individuals Can Collectively Reach a Worse Outcome, and Mechanism Design (Inverse Game Theory) Reverses the Problem — Designing Rules So Selfish Rationality Yields the Desired Global Outcome, as the Second-Price (Vickrey) Auction Makes *Honest Bidding* the Best Strategy",
    "summary": "我的統整觀點：Ch16 的 MDP 假設世界裡只有「你」一個決策者，隨機性來自自然（會滑的地板）。但真實世界常有**別的代理人也在最佳化他們自己的效用**——對手的「隨機」其實是**策略選擇**。Ch17 把決策理論推進到**多代理／賽局論**。三塊骨架：①**單步賽局＝報酬矩陣**——每個玩家選一個策略，報酬同時取決於**所有人**的選擇。核心解概念是**納許均衡**：一組策略，其中沒有任何人能靠「單方面改變自己」而變好；**優勢策略**（不管別人怎麼做它都最好）更強，優勢策略均衡一定是納許均衡、反之不然。②**囚徒困境**是全章最深的一課：雙方的優勢策略都是「背叛」，於是落在 (背叛,背叛)——但這個納許均衡被 (合作,合作) **帕累托支配**（兩人都更好卻不穩定）。理性個體的集體悲劇，正是「公地悲劇」「軍備競賽」「價格戰」的數學核心；重複賽局裡「以牙還牙」能讓合作浮現。③**機制設計（反向賽局）**——不是「給定規則求行為」，而是**設計規則讓自私的理性行為剛好導出我要的結果**。拍賣是經典：英式（喊價升）、荷式（喊價降＝首價密封）、**Vickrey 第二價格密封**——後者的神奇之處是「**誠實出價＝你的真實估值**」變成優勢策略（策略防偽、strategy-proof），因為你付的是第二高價、壓低或灌水都只會害到自己。VCG 把它推廣到多物品。一句話：Ch17 從「我一個人在隨機世界裡最優」升級到「一群自私理性者互動時會停在哪、以及我如何設計規則把他們導向好結果」——這正是今天多代理 LLM 系統、廣告競價、以及 agent 之間協調／對齊問題的形式底座。",
    "summary_en": "My unifying view: Ch16's MDP assumes *you* are the only decider and randomness comes from nature (a slippery floor). But the real world often has *other agents optimizing their own utility* — the opponent's 'randomness' is really a *strategic choice*. Ch17 pushes decision theory into *multiagent / game theory*. Three pillars: (1) a single-move game = a *payoff matrix* — each player picks a strategy and payoffs depend on *everyone's* choices. The core solution concept is the **Nash equilibrium**: a strategy profile where no player can do better by *unilaterally* changing; a **dominant strategy** (best no matter what others do) is stronger, and a dominant-strategy equilibrium is always Nash but not conversely. (2) The **Prisoner's Dilemma** is the deepest lesson: both players' dominant strategy is to defect, landing at (defect, defect) — yet this Nash equilibrium is *Pareto-dominated* by (cooperate, cooperate) (both better off, but unstable). This tragedy of rational individuals is the mathematical core of the tragedy of the commons, arms races, and price wars; in repeated games, Tit-for-Tat lets cooperation emerge. (3) **Mechanism design (inverse game theory)** — not 'given the rules, find behavior' but *design the rules so selfish rational behavior yields the outcome I want*. Auctions are classic: English (ascending), Dutch (descending = first-price sealed), and the **Vickrey second-price sealed-bid** — whose magic is that *bidding your true value* becomes a dominant strategy (strategy-proof), because you pay the second-highest bid, so shading or inflating only hurts you. VCG generalizes this to multiple items. In one line: Ch17 upgrades from 'be optimal alone in a stochastic world' to 'where do selfish rational agents settle, and how do I design rules to steer them to good outcomes' — the formal bedrock of today's multiagent LLM systems, ad auctions, and agent coordination/alignment.",
    "tag": "AI/AIMA"
  },
  {
    "id": "121",
    "slug": "aima-ch19-learning-from-examples",
    "title": "AIMA Ch19：從範例學習——前面每一章的模型都是「人給的」，這章讓代理自己從資料學出假設；核心張力是偏差 vs 變異（欠擬合 vs 過擬合），決策樹用資訊增益貪婪地問「哪個屬性最能分開資料」，而真正的目標從來不是背訓練集，是泛化到沒看過的資料",
    "title_en": "AIMA Ch19: Learning from Examples — Every Prior Chapter's Model Was *Given by a Human*; This Chapter Lets the Agent Learn a Hypothesis from Data. The Core Tension Is Bias vs Variance (Underfitting vs Overfitting), Decision Trees Greedily Ask 'Which Attribute Best Splits the Data' via Information Gain, and the Real Goal Is Never to Memorize the Training Set but to *Generalize* to Unseen Data",
    "summary": "我的統整觀點：前面整套 AIMA——邏輯的知識庫、貝氏網路的 CPT、MDP 的轉移與獎勵——模型都是**人給的**。Ch19 翻轉這件事：讓代理**自己從資料學出模型（假設）**。這就是機器學習的起點。骨架四塊：①**監督式學習＝從 (輸入,輸出) 範例學一個會泛化的假設**；成敗不看「背訓練集背多好」，看「對沒看過的資料準不準」。②**偏差–變異權衡**是全章的核心張力：模型太簡單→**欠擬合**（高偏差，連訓練集都學不好）；太複雜→**過擬合**（高變異，把雜訊也背起來，一換資料就崩）。奧坎剃刀：在同樣能解釋資料的假設裡，挑最簡單的。③**決策樹＋ID3**：貪婪地在每個節點問「哪個屬性切下去，最能把資料分乾淨」——用**資訊增益**（切之前的熵 − 切之後的加權熵）當尺；增益＞0 保證有進展，除非這個屬性根本分不開類別。④**怎麼挑模型、怎麼學參數**：用**交叉驗證**在「沒碰過的那折」上估泛化誤差來挑複雜度；用**梯度下降**最小化損失學線性模型的權重；**k-近鄰**是無母數的「看鄰居投票」；**集成（AdaBoost）**把一堆弱學習器加權湊成強學習器。一句話：Ch19 把「智慧」從「人寫規則」轉成「從資料長出假設」，而這門學問真正的敵人不是訓練誤差、是**泛化**——這正是今天所有深度學習、LLM 訓練、以及我在意的「模型到底學到了真規律還是背了捷徑」的共同起點。",
    "summary_en": "My unifying view: across all of AIMA so far — logic's knowledge bases, Bayes nets' CPTs, the MDP's transitions and rewards — the model was *given by a human*. Ch19 flips that: let the agent *learn the model (hypothesis) from data itself*. This is where machine learning begins. Four pillars: (1) **supervised learning = learn a generalizing hypothesis from (input, output) examples**; success is judged not by how well you memorize the training set but by accuracy on *unseen* data; (2) the **bias–variance tradeoff** is the chapter's core tension: too-simple models *underfit* (high bias, can't even fit the training set), too-complex ones *overfit* (high variance, memorize noise and collapse on new data) — Ockham's razor: among hypotheses that explain the data equally, pick the simplest; (3) **decision trees + ID3**: greedily ask at each node 'which attribute splits the data cleanest' using **information gain** (entropy before the split − weighted entropy after); gain &gt; 0 guarantees progress unless the attribute simply can't separate the classes; (4) **how to choose models and learn parameters**: use **cross-validation** to estimate generalization error on a held-out fold and pick complexity; use **gradient descent** to minimize loss and learn linear-model weights; **k-nearest neighbors** is a nonparametric 'vote of the neighbors'; **ensembles (AdaBoost)** reweight weak learners into a strong one. In one line: Ch19 turns 'intelligence' from 'humans write rules' into 'grow a hypothesis from data,' and the real enemy of this craft is not training error but *generalization* — the shared starting point of all deep learning, LLM training, and my own concern of whether a model learned the true rule or just memorized a shortcut.",
    "tag": "AI/AIMA"
  },
  {
    "id": "122",
    "slug": "aima-ch18-probabilistic-programming",
    "title": "AIMA Ch18：機率程式設計（第 4 版新增）——貝氏網路假設「有哪些變數、有幾個物件」都是人先定死的；這章把模型升級成一支會「生成世界」的程式，可以表達關聯（一個模板展開成整張網路）、開放宇宙（連「到底有幾個物件、哪個是哪個」都不確定）、以及資料關聯（雷達上的光點到底對應哪架飛機），推論則交給 MCMC",
    "title_en": "AIMA Ch18: Probabilistic Programming (4th-ed New) — Bayes Nets Assume a Human Fixed in Advance *Which Variables Exist and How Many Objects There Are*; This Chapter Upgrades the Model into a *Program That Generates Worlds*, Able to Express Relations (One Template Unrolls into a Whole Network), Open Universes (Even *How Many Objects Exist and Which Is Which* Is Uncertain), and Data Association (Which Aircraft Does a Radar Blip Belong To), with Inference Handed to MCMC",
    "summary": "我的統整觀點：貝氏網路（Ch13）很強，但它有一個藏得很深的假設——**有哪些隨機變數、世界裡有幾個物件、誰是誰，全是人在建模時先定死的**。真實世界不是這樣：你不知道資料庫裡那堆引用字串對應幾位真實作者、不知道雷達上五個光點對應幾架飛機、也不知道這個光點是不是上一秒那架。Ch18（第 4 版新增，3rd 版只在 §14.6 埋了種子）把模型從「一張固定的網路」升級成「**一支會生成世界的機率程式**」。四塊骨架：①**關聯機率模型（RPM）**＝用「模板＋邏輯變數」描述一整類物件的機率關係，執行時**展開（unroll）成一張龐大的地面貝氏網路**——像一個 for 迴圈幫你把 N 個學生、M 本書的網路自動長出來，不用手畫。②**開放宇宙機率模型（OUPM）**＝連「**到底有幾個物件、哪個觀測對應哪個物件**」都當成隨機變數——這是對「封閉世界假設」的根本突破（引用去重、人口估計、追蹤未知數量的目標都需要它）。③**資料關聯（data association）**＝多目標追蹤的核心難題：n 個光點配 n 個目標有 n! 種配法，最近鄰是貪婪近似、匈牙利演算法求最佳指派；飛機航跡交叉時「身分」會糾纏。④**把程式本身當機率模型**＝一支帶隨機選擇的生成程式，其每一次「執行軌跡」就是一個可能世界、有一個機率；給了觀測（證據）後，用 **MCMC／Metropolis-Hastings** 在「軌跡空間」裡採樣求後驗——這正是現代機率程式語言（Stan、Pyro、Gen、Church）的思想源頭。一句話：Ch18 把「機率模型」從一張人畫死的圖，變成一支能表達「不確定有幾個、不確定誰是誰」的程式，而這恰恰是真實世界（和我在意的實體解析／身分不確定性）最難、也最需要被講清楚的部分。",
    "summary_en": "My unifying view: Bayes nets (Ch13) are powerful but carry a deeply hidden assumption — *which random variables exist, how many objects are in the world, and who is who are all fixed by a human at modeling time*. The real world isn't like that: you don't know how many real authors a pile of citation strings corresponds to, how many aircraft five radar blips represent, or whether this blip is the same one as a second ago. Ch18 (new in the 4th ed; the 3rd ed only seeded it in §14.6) upgrades the model from *a fixed network* to *a probabilistic program that generates worlds*. Four pillars: (1) **Relational Probability Models (RPMs)** describe the probabilistic relations of a whole *class* of objects with a template + logical variables, and at runtime *unroll into a huge ground Bayes net* — like a for-loop that grows the N-students-by-M-books network for you instead of hand-drawing it; (2) **Open-Universe Probability Models (OUPMs)** make even *how many objects exist and which observation maps to which object* into random variables — a fundamental break from the closed-world assumption (needed for citation deduplication, population estimation, tracking an unknown number of targets); (3) **data association** is the core difficulty of multi-target tracking: n blips to n targets has n! assignments, nearest-neighbor is a greedy approximation, the Hungarian algorithm finds the optimal assignment, and identities tangle when aircraft tracks cross; (4) **treating the program itself as a probability model** — a generative program with random choices where each *execution trace* is a possible world with a probability, and given observations (evidence) you sample the posterior over *trace space* with **MCMC / Metropolis-Hastings** — the conceptual source of modern probabilistic programming languages (Stan, Pyro, Gen, Church). In one line: Ch18 turns a 'probability model' from a hand-drawn fixed graph into a *program* that can express 'uncertain how many, uncertain who is who' — exactly the hardest, most-needing-to-be-stated part of the real world (and of my own concern with entity resolution and identity uncertainty).",
    "tag": "AI/AIMA"
  },
  {
    "id": "123",
    "slug": "aima-ch20-knowledge-in-learning",
    "title": "AIMA Ch20：學習中的知識——上一章的學習器是「白紙」，從零開始硬背資料；這章把代理「已經知道的事」放進學習迴路：用背景知識『解釋』一個範例就能泛化（EBL）、用『決定性』把假設空間砍到一例就夠（RBL）、用一階邏輯學出人看得懂的『關係規則』（ILP／FOIL）——先備知識不是作弊，是把歸納偏置攤在明處",
    "title_en": "AIMA Ch20: Knowledge in Learning — The Previous Chapter's Learner Was a *Blank Slate* Cramming Data from Scratch; This Chapter Puts What the Agent *Already Knows* into the Learning Loop: Use Background Knowledge to *Explain* One Example and Generalize (EBL), Use *Determinations* to Shrink the Hypothesis Space Until One Example Suffices (RBL), and Use First-Order Logic to Learn Human-Readable *Relational Rules* (ILP/FOIL) — Prior Knowledge Isn't Cheating, It's Making the Inductive Bias Explicit",
    "summary": "我的統整觀點：Ch19 的學習器是**白紙**——決策樹、kNN、神經網路都假裝自己什麼都不知道，純靠大量 (輸入,輸出) 範例硬學。但真實的學習者**從不從零開始**：你教小孩「這是狗」一次就會，因為他早有「動物／四條腿／會叫」的背景概念。Ch20 就是把**先備知識**正式放進學習迴路，三條路線各對應一組**蘊涵約束**：①**EBL（基於解釋的學習）**——用既有理論**證明**單一範例為何成立，再把這條證明**泛化**成通則；邏輯上 `背景 ⊨ 假設`，所以它**沒學到新事實、只學到速度**（把慢推理編譯成快規則，speedup learning）。②**RBL（基於相關性的學習）**——用**決定性** `P ≻ Q`（「P 相同則 Q 相同」的函數依賴，如國籍決定語言）當先備知識；`背景 ∧ 描述 ∧ 分類 ⊨ 假設`，於是**看一個巴西人說葡語，就能推論所有巴西人說葡語**——決定性把假設空間從 O(2ⁿ) 砍到 O(2^d)，樣本複雜度暴降。③**ILP（歸納邏輯程式設計／FOIL）**——`背景 ∧ 假設 ∧ 描述 ⊨ 分類`，用一階邏輯學出**關係規則**（如 `Parent(x,z) ∧ Parent(z,y) ⇒ Grandparent(x,y)`）；FOIL 從最廣的空子句開始、貪婪地加能分開正負例的 literal，且每個新 literal 必須**連回已用變數**（否則是跟目標無關的孤立條件）。一句話：Ch20 把「智慧＝從資料長假設」升級成「**智慧＝用你已知的，去約束你要學的**」；而這正是我在意的——先備知識就是**歸納偏置攤在明處**、學出來的是**人能檢查的符號規則**，不是黑箱權重，這對可信與可稽核是本質上的加分。",
    "summary_en": "My unifying view: Ch19's learners were *blank slates* — decision trees, kNN, neural nets all pretend to know nothing and brute-force learn from piles of (input, output) examples. But real learners *never start from zero*: teach a child 'this is a dog' once and they get it, because they already have background concepts (animal, four legs, barks). Ch20 formally puts *prior knowledge* into the learning loop via three routes, each a distinct *entailment constraint*: (1) **EBL (explanation-based learning)** — use an existing theory to *prove* why one example holds, then *generalize* that proof into a rule; logically `Background ⊨ Hypothesis`, so it learns *no new facts, only speed* (compiling slow inference into fast rules — speedup learning); (2) **RBL (relevance-based learning)** — use *determinations* `P ≻ Q` (a functional dependency: 'same P ⇒ same Q,' e.g. nationality determines language) as prior knowledge; `Background ∧ Descriptions ∧ Classifications ⊨ Hypothesis`, so *seeing one Brazilian speak Portuguese lets you conclude all Brazilians do* — determinations shrink the hypothesis space from O(2ⁿ) to O(2^d), collapsing sample complexity; (3) **ILP (inductive logic programming / FOIL)** — `Background ∧ Hypothesis ∧ Descriptions ⊨ Classifications`, learning *relational rules* in first-order logic (e.g. `Parent(x,z) ∧ Parent(z,y) ⇒ Grandparent(x,y)`); FOIL starts from the most general empty-body clause and greedily adds literals that separate positives from negatives, each new literal required to *connect back to an existing variable* (else it's an isolated condition unrelated to the target). In one line: Ch20 upgrades 'intelligence = grow a hypothesis from data' into '**intelligence = use what you already know to constrain what you must learn**' — and that's exactly my concern: prior knowledge is *inductive bias made explicit*, and what you learn is a *human-inspectable symbolic rule*, not black-box weights, which is an essential win for trustworthiness and auditability.",
    "tag": "AI/AIMA"
  },
  {
    "id": "124",
    "slug": "aima-ch21-learning-probabilistic-models",
    "title": "AIMA Ch21：學習機率模型——Ch19 學的是「一條假設」，這章學的是「機率模型的參數」：資料齊全時用最大似然（數頻率）或貝氏（Beta 共軛先驗＝把先驗當虛擬計數）估參數；有看不見的隱藏變數時用 EM 在「猜軟指派（E 步）」與「照軟指派重估參數（M 步）」之間反覆，似然單調不降、但只保證到局部最佳",
    "title_en": "AIMA Ch21: Learning Probabilistic Models — Ch19 Learned *a Hypothesis*; This Chapter Learns the *Parameters of a Probabilistic Model*: with complete data use Maximum Likelihood (count frequencies) or Bayesian learning (a Beta conjugate prior = treat the prior as virtual counts); with unseen *hidden* variables use EM, alternating between guessing soft assignments (E-step) and re-estimating parameters from them (M-step) — likelihood monotonically non-decreasing, but only to a local optimum",
    "summary": "我的統整觀點：Ch19 教「從資料學出一條假設（決策樹、kNN…）」，Ch21 把焦點移到**機率模型的參數怎麼學**——這是把前面「人給 CPT／轉移／獎勵」的那些表，真正**從資料估出來**。三塊骨架：①**統計學習的三個尺度**：**貝氏學習**對所有假設按後驗 `P(h|d) ∝ P(d|h)P(h)` 加權做預測（最完整、最貴）；**MAP** 只取後驗最高的那條假設；**MLE** 連先驗都丟掉、只最大化似然 `P(d|h)`（資料多時夠用、最省）。②**資料齊全時估參數**：離散就是**數頻率**（θ＝count/total，可由最大化對數似然嚴格導出）、高斯就是**樣本均值與變異數**；**貝氏參數學習**用 **Beta 分布當二元參數的共軛先驗**——先驗 Beta(a,b) 看成「a 個虛擬櫻桃、b 個虛擬萊姆」，看到真資料就把計數加上去，後驗仍是 Beta，**先驗＝你帶進來的虛擬經驗**。③**有隱藏變數時用 EM**：當「每顆糖來自哪個袋子」看不見，就在 **E 步（用目前參數算隱藏變數的軟指派/責任）** 與 **M 步（把軟指派當加權資料、重估參數）** 之間反覆；EM **每一步似然單調不降**，但**只保證收斂到局部最佳**（起點會影響結果）。一句話：Ch21 把「學習」從「挑一條規則」深化成「**估一整個機率模型**」——而我在意的兩件事都在這裡現身：**先驗＝歸納偏置的顯式注入**（Beta 的虛擬計數），以及**純最大似然一定會過擬合**（練習 ex_9 證了「加一條邊，訓練似然永不下降」——所以結構學習非得配複雜度懲罰＝奧坎剃刀形式化，否則模型會長成完全圖）。",
    "summary_en": "My unifying view: Ch19 taught 'learn *a hypothesis* from data (trees, kNN…)'; Ch21 shifts to *how to learn the parameters of a probabilistic model* — actually *estimating from data* the CPT/transition/reward tables that earlier chapters took as human-given. Three pillars: (1) **three scales of statistical learning**: **Bayesian learning** predicts by weighting all hypotheses by their posterior `P(h|d) ∝ P(d|h)P(h)` (most complete, most expensive); **MAP** keeps only the single highest-posterior hypothesis; **MLE** drops the prior entirely and just maximizes the likelihood `P(d|h)` (enough with lots of data, cheapest). (2) **Parameter estimation with complete data**: discrete = *count frequencies* (θ = count/total, derivable rigorously by maximizing the log-likelihood), Gaussian = *sample mean and variance*; **Bayesian parameter learning** uses the **Beta distribution as the conjugate prior** for a binary parameter — a Beta(a,b) prior reads as 'a virtual cherries, b virtual limes,' real data just adds to the counts, the posterior stays Beta, and *the prior = the virtual experience you bring in*. (3) **With hidden variables, use EM**: when 'which bag each candy came from' is unseen, alternate between the **E-step (compute soft assignments / responsibilities of the hidden variables under current parameters)** and the **M-step (treat the soft assignments as weighted data and re-estimate parameters)**; EM's likelihood is *monotonically non-decreasing* each step but only guaranteed to reach a *local* optimum (the start point matters). In one line: Ch21 deepens 'learning' from 'pick a rule' to '*estimate a whole probabilistic model*' — and my two concerns both surface here: *the prior = explicit injection of inductive bias* (Beta's virtual counts), and *pure maximum likelihood always overfits* (exercise ex_9 proves 'adding a link never decreases training likelihood,' so structure learning must pair with a complexity penalty = Ockham's razor formalized, or the model grows into a complete graph).",
    "tag": "AI/AIMA"
  },
  {
    "id": "125",
    "slug": "aima-ch23-reinforcement-learning",
    "title": "AIMA Ch23：強化學習——Ch17 給你地圖（已知 T、R）就能解最優策略；這一章沒地圖，只靠「踩雷得到的獎懲」邊走邊學",
    "title_en": "AIMA Ch23: Reinforcement Learning — Ch17 Handed You the Map (known T, R) to Solve for the Optimal Policy; This Chapter Has No Map, Learning Only from the Rewards You Bump Into",
    "summary": "我的統整觀點：Ch17（MDP）假設你已經有地圖——轉移機率 T 與獎勵 R 都給你了，於是「規劃」就是用值迭代／策略迭代把最優策略算出來。強化學習（RL）拿掉這張地圖：代理只有一個獎勵訊號，得邊走邊從經驗學。兩大情境：①被動 RL（策略 π 固定，只學每個狀態的效用 Uᵖ）——三種手段沿「要不要學模型」排成光譜：直接效用估計（把每次造訪的回報平均，忽略 Bellman 關係、最慢）、ADP（先學 T、R 再解 Bellman，最快但每步要解一個 MDP、最貴）、TD 時序差分（U(s)←U(s)+α[R+γU(s′)−U(s)]，不學模型、只用一個後繼，介於兩者之間）。②主動 RL（要學最優策略）：Q-learning（學 Q(s,a)、model-free、off-policy，用 max 更新）與 SARSA（on-policy、用實際採取的下一動作更新）；核心張力是探索 vs 利用（GLIE、樂觀面對不確定 f(u,n)）。再往上是函數近似（Uθ／Qθ，用 TD 梯度，讓 RL 擴到大狀態空間，如 TD-Gammon）與策略搜尋（直接對策略參數做梯度，REINFORCE）。三條我想接的橋：TD＝從自己的估計往自己的估計學（bootstrapping）＝δ 預測誤差，和多巴胺與 faithfulness 同源（拿自己的輸出當訊號，偏差會被自我增強）；獎勵就是你「寫下」的規格，代理優化的是訊號不是你的本意——reward hacking 正是對齊問題的根；off-policy（評估一個你沒在跑的策略）＝反事實／離線評測。",
    "summary_en": "My unifying view: Ch17 (MDPs) assumes you already have the map — transition model T and rewards R are given — so 'planning' is just running value/policy iteration to get the optimal policy. Reinforcement learning (RL) removes the map: the agent has only a reward signal and must learn from experience as it goes. Two settings. (1) Passive RL (policy π fixed, learn each state's utility Uᵖ): three methods along a 'do you learn a model?' spectrum — direct utility estimation (average the returns of each visit, ignoring the Bellman relation, slowest), ADP (learn T, R then solve Bellman, fastest but solves an MDP every step, most expensive), and TD (U(s)←U(s)+α[R+γU(s′)−U(s)], model-free, one successor, in between). (2) Active RL (learn the optimal policy): Q-learning (learn Q(s,a), model-free, off-policy, max update) and SARSA (on-policy, updates with the action actually taken); the core tension is exploration vs exploitation (GLIE, optimism under uncertainty f(u,n)). Above that: function approximation (Uθ/Qθ via TD gradients, scaling RL to huge state spaces like TD-Gammon) and policy search (gradient directly on policy parameters, REINFORCE). Three bridges I want to draw: TD = learning from your own estimate toward your own estimate (bootstrapping) = the δ prediction error, the same family as dopamine and as faithfulness (using your own output as signal lets bias self-reinforce); the reward is literally the spec you wrote down, and the agent optimizes the signal, not your intent — reward hacking is the root of the alignment problem; off-policy (evaluating a policy you aren't running) = counterfactual / offline evaluation.",
    "tag": "AI/AIMA"
  },
  {
    "id": "126",
    "slug": "aima-ch24-natural-language-processing",
    "title": "AIMA Ch24：自然語言處理——不先懂語言、只先數數。語言模型（n-gram）＋文本分類＋資訊檢索＋資訊抽取，全建立在「語料的統計規律」而非手寫文法上",
    "title_en": "AIMA Ch24: Natural Language Processing — Count First, Understand Later. Language Models (n-gram), Text Classification, Information Retrieval, and Information Extraction, All Built on Corpus Statistics Rather Than Hand-Written Grammar",
    "summary": "我的統整觀點：這一章（3rd 第22章）走的是「語言的統計進路」——不先替語言寫一套精確文法，而是先從大語料「數出規律」，用機率模型把語言當資料處理。四根柱子：①語言模型——n-gram（用前 n−1 個詞猜下一個詞，馬可夫假設），關鍵難題是資料稀疏→平滑（Laplace／退避／插值）與以困惑度 perplexity 評估；一個反覆出現的經驗律是 Zipf 定律（第 I 常見的詞頻率≈α/I，長尾極重）。②文本分類——把「這封信是不是垃圾郵件／這段文字誰寫的」當成機率分類，樸素貝氏＋n-gram 特徵最省力。③資訊檢索（IR）——從大文件庫找相關文件，用 TF-IDF／BM25 打分、PageRank 排序，並用精確率／召回率評估；不同使用情境要用不同的數值量度。④資訊抽取（IE）——從非結構文字抽出結構化事實（公司名、關係），從正則樣板到 HMM／CRF。三條我想接的橋：n-gram 的馬可夫假設＝「用有限窗口近似無限脈絡」，和我做檢索時的 chunking／context window 預算同構；平滑＝「沒見過不等於機率零」＝RAG 面對未見查詢的保底；而 IR 的精確率／召回率正是我評測檢索忠實度時天天在算的那兩個數，這一章就是現代 LLM／RAG 的統計祖先。",
    "summary_en": "My unifying view: this chapter (3rd-ed Ch22) takes the *statistical* route to language — instead of first writing a precise grammar, count regularities from a large corpus and treat language as data with probabilistic models. Four pillars. (1) Language models — n-gram (predict the next word from the previous n−1, the Markov assumption); the key difficulty is data sparsity → smoothing (Laplace / backoff / interpolation) and evaluation by perplexity; a recurring empirical law is Zipf's law (the I-th most common word's frequency ≈ α/I, a very heavy tail). (2) Text classification — treat 'is this spam / who wrote this' as probabilistic classification; naive Bayes + n-gram features is the cheapest. (3) Information retrieval (IR) — find relevant documents in a large corpus, score with TF-IDF / BM25, rank with PageRank, evaluate with precision/recall; different search scenarios need different numeric measures. (4) Information extraction (IE) — pull structured facts (company names, relations) from unstructured text, from regex templates to HMM/CRF. Three bridges I want to draw: the n-gram Markov assumption = approximating unbounded context with a finite window, the same shape as the chunking / context-window budget in my retrieval work; smoothing = 'unseen ≠ probability zero' = the fallback RAG needs for unseen queries; and IR's precision/recall are exactly the two numbers I compute daily when evaluating retrieval faithfulness — this chapter is the statistical ancestor of modern LLMs / RAG.",
    "tag": "AI/AIMA"
  },
  {
    "id": "127",
    "slug": "aima-ch22-deep-learning",
    "title": "AIMA Ch22：深度學習——前面的學習章要你「挑好特徵」，這一章讓網路自己把特徵學出來。計算圖＋反向傳播是引擎，泛化（學到結構 vs 背答案）是良心",
    "title_en": "AIMA Ch22: Deep Learning — Earlier Learning Chapters Asked You to Hand-Pick Features; This One Lets the Network Learn Them. Computation Graphs + Backprop Are the Engine, Generalization (Learning Structure vs Memorizing) Is the Conscience",
    "summary": "我的統整觀點：這是 4th-ed 全新章（3rd 無獨立對應）。前面的學習章（Ch19 從範例學習）要你「先想好用什麼特徵」；深度學習把這件事也自動化——用多層非線性把原始輸入（像素、字元）逐層轉成越來越有用的表示，特徵不再手工挑、而是從資料學出來（representation learning）。核心機制只有兩件：①把任何網路寫成計算圖（節點＝運算、邊＝資料流），②用反向傳播沿鏈鎖法則把「損失對每個權重的梯度」一次算完（自動微分），再用 SGD／Adam 更新。四個關鍵零件：前饋網路＋激活函數（ReLU／sigmoid／softmax，給非線性）、CNN（共享權重＋池化，為影像的平移不變性量身打造）、RNN／LSTM（把隱狀態沿時間傳遞，處理序列）、以及泛化（dropout／權重衰減／早停，對抗過擬合）。三條我想接的橋：反向傳播＝信用分配（把最終誤差公平分給每個參數），是「可究責」的機械原型；泛化缺口（訓練準但驗證爛、甚至能把隨機標籤背到 100%）正是我做 faithfulness 最在意的問題——模型到底學到結構、還是背了答案？這題有一個漂亮的檢測（ex_9c 隨機標籤測試）。而深度學習用「可學表示」換到了強大，卻也換走了可解釋性——這正是 trustworthy AI 的根本張力：越強越黑箱，所以驗證（泛化、忠實度）比任何時候都重要。",
    "summary_en": "My unifying view: this is a 4th-ed-new chapter (no standalone 3rd-ed counterpart). Earlier learning chapters (Ch19, Learning from Examples) asked you to pick features first; deep learning automates that too — stacking nonlinear layers to transform raw input (pixels, characters) into progressively more useful representations, so features are learned from data rather than hand-picked (representation learning). The core mechanism is just two things: (1) write any network as a computation graph (nodes = operations, edges = data flow), and (2) use backpropagation to compute the gradient of the loss w.r.t. every weight in one sweep via the chain rule (automatic differentiation), then update with SGD/Adam. Four key parts: feedforward nets + activations (ReLU/sigmoid/softmax for nonlinearity), CNNs (shared weights + pooling, built for the translation invariance of images), RNN/LSTM (hidden state carried through time, for sequences), and generalization (dropout/weight decay/early stopping against overfitting). Three bridges I want to draw: backprop = credit assignment (fairly distributing the final error to every parameter), the mechanical prototype of accountability; the generalization gap (train-accurate but validation-poor, even memorizing random labels to 100%) is exactly my faithfulness concern — did the model learn structure or memorize answers? (ex_9c's random-label test is a beautiful probe). And deep learning trades learned representations for power at the cost of interpretability — the fundamental trustworthy-AI tension: the more powerful, the more black-box, so verification (generalization, faithfulness) matters more than ever.",
    "tag": "AI/AIMA"
  },
  {
    "id": "128",
    "slug": "aima-ch26-robotics",
    "title": "AIMA Ch26：機器人學——AI 第一次離開乾淨的資訊世界、撞進有噪音的真實物理世界。感測器會騙你、馬達會滑，所以要維持「信念分布」而非單一估計，並把回饋閉環對準現實",
    "title_en": "AIMA Ch26: Robotics — AI Leaves the Clean Information World and Hits the Noisy Physical One. Sensors Lie, Motors Slip, So You Keep a Belief Distribution Instead of a Point Estimate and Close the Feedback Loop Against Reality",
    "summary": "我的統整觀點：這是 3rd 第25章。前面所有章節都活在「乾淨的資訊世界」——狀態給你、動作確定、感測無誤。機器人學把這一切接上真實物理世界，於是三件事同時變難：①感測器有噪音（讀數會騙你）、②致動有噪音（叫馬達走一公尺它不會剛好一公尺）、③世界連續且高維。全章的核心應對：**不要相信任何單一讀數，維持一個「信念分布」**。四大支柱：感知與定位（蒙地卡羅定位 MCL／擴充卡爾曼 EKF／SLAM——用粒子或高斯維持「我可能在哪」的機率）、組態空間與運動規劃（把「機器人＋障礙」幾何問題轉成 C-space 裡一個點的搜尋；cell 分解／PRM／Voronoi／RRT／位能場）、控制與移動（PID／計算力矩／MPC，把規劃出的軌跡實際跟上）、軟體架構（審議式 vs 反應式 vs 混合；subsumption）。三條我想接的橋：維持信念分布而非點估計＝我做可信 AI 的校準與認知謙遜（別對單一證據過度自信）；組態空間＝「挑對表示，難題變搜尋」＝框架決定可解性；而機器人的閉環控制（感測→動作→再感測、guarded motion）就是 X-driven 驗證紀律的物理化身——別信開環的「絕對命令」，每一步都拿現實回授來校正。這章也正是我「具身化 faithfulness」研究線的落點：把可信度從資訊層推到空間／物理層。",
    "summary_en": "My unifying view: this is 3rd-ed Ch25. Every earlier chapter lived in a clean information world — state given, actions deterministic, sensing perfect. Robotics connects all of it to the real physical world, so three things get hard at once: (1) sensors are noisy (readings lie), (2) actuation is noisy (command a motor one meter and it won't be exactly one), (3) the world is continuous and high-dimensional. The chapter's core response: don't trust any single reading — maintain a belief distribution. Four pillars: perception & localization (Monte Carlo localization / extended Kalman filter / SLAM — particles or Gaussians keeping a probability over 'where I might be'), configuration space & motion planning (turn the 'robot + obstacles' geometry into a search for a point in C-space; cell decomposition / PRM / Voronoi / RRT / potential fields), control & moving (PID / computed torque / MPC to actually track the planned trajectory), and software architectures (deliberative vs reactive vs hybrid; subsumption). Three bridges I want to draw: keeping a belief distribution instead of a point estimate = the calibration and epistemic humility of trustworthy AI (don't be overconfident in a single piece of evidence); configuration space = 'pick the right representation and a hard problem becomes search' = framing determines tractability; and a robot's closed-loop control (sense→act→sense, guarded motion) is the physical embodiment of X-driven verification discipline — don't trust open-loop 'absolute commands,' correct every step against reality. This chapter is where my 'embodied faithfulness' research line lands: pushing trustworthiness from the information layer into the spatial/physical layer.",
    "tag": "AI/AIMA"
  },
  {
    "id": "129",
    "slug": "aima-ch25-deep-learning-nlp",
    "title": "AIMA Ch25：NLP 的深度學習——不再手工打造特徵，改讓模型自己學「表示」。詞嵌入把詞變成稠密向量、RNN 吃序列、注意力與 Transformer 讓每個詞直接看全句、預訓練＋遷移學習帶來「NLP 的 ImageNet 時刻」",
    "title_en": "AIMA Ch25: Deep Learning for NLP — Stop Hand-Crafting Features, Let the Model Learn Representations. Word Embeddings Turn Words into Dense Vectors, RNNs Eat Sequences, Attention and the Transformer Let Every Word See the Whole Sentence, and Pretraining + Transfer Learning Bring 'NLP's ImageNet Moment'",
    "summary": "我的統整觀點：這是 4th 第24章（3rd 沒有、本站獨立拉出）。上一章（3rd Ch22 統計 NLP）靠人工設計的特徵——n-gram 數詞頻、TF-IDF 算權重、HMM/CRF 標記。這一章把那套全換掉：**不再手工打造特徵，改讓模型自己從資料學「表示」（representation learning）**。四段演進：①**詞嵌入**（word2vec skip-gram/CBOW、GloVe）把每個詞變成一個稠密向量，語意近的詞向量也近，甚至能用向量算術做類比（king−man+woman≈queen）；②**RNN** 用一個隨時間演化的隱藏狀態吃任意長序列，LSTM 學「該記什麼、該忘什麼」，雙向 RNN 兩邊都看；③**序列到序列＋注意力**：編碼器壓成脈絡、解碼器配**注意力**讓輸出的每個詞直接「回看」輸入最相關的部分（不再被單一瓶頸向量卡死），搭配 beam search 解碼；④**Transformer**：乾脆丟掉遞迴，用**多頭自注意力**讓每個詞一次看全句，Q/K/V 投影＋位置編碼，可大規模平行訓練。最後 **§24.5 預訓練＋遷移學習**是真正的引爆點：先在海量語料上自監督預訓練（BERT 遮罩語言模型、GPT 因果語言模型、T5 文字到文字），再在小資料上微調——這就是「NLP 的 ImageNet 時刻」。三條我想接的橋：詞嵌入證明「表示學習＝把關係編進幾何」，但它也把語料裡的**偏誤與相關性原封不動吸進來**（類比會對、也會錯、也會歧視）——可信度的第一道裂縫；**注意力權重不是解釋**（salience≠supporting evidence，這正是我 faithfulness 研究的核心反例）；預訓練讓模型**流暢**卻不保證**接地**——生成得漂亮 ≠ 講得對，正是 RAG／幻覺要補的洞。",
    "summary_en": "My unifying view: this is 4th-ed Ch24 (absent in 3rd ed; pulled out separately on this site). The previous chapter (3rd-ed Ch22 statistical NLP) relied on hand-crafted features — n-gram counts, TF-IDF weights, HMM/CRF tagging. This chapter replaces all of that: stop hand-crafting features, let the model learn representations from data. Four steps of evolution: (1) word embeddings (word2vec skip-gram/CBOW, GloVe) turn each word into a dense vector where semantically close words are close, even supporting analogies via vector arithmetic (king−man+woman≈queen); (2) RNNs use a hidden state evolving over time to consume arbitrary-length sequences, LSTMs learn what to remember and forget, bidirectional RNNs look both ways; (3) sequence-to-sequence + attention: an encoder compresses context, a decoder with attention lets each output word look back at the most relevant input parts (no single-bottleneck-vector choke), with beam-search decoding; (4) the Transformer drops recurrence entirely, using multi-head self-attention so every word sees the whole sentence at once, with Q/K/V projections + positional encoding, trainable massively in parallel. Finally §24.5 pretraining + transfer learning is the real detonator: self-supervised pretraining on massive corpora (BERT masked LM, GPT causal LM, T5 text-to-text), then fine-tuning on small data — 'NLP's ImageNet moment.' Three bridges I want to draw: word embeddings prove 'representation learning = encoding relations into geometry,' but they also absorb the biases and correlations of the corpus verbatim (analogies are right, wrong, and discriminatory) — the first crack in trustworthiness; attention weights are not explanations (salience ≠ supporting evidence — the core counterexample of my faithfulness research); and pretraining makes models fluent but not grounded — generating beautifully ≠ being correct, exactly the hole RAG/anti-hallucination must fill.",
    "tag": "AI/AIMA"
  },
  {
    "id": "130",
    "slug": "aima-ch27-perception",
    "title": "AIMA Ch27：感知／電腦視覺——AI 怎麼把一堆像素「倒推」回世界的樣子。影像成形是從 3D 投影到 2D，感知是它的反問題：天生歧義、一張 2D 影像對應無限多 3D 場景，所以必須靠先驗與約束來消歧",
    "title_en": "AIMA Ch27: Perception / Computer Vision — How AI Inverts Pixels Back into the World. Image Formation Projects 3D→2D; Perception Is Its Inverse Problem: Inherently Ambiguous, One 2D Image Maps to Infinitely Many 3D Scenes, So It Must Disambiguate with Priors and Constraints",
    "summary": "我的統整觀點：這是 3rd 第24章「感知」（4th 美版第25章「電腦視覺」；本站 badge 採 jsurrea／Global 的 27）。一句話抓住全章：**影像成形（image formation）是把三維世界投影成二維像素的「正向」物理過程；而感知是它的「反問題」——從像素倒推回世界**。反問題天生歧義：一張 2D 影像對應無限多種 3D 場景（一個橢圓可能是斜看的圓、也可能真是橢圓），所以感知**不可能只靠影像本身解出來，一定得外加先驗與約束**。全章順著「成形→特徵→辨識→三維」爬：①**影像成形**（針孔相機、透視投影、焦距、朗伯反射與著色、透視縮短）；②**簡單影像特徵**（邊緣＝亮度劇變，用高斯平滑＋Sobel 梯度＋非極大值抑制 NMS 抽出；紋理、光流）；③**影像分類與物體偵測**（從外觀辨識、CNN 學階層特徵、邊界框回歸＋NMS 定位多物體）；④**三維世界**（立體視覺用兩眼視差求深度、光流從時間求運動、都靠「找對應點」）；⑤**應用**（動作辨識、影像描述、醫學影像、自動駕駛）。三條我想接的橋：感知＝反問題＝「觀測不足以定解、必須靠先驗」正是貝氏推論與我做 RAG 時「檢索不足就別硬答」的同構；邊緣偵測的手工管線 vs CNN 學到的特徵，重演上一章「手工特徵 vs 表示學習」的辯論；而視覺一旦進醫療／自駕這種高風險場，分類器的**信心分數≠正確率、分布外會崩、對抗樣本能騙過它**——校準、穩健、可查證就不是加分項而是安全底線（正對我的醫學影像與 trustworthy 線）。",
    "summary_en": "My unifying view: this is 3rd-ed Ch24 'Perception' (4th-ed US Ch25 'Computer Vision'; the site badge follows jsurrea/Global's 27). One line captures the chapter: image formation is the forward physical process projecting the 3D world onto 2D pixels; perception is its inverse problem — recovering the world from pixels. The inverse is inherently ambiguous: one 2D image corresponds to infinitely many 3D scenes (an ellipse could be a slanted circle or a real ellipse), so perception cannot be solved from the image alone — it must add priors and constraints. The chapter climbs formation→features→recognition→3D: (1) image formation (pinhole camera, perspective projection, focal length, Lambertian reflectance/shading, foreshortening); (2) simple image features (edges = sharp brightness change, extracted via Gaussian smoothing + Sobel gradients + non-maximum suppression; texture, optical flow); (3) image classification and object detection (appearance-based recognition, CNNs learning hierarchical features, bounding-box regression + NMS to locate multiple objects); (4) the 3D world (stereo vision recovering depth from disparity, optical flow recovering motion over time, both relying on finding corresponding points); (5) applications (action recognition, captioning, medical imaging, autonomous driving). Three bridges: perception = inverse problem = 'observations underdetermine the solution, so you must add priors,' isomorphic to Bayesian inference and to my RAG discipline of 'don't force an answer when retrieval is insufficient'; the hand-crafted edge-detection pipeline vs CNN-learned features replays the previous chapter's 'hand-crafted features vs representation learning' debate; and once vision enters high-stakes domains (medical, self-driving), a classifier's confidence ≠ accuracy, it breaks out-of-distribution, and adversarial examples fool it — so calibration, robustness, and verifiability aren't bonuses but a safety floor (right on my medical-imaging and trustworthy line).",
    "tag": "AI/AIMA"
  },
  {
    "id": "131",
    "slug": "aima-ch28-philosophy-ethics",
    "title": "AIMA Ch28：哲學基礎、倫理與安全——機器能「表現得」有智能（弱 AI）和機器「真的在想」（強 AI）是兩個不同問題；工程上能驗證的只有前者。而真正該認真對待的風險不是科幻的機器造反，是現在就在發生的偏誤、隱私、問責與價值對齊",
    "title_en": "AIMA Ch28: Philosophy, Ethics & Safety — 'A Machine Can Act Intelligently' (Weak AI) and 'A Machine Really Thinks' (Strong AI) Are Two Different Questions; Engineering Can Only Verify the First. The Risks Worth Taking Seriously Aren't Sci-Fi Robot Takeover but the Bias, Privacy, Accountability, and Value-Alignment Problems Happening Right Now",
    "summary": "我的統整觀點：這是 3rd 第26章「哲學基礎」（4th 第27章擴成「哲學、倫理與安全」）。全章把一個常被混為一談的問題拆成兩半：**弱 AI——機器能不能「表現得」有智能？強 AI——機器是不是「真的在想」、有意識？** §26.1 弱 AI 盤點歷史上四大反對論證（能力缺陷論、數學異議／Gödel 不完備、非形式性／Dreyfus、圖靈測試），結論是每一個都已被現代 AI 大幅回應——機器「表現得有智能」在許多任務上已是事實。§26.2 強 AI 則是 Searle 的**中文房間**：就算一個系統通過圖靈測試，它是真懂、還是只在查表？牽涉意識、感質（qualia）、生物自然主義、以及我們對彼此心靈其實只是採取一種「禮貌慣例」。§26.3（4th 大幅擴充）才是最該認真的部分：**AI 的真實倫理風險不是科幻的機器造反，是現在就在發生的——偏誤與公平、監控與隱私、問責、致命自主武器、安全與價值對齊**。三條我想接的橋：我做的 trustworthy AI **整個活在「弱 AI」這一側**——我不在乎模型「懂不懂」，只在乎它的輸出能不能被查證、接地、校準；中文房間對「怎麼建可信系統」其實不相關，真正相關的是「行為可不可驗證」。第二，公平性三準則（人口均等／機會均等／校準）**數學上無法同時最大化**（Kleinberg），這證明治理的本質是**明說取捨、不是追一個單一數字**——正是我 AI 問責與 CNS-42001 那條線的核心。第三，價值對齊與問責＝我的驗證閘門與稽核軌跡的哲學根據：當沒人能保證 AI 不出錯，可信的唯一方式就是**讓每個關鍵動作可查、可歸責、可被現實糾正**。",
    "summary_en": "My unifying view: this is 3rd-ed Ch26 'Philosophical Foundations' (4th-ed Ch27 expands it to 'Philosophy, Ethics, and Safety'). The chapter splits a commonly-conflated question in two: weak AI — can a machine act intelligently? strong AI — does a machine really think, is it conscious? §26.1 (weak AI) catalogs the four historical objections (argument from disability, the mathematical/Gödel objection, the argument from informality/Dreyfus, the Turing Test), concluding each has been substantially answered by modern AI — a machine 'acting intelligently' is a fact on many tasks. §26.2 (strong AI) is Searle's Chinese Room: even if a system passes the Turing Test, does it truly understand or merely look things up? This involves consciousness, qualia, biological naturalism, and the 'polite convention' we extend to other minds. §26.3 (hugely expanded in 4th-ed) is what deserves the most seriousness: AI's real ethical risks aren't sci-fi robot takeover but things happening now — bias and fairness, surveillance and privacy, accountability, lethal autonomous weapons, safety and value alignment. Three bridges: my trustworthy-AI work lives entirely on the weak-AI side — I don't care whether a model 'understands,' only whether its outputs are verifiable, grounded, calibrated; the Chinese Room is actually irrelevant to building trustworthy systems, what's relevant is whether behavior can be verified. Second, the three fairness criteria (demographic parity / equal opportunity / calibration) cannot be maximized simultaneously (Kleinberg), proving governance is about stating trade-offs explicitly, not chasing a single number — the core of my AI-accountability / CNS-42001 line. Third, value alignment and accountability are the philosophical grounding of my verification gates and audit trails: when no one can guarantee AI won't err, the only path to trust is making every critical action checkable, attributable, and correctable by reality.",
    "tag": "AI/AIMA"
  },
  {
    "id": "132",
    "slug": "aima-ch29-future-of-ai",
    "title": "AIMA Ch29：AI 的現在與未來——全書收尾，回頭問三件事：我們的 agent 元件湊齊了嗎？架構對嗎？方向對嗎？最關鍵的缺口不是「更會最佳化」，而是「偏好設定」：我們很會造會最佳化的 agent，卻很不會告訴它該最佳化什麼",
    "title_en": "AIMA Ch29: The Present & Future of AI — The Book's Closing Chapter Asks Three Things: Are the Agent Components Complete? Is the Architecture Right? Are We Heading the Right Way? The Key Gap Isn't 'Optimize Better' but 'Preference Specification': We're Great at Building Agents That Optimize and Terrible at Telling Them What to Optimize",
    "summary": "我的統整觀點：這是 3rd 第27章「AI 的現在與未來」（4th 第28章「The Future of AI」），全書的收尾。它不教新演算法，而是回頭做三件事：①盤點 **agent 的五大元件**（感測與致動、狀態表示、動作選擇、學習、**偏好設定**）各自成熟到哪；②檢視 **agent 架構**（反射→模型→目標→效用→學習型；以及即時 AI、隨時演算法 anytime、決策論式後設推理 metareasoning）；③自問「**我們走對方向了嗎？**」——用「有界最佳性（bounded optimality）」取代不切實際的「完美理性」當目標。全章最尖銳的一句（viz 的核心洞見）：**五大元件裡，「偏好設定」最落後（TRL≈3）——我們非常會造「會最佳化」的 agent，卻非常不會告訴它「該最佳化什麼」**。三條我想接的橋：這個「偏好落差（preference gap）」就是 Ch28 價值對齊問題的工程版重述——而我做 trustworthy AI，本質就是在補「我們叫它優化的目標」和「我們真正想要的」之間那道縫（用可查證的約束與驗證）；**有界最佳性＋隨時演算法＋後設推理＝不追『完美理性』、而追『在有限算力下的最佳表現』**，這正是 Emma 四大工程思維裡 harness／loop engineering 的理論根據，也是我天天在「可驗證但慢 vs 快但淺」之間做的取捨；而「我們走對方向了嗎」這種全書自我批判的收尾姿態，本身就是 X-driven 驗證紀律套到整個領域——**連 AI 這門學問都要對著現實定期回授、修正方向。** 這張卡也為整個 AIMA 課程站收尾：從第 1 章的 agent 定義，到這裡回望五大元件與架構，一條線閉合。",
    "summary_en": "My unifying view: this is 3rd-ed Ch27 'AI: The Present and Future' (4th-ed Ch28 'The Future of AI'), the book's closing chapter. It teaches no new algorithm; instead it does three things: (1) inventories the five agent components (sensors & actuators, state representation, action selection, learning, and preference specification) and how mature each is; (2) reviews agent architectures (reflex→model→goal→utility→learning; plus real-time AI, anytime algorithms, decision-theoretic metareasoning); (3) asks 'are we going in the right direction?' — replacing unrealistic 'perfect rationality' with 'bounded optimality' as the goal. The chapter's sharpest line (the viz's key insight): of the five components, preference specification is the most lagging (TRL ≈ 3) — we're remarkably good at building agents that optimize and remarkably bad at telling them what to optimize. Three bridges: this 'preference gap' is the engineering restatement of Ch28's value-alignment problem — and my trustworthy-AI work is essentially closing the gap between 'what we told it to optimize' and 'what we actually want' (via checkable constraints and verification); bounded optimality + anytime algorithms + metareasoning = pursuing not 'perfect rationality' but 'best performance under limited compute,' the theoretical grounding of harness/loop engineering in Emma's four engineering mindsets and the daily trade-off I make between verifiable-but-slow and fast-but-shallow; and the self-critical 'are we going in the right direction?' stance is X-driven verification discipline applied to the whole field — even the discipline of AI must take periodic feedback from reality and correct course. This card also closes the whole AIMA course site: from Ch1's definition of an agent to here looking back at the five components and architectures, the arc closes.",
    "tag": "AI/AIMA"
  },
  {
    "id": "133",
    "slug": "aima-ch24b-nl-communication",
    "title": "AIMA Ch24-B：溝通用的自然語言——把語言當成「結構」而非「資料」。上一張（統計 NLP）數詞頻、算權重；這一張用文法、剖析樹、組合語意，讓機器看懂句子的骨架。核心難點：自然語言天生歧義，一句話常有多棵剖析樹，要靠機率文法與先驗消歧",
    "title_en": "AIMA Ch24-B: Natural Language for Communication — Treat Language as Structure, Not Just Data. The Previous Card (Statistical NLP) Counted Words and Weighted Them; This One Uses Grammar, Parse Trees, and Compositional Semantics to Read a Sentence's Skeleton. The Core Difficulty: Natural Language Is Inherently Ambiguous — One Sentence Often Has Several Parse Trees, Disambiguated by Probabilistic Grammars and Priors",
    "summary": "我的統整觀點：這是 3rd 第23章「溝通用的自然語言」，與第22章（統計 NLP，本站 Ch24 / 卡 126）是一對互補視角——所以我把它放成 Ch24-B，共用同一組 jsurrea NLP 互動（CYK 剖析／文法一致性／歧義三個面板正是本章內容）。兩者的分野是全章的鑰匙：**統計 NLP 把語言當「資料」（數 n-gram、算 TF-IDF、分類）；本章把語言當「結構」（文法、剖析樹、組合語意）**。順著走：①**片語結構文法**——用上下文無關文法（CFG）＋詞庫描述合法句子，機率版 PCFG 給每條規則一個機率；②**句法剖析（parsing）**——CYK 圖表剖析器用動態規劃在 O(n³) 內找出所有剖析樹（接回 DP！）；③**增廣文法與語意**——加參數處理「冠詞—名詞一致性」（a agent✗ / an agent✓）、用組合語意把剖析樹翻成邏輯式；④**機器翻譯、語音辨識**。全章最核心的難點：**自然語言天生歧義**——「the green green」能剖析成兩棵樹（詞彙歧義＋句法歧義），PCFG 用機率把最可能的那棵頂上來。三條我想接的橋：**剖析樹＝顯式、可檢驗的結構**，和神經黑箱相反——你能指著樹說「它為什麼這樣理解」，這正是我做 faithfulness 最想要的可查證性；**歧義消解＝又一個反問題**（一句話對應多棵樹，靠 PCFG 先驗挑），和感知、RAG 同骨架；而 **ex_5「Java vs 英文」**點破最深的一刀——形式語言有定義好的、可驗證的語意，自然語言沒有，所以叫 LLM「理解」一個本無形式語意的東西，本質上就需要外加可查證的結構與接地，這就是我整條研究線的立足點。",
    "summary_en": "My unifying view: this is 3rd-ed Ch23 'Natural Language for Communication,' a complementary counterpart to Ch22 (statistical NLP, this site's Ch24 / card 126) — so I place it as Ch24-B, sharing the same jsurrea NLP interactive (the CYK parsing / grammar-agreement / ambiguity panels are exactly this chapter). Their split is the key to the whole chapter: statistical NLP treats language as data (count n-grams, compute TF-IDF, classify); this chapter treats language as structure (grammar, parse trees, compositional semantics). The arc: (1) phrase-structure grammars — a context-free grammar (CFG) + lexicon describe legal sentences, the probabilistic PCFG gives each rule a probability; (2) syntactic analysis (parsing) — the CYK chart parser uses dynamic programming to find all parse trees in O(n³) (back to DP!); (3) augmented grammars and semantics — parameters handle article-noun agreement (a agent✗ / an agent✓), compositional semantics turns parse trees into logical forms; (4) machine translation, speech recognition. The chapter's core difficulty: natural language is inherently ambiguous — 'the green green' parses into two trees (lexical + syntactic ambiguity), and a PCFG uses probability to surface the most likely one. Three bridges: a parse tree is explicit, verifiable structure, the opposite of a neural black box — you can point at the tree and say why it was understood that way, exactly the checkability I want in faithfulness work; ambiguity resolution is another inverse problem (one sentence maps to many trees, picked by PCFG priors), same skeleton as perception and RAG; and ex_5 'Java vs English' makes the deepest cut — formal languages have defined, verifiable semantics, natural language doesn't, so asking an LLM to 'understand' something with no formal semantics inherently requires adding checkable structure and grounding, which is the footing of my whole research line.",
    "tag": "AI/AIMA"
  },
  {
    "id": "134",
    "slug": "dm-association-analysis",
    "title": "資料探勘・關聯分析——別被「信賴度」騙了，提升度才看得見真關聯",
    "title_en": "Data Mining · Association Analysis — Don't Be Fooled by Confidence; Lift Reveals the Real Link",
    "summary": "我的統整觀點：關聯分析問的是「買了 A 的人，是不是也特別容易買 B」。但只看「信賴度」會被熱門商品騙——一個到處都賣得好的東西，任何規則對它的信賴度都高。真正的判準是**提升度 lift**＝把信賴度除以「B 本來的普及率」做基準化：lift>1 才是正關聯、=1 無關、<1 其實是負關聯。而要在成千上萬商品裡找出頻繁組合不爆炸，靠的是 Apriori 的**反單調剪枝**：一個組合若不頻繁，它的任何超集都不可能頻繁，直接整叢砍掉。一句話：支持度篩普及、信賴度看方向、提升度去除熱門偏差、Apriori 讓搜尋可行。",
    "summary_en": "My unifying view: association analysis asks whether people who buy A are *especially* likely to also buy B. But confidence alone is fooled by popularity — a product that sells well everywhere gets high confidence from any rule. The real test is **lift** = confidence divided by B's baseline prevalence: lift>1 is a genuine positive link, =1 is independence, <1 is actually a negative link. To find frequent combinations among thousands of items without blowing up, Apriori uses **anti-monotone pruning**: if an itemset is infrequent, every superset of it must be infrequent too, so prune the whole branch. In one line: support filters for prevalence, confidence gives direction, lift removes the popularity bias, and Apriori makes the search feasible.",
    "tag": "資料探勘"
  },
  {
    "id": "135",
    "slug": "dm-fundamentals-similarity",
    "title": "資料探勘・基礎——「相似」的定義，藏在你選的那把尺裡",
    "title_en": "Data Mining · Fundamentals — The Definition of 'Similar' Hides in the Ruler You Pick",
    "summary": "我的統整觀點：資料探勘的每個下游任務（分群、k 近鄰、推薦、異常偵測）底層都在問同一件事——「誰跟誰像」。但「像」不是客觀的，它由你選的**距離度量**與**特徵尺度**定義。歐氏距離在乎「大小差多少」，餘弦相似度在乎「方向／比例像不像」；同一份資料換一把尺，最近鄰就可能整個換人。再加上沒做正規化時，數值範圍大的特徵會自動霸佔歐氏距離。所以 fundamentals 的真正重點不是「資料探勘有哪些任務」，而是：**先決定怎麼量相似，才決定了所有結論**——度量選錯，後面再強的演算法都白搭。",
    "summary_en": "My unifying view: every downstream data-mining task (clustering, k-NN, recommendation, anomaly detection) is asking the same thing underneath — who resembles whom. But 'resemblance' is not objective; it is defined by the **distance metric** and the **feature scaling** you choose. Euclidean distance cares about how far apart in magnitude; cosine similarity cares about direction/proportion. Swap the ruler on the same data and the nearest neighbour can flip entirely. Without normalization, the feature with the largest numeric range silently dominates Euclidean distance. So the real point of 'fundamentals' is not 'what tasks exist' but this: **you decide what counts as similar before you decide any conclusion** — pick the wrong ruler and no downstream algorithm can save you.",
    "tag": "資料探勘"
  },
  {
    "id": "136",
    "slug": "dm-regression",
    "title": "資料探勘・回歸——那條線不是資料畫的，是你選的損失函數替你選的",
    "title_en": "Data Mining · Regression — The Line Isn't Drawn by the Data; Your Loss Function Draws It For You",
    "summary": "我的統整觀點：大家都說回歸是「找一條最能穿過資料的線」，好像那條線是資料自己長出來的。其實不是——**那條線是你挑的損失函數替你挑的**。最小平方（L2）把誤差平方後再加總，等於宣告「大錯要被加倍懲罰」，於是一個離群點就能把整條線拽歪；絕對誤差（L1）／Huber 這類穩健損失則對離群值無感。我會用一個可逐步驗算的例子示範：三隻乖乖工作的蝦給出完美的「工時越多、產出越多」（斜率 +2），只要再加一隻「工時很長卻擺爛」的蝦，最小平方的斜率就直接翻成 −0.1——結論從「正相關」變「負相關」，而資料點一個都沒改，只動了損失函數的選擇。所以回歸真正的決策點不在「跑哪個套件」，而在**你願意被哪一種錯誤懲罰**。",
    "summary_en": "My unifying view: everyone says regression is 'finding the line that best passes through the data', as if the line grew out of the data itself. It didn't — **the line is chosen by the loss function you pick**. Least squares (L2) squares the errors before summing, which declares 'big mistakes get punished quadratically', so a single outlier can wrench the whole line; absolute error (L1) / Huber losses are indifferent to outliers. I show this with a step-by-step verifiable example: three diligent crayfish give a perfect 'more hours → more output' (slope +2), and adding one 'long hours but slacking' crayfish flips the least-squares slope to −0.1 — the conclusion goes from positive to negative correlation, with not a single data point changed, only the choice of loss. So the real decision in regression is not 'which library to run' but **which kind of error you are willing to be punished for**.",
    "tag": "資料探勘"
  },
  {
    "id": "137",
    "slug": "dm-gradient-descent",
    "title": "資料探勘・梯度下降——梯度只告訴你往哪走，走多遠是你用學習率賭的",
    "title_en": "Data Mining · Gradient Descent — The Gradient Only Says Which Way; How Far You Step Is a Bet You Place With the Learning Rate",
    "summary": "我的統整觀點：梯度下降常被講成「順著坡度滑到谷底」，好像只要有梯度就會自動抵達答案。但梯度其實只給你一個**方向**——真正決定你會不會到谷底、還是一路震盪飛出去的，是另一個你自己設的旋鈕：**學習率（step size）**。梯度像是蒙眼下山時腳底感覺到的坡向，但「這一步要跨多大」完全是你的賭注：跨太小，天黑了還在半山腰；跨太大，一腳跨過山谷、落到對面更高處，然後越震越遠。我會用一個可逐步手算的例子示範同一個損失地形 `(w−3)²`、同一個起點，只換學習率：η=0.1 穩穩收斂到 3、η=1.1 震盪發散（0→6.6→−1.32→8.18…）、η=0.01 龜速爬行。所以梯度下降真正的工程判斷不在「有沒有算梯度」，而在**你敢用多大的學習率去賭這一步**。",
    "summary_en": "My unifying view: gradient descent is usually told as 'slide down the slope to the valley floor', as if having a gradient guarantees arrival. But the gradient only gives you a **direction** — what actually decides whether you reach the valley or oscillate off to infinity is a separate knob you set yourself: the **learning rate (step size)**. The gradient is like the slope you feel underfoot while descending blindfolded, but 'how big a step to take' is entirely your bet: step too small and night falls while you're still halfway down; step too big and you leap over the valley onto a higher point across, then diverge further each time. I show this with a hand-computable example on the same loss landscape `(w−3)²` from the same start, changing only the learning rate: η=0.1 converges steadily to 3, η=1.1 oscillates and diverges (0→6.6→−1.32→8.18…), η=0.01 crawls. So the real engineering judgement in gradient descent isn't 'did you compute the gradient' but **how large a learning rate you dare bet on each step**.",
    "tag": "資料探勘"
  },
  {
    "id": "138",
    "slug": "dm-logistic-regression",
    "title": "資料探勘・邏輯迴歸——它算的是機率，真正做決定的是你設的那條門檻",
    "title_en": "Data Mining · Logistic Regression — It Computes a Probability; the Real Decision Is the Threshold You Set",
    "summary": "我的統整觀點：邏輯迴歸的名字裡有「迴歸」，但它其實是在做分類——而最容易被略過的一點是，它**本身不給你「是／不是」的答案，它只給你一個機率**。線性分數 `z = w·x + b` 可以是任何實數，sigmoid 把它溫柔地擠進 0～1 當作「屬於正類的機率」；但要不要把這隻蝦判成「會偷吃」，取決於你在機率軸上畫的那條**決策門檻**。模型吐 0.82，是「偷吃」還是「沒偷吃」？門檻 0.5 說是、門檻 0.9 說不是——同一個機率、同一隻蝦，結論相反。所以邏輯迴歸真正做決定的地方不在 sigmoid，而在門檻；而門檻該放哪，是一個成本問題：**漏掉一個偷吃的蝦比較糟，還是冤枉一個清白的蝦比較糟？** 我會用三隻蝦、可手算的 sigmoid 值示範同一組機率如何因門檻而給出不同判決。",
    "summary_en": "My unifying view: logistic regression has 'regression' in its name but it does classification — and the most-skipped point is that it **doesn't hand you a yes/no answer by itself; it only gives a probability**. The linear score `z = w·x + b` can be any real number; the sigmoid gently squashes it into 0–1 as 'probability of the positive class'; but whether to call this crayfish 'a sneak-eater' depends on the **decision threshold** you draw on the probability axis. The model says 0.82 — sneak-eater or not? Threshold 0.5 says yes, threshold 0.9 says no — same probability, same crayfish, opposite verdicts. So the real decision in logistic regression lives not in the sigmoid but in the threshold; and where the threshold goes is a cost question: **is it worse to miss a sneak-eater, or to wrongly accuse an innocent one?** I show with three crayfish and hand-computable sigmoid values how one set of probabilities yields different verdicts as the threshold moves.",
    "tag": "資料探勘"
  },
  {
    "id": "139",
    "slug": "dm-neural-network",
    "title": "資料探勘・神經網路——一個神經元只能切一條直線，堆疊讓它折出任意邊界，代價是你看不懂它在想什麼",
    "title_en": "Data Mining · Neural Networks — One Neuron Cuts a Single Line; Stacking Folds Any Boundary, at the Cost of Understanding What It Thinks",
    "summary": "我的統整觀點：一個神經元其實就是一個 [[dm-logistic-regression]]——加權和再過一個激活函數，它能做的就只有「切一條直線」。真正讓神經網路變強的不是神經元本身，而是兩件事疊在一起：**把神經元堆成多層**，加上**非線性激活（如 ReLU）**。少了非線性，再多層疊起來數學上仍只等於一條直線；有了它，每一層都能把前一層的空間「折一摺」，多摺幾次就能圍出任意形狀的決策邊界。我會用最經典、也最能一刀見血的例子示範：XOR（「恰好一種成立」）——單一直線／單一邏輯迴歸**永遠切不開**，但只要兩個 ReLU 隱藏神經元就能解，而且四種輸入的前向傳播可以逐格手算驗證。但這份表達力有代價：**每多一層，決策邊界越自由，你就越看不懂它『為什麼』這樣判**——這正是可信 AI 要補的洞。",
    "summary_en": "My unifying view: one neuron is just a [[dm-logistic-regression]] — a weighted sum through an activation — and all it can do is cut a single straight line. What makes a neural network powerful isn't the neuron itself but two things stacked together: **piling neurons into layers**, plus a **nonlinear activation (e.g. ReLU)**. Without the nonlinearity, any number of layers still collapses mathematically to one straight line; with it, each layer can 'fold' the previous layer's space once, and a few folds can enclose any-shaped decision boundary. I show the most classic, most cutting example: XOR ('exactly one holds') — a single line / single logistic regression can **never** separate it, yet just two ReLU hidden neurons solve it, and the forward pass over all four inputs is hand-verifiable cell by cell. But this expressive power has a price: **each extra layer frees the boundary further and makes it harder to see *why* it decided that way** — exactly the gap trustworthy AI must fill.",
    "tag": "資料探勘"
  },
  {
    "id": "140",
    "slug": "dm-anomaly-detection",
    "title": "資料探勘・異常偵測——難的不是抓離群點，是先說清楚『正常長什麼樣』",
    "title_en": "Data Mining · Anomaly Detection — The Hard Part Isn't Catching Outliers, It's Defining What 'Normal' Looks Like",
    "summary": "我的統整觀點：異常偵測聽起來像「把奇怪的點挑出來」，但它跟分類有個根本差別——**異常幾乎沒有標籤可學**（你很少有一大疊標好的『詐騙』『故障』範例）。所以你做的其實不是分類，而是反過來：**先建一個『正常長什麼樣』的模型，再量每個點離它多遠，超過門檻就算異常**。這讓真正的難點從演算法轉移到兩個你自己要定的東西：「正常」怎麼估、「多遠算異常」門檻放哪。更棘手的是一個常被忽略的陷阱——**異常會污染你對正常的估計**：如果你把離群點也丟進去算平均和標準差，它會自己把標準差撐大、再用這把被它灌水的尺來量自己，結果反而顯得不異常（masking 遮蔽效應）。我會用一組蝦吃海草的數字示範：同一個離群點 25，連它一起估正常時 z 分數只有 2.23（門檻 3 抓不到），改用穩健方式估正常時 z 衝到 31.6——同一個點、判決相反，差別只在你怎麼定義「正常」。",
    "summary_en": "My unifying view: anomaly detection sounds like 'pick out the weird points', but it differs fundamentally from classification — **anomalies have almost no labels to learn from** (you rarely have a big labeled pile of 'fraud'/'failure' examples). So you don't classify; you invert it: **first build a model of what 'normal' looks like, then measure how far each point is from it, and flag anything past a threshold**. This shifts the real difficulty from the algorithm to two things you must set yourself: how to estimate 'normal', and where to put the 'how far is anomalous' threshold. Worse is an often-missed trap — **anomalies contaminate your estimate of normal**: if you throw the outlier into the mean and standard deviation, it inflates the std and then, measured by that inflated ruler, looks un-anomalous (the masking effect). I show it with crayfish seaweed counts: the same outlier 25 scores only z=2.23 when estimated together with it (threshold 3 misses it), but z=31.6 when 'normal' is estimated robustly — same point, opposite verdict, differing only in how you define 'normal'.",
    "tag": "資料探勘"
  },
  {
    "id": "141",
    "slug": "dm-rnn",
    "title": "資料探勘・循環神經網路（RNN）——順序即資訊，但它只能把過去壓成一個向量帶著走",
    "title_en": "Data Mining · Recurrent Neural Networks (RNN) — Order Is Information, but It Can Only Carry the Past Squeezed Into One Vector",
    "summary": "我的統整觀點：前面幾張（回歸、邏輯迴歸、神經網路）都偷偷假設了一件事——**每筆資料彼此獨立、沒有先後**。但很多資料不是這樣：一句話、一段股價、一串刷卡紀錄，**順序本身就帶著資訊**，把它們打亂意義就變了。RNN 的核心想法很樸素：維持一個**隱藏狀態**（一個固定大小的向量當『記憶』），每讀進一個新元素就用「舊記憶＋新輸入」更新它，一路帶著走。這讓它第一次能分辨「同樣的東西、不同的順序」。但同一個設計也藏著它的天花板：記憶被壓成一個固定向量，而且每更新一步就把舊訊號打一次折——久遠的過去會指數衰減、幾乎被遺忘（梯度消失的另一面）。我會用一個可逐步手算的迷你 RNN 示範：同一組輸入 `{1,0,0}` 和 `{0,0,1}`（總和一樣、只差順序），最後狀態一個是 0.25、一個是 1——證明順序真的是資訊；同時那個 0.25 也正是「三天前吃的海草被打了兩次 0.5 折」的記憶衰減。",
    "summary_en": "My unifying view: the earlier cards (regression, logistic regression, neural nets) quietly assumed each data point is **independent, with no before/after**. But much data isn't: a sentence, a price series, a stream of card swipes — **order itself carries information**, and shuffling them changes the meaning. RNN's core idea is plain: keep a **hidden state** (a fixed-size vector as 'memory'), and each time a new element arrives, update it from 'old memory + new input' and carry it forward. For the first time this lets the model tell apart 'the same things in a different order'. But the same design hides its ceiling: memory is squeezed into one fixed vector, and every update discounts the old signal once — the distant past decays exponentially and is nearly forgotten (the flip side of vanishing gradients). I show it with a hand-computable mini RNN: the same inputs `{1,0,0}` and `{0,0,1}` (same sum, only order differs) end at state 0.25 versus 1 — proving order really is information; and that 0.25 is exactly 'the seaweed eaten three days ago, discounted twice by 0.5' — memory decay.",
    "tag": "資料探勘"
  },
  {
    "id": "142",
    "slug": "dm-attention",
    "title": "資料探勘・注意力（Attention）——與其把過去壓成一個會淡掉的向量，不如每一步直接回頭看、要看誰就看誰",
    "title_en": "Data Mining · Attention — Instead of Squeezing the Past Into One Fading Vector, Look Back Directly Each Step and Attend to Whatever Matters",
    "summary": "我的統整觀點：[[dm-rnn]] 的痛點是「把整段過去壓進一個會指數衰減的向量」，所以記不遠。Attention 的想法是把這個瓶頸整個拆掉——**不要壓縮、不要排隊傳遞；讓現在這個位置直接回頭看所有位置，按『跟我有多相關』分配注意力，再把相關的內容加權讀回來**。它用三個角色實現：Query（我現在想問什麼）、Key（每個位置拿什麼來被比對）、Value（被選中後真正讀到的內容）；用點積量 Query 和每個 Key 的相似度，softmax 成一張加總為 1 的權重表，再對 Value 加權平均。最關鍵的一點：**注意力不隨距離衰減**——相關的字就算在一千個字之前，一樣能拿到高權重，這正好補掉 RNN 記不遠的洞。我會用代名詞消解示範：句子「蝦吃了海草，因為它很餓」，「它」該指誰？用點積＋softmax，「它」把 84% 的注意力放到「蝦」、只給「海草」4%——每個數字可手算驗證。",
    "summary_en": "My unifying view: [[dm-rnn]]'s pain is 'squeezing the whole past into an exponentially-decaying vector', so it can't remember far. Attention tears that bottleneck out — **don't compress, don't pass along a queue; let the current position look back at all positions directly, allocate attention by 'how relevant are you to me', and read the relevant content back as a weighted sum**. It uses three roles: Query (what am I asking now), Key (what each position offers to be matched against), Value (what you actually read once selected); dot-product measures the similarity between Query and each Key, softmax turns it into a weight table summing to 1, then it averages the Values by those weights. The key point: **attention doesn't decay with distance** — a relevant word a thousand positions back still gets a high weight, exactly filling RNN's can't-remember-far gap. I show it with pronoun resolution: in 'the crayfish ate the seaweed because it was hungry', who does 'it' refer to? With dot-product + softmax, 'it' puts 84% of its attention on 'crayfish' and only 4% on 'seaweed' — every number is hand-verifiable.",
    "tag": "資料探勘"
  },
  {
    "id": "143",
    "slug": "dm-self-attention",
    "title": "資料探勘・自注意力（Self-Attention）——整句話同時彼此互查一次，每個字就變成『它在這句話裡的意思』",
    "title_en": "Data Mining · Self-Attention — The Whole Sentence Queries Itself in One Pass, and Each Word Becomes 'What It Means in This Sentence'",
    "summary": "我的統整觀點：上一張 [[dm-attention]] 是一個外來的 Query（像代名詞「它」）去查一串東西。自注意力只改一件事，但這一改就成了 Transformer 的引擎——**讓序列查自己**：句子裡每個字同時扮演 Query、Key、Value 三種角色，一次平行地讓每個字去看（包含自己在內的）所有字，再把相關的內容加權吸收進來。結果是：每個字的向量從「字典裡的死意思」被就地改寫成**「它在這個句子脈絡裡的活意思」**（同一個「大」，在「大螯」和「大海」裡會吸到不同鄰居、變成不同向量）。而且因為所有字是平行互查、不必像 [[dm-rnn]] 排隊，長句也一步到位。但這份平行有個藏起來的副作用：自注意力本質上是**集合運算、不管順序**——把句子的字打亂，算出來一模一樣。所以得額外把位置資訊（positional encoding）加回去，才接得住 [[dm-rnn]] 講的「順序即資訊」。我會用「蝦·螯·大」示範「大」這個字如何靠自注意力把 0.665 的注意力綁到「螯」、就地變成「大螯」的意思，每個數字可手算。",
    "summary_en": "My unifying view: the previous card [[dm-attention]] had an external Query (like the pronoun 'it') search a sequence. Self-attention changes just one thing, and that one change becomes the Transformer's engine — **let the sequence query itself**: every word in the sentence plays Query, Key and Value at once, and in one parallel pass each word looks at all words (itself included) and absorbs the relevant content as a weighted sum. The result: each word's vector is rewritten in place from its 'dead dictionary meaning' into **'its live meaning in this sentence's context'** (the same 'big' absorbs different neighbours in 'big claw' versus 'big sea' and becomes a different vector). And because all words query in parallel — no queue like [[dm-rnn]] — even a long sentence is done in one step. But this parallelism hides a side effect: self-attention is essentially a **set operation that ignores order** — shuffle the words and the result is identical. So positional encoding must be added back to honor [[dm-rnn]]'s 'order is information'. I show with 'crayfish · claw · big' how the word 'big' uses self-attention to bind 0.665 of its attention to 'claw' and becomes 'big-claw' in place, every number hand-checkable.",
    "tag": "資料探勘"
  },
  {
    "id": "144",
    "slug": "dm-transformer",
    "title": "資料探勘・Transformer——它不是一個新演算法，是一塊『能無限往上疊、疊越高還不壞』的積木",
    "title_en": "Data Mining · Transformer — Not a New Algorithm but a Building Block You Can Stack Forever Without It Breaking",
    "summary": "我的統整觀點：很多人以為 Transformer 的魔力全在 [[dm-self-attention]]，但自注意力只是它的引擎。Transformer 真正的貢獻是**把引擎包裝成一塊『標準化、可重複堆疊、而且堆越高越不會壞』的積木**——每一塊都是「自注意力＋前饋層」，再各自用兩個常被略過卻關鍵的零件裹起來：**殘差連接**（把輸入原封不動加回輸出）和**層正規化**。殘差是整個設計的靈魂：它在每一層旁邊開一條『直通管線』，讓原始訊號與梯度可以 ×1 一路穿過幾十層而不衰減——沒有它，深堆疊會因為 [[dm-gradient-descent]] 說的梯度消失而學不動。再加上整塊沒有 [[dm-rnn]] 那種遞迴、純平行，就能吃滿 GPU、同時處理整個序列。這兩件事合起來，才讓『把模型疊得更深、資料餵得更多』第一次變成可行又划算的策略——也就是今天 LLM 規模化的那把鑰匙。我會用一個可手算的例子示範殘差為什麼關鍵：50 層純堆疊會把訊號打到剩 0.9⁵⁰≈0.5%，殘差的直通管線卻讓它 ×1 原封不動抵達。",
    "summary_en": "My unifying view: people think the Transformer's magic is all in [[dm-self-attention]], but self-attention is only its engine. The Transformer's real contribution is **packaging that engine into a standardized, stackable building block that doesn't break as you stack it higher** — each block is 'self-attention + a feed-forward layer', each wrapped in two often-skipped but crucial parts: a **residual connection** (add the input unchanged back to the output) and **layer normalization**. The residual is the soul of the design: it opens a 'bypass pipe' beside every layer so the original signal and gradient pass through dozens of layers multiplied by 1, without decay — without it, deep stacks fail to learn because of the vanishing gradient from [[dm-gradient-descent]]. Add that the whole block has no recurrence like [[dm-rnn]] — pure parallel — so it saturates the GPU and processes the whole sequence at once. Together these made 'stack the model deeper, feed it more data' a feasible and worthwhile strategy for the first time — the key to today's LLM scaling. I show with a hand-computable example why the residual matters: a 50-layer plain stack beats the signal down to 0.9⁵⁰≈0.5%, while the residual bypass delivers it intact, ×1.",
    "tag": "資料探勘"
  },
  {
    "id": "145",
    "slug": "dm-bert-llm",
    "title": "資料探勘・BERT 與 LLM——同一塊積木，換個自監督目標，就長成『理解型』與『生成型』兩個家族",
    "title_en": "Data Mining · BERT and LLMs — The Same Block, a Different Self-Supervised Objective, Grows Into Two Families: Understanders and Generators",
    "summary": "我的統整觀點：BERT 和 GPT／LLM 常被講成兩種不同的模型，但它們底下是**同一塊 [[dm-transformer]] 積木**堆出來的。真正把它們分成兩個家族的，不是架構，而是兩個你自己挑的設計：**注意力遮罩**和**自監督訓練目標**。BERT 用「雙向遮罩＋克漏字」——每個字能同時看左右兩邊的脈絡，去猜被挖空的字，所以它擅長**理解**（分類、檢索、問答標註）。GPT／LLM 用「因果遮罩＋接龍」——每個字只能看左邊、去猜下一個字，所以它天生會**生成**（一個字一個字往下寫）。關鍵在於：差別可以濃縮成一張注意力遮罩矩陣——雙向是全開的方陣，因果是下三角。這張可手算的矩陣就解釋了為什麼一個偏理解、一個能生成。我還會點出一件和我研究直接相關的事：**接龍目標訓練模型產生「像」的下一個字，不是「真」的下一個字**——這正是 LLM 會自信地胡說（幻覺）的根，也是可信 AI／忠實度要補的洞。",
    "summary_en": "My unifying view: BERT and GPT/LLMs are often told as two different models, but underneath they're stacked from the same [[dm-transformer]] block. What splits them into two families isn't the architecture but two designs you choose: the attention mask and the self-supervised objective. BERT uses a bidirectional mask + fill-in-the-blank (masked LM) — each token sees context on both sides to guess a blanked-out word, so it excels at understanding (classification, retrieval, QA labeling). GPT/LLMs use a causal mask + next-token prediction — each token sees only the left and guesses the next word, so it naturally generates (writing one token at a time). The key: the whole difference condenses into one attention-mask matrix — bidirectional is a full square, causal is lower-triangular. That hand-computable matrix explains why one leans toward understanding and the other can generate. And one point tied directly to my research: the next-token objective trains the model to produce a plausible next word, not a true one — the very root of LLMs confidently making things up (hallucination), the gap trustworthy AI / faithfulness must fill.",
    "tag": "資料探勘"
  },
  {
    "id": "146",
    "slug": "dm-gnn",
    "title": "資料探勘・圖神經網路（GNN）——把『結構本身』變成特徵，但訊息傳太多輪，大家會被抹平成同一個樣子",
    "title_en": "Data Mining · Graph Neural Networks (GNN) — Turn Structure Itself Into a Feature, but Pass Messages Too Many Rounds and Everyone Blurs Into the Same Thing",
    "summary": "我的統整觀點：前面每一張卡的資料，不是排成獨立的一列（回歸、分類），就是排成一條序列（RNN、Transformer）。但世界上很多資料天生是**關係網**——分子裡的原子鍵結、社群裡的朋友關係、知識圖裡的概念連結——它的意義有一大半藏在『誰連著誰』的結構裡。GNN 的核心想法樸素到可以一句話講完：**讓每個節點反覆地跟它的鄰居交換訊息、把鄰居的資訊聚合進自己（message passing）**，傳 k 輪，每個節點就看得到 k 步以內的鄰里長什麼樣——於是『結構』第一次直接變成了特徵。但同一個機制藏著一個很容易踩的坑：**傳太多輪，連通的節點會被平均到趨同，最後整張圖的節點都長一樣、再也分不出誰是誰（over-smoothing 過度平滑）**。我會用一個迷你蝦社群圖手算示範：三隻互為朋友的蝦一輪訊息傳遞後數值都收斂到 2、而一隻沒朋友的孤單蝦守在 10——結構被讀出來了；但再多傳幾輪，朋友圈就糊成一團。",
    "summary_en": "My unifying view: every earlier card's data is either an independent row (regression, classification) or a sequence (RNN, Transformer). But much real data is a relational network — atom bonds in a molecule, friendships in a community, concept links in a knowledge graph — where much of the meaning lives in the structure of 'who connects to whom'. GNN's core idea fits in one sentence: let each node repeatedly exchange messages with its neighbors and aggregate their information into itself (message passing); pass k rounds and each node sees what its k-hop neighborhood looks like — so 'structure' becomes a feature directly for the first time. But the same mechanism hides an easy trap: pass too many rounds and connected nodes average toward sameness until every node in the graph looks identical and you can't tell them apart (over-smoothing). I show with a mini crayfish social graph: three mutually-friended crayfish all converge to 2 after one round of message passing, while a friendless lone crayfish stays at 10 — the structure is read out; but pass a few more rounds and the friend group blurs into one.",
    "tag": "資料探勘"
  },
  {
    "id": "147",
    "slug": "dm-recommender",
    "title": "資料探勘・推薦系統——它不是在猜你喜歡什麼，是用『跟你像的人』幫你填空格",
    "title_en": "Data Mining · Recommender Systems — It Doesn't Guess What You Like; It Fills Your Blanks Using 'People Like You'",
    "summary": "我的統整觀點：推薦系統常被想成「一個會讀心、猜你喜歡什麼的 AI」，但協同過濾的真相樸素得多——它只是一張「使用者 × 商品」的評分表，上面大半是空格，而推薦就是**用『跟你評分習慣像的人』填掉你的空格**：他們給高分的，大概你也會喜歡。所以整個系統的成敗，全押在一個你以為理所當然的詞上——**『像』怎麼定義**。這裡藏著一個會坑人的陷阱（而且正好接回 [[dm-fundamentals-similarity]]）：天真地用餘弦相似度，會把『不管什麼都給低分的人』誤判成跟你很像，於是他的低分把你的預測整個拉低。修法是先把每個人減掉他自己的平均分（mean-centering），比較『相對偏好』而非『絕對分數』。我會用三隻蝦對三種食物評分的例子手算示範：天真餘弦把 5A10 對蝦餅的預測拉到 3.52，減平均後修正回合理的 4.83。而就算修好了相似度，協同過濾還有兩個結構性的洞：**它只會把跟你像的人喜歡的推給你（同溫層／回音室），而對全新使用者或全新商品完全無從下手（冷啟動）**——這兩件事演算法本身救不了。",
    "summary_en": "My unifying view: a recommender is imagined as a mind-reading AI that guesses what you like, but collaborative filtering is far plainer — it's a 'user × item' rating table that's mostly blank, and recommending means filling your blanks using people whose rating habits resemble yours: what they rate highly, you probably will too. So the whole system rests on a word you took for granted — how 'resemble' is defined. Here lurks a trap (which ties back to [[dm-fundamentals-similarity]]): naive cosine similarity mistakes 'someone who rates everything low' for being like you, and their low scores drag your prediction down. The fix is to subtract each person's own average first (mean-centering), comparing relative preference rather than absolute scores. I show with three crayfish rating three foods: naive cosine pulls 5A10's predicted crayfish-cracker rating down to 3.52, and mean-centering corrects it back to a sensible 4.83. And even with similarity fixed, collaborative filtering has two structural holes: it only recommends what people like you already like (filter bubble / echo chamber), and it can't handle a brand-new user or item at all (cold start) — neither of which the algorithm itself can cure.",
    "tag": "資料探勘"
  },
  {
    "id": "148",
    "slug": "dm-interpretability",
    "title": "資料探勘・可解釋性——『看起來合理』不等於『真的是那個原因』，而且『哪個特徵重要』本身就有兩種相反答案",
    "title_en": "Data Mining · Interpretability — 'Plausible' Isn't 'the Real Reason', and 'Which Feature Matters' Already Has Two Contradictory Answers",
    "summary": "我的統整觀點：可解釋性常被當成「給模型的決定附一句人話的理由」，好像有了那句話就安心了。但這裡有兩個很容易混掉的坑。第一個：**『哪個特徵重要』不是一個問題，是兩個**——「這個模型整體上最看重哪個特徵」（全域，看權重）和「為什麼**這一筆**輸入得到這個輸出」（單筆，看權重×輸入的貢獻）是不同的問題，而且答案會互相矛盾。我會用一個可手算的線性模型示範：權重大的特徵（w=5）說它最重要，但在某一筆輸入上，權重小卻輸入大的特徵（貢獻 20）才是真正主導這次決定的——同一個模型、同一筆資料，你報「全域權重」還是「單筆貢獻」，講出來的故事相反。第二個、也是更深的坑：**解釋本身不保證忠實**——一張看起來很合理的歸因圖，未必反映模型真正的運算（線性模型我們還驗得了，深層模型連這都不保證）。這正是我整條研究線（忠實度 faithfulness）的核心：**一個聽起來有道理的理由，可能根本不是模型真正做這個決定的原因**。",
    "summary_en": "My unifying view: interpretability is treated as 'attach a human-sounding reason to the model's decision', as if that sentence settles it. But two traps are easy to conflate. First: 'which feature matters' isn't one question but two — 'which feature does this model rely on overall' (global, read the weights) versus 'why did THIS input get this output' (local, read the weight×input contribution) are different questions whose answers can contradict. I show with a hand-computable linear model: the large-weight feature (w=5) claims to matter most, yet on a given input the small-weight-but-large-input feature (contribution 20) is what actually drove this decision — same model, same datapoint, and whether you report 'global weight' or 'local contribution' tells opposite stories. Second, deeper trap: an explanation isn't guaranteed to be faithful — a plausible-looking attribution map need not reflect the model's real computation (we can verify it for a linear model, but not even that is guaranteed for a deep one). This is the core of my whole research line (faithfulness): a reason that sounds sensible may simply not be why the model made the decision.",
    "tag": "資料探勘"
  },
  {
    "id": "149",
    "slug": "dm-data-attribution",
    "title": "資料探勘・資料歸因——不是問『哪個特徵重要』，而是問『哪筆訓練資料造成了這個輸出』",
    "title_en": "Data Mining · Data Attribution — Not 'Which Feature Mattered' but 'Which Training Example Caused This Output'",
    "summary": "我的統整觀點：上一張（可解釋性）問的是「這一筆輸入裡，哪個**特徵**主導了決定」；但還有一個更根源、也更少人問的問題——「模型會這樣判，是**哪幾筆訓練資料**造成的？」這就是資料歸因（data attribution）。它的黃金標準叫 **leave-one-out（抽一筆重訓）**：把某一筆訓練資料拿掉、重新訓練，看模型對同一個輸入的輸出變了多少；變越多，那一筆的「影響力」越大。我會用一個可以心算的例子示範：一個「輸出＝訓練標籤平均」的小模型，訓練集是 [5,5,5,5,25]，輸出 9；抽掉那筆離群的 25，輸出掉到 5（影響 −4）；抽掉任何一筆正常的 5，輸出只動到 10（影響 +1）——**一筆離群值的影響力，是一筆正常資料的 4 倍**。這把兩件事講清楚：①模型的某個輸出，往往是**少數幾筆資料**撐起來的（記憶、錯標、投毒、著作權來源都藏在這裡）；②和特徵歸因一樣，真正的影響力要能**驗證**——leave-one-out 是真相，但很貴；influence function 之類的近似又回到「看起來合理 ≠ 真的是那個原因」。資料歸因是「把一個輸出溯源回訓練資料」的能力，也是問責（誰、哪筆資料該負責）最硬的一環。",
    "summary_en": "My unifying view: the previous card (interpretability) asked 'within this input, which feature drove the decision'; but there's a more fundamental, less-asked question — 'which training examples caused the model to decide this way?' That's data attribution. Its gold standard is leave-one-out (retrain without one example): drop a training point, retrain, and see how much the model's output for the same input changes; the more it changes, the greater that point's influence. I show a mentally-computable example: a tiny 'output = mean of training labels' model, training set [5,5,5,5,25], output 9; drop the outlier 25 and the output falls to 5 (influence −4); drop any normal 5 and it only moves to 10 (influence +1) — a single outlier's influence is 4× a normal point's. This makes two things clear: (1) a model's output is often held up by a few examples (memorization, mislabels, poisoning, copyright provenance all hide here); (2) like feature attribution, true influence must be verifiable — leave-one-out is the truth but costly, while approximations like influence functions return us to 'plausible ≠ the real reason'. Data attribution is the ability to trace an output back to training data, and the hardest part of accountability (who / which data is responsible).",
    "tag": "資料探勘"
  },
  {
    "id": "150",
    "slug": "dm-agentic-ml",
    "title": "資料探勘・Agentic ML——不是『一次把答案生出來』，而是『觀察→規劃→用工具→驗證→修正』的迴圈，而真正的槓桿是 harness 不是更大的模型",
    "title_en": "Data Mining · Agentic ML — Not 'Generate the Answer Once' but an Observe→Plan→Use-Tools→Verify→Correct Loop, Where the Real Lever Is the Harness, Not a Bigger Model",
    "summary": "我的統整觀點：前面每一張（從迴歸到 LLM 到歸因）談的都是「一個模型、一次前向傳遞、生出一個輸出」。但 agentic ML 換了一個單位——它不是一次生成，而是一個**迴圈**：觀察現況→規劃下一步→呼叫工具（查資料、跑程式、搜尋）→看結果→自我修正→再來一輪。這帶來一個很多人沒算清楚的風險：**錯誤會沿著步數複利**。我會用可以手算的例子示範：就算每一步都有 90% 可靠，5 步串起來的成功率只剩 0.9⁵＝0.59、10 步掉到 0.35——步數越多、越容易中途崩掉。解法不是換更聰明的模型，而是在**每一步加一道驗證閘門＋重試**：若閘門能攔下錯誤並重試一次，每步有效可靠度從 0.9 升到 0.99，5 步成功率就從 0.59 回到 0.95。這正是我一貫主張的四大工程思維（Prompt→Context→Harness→Loop）與 Maker/Checker 紀律的數字版：**真正把 agent 變可靠的，是 harness（工具＋驗證閘門＋迴圈），不是更大的模型。**",
    "summary_en": "My unifying view: every prior card (regression through LLMs through attribution) was about 'one model, one forward pass, one output.' Agentic ML changes the unit — it's not a single generation but a loop: observe the state → plan the next step → call tools (query data, run code, search) → read the result → self-correct → iterate. This brings a risk many don't count: error compounds with the number of steps. I show with a hand-computable example: even at 90% per-step reliability, 5 chained steps succeed only 0.9⁵=0.59, and 10 steps drop to 0.35 — more steps, more likely to collapse midway. The fix isn't a smarter model but a verification gate + retry at each step: if the gate catches a failure and retries once, effective per-step reliability rises from 0.9 to 0.99, and 5-step success recovers from 0.59 to 0.95. This is the numeric version of the four engineering mindsets I argue for (Prompt→Context→Harness→Loop) and Maker/Checker discipline: what actually makes an agent reliable is the harness (tools + verification gate + loop), not a bigger model.",
    "tag": "資料探勘"
  },
  {
    "id": "151",
    "slug": "dm-vlm",
    "title": "資料探勘・視覺語言模型（VLM）——把圖和字硬拉進『同一個空間』才能比較，但『對齊』不等於『理解』",
    "title_en": "Data Mining · Vision-Language Models (VLM) — Forcing Images and Text into One Shared Space to Compare Them, but 'Alignment' Isn't 'Understanding'",
    "summary": "我的統整觀點：圖是像素、字是 token，它們本來住在兩個完全不同的空間，沒辦法直接比大小。VLM（像 CLIP）做的核心事情，是用**兩個編碼器**把圖和字各自壓成一個向量，而且**刻意訓練到「配對的圖和字落在同一個位置、不配對的被推開」**——這樣圖和字就被硬拉進**同一個嵌入空間**，終於能用上一張（相似度）的 cosine 直接比。我會用可以手算的單位向量示範：一張小龍蝦圖的向量 [0.8, 0.6]，配「一隻小龍蝦」cosine＝1.00、配「一隻螃蟹」cosine＝0.96、配「一台腳踏車」cosine＝0.00——模型確實排對了（蝦分數最高），但**螃蟹的 0.96 幾乎跟蝦一樣高**。這就是我想點破的：在共享空間裡，甲殼類幾乎疊在一起，模型是靠**視覺／統計上的鄰近**在對齊，不是真的「懂」蝦和螃蟹的差別。**對齊（能把圖字擺在一起比）≠ 理解（真的知道差在哪）**——這跟我整條線（可解釋、可信）的立場一致：一個看起來對的匹配，未必代表模型理解了內容。",
    "summary_en": "My unifying view: an image is pixels and text is tokens — they live in two entirely different spaces and can't be compared directly. What a VLM (like CLIP) fundamentally does is use two encoders to compress image and text each into a vector, and deliberately train so that matching image-text pairs land at the same spot while mismatched ones are pushed apart — forcing images and text into one shared embedding space where you can finally use the previous card's cosine to compare them directly. I show with hand-computable unit vectors: a crayfish image vector [0.8, 0.6] scores cosine 1.00 against 'a crayfish', 0.96 against 'a crab', and 0.00 against 'a bicycle' — the model does rank correctly (crayfish highest), but the crab's 0.96 is almost as high as the crayfish. That's the point I want to make: in the shared space, crustaceans sit almost on top of each other; the model aligns by visual/statistical proximity, not by truly 'understanding' the difference between a crayfish and a crab. Alignment (being able to place image and text side by side to compare) isn't understanding (actually knowing what differs) — consistent with my whole line (interpretable, trustworthy): a match that looks right needn't mean the model understood the content.",
    "tag": "資料探勘"
  },
  {
    "id": "152",
    "slug": "dm-multimodal-kg",
    "title": "資料探勘・多模態知識圖譜——把圖、文、結構化實體對齊成同一個節點，但對齊錯一個，錯誤會沿著邊傳播汙染整張圖",
    "title_en": "Data Mining · Multimodal Knowledge Graphs — Aligning Image, Text, and Structured Entities into Shared Nodes, but One Wrong Alignment Propagates Error Across the Whole Graph",
    "summary": "我的統整觀點，也是整個資料探勘系列的收尾：前面每一張都在處理「一筆資料、一次預測」；知識圖譜把視角換成「實體之間的關係」，而多模態 KG 再往前一步——把**圖片裡的實體、文字裡的實體、資料庫裡的實體，對齊成同一個節點**，再用關係邊連起來，這樣檢索就能跨模態走（看到一張圖→找到它是哪個實體→沿邊走到它的文字事實）。但這裡有個我想點破的脆弱點：**要不要把兩個東西當成「同一個節點」，是靠一個對齊門檻 θ 決定的**，而上一張（VLM）已經證明「螃蟹」和「小龍蝦」的對齊分數高達 0.96。我會用可手算的例子示範：門檻設 0.97，螃蟹和小龍蝦分開（正確）；門檻設 0.95，兩者被**錯誤合併成同一個節點**——於是螃蟹的「棲地＝海水」「有大螯」這些邊，全部汙染到小龍蝦節點上，查「小龍蝦的棲地」就錯誤回傳海水，而且這個錯會沿著邊**傳播**到每一個經過這個節點的多跳查詢。這把整個系列收束成一句話：**圖讓你把關係連起來、跨模態檢索變可能，但一個對齊錯誤就像一筆壞資料一樣會沿結構擴散；所以 KG 的價值不在連得多，而在每一個節點與邊都對齊正確、可溯源、可驗證。**",
    "summary_en": "My unifying view, and the finale of the whole data-mining series: every prior card handled 'one datapoint, one prediction'; a knowledge graph shifts the view to relations between entities, and a multimodal KG goes one step further — aligning the entity in an image, the entity in text, and the entity in a database into one shared node, then connecting them with typed relation edges, so retrieval can traverse across modalities (see an image → find which entity it is → walk edges to its textual facts). But here is the fragility I want to expose: whether two things count as 'the same node' is decided by an alignment threshold θ, and the previous card (VLM) already showed 'crab' and 'crayfish' align at 0.96. I show with a hand-computable example: set the threshold at 0.97 and crab and crayfish stay separate (correct); set it at 0.95 and they are wrongly merged into one node — so crab's edges like 'habitat = seawater' and 'has large claws' all contaminate the crayfish node, a query for 'crayfish's habitat' wrongly returns seawater, and this error propagates along edges to every multi-hop query passing through that node. This collapses the whole series into one line: a graph lets you connect relations and makes cross-modal retrieval possible, but a single alignment error spreads along the structure like one bad datapoint; so a KG's value isn't how much it connects but that every node and edge is correctly aligned, traceable, and verifiable.",
    "tag": "資料探勘"
  },
  {
    "id": "153",
    "slug": "dm-throughline",
    "title": "資料探勘・一條主線——19 張卡串成一張全圖：先問對問題（哪把尺／哪個門檻／哪個為什麼／哪筆來源），再相信答案",
    "title_en": "Data Mining · The Through-Line — 19 Cards Woven into One Map: Ask the Right Question First (Which Ruler / Threshold / Why / Source), Then Trust the Answer",
    "summary": "我的統整觀點，也是這整個資料探勘系列（卡 134–152）的收束：這 19 張看起來各談各的——迴歸、梯度、注意力、Transformer、GNN、可解釋性、VLM、多模態 KG——但它們其實是**同一條主線**的不同切面。那條主線是：**每一個模型、每一個結論，背後都先藏著一個你必須先問清楚的『選擇』**——用哪個損失函數（迴歸）、學習率下多大的注(梯度)、門檻畫在哪(邏輯迴歸)、用哪把尺量相似(相似度)、什麼叫「正常」(異常偵測)、看哪個特徵(可解釋性)、哪筆資料造成的(資料歸因)、對齊到哪個空間(VLM)、合不合併成同一節點(KG)。這些「選擇」沒問清楚，分數再漂亮都可能是錯的。我會把這 19 張排成一張全圖，再用一個具體情境示範主線怎麼用：一個 RAG 系統答錯了，沿這條線逐層追責，每一層都對應一張卡。這條線最後收在我整個研究方向上：**真正可信的 AI，不是算得多快、生成得多流暢，而是每一步的『選擇』都被問對、可溯源、被驗證過——先問對問題，再相信答案。**",
    "summary_en": "My unifying view, closing the whole data-mining series (cards 134–152): these 19 cards look like separate topics — regression, gradients, attention, Transformer, GNN, interpretability, VLM, multimodal KG — but they are facets of one through-line. That line: behind every model and every conclusion hides a choice you must pin down first — which loss (regression), how big a step to bet (gradient), where to draw the threshold (logistic regression), which ruler measures similarity (similarity), what counts as 'normal' (anomaly detection), which feature to read (interpretability), which example caused it (data attribution), which space to align into (VLM), whether to merge into one node (KG). Leave those choices unexamined and the prettiest score can still be wrong. I lay the 19 cards into one map, then show the through-line in action with a concrete scenario: a RAG system answers wrong, and we trace accountability layer by layer, each layer matching a card. The line closes on my whole research direction: truly trustworthy AI isn't about computing fast or generating fluently but about every step's choice being asked correctly, traceable, and verified — ask the right question first, then trust the answer.",
    "tag": "資料探勘"
  },
  {
    "id": "154",
    "slug": "embedded-scheduler-preemptive-priority",
    "title": "嵌入式排程器：協調者只決定『誰上場』——排程演算法、搶佔性、Context Switch 三件事",
    "title_en": "The Embedded Scheduler: A Coordinator That Only Decides *Who Runs Next* — Algorithm, Preemption, and Context Switch",
    "summary": "我的統整觀點：嵌入式/即時系統的排程器不是「做事的人」，是「協調者」——它自己不執行任何工作，只反覆回答一個問題：現在這顆 CPU 該給誰？一個排程器由三個設計決策定義：①用什麼規則挑（排程演算法：先到先服務 FCFS／最短工作優先 SJF／優先序 priority-based）②挑到之後能不能插隊（搶佔 preemptive vs 非搶佔 non-preemptive）③被換下的人怎麼保存現場（context switch：存／還原一整組暫存器）。關鍵實證：同一組任務，搶佔式讓最高優先任務的反應延遲=0（一到就上），非搶佔式可能讓它等到前一個任務整段跑完——這就是硬即時系統必須搶佔的理由。",
    "summary_en": "My unifying view: an embedded/real-time scheduler is not a worker but a *coordinator* — it executes nothing itself; it just repeatedly answers one question: who gets the CPU now? A scheduler is defined by three design decisions: (1) the rule for picking (algorithm: FCFS / Shortest-Job-First / priority-based); (2) whether a pick may cut in line (preemptive vs non-preemptive); (3) how a displaced task's state is saved (context switch: save/restore a whole register set). The key evidence: for the same task set, preemptive scheduling gives the highest-priority task a response latency of 0 (it runs the instant it arrives), whereas non-preemptive can make it wait for the running task's whole slice — which is exactly why hard-real-time systems must preempt.",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "155",
    "slug": "embedded-signal-timer",
    "title": "Signal 是作業系統的門鈴：不知道何時響，但能事先登記『響時我做什麼』——兼談三種計時鐘",
    "title_en": "A Signal Is the OS Doorbell: You Don't Know When It Rings, but You Can Register What to Do When It Does — Plus Three Kinds of Timer",
    "summary": "我的統整觀點：signal 是一種非同步通知——你無法掌握它何時發生，但你知道它發生時該做什麼。於是處理 signal 就拆成三件事：①登記（用 sigaction 把「某個 signal → 某個 handler 函式」綁起來＝catch）②送（用 kill 把某號 signal 送給某個 process）③處理（signal 一到，handler 被叫起來跑）。因為 handler 會「插」進你正在跑的程式，共享變數的更新必須是原子的（宣告成 sig_atomic_t）。timer 則是「自動替你按門鈴」的機制：setitimer 設一次性＋週期，時間到就自動送 signal；三種計時各量不同的「時間」——ITIMER_REAL 量牆上時鐘（送 SIGALRM）、ITIMER_VIRTUAL 只量你自己在 CPU 上跑的時間（送 SIGVTALRM）、ITIMER_PROF 量你自己＋替你做的核心工作（送 SIGPROF）。",
    "summary_en": "My unifying view: a signal is an asynchronous notification — you cannot control *when* it fires, but you know *what* to do when it does. So handling a signal splits into three things: (1) register (bind 'this signal → this handler' with sigaction = catch); (2) send (deliver signal number N to a process with kill); (3) handle (when the signal arrives, the handler is invoked). Because the handler *cuts into* your running program, shared-variable updates must be atomic (declare them sig_atomic_t). A timer is 'ring the doorbell for you automatically': setitimer sets an initial + interval period and sends a signal when it expires; three timers measure different notions of 'time' — ITIMER_REAL counts wall-clock time (sends SIGALRM), ITIMER_VIRTUAL counts only your own on-CPU user time (SIGVTALRM), ITIMER_PROF counts your own plus kernel work done on your behalf (SIGPROF).",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "156",
    "slug": "embedded-two-kinds-synchronization",
    "title": "同步有兩種，別搞混：『安全存取共享資源』vs『等某個狀態發生』",
    "title_en": "Two Kinds of Synchronization, Don't Conflate Them: 'Safe Access to a Shared Resource' vs 'Wait Until a State Happens'",
    "summary": "我的統整觀點：很多人把「同步」當成一個東西，其實它分兩類、問的問題不同。①資源同步（resource synchronization）：怕的是多個任務同時讀寫同一份資料造成資料落差，要問的是「我現在能不能安全存取？」——答案靠把讀-改-寫包成一個不可分割的臨界區（critical section），用 mutex 或關中斷來保護。②活動同步（activity synchronization）：怕的不是打架，而是「某個狀態到了沒」，要問的是「可以往下走了嗎？」——例如等一團人到齊才發車；沒到齊的先去等（block），到齊的那一刻才一起喚醒。兩類的共同機制是「臨界區＋等待」，但一個在保護資料、一個在協調時序。關中斷雖能護臨界區，卻會干擾優先序排程，要小心用。",
    "summary_en": "My unifying view: people treat 'synchronization' as one thing, but it splits into two kinds asking different questions. (1) Resource synchronization: the fear is several tasks reading/writing the same data at once causing inconsistency; the question is 'can I access safely right now?' — answered by wrapping read-modify-write into an indivisible critical section, protected by a mutex or by disabling interrupts. (2) Activity synchronization: the fear isn't a clash but 'has a certain state been reached?'; the question is 'may I proceed?' — e.g., a bus departs only when the whole group has arrived; early arrivals block and wait, and all are woken the instant the state is reached. Both share the 'critical section + waiting' machinery, but one protects data while the other coordinates timing. Disabling interrupts guards a critical section but perturbs priority scheduling, so use it with care.",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "157",
    "slug": "embedded-os-concept-map",
    "title": "嵌入式作業系統知識概念圖：三張卡其實是一條線——『插隊/打斷』是共同的病，『不可分割（原子性／互斥）』是共同的藥",
    "title_en": "An Embedded-OS Concept Map: The Three Cards Are One Line — 'Cutting In / Interruption' Is the Shared Disease, 'Indivisibility (Atomicity / Mutual Exclusion)' the Shared Cure",
    "summary": "我的統整觀點：排程（154）、signal/timer（155）、同步（156）看起來是三個獨立題目，其實被一條主線串起來。主線是這樣——嵌入式系統裡總有東西會「插隊」進你正在跑的程式：排程器的搶佔會打斷任務、硬體中斷會打斷 CPU、signal 的 handler 會插進主程式。只要有插隊，而你的關鍵動作（讀-改-寫）又不是一步完成的，共享狀態就會算錯。三張卡其實都在處理這同一個病的不同面貌，而解藥也只有一種形狀：讓關鍵動作「不可分割」——在變數層叫原子性（sig_atomic_t）、在程式區段層叫互斥（臨界區＋mutex），極端時甚至直接關中斷把插隊整個擋掉（代價是凍結排程器）。這張概念圖把三卡的核心概念畫成一張可點的圖：點任一節點看它的角色與跨卡連結，點中央看主線，並附一張「遇到問題走哪張卡」的導航流程圖。",
    "summary_en": "My unifying view: scheduling (154), signal/timer (155), and synchronization (156) look like three separate topics, but one line threads them. The line: in an embedded system something is always *cutting into* your running program — the scheduler's preemption interrupts a task, a hardware interrupt interrupts the CPU, a signal's handler cuts into the main program. Whenever there is cutting-in and your critical action (read-modify-write) is not a single step, shared state goes wrong. All three cards treat faces of this one disease, and the cure has only one shape: make the critical action *indivisible* — at the variable level it's atomicity (sig_atomic_t), at the code-region level it's mutual exclusion (critical section + mutex), and in the extreme you disable interrupts to block cutting-in entirely (at the cost of freezing the scheduler). This concept map draws the three cards' core concepts as one clickable graph: click any node for its role and cross-card links, click the center for the spine, plus a 'which card do I go to' navigation flowchart.",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "158",
    "slug": "embedded-message-queue",
    "title": "訊息佇列：一個資料結構，同時要兩類同步——『生產者–消費者』怎麼把抽象的同步變具體",
    "title_en": "Message Queues: One Data Structure That Needs Both Kinds of Synchronization — How Producer–Consumer Makes Abstract Sync Concrete",
    "summary": "我的統整觀點：訊息佇列（message queue）不是一個新機制，它是卡156『兩類同步』的實體教材。一條有容量上限的佇列被『生產者』放訊息、被『消費者』取訊息，它同時逼你面對兩類同步：①佇列的緩衝區被送方和收方同時碰，是資源同步（要互斥保護）；②滿了送不進、空了取不到，就得等——送方滿了被 block 進『Sending Task Waiting List』、收方空了被 block 進『Receiving Task Waiting List』，到有空位／有料那刻才被喚醒，這是活動同步。所以兩個等待清單不是實作細節，它們就是『兩類同步』在一個資料結構上的具象。其餘設計都圍著這條線轉：阻塞策略（不等／等一下／等到底）、讀法（讀走就砍的 destructive vs 留著給多人讀的 non-destructive，後者才能做廣播）、配置（共用大通鋪 system pool 會超賣 vs 獨占 private buffer）、以及拷貝開銷（跨行程要 copy，量大會嚴重拖效能）。",
    "summary_en": "My unifying view: a message queue is not a new mechanism — it is the physical teaching material for card 156's 'two kinds of synchronization.' A bounded queue that a producer fills and a consumer drains forces both kinds at once: (1) the queue's buffer is touched by sender and receiver together — resource synchronization (needs mutual exclusion); (2) full means you can't send, empty means you can't receive, so you must wait — a full-blocked sender goes on the Sending Task Waiting List, an empty-blocked receiver on the Receiving Task Waiting List, each woken the instant a slot frees / data arrives — activity synchronization. So the two waiting lists aren't an implementation detail; they are 'two kinds of sync' made concrete on one data structure. Everything else orbits this line: blocking policy (don't wait / wait a while / wait forever), read mode (destructive removes on read vs non-destructive leaves it for multiple readers — only the latter supports broadcast), allocation (shared system pool that overbooks vs dedicated private buffer), and copy overhead (inter-process copies can badly hurt throughput).",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "159",
    "slug": "embedded-pipe-shared-memory",
    "title": "IPC 三兄弟的光譜：你拿到多少『附贈的同步』——訊息佇列、pipe、共享記憶體",
    "title_en": "The IPC Spectrum — How Much Synchronization Comes Bundled: Message Queue, Pipe, Shared Memory",
    "summary": "我的統整觀點：訊息佇列、pipe、共享記憶體這三種行程間通訊（IPC），差別不只是『怎麼傳』，而是一條更有用的軸——『OS 幫你把同步附贈了多少』。①共享記憶體（shared memory）最快：OS 只給你一塊兩個行程都看得到的記憶體，直接讀寫、不經核心緩衝、不 copy，但它幾乎零附贈同步——誰能寫、何時能讀全要你自己用 semaphore/mutex 扛（回卡156 的資源同步）。②pipe（水管）附贈了活動同步：空了讀方被 block、滿了寫方被 block，自動等待喚醒；但它是『無結構的 byte stream』——送 5 個 byte 不等於收到 5 個，沒有訊息邊界、只有 FIFO、不支援優先序；它用兩個 descriptor（一讀一寫），並能用 select 做『不忙等的非同步等待』（接回卡155）。③訊息佇列附贈最多：活動同步＋訊息邊界結構＋可選優先序。所以這條光譜是：附贈越多越安全好用，但通常越慢／拷貝越多；共享記憶體最快卻最『裸』，要你自己補同步。選 IPC＝在『安全省事』與『速度』之間，照你的應用挑一個點。",
    "summary_en": "My unifying view: message queue, pipe, and shared memory (three IPC mechanisms) differ not merely in *how* they move data but along a more useful axis — *how much synchronization the OS bundles for you*. (1) Shared memory is fastest: the OS just hands you a region both processes can see, read/written directly — no kernel buffer, no copy — but it bundles almost zero sync; who may write and when you may read is entirely yours to enforce with a semaphore/mutex (back to card 156's resource sync). (2) A pipe bundles activity sync: empty blocks the reader, full blocks the writer, auto wait/wake; but it is an *unstructured byte stream* — writing 5 bytes doesn't mean receiving 5, no message boundaries, FIFO only, no priority; it uses two descriptors (one read, one write) and can use select for *non-busy-wait asynchronous waiting* (back to card 155). (3) A message queue bundles the most: activity sync + message-boundary structure + optional priority. So the spectrum: more bundled = safer and easier but usually slower / more copying; shared memory is fastest yet most 'raw,' requiring you to add the sync. Choosing an IPC = picking a point between 'safe and easy' and 'fast,' by your application.",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "160",
    "slug": "embedded-semaphore-mutex",
    "title": "號誌（semaphore）：同步的最小積木——一個值、兩個動作，設 1 是『鎖』、設 0 是『信號』",
    "title_en": "The Semaphore: The Atom of Synchronization — One Value, Two Operations; Init to 1 for a Lock, 0 for a Signal",
    "summary": "我的統整觀點：號誌是前面幾張卡一直在用、卻沒被正式定義的那塊同步積木。它極簡——一個整數 value、兩個動作（acquire 取得＝鎖、release 釋放＝開鎖），外加一張 Task Waiting List（搶不到的人在這排隊）。神奇的是：只憑『初始值設多少』這一個選擇，它就長出兩種完全相反的用途——①初始值設 1：當『鎖』用，保護共享資源一次只有一個人進（＝卡156 的資源同步、互斥）；②初始值設 0：當『信號』用，我先讓自己卡住等，直到別人 release 通知我（＝卡156 的活動同步）。同一個機制，一邊是鎖、一邊是信號。counting 版把 1 放大成 N，保護『N 份一模一樣的資源』（如 N 台相同印表機；資源不等價就不能用）。mutex 是『加了擁有權』的 binary semaphore，擁有權再帶出三件事：遞迴鎖、刪除安全、以及避免『優先序反轉』的協定（優先序繼承／天花板）——優先序反轉正是即時系統的經典陷阱，接回卡154 的優先序搶佔。",
    "summary_en": "My unifying view: the semaphore is the synchronization atom the earlier cards kept using but never formally defined. It is minimal — one integer value, two operations (acquire = lock, release = unlock), plus a Task Waiting List (those who can't get it queue here). The magic: a single choice — what you set the initial value to — grows two opposite uses. (1) Init to 1: use it as a *lock*, protecting a shared resource so only one enters at a time (= card 156's resource sync / mutual exclusion). (2) Init to 0: use it as a *signal*, blocking yourself to wait until someone else releases to notify you (= card 156's activity sync). One mechanism, a lock on one side and a signal on the other. The counting version scales 1 up to N, protecting 'N identical resources' (e.g. N equivalent printers; don't use it when resources aren't equivalent). A mutex is a binary semaphore 'with ownership,' and ownership brings three more things: recursive locking, deletion safety, and protocols to avoid *priority inversion* (priority inheritance / ceiling) — priority inversion being the classic real-time trap, tying back to card 154's priority preemption.",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "161",
    "slug": "embedded-dev-model-bsp",
    "title": "嵌入式開發的鴻溝：你不能在目標機上寫程式——host／target 分工、cross compile 與 BSP 接縫",
    "title_en": "The Embedded Development Gap: You Can't Develop On the Target — Host/Target Split, Cross-Compilation, and the BSP Seam",
    "summary": "我的統整觀點：嵌入式開發跟桌面開發最大的不同，是你沒辦法在目標機上直接寫程式——目標板又小、沒鍵盤、處理器還跟你的 PC 不一樣。於是整套工具鏈都圍著『跨越 host（你的 PC）與 target（板子）這道鴻溝』打轉：在 host 上用 cross compiler 編出 target 看得懂的碼（host 是 IA、target 可能是 ARM，host 編出來的執行檔在 target 上根本不會動）、用 debug agent 隔空除錯（出貨時拿掉以縮小 image）、把所有 .o 經 archive／link／Make 組成一個 image 燒進板子。而這個 image 的分層（kernel → system library → TCP/IP → BSP）裡，BSP（Board Support Package，板級支援包）就是那道鴻溝的接縫——它裝的是跟板子綁死的東西（device driver、ISR、記憶體與接腳配置），所以同一套上層碼只要換 BSP 就能搬到不同板子。再配合模組化＋Makefile 的 0/1 開關，一份原始碼就能編出符合不同客戶需求的多個 image。理解『host/target 鴻溝＋BSP 接縫』，你就懂了嵌入式開發所有工具為什麼長這樣。",
    "summary_en": "My unifying view: the biggest difference from desktop development is that you *cannot* develop on the target — the board is small, keyboard-less, and its processor differs from your PC. So the whole toolchain revolves around *bridging the gap between host (your PC) and target (the board)*: on the host you use a cross compiler to produce code the target understands (the host is IA, the target may be ARM; a host-built executable simply won't run on the target), a debug agent to debug remotely (removed at shipping to shrink the image), and archive/link/Make to assemble all the .o files into one image to burn onto the board. In that image's layers (kernel → system library → TCP/IP → BSP), the BSP (Board Support Package) is the seam across the gap — it holds everything tied to the board (device drivers, ISRs, memory and pin configuration), so the same upper layers port to a different board just by swapping the BSP. With modularity plus Makefile 0/1 switches, one codebase compiles into several images for different customers. Grasp 'host/target gap + BSP seam' and you understand why every embedded tool looks the way it does.",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "162",
    "slug": "embedded-io-subsystem",
    "title": "I/O 子系統：一層抽象讓『換裝置、app 不動』——三張表，與搬資料的 CPU 參與度光譜",
    "title_en": "The I/O Subsystem: One Abstraction So 'Swap the Device, the App Doesn't Change' — Three Tables, and the CPU-Involvement Spectrum",
    "summary": "我的統整觀點：I/O 子系統的核心是一層抽象——在 app 和千百種裝置之間插一層，讓 app 只用一套 uniform API（create/open/read/write/close/ioctl）講話，底層裝置或 driver 換掉時 app 完全不動（網路卡被雷打壞、換一張別家的，叫車程式不用重編）。這層抽象靠三張表撐起來：①uniform API（每個 driver 都要掛上的窄介面）②driver table（把 uniform 的 write 對應到某個 driver 真正的 write 函式；裝 driver＝加一列）③device table（同一個 driver 的多個 virtual instance，如 TTY0/TTY1，各自記自己的狀態）。「怎麼跟裝置講話」又分兩個子問題：定址（port-mapped vs memory-mapped，base+offset）與搬資料時的 CPU 參與度光譜（programmed I/O 全程盯著→interrupt 事件來才理→DMA 幾乎不管，交給 DMA 控制器，但速度卡在記憶體/IO 較慢的那邊）。裝置本身還分 character（一次一 byte、無結構）vs block（一次一塊、要補 padding）兩種脾氣。",
    "summary_en": "My unifying view: the heart of the I/O subsystem is one abstraction — a layer between the app and myriad devices so the app speaks only a uniform API (create/open/read/write/close/ioctl), and when the underlying device or driver is swapped the app doesn't change at all (a NIC fried by lightning, replaced by another brand, and the ride-hailing app needs no recompile). That abstraction stands on three tables: (1) the uniform API (the narrow interface every driver must plug into); (2) the driver table (maps the uniform write to some driver's actual write function; installing a driver = adding a row); (3) the device table (multiple virtual instances of one driver, e.g. TTY0/TTY1, each keeping its own state). 'How to talk to a device' splits in two: addressing (port-mapped vs memory-mapped, base+offset) and the CPU-involvement spectrum when moving data (programmed I/O watches the whole time → interrupt handles only when the event arrives → DMA barely intervenes, handing it to a DMA controller, though speed is bounded by the slower of memory/IO). Devices themselves come in two temperaments: character (one byte at a time, unstructured) vs block (one block at a time, needing padding).",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "163",
    "slug": "embedded-memory",
    "title": "動態記憶體：『剩多少』不等於『給得出來』——破碎的兩種臉，與管它的兩個互補結構",
    "title_en": "Dynamic Memory: 'How Much Is Left' ≠ 'How Much You Can Hand Out' — Two Faces of Fragmentation, and the Two Complementary Structures That Manage It",
    "summary": "我的統整觀點：嵌入式動態記憶體（heap／dynamic memory area＝開機載入、靜態與 stack 規劃完之後剩下的那塊）的核心難題是「剩多少 ≠ 給得出來」——因為記憶體會破碎（fragmentation），而破碎有兩張臉：①external（外部）破碎＝free 的格子加起來夠，但不連續，所以大 request 要不到（總共剩 60、最大連續只有 28，malloc 58 直接失敗）；可用 compaction（整併搬運，像磁碟重組）解。②internal（內部）破碎＝一塊 block 內部用不滿的浪費（給 128 的 block 裝 120 的需求，8 bytes 永遠卡在裡面）；compaction 救不了，只能靠 programmer 把尺寸設計好。而管理這塊 heap 的 control block 裡放兩個互補的資料結構：max-heap（把最大的 free block 放頂端，一比就知道『給不給得出』，O(1) 很快）＋allocation array（用首尾記一段 run 的長度，free 時把相鄰 run 併起來）——heap 答『夠不夠大』、array 答『free 後怎麼併』，各補對方的不足。最後：記憶體的 pool 用 counting semaphore 保護、control block 的 metadata 用 mutex 保護（接回卡160）。",
    "summary_en": "My unifying view: the core problem of embedded dynamic memory (the heap / dynamic-memory area = what's left after boot loads the image and static/stack memory is planned) is 'how much is left ≠ how much you can hand out' — because memory fragments, and fragmentation has two faces: (1) external fragmentation = free cells sum to enough but aren't contiguous, so a large request can't be met (60 free total, largest contiguous only 28, malloc 58 fails outright), curable by compaction (defrag-style relocation); (2) internal fragmentation = waste inside a block that can't be filled (a 128-byte block for a 120-byte request wastes 8 bytes forever), which compaction can't fix — only the programmer designing sizes well can. The control block managing the heap holds two complementary structures: a max-heap (largest free block on top, so one comparison answers 'can I satisfy this?' in O(1)) and an allocation array (encodes a run's length at its head and tail, merging adjacent runs on free) — the heap answers 'is it big enough,' the array answers 'how to merge on free,' each covering the other's blind spot. Finally: the memory pool is guarded by a counting semaphore and the control-block metadata by a mutex (back to card 160).",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "164",
    "slug": "embedded-communication-wait",
    "title": "怎麼『等』才對：busy-wait vs select、誰產誰收的不對稱、與用號誌蓋出 barrier",
    "title_en": "How to 'Wait' Right: busy-wait vs select, the Producer/Consumer Asymmetry, and Building a Barrier from a Semaphore",
    "summary": "我的統整觀點：task 之間、ISR 與 task 之間的 communication，真正的分野不在「用 message queue 還是 pipe」（那是卡158/159 的事），而在「等的時候 CPU 到底在不在空轉」。① busy-wait＝polling＝一直看手錶問「好了沒」，CPU 在你手上被你空轉燒掉；② select＝先在手錶設鬧鐘（註冊你感興趣的事件 ready-for-read／write／execute ＋一個 timeout），事件沒來你被 block，但 CPU 跑去做別的 task 有意義的事——同一個「別預測、只登記反應」的卡155 門鈴哲學。select 的 timeout 值決定行為：N＞0（等 N 秒）、0（＝退化成 busy-wait/polling）、NULL（永遠等到事件才動）。再疊三組配對語彙：producer/consumer（且**ISR 只能當 producer、consumer 幾乎永遠是 task**，光碟機 copy 完由 ISR 回報成敗＝這是考試陷阱）、signal-centric（只在乎事件發生）vs data-centric（事件＋資料）、loosely coupled（單向不回）vs tightly coupled（雙向要 ACK）。最後用 semaphore 初值 0 蓋出 barrier（運動會起跑線：大家都到齊、聽槍聲一起放行）＝卡160 init-0 與卡156 activity 同步的實際應用。",
    "summary_en": "My unifying view: the real divide in task-to-task and ISR-to-task communication isn't 'message queue vs pipe' (that's cards 158/159) but 'while waiting, is the CPU spinning or not.' (1) busy-wait = polling = constantly checking your watch 'ready yet?', burning CPU you hold; (2) select = set an alarm first (register the events you care about — ready-for-read/write/execute — plus a timeout), and if the event hasn't come you block while the CPU does meaningful work on other tasks — the same 'don't predict, just register a reaction' doorbell philosophy as card 155. select's timeout value sets behavior: N>0 (wait N), 0 (degenerates to busy-wait/polling), NULL (wait forever until the event). Then three pairings: producer/consumer (and an ISR can only be the producer, the consumer is almost always a task — the CD drive reporting copy success/failure via its ISR is the exam trap), signal-centric (only the event matters) vs data-centric (event + data), loosely coupled (one-way, no reply) vs tightly coupled (two-way, needs an ACK). Finally, build a barrier from a semaphore initialized to 0 (the race-start line: everyone arrives, the gun releases all at once) = the real application of card 160's init-0 and card 156's activity synchronization.",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "165",
    "slug": "embedded-task-decomposition-process-thread",
    "title": "把一支程式拆成多支 task：怎麼拆、何時拆，與 process（隔離）vs thread（共享）的取捨",
    "title_en": "Splitting One Program into Many Tasks: How, When, and the process (isolation) vs thread (sharing) Trade-off",
    "summary": "我的統整觀點：學會 task／多工後，真正的功夫不是「會不會呼叫 API」，而是「怎麼把一支程式拆成多支 task」這個設計思考。① 何時值得拆？看三個特性：有段 code 會等很久、有段 code 很吃 CPU、有無法預期的非同步事件要即時回應（async event＝不知道下一刻會發生什麼，vs sync event＝每 N 秒固定來）。② 怎麼拆才對？按「相依／可重排／可交錯／可重疊」去拆——例如 Routine1、Routine2 若可交叉執行就各切一支 task，但 Final 若必須等 1、2 都做完才能動，它就得「等」這兩支；**最常見的壞拆法是按 Input／Output／LCD 習慣性亂切，那沒意義**，要分析真實的相依與重疊。③ 拆出來後選 process 還是 thread？這等於選「隔離 vs 共享」：process 各有獨立 address space（大學路 vs 光復路——同一個位址值卻在不同位址空間，一支死掉另一支還活著＝強隔離），thread 共用同一 address space（改 A=5 會影響同 process 內其他 thread＝易干擾，但 context 較小、較省）。另補：child 做完、結果還沒被 parent 用 wait／waitpid 收割的那段＝zombie；parent 先死、child 被 init(PID 1) 收養＝orphan。commit 待推。",
    "summary_en": "My unifying view: after learning tasks/multitasking, the real skill isn't 'can you call the API' but the design thinking of 'how to split one program into many tasks.' (1) When is it worth splitting? Three traits: a segment that waits a long time, a segment that is CPU-heavy, and unpredictable async events needing immediate response (async = you don't know what happens next, vs sync = arrives every N seconds). (2) How to split right? By dependency / reorderability / interleaving / overlap — e.g. if Routine1 and Routine2 can interleave, make each its own task, but if Final must wait for both 1 and 2, it must wait on them; the most common bad split is habitually cutting by Input/Output/LCD, which is meaningless — analyze real dependency and overlap. (3) process or thread? That equals isolation vs sharing: processes each have a separate address space (University Rd vs Guangfu Rd — the same address value but in different address spaces, one dies and the other lives = strong isolation); threads share one address space (setting A=5 affects other threads in the same process = easy interference, but smaller/cheaper context). Also: the span where a child has finished but its result hasn't been reaped by the parent via wait/waitpid = zombie; a parent dying first so the child is adopted by init (PID 1) = orphan.",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "166",
    "slug": "embedded-task-api-toolbox",
    "title": "把設計變成程式：process 工具組 vs thread 工具組（fork/wait/nice/exec ↔ pthread）",
    "title_en": "Turning Design into Code: the process Toolbox vs the thread Toolbox (fork/wait/nice/exec ↔ pthread)",
    "summary": "我的統整觀點：卡165 教你「怎麼拆、選隔離還是共享」；這張卡給你把它寫出來的兩套對應 POSIX 工具組。① process 工具組：fork() 生出一支一模一樣的 child，用**回傳值分身份**（child 拿到 0＝剛出生不知道自己名字、parent 拿到 child 的 PID＝它幫小孩取了名、<0＝fork 失敗）；wait() 等「所有」child 結束再收割、waitpid() 等「特定某支」PID；nice() 調優先序（值越大序越低，Linux 範圍 -20～19，用 getpriority 查上下限，但別全部調到最高）；exec 系列（execl/execlp/execle/execv/execvp…）用另一支程式「取代」當前 image（不返回）。② thread 工具組（POSIX pthread）：pthread_create（傳一個 routine ＋ 一個參數，thread id 用參數位址傳回，不像 fork 用回傳值）、pthread_join（等 thread 結束，類 waitpid）、pthread_detach（和 parent 切割、各自生死，類似設成不用收割）、pthread_exit（結束這支 thread）。③ 關鍵對照：fork↔pthread_create、wait/waitpid↔pthread_join、收割↔detach。編譯 pthread 要加 -lpthread（連結 libpthread，寫 pthread 時去掉 lib 前綴和 .a 後綴）。commit 待推。",
    "summary_en": "My unifying view: card 165 teaches 'how to split, isolation or sharing'; this card gives the two matching POSIX toolboxes to write it. (1) process toolbox: fork() spawns an identical child and you tell roles apart by the return value (child gets 0 = just born, doesn't know its own name; parent gets the child's PID = it named the child; <0 = fork failed); wait() reaps after all children finish, waitpid() waits for one specific PID; nice() adjusts priority (larger value = lower priority, Linux range -20..19, use getpriority for bounds, but don't max everything out); the exec family (execl/execlp/execle/execv/execvp…) replaces the current image with another program (doesn't return). (2) thread toolbox (POSIX pthread): pthread_create (pass one routine + one argument, the thread id returned via a pointer argument, not a return value like fork), pthread_join (wait for a thread, like waitpid), pthread_detach (sever from the parent, independent lifetimes, like marking no-reap), pthread_exit (end this thread). (3) Key mapping: fork↔pthread_create, wait/waitpid↔pthread_join, reaping↔detach. Compiling pthread needs -lpthread (link libpthread; when writing pthread you drop the lib prefix and .a suffix).",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "167",
    "slug": "embedded-lab-dev-flash",
    "title": "Lab 實戰①：把 host 和板子接起來、建 image、燒錄——開發期走 NFS、部署期走 TFTP＋U-Boot",
    "title_en": "Hands-on Lab ①: Wiring Host to Target, Building an Image, Flashing — NFS at Dev Time, TFTP + U-Boot at Deploy Time",
    "summary": "我的統整觀點：這張把 卡161（開發模型＋BSP）落到手上。嵌入式開發的實際流程有「兩條路」，用兩套不同機制，常被初學者搞混：① 開發期（頻繁改程式）走 NFS——host 上編譯、把 binary 丟進一個 NFS 分享目錄，板子 mount 後在 /mnt 就看得到、直接跑，改一次看一次、不用燒錄。② 部署期（換 kernel／rootfs）走 TFTP＋U-Boot——把 host 建好的 uImage（kernel）和 rootfs 用 TFTP 抓到板子、進 U-Boot 做 erase→cp.b（binary copy）燒進 flash、bootm 開機。建 image 的鏈：kernel source（＋板子專屬 patch＝BSP 接縫，vanilla Linux 沒有的 driver 靠它補）→ make（defconfig/menuconfig，Y/M/N 決定 driver 綁進核心/做 module/不要）→ zImage → mkimage 包成 U-Boot 格式的 uImage；rootfs 另外用 mkfs.jffs2 做。跨平台靠 cross-toolchain（host 的 x86 編出板子的 ARM code）。常見坑：config 多一個空格就編譯失敗、燒錄時一排「TTT」＝TFTP timeout、patch 只能打一次（重打→redefinition）。board 細節（PXA270 等）只是脈絡，骨架是通用的 Linux/U-Boot 流程。commit 待推。",
    "summary_en": "My unifying view: this card lands card 161 (dev model + BSP) in your hands. Real embedded development has two paths using two different mechanisms, often confused by beginners: (1) dev time (frequent code changes) uses NFS — compile on the host, drop the binary into an NFS-shared directory, the board mounts it and sees it under /mnt and runs it directly, edit-and-see with no flashing; (2) deploy time (swapping kernel/rootfs) uses TFTP + U-Boot — TFTP-fetch the host-built uImage (kernel) and rootfs to the board, enter U-Boot, erase → cp.b (binary copy) into flash, bootm to boot. The image-build chain: kernel source (+ a board-specific patch = the BSP seam, supplying drivers vanilla Linux lacks) → make (defconfig/menuconfig; Y/M/N decides driver built-in / module / excluded) → zImage → mkimage wraps it into a U-Boot-format uImage; rootfs is built separately with mkfs.jffs2. Cross-platform relies on a cross-toolchain (the host's x86 builds the board's ARM code). Common pitfalls: one extra space in config fails the build, a row of 'TTT' while flashing = TFTP timeout, a patch applies only once (re-applying → redefinition). Board details (PXA270 etc.) are just context; the skeleton is the generic Linux/U-Boot flow.",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "168",
    "slug": "embedded-lab-driver-ioctl",
    "title": "Lab 實戰②：一支 driver、一個 ioctl，控制 7段/鍵盤/LCD/音訊——為什麼 ioctl 要把模式和資料打成一包",
    "title_en": "Hands-on Lab ②: One Driver, One ioctl, Driving 7-seg/Keypad/LCD/Audio — Why ioctl Packs Mode and Data into One Struct",
    "summary": "我的統整觀點：這張把 卡162（I/O 子系統＝uniform API／driver table／device table）落到手上。板子上一堆簡單周邊（LED、7段顯示器、keypad、LCD、audio codec），實作時發現它們幾乎只用三支 API：open、ioctl、close——因為這些都是簡單 I/O，與其每個周邊寫一支 driver，不如整併成一支 driver，用 ioctl 的 command 參數去區分「這次要控制哪個周邊、做什麼動作」。流程：① menuconfig 把 driver 標成 M（module）→ make 出 .ko（kernel object）→ 放進 rootfs。② 板子上 insmod 把 .ko 插進 kernel → driver table 多一列（一支 open、一支 ioctl、一支 close，各指到真正的函式）。③ 程式 open(device)→拿 fd→ioctl(fd, command, data)→close。關鍵洞察＝為什麼有 ioctl：read/write 塞不下「模式＋哪一顆＋什麼值」這種裝置專屬控制，所以 ioctl 的 data 位只給一格、你得把 mode＋index＋value 打成一個 struct（如 Seg7InfoT）塞進去——這正是 卡162 說的「ioctl＝uniform API 裡給裝置專屬控制的逃生口」。board 周邊細節只是脈絡，骨架＝Linux char device 的 .ko/insmod/open/ioctl 通用模型。commit 待推。",
    "summary_en": "My unifying view: this card lands card 162 (I/O subsystem = uniform API / driver table / device table) in your hands. A board's many simple peripherals (LED, 7-segment, keypad, LCD, audio codec) turn out in practice to use just three APIs — open, ioctl, close — because they're all simple I/O; rather than one driver per peripheral, you merge them into one driver and use ioctl's command parameter to pick 'which peripheral, what action.' Flow: (1) menuconfig marks the driver M (module) → make a .ko (kernel object) → put it in rootfs; (2) on the board, insmod inserts the .ko into the kernel → one row is added to the driver table (an open, an ioctl, a close, each pointing to the real functions); (3) program does open(device) → fd → ioctl(fd, command, data) → close. The key insight — why ioctl exists: read/write can't hold device-specific control like 'mode + which unit + what value,' and ioctl gives only one data slot, so you pack mode+index+value into one struct (e.g. Seg7InfoT) — exactly card 162's 'ioctl = the uniform API's escape hatch for device-specific control.' Board-peripheral specifics are context; the skeleton is the generic Linux char-device .ko/insmod/open/ioctl model.",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "169",
    "slug": "embedded-lab-socket",
    "title": "Lab 實戰③：socket client/server——被動的 server vs 主動的 client，以及一個 server 怎麼服務多個 client",
    "title_en": "Hands-on Lab ③: Socket Client/Server — the Passive Server vs the Active Client, and How One Server Serves Many Clients",
    "summary": "我的統整觀點：這張把 卡164（communication）＋卡165/166（process/thread、manager-worker）落到網路程式上。socket 可以當成「一種周邊」，但它承載的是 client/server 模型——兩端的行為天生不對稱：client 是主動者（想要東西就 connect 去要），server 是被動者（不知道誰會來，只能先 bind 在自己的 IP／port 上 listen、有人來才 accept）。所以兩套 API 序列不同：server＝socket→bind（綁自己 IP，可用 INADDR_ANY 接受任何人）→listen→accept→read/write；client＝socket→（填 server 的 IP＋port）→connect→write/read。連上之後 read/write 要成對（一邊寫、一邊讀，誰先誰後＝兩邊先講好的 protocol）；用 getservbyname 把服務名查成 port、gethostbyname 把 DNS 名查成 IP，還要做 network/host byte order 轉換。最後一個關鍵：一個 server 只服務一個 client 很弱——要服務多個，就得把 accept 後的處理丟給 多工（fork/pthread，接回 卡166），master accept、worker 各服務一個連線（＝manager-worker，卡165）。board 細節（client 跑在板子、server 跑在 Linux、cross-compile 客戶端）只是脈絡，骨架＝通用 BSD socket 流程。commit 待推。",
    "summary_en": "My unifying view: this card lands card 164 (communication) + cards 165/166 (process/thread, manager-worker) onto network code. A socket can be seen as 'a kind of peripheral,' but what it carries is the client/server model — the two ends are inherently asymmetric: the client is active (wants something → connect to ask), the server is passive (doesn't know who'll come, so it binds to its own IP/port, listens, and accepts only when someone arrives). Hence two different API sequences: server = socket→bind (to its own IP, INADDR_ANY to accept anyone)→listen→accept→read/write; client = socket→(fill server's IP+port)→connect→write/read. Once connected, read/write must pair (one writes, one reads; who goes first = a protocol both agreed on); getservbyname maps a service name to a port, gethostbyname a DNS name to an IP, plus network/host byte-order conversion. The final key: one server serving one client is weak — to serve many, hand the post-accept handling to multitasking (fork/pthread, back to card 166), the master accepts and workers each serve one connection (= manager-worker, card 165). Board specifics (client on the board, server on Linux, cross-compiled client) are context; the skeleton is the generic BSD socket flow.",
    "tag": "嵌入式作業系統"
  },
  {
    "id": "170",
    "slug": "lossless-ir-db-compression",
    "title": "不失真 IR DB 壓縮：文字層壓好壓滿，向量層卡在 ~1.2×——省的空間是從召回借的",
    "title_en": "Lossless IR-DB Compression: Text Layers Crush, the Vector Layer Stalls at ~1.2× — the Space You Save Is Borrowed from Recall",
    "summary": "我的統整觀點:一個檢索資料庫(IR DB／RAG 索引)要壓的東西分三層,而「不失真(lossless)」在三層的命運天差地遠。①倒排索引(postings:排序整數序列)——排序後相鄰值接近,delta/gap 編碼後接 VByte／PForDelta／Elias-Fano／Roaring,無失真就能壓很兇。②文件原文(stored fields:位元組流)——LZ4／DEFLATE／zstd 通用壓縮,這就是「記錄層一律無失真」原則落地的地方。③向量 embedding(float 陣列)——這層才是硬傷:高熵 float 無失真幾乎壓不動,我拿 bge-m3 真跑過,zstd 只有 1.1×、byte-plane stream-split 也才 1.2×。要 32–64× 只能靠有損量化(float16→int8→PQ),而 recall@10 會從 1.000 一路掉到 0.841。所以關鍵判斷:文字層放心無失真壓好壓滿;向量層要想清楚「這次省的空間,是不是從召回(進而從 faithfulness)借來的」。本機實測、公開合成語料、無任何 IP。codec 清單為標準 IR 知識(Manning IIR Ch5／CSUR21 survey／Lucene·OpenSearch 文件引據),三層框架與「省空間=借召回」的論述為作者原創。",
    "summary_en": "My unifying view: a retrieval DB (IR DB / RAG index) compresses three layers, and 'lossless' fares wildly differently across them. (1) Inverted index (postings: sorted integer sequences) — after sorting, neighbors are close, so delta/gap encoding + VByte/PForDelta/Elias-Fano/Roaring compress hard, losslessly. (2) Stored fields (document bytes) — general-purpose LZ4/DEFLATE/zstd; this is where the 'record layer is always lossless' principle lands. (3) Vector embeddings (float arrays) — the hard case: high-entropy floats barely compress losslessly; I measured bge-m3 for real — zstd only 1.1×, byte-plane stream-split just 1.2×. To hit 32–64× you must go lossy (float16→int8→PQ), and recall@10 slides from 1.000 down to 0.841. The key judgment: crush the text layers losslessly without worry; for the vector layer, ask whether the space you save is borrowed from recall (and thus from faithfulness). Measured locally on public synthetic data, no IP. The codec list is standard IR knowledge (cited to Manning IIR Ch5 / CSUR21 survey / Lucene & OpenSearch docs); the three-layer framing and the 'saved space = borrowed recall' thesis are the author's.",
    "tag": "RAG"
  },
  {
    "id": "171",
    "slug": "genai-app-engineering-four-mindsets",
    "title": "GenAI 應用工程全景：用『四大工程思維』讀懂一門真實課程——Prompt → Context → Harness → Loop",
    "title_en": "The GenAI App-Engineering Landscape: Reading a Real Course Through 'Four Engineering Mindsets' — Prompt → Context → Harness → Loop",
    "summary": "我的統整觀點:「生成式 AI 應用工程」看起來是一長串技術名詞(RAG、MCP、MLOps、SDD、token 經濟…),但它們不是並列的清單,而是一座分層槓桿階梯——Prompt(把需求講清楚)→ Context(決定模型眼前看得到什麼)→ Harness(給 agent 能安全可觀測地動手的裝備)→ Loop(讓系統自己變好:內迴圈任務內自我修正＋外迴圈跨 session 沉澱成 SOP)。越往上，一次投資回報越久、槓桿越大。這張卡拿一門真實的 GenAI 應用工程課(TAICA 跨校課・成大莊坤達 AIASE)當佐證:它的每一週與每一份作業，其實都恰好落在這四層的某一層——用這個框架一讀，整門課從「名詞清單」變成「一條能力成長路徑」。並用萌蝦家族(各自醒來失憶、靠共享記憶接回進度；守門蝦先過閘才動手；踩過的坑寫回共用筆記全家不再重踩)把四層演成生活化例子。四大思維框架與「分層槓桿階梯」讀法為作者原創；概念源流引據 yyttcc Agent/Context-Window 科普；TAICA 課程週次/作業僅作「真實課程確實在教這些」的引據，非骨架，且不涉個人系統實作細節。",
    "summary_en": "My unifying view: 'GenAI application engineering' looks like a long list of jargon (RAG, MCP, MLOps, SDD, token economy…), but these aren't a flat list — they're a layered leverage ladder: Prompt (state the need clearly) → Context (decide what the model can see) → Harness (equip the agent to act safely and observably) → Loop (make the system improve itself: an inner loop of in-task self-correction plus an outer loop that sediments lessons into SOPs across sessions). The higher you go, the longer a single investment pays off and the greater the leverage. This card uses a real GenAI-app-engineering course (the cross-school TAICA course, NCKU Prof. Kun-Ta Chuang's AIASE) as evidence: every week and every assignment lands on one of these four layers — read through this lens, the whole course turns from a 'jargon list' into a 'capability growth path.' The crayfish family makes each layer concrete (each wakes up amnesiac and recovers progress from shared memory; the guard crayfish passes a gate before acting; a pitfall once hit gets written back to shared notes so nobody repeats it). The four-mindsets framework and the 'layered leverage ladder' reading are the author's; the concept lineage is cited to yyttcc's agent/context-window explainer; the TAICA weeks/assignments are cited only as evidence that a real course does teach these — not as the backbone — and no personal-system implementation details are exposed.",
    "tag": "代理工程"
  },
  {
    "id": "172",
    "slug": "deterministic-shell-probabilistic-core",
    "title": "用確定性外殼包住機率性核心：為什麼可信的 agent ＝ deterministic shell × probabilistic core",
    "title_en": "Wrapping a Probabilistic Core in a Deterministic Shell: Why a Trustworthy Agent = Deterministic Shell × Probabilistic Core",
    "summary": "我的統整觀點:LLM 的核心天生是機率性的——同一個輸入，今天對、明天可能錯，你無法保證它永遠正確。所以「讓模型更聰明」不是可信 agent 的答案；真正的答案是在機率性核心外面包一層確定性外殼(deterministic shell)：用 scripts/、驗證、retry、結構化輸出、閘門，把「不可預測的生成」框進「可被客觀驗證的結果」。關鍵在外殼的驗證指標必須不可被鑽(non-gameable)——否則 agent 會學會騙過你的檢查而非真的做對。這正是我做過的每一件 trustworthy 工作的同一個骨架:交付前的決定性閘門(擋豆腐/缺字)、Maker/Checker 盲評、答案契約驗證器(強制結論→條件→推理)、judge-pilot 的預註冊規則。這張卡用一門真實課程的期末專案當佐證:它要學生在業界 agent 平台(NousResearch Hermes)上寫符合 agentskills.io 的 skill，核心原則一字不差就是「deterministic shell wrapping probabilistic core」。並用萌蝦家族演:Manten 負責生成(機率核心)、IKARI 負責驗證把關(確定外殼)、5A10 把外殼接上核心。「可信＝確定外殼×機率核心」與「驗證指標必須不可鑽」之論述為作者原創工作框架;TAICA Final Project(Hermes/agentskills.io)僅作「真實課程以此為壓軸原則」的引據，非骨架，且不揭個人系統實作細節。",
    "summary_en": "My unifying view: an LLM core is inherently probabilistic — same input, right today, maybe wrong tomorrow; you can't guarantee it's always correct. So 'make the model smarter' is not the answer for a trustworthy agent; the answer is to wrap the probabilistic core in a deterministic shell: scripts/, verification, retry, structured output, gates that frame 'unpredictable generation' into 'objectively verifiable results.' The key is that the shell's verification metric must be non-gameable — otherwise the agent learns to fool your check instead of actually succeeding. This is the same backbone of every trustworthy thing I've built: a deterministic delivery gate (blocking tofu/missing text), blind Maker/Checker, an answer-contract validator (forcing conclusion→conditions→reasoning), the pre-registered rules of judge-pilot. This card uses a real course's final project as evidence: students write an agentskills.io-compliant skill on an industry agent platform (NousResearch Hermes), and its core principle is verbatim 'deterministic shell wrapping probabilistic core.' The crayfish family enacts it: Manten generates (probabilistic core), IKARI verifies and gates (deterministic shell), 5A10 wires the shell onto the core. The 'trustworthy = deterministic shell × probabilistic core' thesis and 'the verification metric must be non-gameable' are the author's own working framework; the TAICA final project (Hermes / agentskills.io) is cited only as evidence that a real course makes this its capstone — not as the backbone — and no personal-system internals are exposed.",
    "tag": "代理工程"
  },
  {
    "id": "173",
    "slug": "llm-judge-governance-at-scale",
    "title": "大規模 LLM-as-judge 怎麼做到可信：雙模型盲評 × 分歧閘 × 人工覆核",
    "title_en": "Trustworthy LLM-as-Judge at Scale: Dual-Model Blind Eval × Divergence Gate × Human Review",
    "summary": "我的統整觀點:用 LLM 當裁判去評幾百份作業，省時又一致，但危險在於——裁判自己也會錯、會偏、會被鑽。所以可信的大規模評分不是「叫 GPT 打個分」，而是一套治理機制:①成本分層(便宜模型先做結構化摘要、貴模型只做關鍵判斷)；②雙模型盲評(兩個不同家族的模型各自獨立評，互相當對照)；③分歧閘(兩模型給分差超過門檻就自動標記)；④人工覆核(高分歧案例一定進人審才定案)；⑤程序先定(規則、門檻、facet 在看資料前就定好，結果不能回頭改程序)。這正是我 judge-pilot 的治理骨架。這張卡用一份真實課程的評分報告當佐證:它對 590 位學生用三層 LLM 分工(Haiku 摘要→Opus 建分類→Opus＋GPT-5.5 雙模型盲評 Phase1/2)，兩模型給分差中位數僅 -2.80、29 位 |Δ|>10 被標、|Δ|≥20 自動進人工覆核。並用萌蝦家族演:5A10 與 Manten 當兩個獨立裁判、IKARI 守分歧閘把爭議案送人審。「判官要被治理、裁判本身要被驗、分歧要送人、程序先於結果」為作者原創工作框架(judge-pilot/evaluate-the-evaluator 延伸)；TAICA HW3 評分報告僅作「真實大規模評分確實這樣治理」的引據，非骨架。",
    "summary_en": "My unifying view: using an LLM to judge hundreds of assignments is fast and consistent, but the danger is that the judge itself errs, is biased, and can be gamed. So trustworthy grading at scale isn't 'ask GPT for a score' — it's a governance stack: (1) cost tiering (a cheap model does structured summaries first, an expensive one only the key judgments); (2) dual-model blind eval (two different model families judge independently as mutual controls); (3) a divergence gate (auto-flag when the two scores differ beyond a threshold); (4) human review (high-divergence cases must go to a human before finalizing); (5) procedure-first (rules, thresholds, facets fixed before seeing data; results can't retro-edit the procedure). That's the governance backbone of my judge-pilot. This card uses a real course's grading report as evidence: it graded 590 students with a 3-layer LLM pipeline (Haiku summarize → Opus taxonomy → Opus + GPT-5.5 dual-model blind eval of Phase 1/2); the two models' median score diff was only -2.80, 29 students with |Δ|>10 were flagged, and |Δ|≥20 auto-routed to human review. The crayfish family enacts it: 5A10 and Manten as two independent judges, IKARI guarding the divergence gate that sends disputes to human review. 'The judge must be governed, the judge itself must be verified, divergence goes to a human, procedure precedes results' is the author's own framework (extending judge-pilot / evaluate-the-evaluator); the TAICA HW3 grading report is cited only as evidence that real large-scale grading is governed this way — not as the backbone.",
    "tag": "代理工程"
  },
  {
    "id": "174",
    "slug": "agent-memory-engineering",
    "title": "Agent 的記憶工程：Capture → Store → Retrieve → Inject，以及為什麼 BM25 有天花板",
    "title_en": "Memory Engineering for Agents: Capture → Store → Retrieve → Inject, and Why BM25 Has a Ceiling",
    "summary": "我的統整觀點:coding agent 每次 session 結束就失憶，你得一再重述「這專案用 pnpm、commit 要中文」。記憶工程就是在 context window 之外做一層持久記憶，四個動詞:Capture(把互動中值得記的觀察抓下來)→ Store(寫進硬碟，SHA-256 去重)→ Retrieve(下次依當前任務找最相關的幾筆)→ Inject(在 token 預算內注回 context)。關鍵認知有三:①記憶是 Context 工程(決定模型眼前看得到什麼)不是讓模型更聰明；②它掛在 agent 生命週期的兩個攔截點——開工前(inject)、互動時(capture)，不必改 agent 核心；③純字面的 BM25 檢索有天花板(同義、換句話說就配不到)，所以業界走向 hybrid(BM25＋embedding)，而「記憶有沒有用」要用 Recall@k／MRR／nDCG 這種可客觀檢驗的指標量——這正是把主觀變可驗證的確定性外殼。這張卡用一門真實課程的作業當佐證(為本地 Pi coding agent 用 extension 做 Pi Memory，完全本地零雲端成本)，並用萌蝦家族(各自醒來失憶、靠共享記憶撈回進度)演全流程。四動詞框架與「記憶＝Context 工程、BM25 天花板、記憶要可量測」之論述為作者原創工作框架(對應其 memory DB 實務)；TAICA HW4／Pi 僅作「真實作業確實這樣教」的引據，不揭個人系統實作細節。",
    "summary_en": "My unifying view: a coding agent forgets everything when a session ends, so you keep re-explaining 'this project uses pnpm, commits in Chinese.' Memory engineering builds a persistent layer outside the context window, in four verbs: Capture (grab worth-remembering observations) → Store (write to disk, SHA-256 dedup) → Retrieve (find the most relevant entries for the current task) → Inject (put them back into context within a token budget). Three key realizations: (1) memory is Context engineering (deciding what the model sees), not making the model smarter; (2) it hooks two lifecycle interception points — before the agent starts (inject) and during interaction (capture) — without touching the agent core; (3) purely lexical BM25 retrieval has a ceiling (synonyms/paraphrases miss), so industry moves to hybrid (BM25 + embedding), and 'is the memory useful?' must be measured with objective metrics like Recall@k / MRR / nDCG — the deterministic shell that turns subjective into verifiable. This card is evidenced by a real course assignment (build Pi Memory as an extension for a local Pi coding agent, fully local, zero cloud cost) and enacted by the crayfish family (each wakes amnesiac and recovers progress from shared memory). The four-verb framework and the 'memory = Context engineering / BM25 ceiling / memory must be measurable' arguments are the author's own working framework (matching her memory-DB practice); TAICA HW4 / Pi is cited only as evidence that a real assignment teaches this, with no personal-system internals exposed.",
    "tag": "代理工程"
  },
  {
    "id": "175",
    "slug": "agentopt-model-routing",
    "title": "別把最強模型放最重要的位置：Agent 管線的模型配製與成本",
    "title_en": "Don't Put the Strongest Model in the Most Important Seat: Model Casting & Cost in Agent Pipelines",
    "summary": "我的統整觀點:做 multi-agent 管線時，最直覺的假設是「把最強的模型(Opus)放在最重要的位置(Planner)就會最好」——這個假設是錯的，而且錯得很貴。一份大規模實驗(9 模型×81 組合)顯示:Ministral 8B 當 Planner＋Opus 當 Solver＝74%，Opus 當 Planner＝31%，差 42 個百分點，而贏的那組 Planner 價格只有 Opus 的 1/33。原因很反直覺:Opus 太強，強到不願委派任務(9 種 Opus-planner 組合有 7 種出現「不委派」)。所以 Planner 需要的不是「聰明」，是「守規矩」。延伸三個教訓:①任務類型決定分工(工具型→弱模型當 Planner、純推理→強模型獨挑、批判→Critic 選擇影響小、多步長程→便宜跑主迴圈＋強模型按需當顧問)；②能力過剩是陷阱(太強會繞過該遵守的流程)；③別信直覺——連 AI 自己推薦的組合都很差，要系統化搜索(Arm Elimination 省 40–60% 預算)。另有反直覺數字:grammar 約束的 structured CoT 砍 97% thinking token，accuracy 反而+14pp。這呼應我的模型階梯 SOP(本地為主、依複雜度換檔、便宜墊底、別預設最強最好)。數據引據自該課程整理的 AgentOpt 研究與 W8 教材；「配製＞堆最強、能力過剩陷阱、別信直覺」之框架與我 SOP 的連結為作者原創。",
    "summary_en": "My unifying view: in a multi-agent pipeline, the intuitive assumption is 'put the strongest model (Opus) in the most important seat (Planner) and you'll get the best result' — and it's wrong, expensively. A large experiment (9 models × 81 combos) shows: Ministral 8B as Planner + Opus as Solver = 74%, Opus as Planner = 31% — a 42-point gap, and the winning Planner costs 1/33 of Opus. The reason is counterintuitive: Opus is so strong it won't delegate (7 of 9 Opus-planner combos showed 'no delegation'). So a Planner needs not 'smart' but 'rule-following.' Three lessons: (1) task type decides casting (tool-use → weak model as Planner, pure reasoning → strong model solo, critique → Critic choice barely matters, long-horizon → cheap main loop + strong model as on-demand advisor); (2) over-capability is a trap (too strong bypasses the process it should follow); (3) don't trust intuition — even an AI's recommended combos are poor; search systematically (Arm Elimination saves 40–60% budget). Also counterintuitive: grammar-constrained structured CoT cuts 97% of thinking tokens yet gains +14pp accuracy. This echoes my model-ladder SOP (local-first, switch tier by complexity, cheap at the floor, don't assume strongest is best). Figures are cited from the course's write-up of the AgentOpt research and W8 material; the 'casting > stacking the strongest, over-capability trap, don't trust intuition' framing and its link to my SOP are the author's.",
    "tag": "代理工程"
  },
  {
    "id": "176",
    "slug": "skill-vs-subagent",
    "title": "Skill 還是 Sub-Agent？能用 Skill 就不用 Sub-Agent——因為 autonomy 是成本，不是功能",
    "title_en": "Skill or Sub-Agent? Prefer Skill — Because Autonomy Is a Cost, Not a Feature",
    "summary": "我的統整觀點:要擴充 agent 的能力有兩種模式，很多人預設「開個子代理(sub-agent)最強」，這常常是錯的。判斷只要問一句話:「這個操作需要它自己決定『下一步做什麼』嗎？」不需要→用 Skill(確定性工具/函式，caller 完全掌控、stateless、明確 schema、可驗證性高)；需要自主 plan→act→observe→用 Sub-Agent(有自己的 agentic loop、可持 context、吃自然語言 goal、可驗證性低)。核心設計原則:能用 Skill 就不用 Sub-Agent，因為 Autonomy↑ → Unpredictability↑ → Harness(驗證/防護)成本↑——autonomy 是你要付的成本，不是免費的功能。一個真實案例:YC 總裁的 gstack 用 23 個「純 Markdown」的 skill 組出一支虛擬工程團隊(Think→Plan→Build→Review→Ship)，效果media多代理系統相當，但沒有一個是會自主迴圈的 agent——真正的智慧來自流程編排，不是 agent 自主性。這正是我自己踩過的痛:一個確定性的任務(regex 過濾 log)開了子代理，反而因跨 session 脆弱連死兩次，改回同步腳本一次就過。選錯工具，不是子代理不夠努力。Skill/Sub-Agent 的區分與比較表為該課程教材引據；「autonomy 是成本、能用 Skill 就不用 Sub-Agent」與我的選型教訓之連結為作者原創。",
    "summary_en": "My unifying view: there are two ways to extend an agent's capability, and many default to 'spin up a sub-agent' — often wrong. The decision is one question: does this operation need to decide its own next step? No → use a Skill (deterministic tool/function, caller fully in control, stateless, explicit schema, high verifiability); needs autonomous plan→act→observe → use a Sub-Agent (its own agentic loop, can hold context, takes a natural-language goal, low verifiability). Core principle: prefer Skill over Sub-Agent, because Autonomy↑ → Unpredictability↑ → Harness (verification/guarding) cost↑ — autonomy is a cost you pay, not a free feature. A real case: YC's president's gstack composes a virtual engineering team (Think→Plan→Build→Review→Ship) from 23 pure-Markdown skills, matching multi-agent systems, yet none is a self-looping agent — the real intelligence comes from workflow orchestration, not agent autonomy. This is a pain I hit myself: a deterministic task (regex-filtering a log) run as a sub-agent died twice from cross-session fragility; rewritten as a synchronous script, it passed first try. Wrong tool, not a lazy sub-agent. The Skill/Sub-Agent distinction and comparison table are cited from the course material; the 'autonomy is a cost / prefer Skill' thesis and the link to my own tooling lesson are the author's.",
    "tag": "代理工程"
  },
  {
    "id": "177",
    "slug": "spec-is-the-real-source-code",
    "title": "Vibe Coding 時代，規格(spec)才是真正的原始碼——你 debug 的是 spec，不是 code",
    "title_en": "In Vibe Coding, the Spec Is the Real Source Code — You Debug the Spec, Not the Code",
    "summary": "我的統整觀點:當 80% 的 code 由 agent 生成，人手改那份 code 幾乎沒有意義——改完下一次重生成又被蓋掉。真正穩定、可重現、可驗證的控制面不是 code，是 spec(規格)。所以 Spec-Driven Development(SDD)不是「寫 code 前先寫文件」的老派儀式,而是把 spec 當成「人的意圖」與「機率式生成」之間那份確定性契約:PRD 講 what/why、SDD 講 how,而且驗收標準(acceptance criteria)要寫到能被機器判對錯。這直接呼應我一貫的 X-Driven 紀律:先有可驗證的規格/測試,才讓生成去填——生成是取樣,spec 是你拿來比對的那把尺。一個關鍵的操作轉向:系統壞了,你不是去手 patch 那段生成的 code(那是症狀),而是去改 spec 再重生成(治本)——因為 spec 是唯一真相源,手改 code 會讓 spec 與 code 漂移、下次重生成就打架。這也是為什麼 SDD 作業的重點是「把 spec 從 v1.0 優化到 v2.0」:你迭代的是規格,不是程式。SDD/PRD→SDD、vibe coding 的 spec 優化流程為該課程教材引據;「spec 才是原始碼、debug 的是 spec、spec 是可驗證性的控制面」與我 X-Driven 紀律之連結為作者原創。",
    "summary_en": "My unifying view: when 80% of code is agent-generated, hand-editing that code is nearly pointless — the next regeneration overwrites your patch. The stable, reproducible, verifiable control surface is not the code, it's the spec. So Spec-Driven Development (SDD) isn't the old ritual of 'write docs before code' — it's treating the spec as the deterministic contract between human intent and probabilistic generation: a PRD states what/why, an SDD states how, and acceptance criteria must be written so a machine can judge pass/fail. This mirrors my standing X-Driven discipline: a verifiable spec/test comes first, then generation fills it in — generation is sampling, the spec is the ruler you measure against. A key operational flip: when the system breaks, you don't hand-patch the generated code (that's the symptom), you fix the spec and regenerate (the root) — because the spec is the single source of truth, and hand-editing code makes spec and code drift so the next regen fights you. This is why the SDD assignment is about optimizing the spec from v1.0 to v2.0: you iterate the specification, not the program. The PRD→SDD / spec-optimization flow is cited from the course material; the 'spec is the real source code / you debug the spec / spec is the control surface for verifiability' thesis and its link to my X-Driven discipline are the author's.",
    "tag": "代理工程"
  },
  {
    "id": "178",
    "slug": "three-agent-loops-react-reflect-multi",
    "title": "三種 agent 迴圈：ReAct、Reflection、Multi-Agent——真正的工程單位是『迴圈』不是『模型』",
    "title_en": "Three Agent Loops: ReAct, Reflection, Multi-Agent — the Unit of Engineering Is the Loop, Not the Model",
    "summary": "我的統整觀點:很多人以為「把 agent 做強」等於「換更強的模型」,其實真正的工程單位是迴圈(loop)——你怎麼讓它 think→act→observe 地轉。三種基本迴圈形狀,各解一種失效:①ReAct(Reason+Act)讓模型「邊想邊用工具、看到結果再想下一步」,解的是「閉門空想→幻覺」;②Reflection 讓模型「做完先自我批評、再修一版」,解的是「一次就交、錯了也不知」;③Multi-Agent 把一個大迴圈拆成分工的小迴圈(Planner/Tool/Critic),解的是「一個腦又要規劃又要執行又要審、全攪在一起」。但迴圈越自主,不可預測性越高——所以每種迴圈都要配一個「出口判準」(什麼時候停、怎麼知道對),否則就是空轉燒 token。這正是我四大工程思維裡的 Loop Engineering:內迴圈(任務內自我修正,如 ReAct/Reflection)+外迴圈(跨 session 把教訓沉澱成 SOP)。關鍵不是迴圈多炫,是每個迴圈都有可驗證的收斂條件。ReAct/Reflection/Multi-Agent 的定義與課程對 Agentic Engineering 的框架為該課程教材引據;「迴圈是工程單位、每個迴圈都要有可驗證出口、對應我 Loop Engineering 內外迴圈」之連結為作者原創。",
    "summary_en": "My unifying view: many think 'making an agent stronger' means 'swapping in a stronger model'; the real unit of engineering is the loop — how you make it turn think→act→observe. Three basic loop shapes, each fixing one failure: (1) ReAct (Reason+Act) lets the model 'think, use a tool, see the result, then think the next step' — fixing 'armchair reasoning → hallucination'; (2) Reflection makes the model 'self-critique then revise' — fixing 'one-shot delivery, wrong and unaware'; (3) Multi-Agent splits one big loop into specialized small loops (Planner/Tool/Critic) — fixing 'one brain planning + executing + reviewing all tangled together'. But the more autonomous the loop, the more unpredictable — so every loop needs an exit criterion (when to stop, how to know it's right), else it spins and burns tokens. This is Loop Engineering in my four engineering mindsets: an inner loop (in-task self-correction, e.g. ReAct/Reflection) + an outer loop (distilling lessons into SOPs across sessions). The point isn't how fancy the loop is, it's that every loop has a verifiable convergence condition. The ReAct/Reflection/Multi-Agent definitions and the course's Agentic-Engineering framing are cited from the course material; the 'loop is the unit of engineering / every loop needs a verifiable exit / maps to my inner-and-outer Loop Engineering' thesis is the author's.",
    "tag": "代理工程"
  },
  {
    "id": "179",
    "slug": "markdown-is-the-agents-native-tongue",
    "title": "Markdown 是 agent 的母語——結構化的脈絡,就是你寫給它的『程式』",
    "title_en": "Markdown Is the Agent's Native Tongue — Structured Context Is the 'Program' You Write for It",
    "summary": "我的統整觀點:很多人把 prompt 當成「對話」,其實對 agent 來說,一份結構良好的 Markdown 文件才是它最吃得準的『介面語言』。為什麼是 Markdown?因為它同時滿足兩端:人讀得懂(標題/清單/表格的層次是人類視覺語言)、模型也解析得準(明確的區塊邊界讓它知道什麼是指令、什麼是資料、什麼是範例)——它是人與模型之間少數『雙方都不吃虧』的格式。這把一件事講白了:Context Engineering(脈絡工程)的實體載體,往往就是你寫的那幾份結構化 Markdown(角色設定、任務規格、常備慣例、知識索引)。它們不是說明文件,是你寫給 agent 的『程式』:標題是函式、清單是步驟、表格是查找表、區塊邊界是型別。於是「agent 表現好不好」很大一部分=「你的 Markdown 脈絡寫得好不好」:含糊的標題、攪在一起的指令與資料、沒有邊界的大段文字,模型就只能猜。這也連到我一貫主張:脈絡要分層(穩定的慣例 vs 當下的任務)、要能被重讀(記憶=把對的東西放回視窗),而非塞爆。Markdown 作為 AI 溝通語言、及課程對軟體品質(可維護/效能/安全)的重視為該課程教材引據;「Markdown 是雙方都不吃虧的介面、結構化脈絡=寫給 agent 的程式、agent 表現≈脈絡品質」與我 Context Engineering 主張之連結為作者原創。",
    "summary_en": "My unifying view: many treat a prompt as 'conversation'; to an agent, a well-structured Markdown document is the interface language it parses most reliably. Why Markdown? It satisfies both ends: humans read it (headings/lists/tables are our visual language) and models parse it precisely (clear block boundaries tell it what's instruction, what's data, what's example) — one of the few formats where neither side loses. This makes something plain: the physical carrier of Context Engineering is often the few structured Markdown files you write (role, task spec, standing conventions, knowledge index). They aren't documentation — they're the 'program' you write for the agent: headings are functions, lists are steps, tables are lookup tables, block boundaries are types. So 'how well the agent performs' is largely 'how well your Markdown context is written': vague headings, instruction tangled with data, boundaryless walls of text — and the model can only guess. This links to my standing view: layer the context (stable conventions vs the current task), make it re-readable (memory = putting the right thing back in the window), don't just stuff it. Markdown-as-AI-language and the course's emphasis on software quality are cited from the course material; the 'Markdown is a no-loss interface / structured context is the program you write for the agent / performance ≈ context quality' thesis and its link to my Context Engineering view are the author's.",
    "tag": "代理工程"
  },
  {
    "id": "180",
    "slug": "token-cost-is-six-layers-of-trades",
    "title": "省 token 不是『叫模型講短一點』——成本來自 6 層，每個省錢機制都在拿東西換",
    "title_en": "Cutting Token Cost Isn't 'Tell the Model to Be Brief' — Cost Lives in 6 Layers, and Every Saving Trades Something Away",
    "summary": "我的統整觀點:很多人以為「省 token＝叫模型講精簡」或「開個 cache 就解決」。其實 LLM 成本來自 6 個不同層次(L0 訓練資料→L1 訓練算力→L2 推論算力→L3 API 定價→L4 應用層→L5 產品定價),工程師 90% 的優化空間在 L4(生成/脈絡/架構),但每一層的 trade-off 邏輯完全不同。核心心法:天下沒有免費的 cache——每個省錢機制都在拿某樣東西換。省延遲換折扣(Batch −50%/Priority +150%)、換記憶穩定省讀取(prompt cache read −90%,但寫入要 1.25–2×、且要算 break-even、改動 system prompt/tool schema 會整個失效)、接受較弱模型換低價(同家族 5–51× 價差)。而且標價≠有效成本:換 tokenizer 同樣文字可能多 35% token,每 token 單價沒漲但實付漲了。這直接呼應我一貫的 model-ladder SOP(本地為主、依複雜度換檔、便宜墊底)與誠實紀律(別被「省 90%」字面騙,要算 break-even、驗 effective cost)。還有一條治理交叉:self-hosting(Ollama/vLLM)讓你自付 L1–L3 算力,但 IP 留本機——成本決策與資料主權是同一張表。Cost Stack 6 層 12 機制、L3 七大契約軸、cache/tokenizer 數字為該課程教材引據;「每個省錢機制都是 trade、標價≠有效成本、對應我 model-ladder 與 IP 本機原則」之組織為作者原創。",
    "summary_en": "My unifying view: many think 'saving tokens = tell the model to be concise' or 'just turn on a cache.' In fact LLM cost lives in 6 distinct layers (L0 training data → L1 training compute → L2 inference compute → L3 API pricing → L4 application → L5 product pricing); 90% of an engineer's optimization room is at L4 (generation/context/architecture), but each layer's trade-off logic differs completely. The core idea: there's no free cache — every saving trades something away. Trade latency for a discount (Batch −50% / Priority +150%); trade prefix stability for cheap reads (prompt cache read −90%, but writes cost 1.25–2×, you must compute break-even, and changing the system prompt/tool schema invalidates it all); accept a weaker model for a lower price (5–51× in-family gap). And the sticker price ≠ the effective cost: a new tokenizer can turn the same text into 35% more tokens — per-token price unchanged, but you pay more. This mirrors my standing model-ladder SOP (local-first, shift tier by complexity, cheap at the floor) and honesty discipline (don't be fooled by '−90%' at face value — compute break-even, verify effective cost). One governance crossover: self-hosting (Ollama/vLLM) makes you pay L1–L3 compute yourself but keeps IP on-box — cost decisions and data sovereignty are the same table. The 6-layer/12-mechanism Cost Stack, the L3 seven-axis contracts, and the cache/tokenizer figures are cited from the course material; the 'every saving is a trade / sticker ≠ effective / maps to my model-ladder and IP-on-box principles' framing is the author's.",
    "tag": "代理工程"
  },
  {
    "id": "181",
    "slug": "multi-agent-generation-verification-gap",
    "title": "「一堆 AI agent 造出一款遊戲」爆紅之後——多 agent 真正的瓶頸不是生成，是誰來查對",
    "title_en": "After 'A Swarm of AI Agents Built a Game' Went Viral — The Real Bottleneck of Multi-Agent Systems Isn't Generation, It's Who Verifies",
    "summary": "我的統整觀點:當「用一大群 AI agent 造出一整款瀏覽器遊戲」這種案例爆紅,多數人驚嘆的是「生成」——這麼多 agent、這麼快、產出這麼多。但我認為真正沒被解決的瓶頸在另一端:這些平行 agent 的集體產出,誰來查對？多 agent 軟體工程的文獻其實一路都在繞這題——ChatDev 用角色對話造軟體、MetaGPT 把人類 SOP 編進流程來壓制串聯錯誤、Du 等人的 multiagent debate 讓 agent 互相辯論以提升事實性,本質都是「讓 agent 彼此查」;而 InstantMesh／TripoSR 這類 image→3D 讓素材生成幾乎零成本,更把瓶頸從「產得出來嗎」推向「產出的對不對、能信嗎」。這正對上我一貫的主場:生成會被商品化,護城河在驗證層——把任務拆成決定性的驗證閘門(卡91)、用 faithfulness 而非塞料確保接地(卡88)、並把多 agent 集體產出當成一條新的信任邊界來守(卡102)。加碼一個元教訓:這案子連「到底幾個 agent」本身,英文媒體寫 400、開發者受訪說 200——關於 agent 的故事都需要查證,何況 agent 的產出。案例事實(遊戲型態、爆紅、agent 數量分歧)與 5 篇論文之主張為引據;「生成已商品化、瓶頸在驗證層、對應我 verification-gate／faithfulness／trust-boundary 三卡」之組織與論點為作者原創。",
    "summary_en": "My unifying view: when a case like 'a swarm of AI agents built an entire browser game' goes viral, most people marvel at generation — so many agents, so fast, so much output. But I argue the unsolved bottleneck is at the other end: who verifies the collective output of these parallel agents? The multi-agent software-engineering literature has circled this all along — ChatDev builds software via role-playing agents, MetaGPT encodes human SOPs into the pipeline to suppress cascading errors, and Du et al.'s multiagent debate has agents argue to improve factuality; at root all are 'let agents check each other.' Meanwhile image→3D models like InstantMesh/TripoSR make asset generation nearly free, pushing the bottleneck from 'can we produce it' to 'is the output correct and trustworthy.' This maps onto my standing thesis: generation gets commoditized; the moat is the verification layer — decompose tasks into deterministic verification gates (card 91), ground with faithfulness rather than stuffing (card 88), and treat multi-agent collective output as a new trust boundary to defend (card 102). A bonus meta-lesson: even the agent count was reported as 400 in English press but 200 in the developer's own interview — stories about agents need verifying, let alone the agents' output. The case facts (game type, virality, agent-count discrepancy) and the five papers' claims are cited; the 'generation is commoditized, the bottleneck is verification, mapping to my verification-gate / faithfulness / trust-boundary cards' framing and argument are the author's.",
    "tag": "代理工程"
  }
];
