// AIMA Ch27 (jsurrea 編號) — Computer Vision / Perception · 中文介面對照表
// 內容＝3rd-ed Ch24 Perception / 4th-ed Ch27 Computer Vision。runtime overlay，供 ../i18n.js 使用（<15 字 exact、≥15 字 substring）。
// 翻 UI chrome（nav/§標題/面板名/說明句）；§27→§24 映射對齊本站（3rd-ed Ch24）。
// 不動 KaTeX / 數學符號 / SVG path。原始互動 jsurrea/aima-visualizations (MIT)。
window.AIMA_I18N = {
  // 章 / 導覽
  "Computer Vision": "電腦視覺",
  "Computer Vision Overview": "電腦視覺總覽",
  "Perception": "感知",
  "Back to all chapters": "回所有章節",
  "← All Chapters": "← 回所有章節",
  "Chapter introduction": "本章簡介",
  "Chapter sections": "章節",
  "Loading…": "載入中…",

  // 分頁 / 面板標題
  "Introduction": "簡介",
  "Image Formation": "影像成形",
  "Image Features": "影像特徵",
  "Feature Detection": "特徵偵測",
  "Classification": "影像分類",
  "Object Detection": "物體偵測",
  "3D World": "三維世界",
  "3D World Understanding": "三維世界理解",
  "Applications": "應用",
  "CV Applications": "電腦視覺應用",
  "Deep Learning for Vision": "視覺的深度學習",
  "Perspective Projection & Lambert Shading": "透視投影與朗伯著色",
  "Canny-Style Edge Detection Pipeline": "Canny 式邊緣偵測管線",
  "CNN Feature Map Visualization": "CNN 特徵圖視覺化",
  "Non-Maximum Suppression (NMS)": "非極大值抑制（NMS）",
  "Stereo Vision & Depth from Disparity": "立體視覺與視差求深度",
  "Block-Matching Optical Flow (SSD)": "區塊匹配光流（SSD）",
  "Computer Vision Applications Gallery": "電腦視覺應用展示",

  // §標題（§27→§24 映射，對齊 3rd-ed Ch24）
  "§27.2 Image Formation": "§24.2 影像成形",
  "§27.3 Simple Image Features": "§24.3 簡單影像特徵",
  "§27.4 Classifying Images": "§24.4 影像分類",
  "§27.5 Detecting Objects": "§24.5 物體偵測",
  "§27.6 The 3D World": "§24.6 三維世界",
  "§27.7 Using Computer Vision": "§24.7 電腦視覺的應用",

  // 說明句（≥15 字 substring；§27→§24 一併改）
  "Pinhole camera projection, edge detection, optical flow, CNNs, object detection, and 3D vision — a complete interactive tour of §27.1–§27.7.": "針孔相機投影、邊緣偵測、光流、CNN、物體偵測與三維視覺——§24.1–§24.7 的完整互動導覽。",
  "Pinhole camera model, perspective projection, and Lambertian shading model the physical process of image capture (§27.2).": "針孔相機模型、透視投影與朗伯著色，建模影像擷取的物理過程（§24.2）。",
  "Edge detection via Gaussian smoothing + Sobel gradients + NMS, the foundation of classical CV (§27.3).": "以高斯平滑＋Sobel 梯度＋NMS 做邊緣偵測，是古典電腦視覺的基礎（§24.3）。",
  "Convolutional neural networks learn hierarchical features — from edges to objects — enabling image classification (§27.4).": "卷積神經網路學階層式特徵——從邊緣到物體——支撐影像分類（§24.4）。",
  "Bounding box regression + Non-Maximum Suppression locate and classify multiple objects in a single image (§27.5).": "邊界框回歸＋非極大值抑制，在單張影像中定位並分類多個物體（§24.5）。",
  "Stereo disparity and optical flow recover depth and motion from 2D image sequences (§27.6).": "立體視差與光流從 2D 影像序列還原深度與運動（§24.6）。",
  "Action recognition, image captioning, medical imaging, autonomous driving — vision powers modern AI applications (§27.7).": "動作辨識、影像描述、醫學影像、自動駕駛——視覺驅動現代 AI 應用（§24.7）。",
  "Six interactive cards demonstrating key CV application domains covered in §27.7.": "六張互動卡展示 §24.7 涵蓋的關鍵電腦視覺應用領域。",
  "Convolutional Neural Networks apply learned filters (kernels) to produce feature maps that highlight spatial patterns like edges and corners.": "卷積神經網路套用學到的濾波器（核）產生特徵圖，凸顯邊緣、角點等空間樣式。",
  "Depth can be recovered from two cameras (stereopsis) or two frames over time (optical flow). Both rely on finding corresponding image points.": "深度可由兩台相機（立體視覺）或時間上兩幀（光流）還原；兩者都靠找對應影像點。",
  "Modern CV applications span action recognition, captioning, 3D reconstruction, style transfer, autonomous driving, and medical imaging.": "現代電腦視覺應用橫跨動作辨識、影像描述、三維重建、風格轉換、自動駕駛與醫學影像。",
  "A 16×16 synthetic step-edge image processed through the full edge detection pipeline. Adjust σ and threshold and navigate the 5 pipeline stages.": "一張 16×16 的合成階梯邊緣影像，跑完整邊緣偵測管線。調 σ 與門檻、瀏覽 5 個管線階段。",
  "8 candidate boxes with confidence scores. Step through: all boxes → sorted by score → after NMS filtering. Adjust IoU threshold to see the effect.": "8 個帶信心分數的候選框。逐步看：全部框 → 依分數排序 → NMS 過濾後。調 IoU 門檻看效果。",
  "Rotate the cube to see perspective foreshortening. Adjust focal length and light angle to explore image formation parameters.": "旋轉立方體看透視縮短。調焦距與光源角度，探索影像成形的參數。",
};
