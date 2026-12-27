// AIMA Ch22 (jsurrea 編號) — Deep Learning / 深度學習 · 中文介面對照表
// 內容＝4th-ed Ch21 Deep Learning。runtime overlay，供 ../i18n.js 使用（<15 字 exact、≥15 字 substring）。
// 僅翻 UI 字串（nav/標題/按鈕/標籤/說明），不動 KaTeX / 數學符號 / 公式 / SVG path /
// 閘門下標變數(f_t/i_t/o_t/g_t/c_t/h_t/x_t/z1…只翻敘述前綴)。原始互動為 jsurrea/aima-visualizations (MIT)。
window.AIMA_I18N = {
  // 章 / 導覽
  "Deep Learning": "深度學習",
  "Back to all chapters": "回所有章節",
  "← Back to All Chapters": "← 回所有章節",
  "Neural network playground, backpropagation, CNNs, LSTMs, and more — step-by-step visualizations of Chapter 22.": "神經網路遊樂場、反向傳播、CNN、LSTM 等——第 21 章的逐步視覺化。",

  // 八段 §標題
  "§22.1 Simple Feedforward Networks": "§21.1 簡單前饋網路",
  "§22.2 Computation Graphs & Backpropagation": "§21.2 計算圖與反向傳播",
  "§22.3 Convolutional Networks": "§21.3 卷積網路",
  "§22.4 Learning Algorithms": "§21.4 學習演算法",
  "§22.5 Generalization & Activation Functions": "§21.5 泛化與激活函數",
  "§22.6 Recurrent Neural Networks": "§21.6 循環神經網路",
  "§22.6.2 Long Short-Term Memory (LSTM)": "§21.6.2 長短期記憶（LSTM）",
  "§22.7 Unsupervised & Transfer Learning — Autoencoders": "§21.7 非監督與遷移學習 — 自編碼器",
  "§22.8 Applications": "§21.8 應用",

  // 面板標題
  "Forward Pass Visualization": "前向傳播視覺化",
  "Activation Function Visualization": "激活函數視覺化",
  "Backpropagation Visualization": "反向傳播視覺化",
  "1D Convolution Visualization": "一維卷積視覺化",
  "Training Visualization": "訓練視覺化",
  "RNN Visualization": "循環神經網路視覺化",
  "LSTM Visualization": "LSTM 視覺化",
  "Autoencoder Visualization": "自編碼器視覺化",

  // 圖 aria / 區塊
  "Neural network diagram": "神經網路圖",
  "Backpropagation network diagram": "反向傳播網路圖",
  "Neural network playground": "神經網路遊樂場",
  "RNN unrolled through time": "循環網路沿時間展開",
  "RNN unrolled": "循環網路展開",
  "Cell and hidden state over time": "細胞狀態與隱狀態隨時間",
  "LSTM gates": "LSTM 閘門",
  "Loss curve": "損失曲線",
  "Forward pass state": "前向傳播狀態",
  "Backprop state": "反向傳播狀態",
  "Convolution state": "卷積狀態",
  "Training state": "訓練狀態",
  "Training State": "訓練狀態",
  "RNN state": "循環網路狀態",
  "Autoencoder state": "自編碼器狀態",
  "Current State": "目前狀態",
  "Current state": "目前狀態",

  // 長說明（≥15 字也可 substring）
  "Backpropagation uses the chain rule to compute gradients layer by layer from output back to input. Observe delta and gradient values at each layer.": "反向傳播用鏈鎖法則，從輸出往回到輸入、逐層計算梯度。觀察每一層的 delta 與梯度值。",
  "CNNs (§22.3) extract hierarchical spatial features via convolution + pooling, enabling recognition of objects in images.": "CNN（§21.3）透過卷積＋池化抽取階層式空間特徵，讓影像中的物件得以辨識。",
  "Gradient descent updates weights to minimize loss over a training set. Watch the loss curve decrease as the network trains on XOR data across epochs.": "梯度下降更新權重以最小化訓練集上的損失。看網路在 XOR 資料上跨 epoch 訓練時損失曲線下降。",
  "Recurrent networks and transformers model conditional word probabilities P(wt | w1…wt-1) for text generation and speech recognition.": "循環網路與 transformer 建模條件詞機率 P(wt | w1…wt-1)，用於文字生成與語音辨識。",

  // 標籤
  "Activation": "激活",
  "Input": "輸入",
  "Input layer": "輸入層",
  "Hidden": "隱藏",
  "Output": "輸出",
  "Layer:": "層：",
  "Epoch": "輪 Epoch",
  "Loss": "損失",
  "Gradients:": "梯度：",
  "delta:": "delta：",
  "Kernel": "卷積核",
  "Patch": "區塊",
  "Dot product": "內積",
  "Dataset: XOR (4 samples)": "資料集：XOR（4 筆樣本）",
  "No data": "無資料",
  "Position": "位置",
  "Phase:": "階段：",
  "Speed": "速度",
  "Animation speed": "動畫速度",
  "Image Classification": "影像分類",
  "Language Models": "語言模型",
  "Sequence-to-Sequence": "序列到序列",
  "Encode": "編碼",
  "Decode": "解碼",
  "Feed input to network": "把輸入餵進網路",
  "Units:": "單元數：",

  // LSTM 閘門（下標符號保留，只翻敘述）
  "Forget gate f_t": "遺忘閘 f_t",
  "Input gate i_t": "輸入閘 i_t",
  "Output gate o_t": "輸出閘 o_t",
  "Cell input g_t": "細胞輸入 g_t",
  "Cell state c_t": "細胞狀態 c_t",
  "Hidden state h_t": "隱狀態 h_t",
  "Input x_t": "輸入 x_t",
  "Output y_t": "輸出 y_t",
  "h_t (new)": "h_t（新）",

  // 播放 / 控制
  "Play": "播放",
  "Pause": "暫停",
  "Play animation": "播放動畫",
  "Pause animation": "暫停動畫",
  "Reset": "重設",
  "Step": "單步",
  "Step forward": "下一步",
  "Step backward": "上一步",
  "Step →": "單步 →",
  "← Step": "← 上一步",
  "← backprop": "← 反向傳播",
  "After": "之後",
  "▶ Play": "▶ 播放",
  "⏸ Pause": "⏸ 暫停",
  "↺ Reset": "↺ 重設"
};
