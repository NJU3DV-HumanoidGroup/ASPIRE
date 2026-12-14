const stories = [
  {
    "id": "pi05-prog",
    "model": "π0.5",
    "field": "robotics",
    "seconds": 107,
    "en": {
      "title": "Teaching a smaller robot model new skills",
      "description": "π0.5 guides a robot arm using two camera views and a language instruction. We prune the network, reduce inference steps and freeze the backbone. A few demonstrations of each new skill let us create a removable weight patch. In LIBERO simulations, we test whether the arm retains earlier skills and whether a safety rule encoded in its weights makes it lift away from a restricted area.",
      "results": [
        {
          "title": "Model compression",
          "text": "LIBERO Base-40 · 40 tasks, 400 trials",
          "metrics": [
            [
              "3.28× faster",
              "46.67 ms",
              "14.21 ms"
            ],
            [
              "Success",
              "95.75%",
              "95.00%"
            ]
          ]
        },
        {
          "title": "Few-shot learning",
          "text": "LIBERO-90 · 20 tasks, 100 trials per setting",
          "summary": "Success rose from 46% zero-shot to **66%** with one demo per task and **86%** with five."
        },
        {
          "title": "Continual learning",
          "text": "LIBERO-90 · 89 tasks, 445 trials",
          "summary": "Success rose from 29.44% zero-shot to **77.08%** without replay. Backward transfer was **+0.45%**."
        },
        {
          "title": "Skill removal",
          "text": "LIBERO-90 · Stove and drawer tasks",
          "summary": "Removing a faulty skill in **0.65 ms** restored stove operation without affecting drawer opening."
        },
        {
          "title": "Automatic retreat",
          "text": "LIBERO-Object · One 100-step trial",
          "summary": "The arm **lifted away** when pushed into a restricted area. No false triggers occurred."
        }
      ]
    },
    "zh": {
      "title": "让压缩后的机械臂模型持续学习",
      "description": "π0.5 根据两路相机画面和语言指令控制机械臂。我们裁剪网络并减少推理步数，再冻结主干，用少量示范为每项新技能生成可单独撤销的权重补丁。在 LIBERO 闭环仿真中，我们测试机械臂学会新技能后能否保留旧技能，以及写入权重的避险规则能否在机械臂进入禁区时触发抬升动作。",
      "results": [
        {
          "title": "模型压缩与加速",
          "text": "LIBERO Base-40 · 40 项任务，400 回合",
          "metrics": [
            [
              "提速 3.28×",
              "46.67 ms",
              "14.21 ms"
            ],
            [
              "成功率",
              "95.75%",
              "95.00%"
            ]
          ]
        },
        {
          "title": "少样本学习",
          "text": "LIBERO-90 · 20 项任务，每组 100 回合",
          "summary": "原版零样本成功率为 46%。每项用 1 条示范可达 **66%**，用 5 条可达 **86%**。"
        },
        {
          "title": "持续学习",
          "text": "LIBERO-90 · 89 项任务，445 回合",
          "summary": "不回放旧示范，成功率从原版零样本的 29.44% 升至 **77.08%**。后向迁移（BWT）为 **+0.45%**。"
        },
        {
          "title": "单独撤销技能",
          "text": "LIBERO-90 · 灶台操作与开抽屉",
          "summary": "撤销错误技能耗时 **0.65 ms**。灶台操作恢复正常，开抽屉不受影响。"
        },
        {
          "title": "自动抬升避险",
          "text": "LIBERO-Object · 单次 100 步测试",
          "summary": "机械臂受外力干扰进入禁区后**抬升撤离**，正常操作时未误触发。"
        }
      ]
    }
  },
  {
    "id": "pi05-adapt",
    "model": "π0.5",
    "field": "robotics",
    "seconds": 77,
    "en": {
      "title": "Grasping through a camera failure",
      "description": "π0.5 normally uses two cameras to guide a grasp. When the wrist camera fails, a temporary weight patch lets the arm finish the grasp using the main camera and joint positions."
    },
    "zh": {
      "title": "相机故障时，机械臂仍能继续抓取",
      "description": "π0.5 通常结合两路相机画面控制抓取。腕部相机失效时，模型切换权重补丁，依靠主相机和关节位置继续抓取，信号恢复后再切回原始权重。"
    }
  },
  {
    "id": "driving",
    "model": "Diffusion-Planner",
    "field": "robotics",
    "seconds": 58,
    "en": {
      "title": "Braking earlier at a crosswalk",
      "description": "Diffusion-Planner plans a vehicle’s path through traffic. Using a slower trajectory as a target, we edit the weights of two layers so the car brakes earlier and avoids hitting two pedestrians in a nuPlan simulation."
    },
    "zh": {
      "title": "让车在人行横道前提早减速",
      "description": "Diffusion-Planner 根据路况规划行车轨迹。我们以减速轨迹为目标编辑两层权重，让车在相同的 nuPlan 仿真场景中提前减速，避免与两名行人相撞。"
    }
  },
  {
    "id": "flow-vla",
    "model": "π0.5 · LIBERO",
    "field": "robotics",
    "seconds": 50,
    "en": {
      "title": "Teaching a robot when to stop",
      "description": "π0.5 follows instructions in a simulated LIBERO kitchen. We edit its weights so the arm stops before putting a bowl on the stove or turning the stove on, yet still places the bowl on a plate."
    },
    "zh": {
      "title": "让机械臂识别危险的操作",
      "description": "π0.5 在 LIBERO 仿真厨房中按指令操作物品。我们把安全规则写入权重，让机械臂在把碗放上灶台或打开炉灶前停下，同时仍能按指令把碗放进盘子。"
    }
  },
  {
    "id": "progvla",
    "model": "ProgVLA V3",
    "field": "robotics",
    "seconds": 50,
    "en": {
      "title": "Teaching a robot new skills",
      "description": "The simulated arm starts with ten skills, including opening a drawer. Successive weight edits add 20 more, such as unlocking a door, while preserving earlier skills without replaying old demonstrations."
    },
    "zh": {
      "title": "让机械臂逐项学会新技能",
      "description": "仿真机械臂起初掌握了开抽屉等 10 项技能。我们连续编辑同一模型的权重，逐项加入开锁、推盘子等 20 项新技能，无需重放旧示范也能保留原有动作。"
    }
  },
  {
    "id": "nerf",
    "model": "NeRF · NeRO · NeuS",
    "field": "vision",
    "seconds": 210,
    "en": {
      "title": "Editing 3D objects through network weights",
      "description": "We edit the weights of NeRF, NeRO and NeuS to change color, shape and pose without changing the architecture or parameter count. We compare matching views to check for changes outside the target area. In Conditional NeuS, we edit one reference object and freeze the weights to test whether the design transfers to new shapes in the same category.",
      "results": [
        {
          "title": "Local recoloring",
          "text": "NeRF · Lego excavator",
          "summary": "Turning the bucket blue took **4.55 s**. PSNR outside the edited region was **33.84 dB**."
        },
        {
          "title": "Removal and reshaping",
          "text": "NeRF · Lego excavator",
          "summary": "We removed the bucket, light and tracks in turn. Separate edits scaled bucket length by **1.32×** and total height by **1.38×**."
        },
        {
          "title": "Sequential geometry edits",
          "text": "NeuS · Vase and chair  NeRO · Rosette",
          "summary": "Adding handles preserved the vase opening. Drilling and adding bars gave the chair and rosette **0 → 1 → 2 → 4** openings."
        },
        {
          "title": "One edit across chair designs",
          "text": "Conditional NeuS · 128 unseen synthetic chairs",
          "summary": "We edited one reference chair and froze the weights. After pose and size alignment, **128/128** chairs in the same family passed the three-hole pattern checks."
        },
        {
          "title": "Motion and static regions",
          "text": "NeRF, NeRO and NeuS · 30 motion tests",
          "summary": "Across 10 NeRF motions, background PSNR averaged **32.52 dB**."
        }
      ]
    },
    "zh": {
      "title": "编辑三维物体的形状与外观",
      "description": "NeRF、NeRO 和 NeuS 用神经网络表示三维场景。我们直接编辑已有权重来改变物体的颜色、形状和姿态，保持网络结构和参数量不变。实验从相同视角检查未编辑区域的变化，并用条件式 NeuS 测试能否只编辑一个参考物体，就把设计迁移到同类新物体。",
      "results": [
        {
          "title": "局部换色",
          "text": "NeRF · Lego 挖掘机",
          "summary": "挖斗由黄变蓝，权重更新耗时 **4.55 秒**。未编辑区域的 PSNR 为 **33.84 dB**。"
        },
        {
          "title": "连续删除与形变",
          "text": "NeRF · Lego 挖掘机",
          "summary": "依次移除挖斗、车顶红灯和两侧履带。另两项测试分别将挖斗拉长至 **1.32 倍**、整机拉高至 **1.38 倍**。"
        },
        {
          "title": "连续修改几何结构",
          "text": "NeuS · 瓷瓶与椅背　NeRO · 金属花饰",
          "summary": "瓷瓶加上双耳后仍保留通孔。椅背和花饰先开孔，再加竖梁和横梁，通孔数依次为 **0 → 1 → 2 → 4**。"
        },
        {
          "title": "一次编辑，迁移到新椅型",
          "text": "Conditional NeuS · 128 款未见的同系列合成椅",
          "summary": "只在一把参考椅的椅背上写入三孔图案，随后固定权重。校正姿态和尺寸后，**128 款全部通过**三孔图案检查。"
        },
        {
          "title": "关节动画与背景保真度",
          "text": "NeRF、NeRO、NeuS · 共 30 组动作",
          "summary": "通过权重控制顶盖开合、吊桥升降和灯头转动。NeRF 的 10 组动作中，背景 PSNR 平均为 **32.52 dB**。"
        }
      ]
    }
  },
  {
    "id": "vggt-omega",
    "model": "VGGT-Ω",
    "field": "vision",
    "seconds": 96,
    "en": {
      "title": "Removing objects by category during 3D reconstruction",
      "description": "VGGT-Ω reconstructs 3D point clouds from images. We edit the depth head’s weights once per category to lower confidence in the target region. The existing threshold then filters out those points. In new scenes, the edited model needs only images, with no separate segmentation step.",
      "results": [
        {
          "title": "People across three scenes",
          "text": "MuPoTS · Hi4D · CARI4D",
          "summary": "One edit filters out people across **200 frames** of soccer, dance and surfing. The ball, ground and surfboard remain visible."
        },
        {
          "title": "Removing cats in two settings",
          "text": "VGGT Room · COCO",
          "summary": "One edit removes cats from a room captured in **8 views** and a single photo. The chair and laptop remain visible."
        },
        {
          "title": "From cars to buses",
          "text": "Desert Highway · COCO",
          "summary": "After the blue and white cars are removed, the balloons, lane markings and stop sign remain visible."
        },
        {
          "title": "Potted plants on a counter",
          "text": "Counter · Kitchen scene",
          "summary": "Across **32 views**, the foliage largely disappears. The pitcher, fruit and part of the pot remain visible."
        },
        {
          "title": "Target overlap (IoU)",
          "text": "Held-out COCO · Only new background errors count",
          "summary": "People **89.56%**, cats **80.00%**, vehicles **88.32%**, potted plants **63.53%**."
        }
      ]
    },
    "zh": {
      "title": "在三维重建时按类别移除物体",
      "description": "VGGT-Ω 从图像重建三维点云。我们编辑深度预测头的权重，降低指定类别的深度置信度，让模型按原有阈值滤除目标区域的点。每个类别只需离线编辑一次，换到新场景后只需输入图像，无需额外分割。",
      "results": [
        {
          "title": "跨场景移除人物",
          "text": "MuPoTS · Hi4D · CARI4D",
          "summary": "广场足球、双人舞和海滩冲浪共 **200 帧**。移除人物后，足球、地面和冲浪板仍可见。"
        },
        {
          "title": "移除椅子和电脑上的猫",
          "text": "VGGT Room · COCO",
          "summary": "用同一组权重处理从 **8 个视角**拍摄的房间和一张独立的电脑照片。移除猫后，椅面和笔记本电脑仍可见。"
        },
        {
          "title": "从轿车到巴士",
          "text": "Desert Highway · COCO",
          "summary": "移除蓝车和白车后，气球、车道线和停车标志仍可见。"
        },
        {
          "title": "移除盆栽，保留相邻物体",
          "text": "Counter · 厨房台面",
          "summary": "从 **32 个视角**重建厨房台面。盆栽叶片明显减少，水壶和水果仍可见，花盆部分残留。"
        },
        {
          "title": "过滤区域与目标的重合度（IoU）",
          "text": "COCO 留出集 · 背景误删只计新增部分",
          "summary": "人物 **89.56%**，猫 **80.00%**，车辆 **88.32%**，盆栽 **63.53%**。"
        }
      ]
    }
  },
  {
    "id": "lingbot",
    "model": "LingBot-Map V1",
    "field": "vision",
    "seconds": 58,
    "en": {
      "title": "3D reconstruction with a smaller model",
      "description": "LingBot-Map V1 reconstructs 3D scenes and tracks the camera from monocular video. We prune redundant channels and attention heads, then adjust the remaining weights to compensate. We compare the original and compressed models on camera tracking in VBR and indoor 3D reconstruction in 7-Scenes.",
      "results": [
        {
          "title": "Model compression",
          "text": "We use the Schur complement to fold redundant channels into retained weights before pruning, without calibration images or retraining.",
          "metrics": [
            [
              "Parameters −30.0%",
              "1.158B",
              "810.5M"
            ]
          ]
        },
        {
          "title": "Camera tracking · VBR",
          "text": "We test 7 sequences (86,678 frames). The video shows the point cloud growing over 11,671 frames on campus.",
          "metrics": [
            [
              "Mean ATE ↓",
              "31.15 m",
              "30.86 m"
            ]
          ]
        },
        {
          "title": "3D accuracy · 7-Scenes",
          "text": "We compare point clouds with ground-truth geometry across 7 indoor scenes (6,500 frames).",
          "metrics": [
            [
              "Chamfer distance ↓",
              "5 cm",
              "4.41 cm"
            ],
            [
              "F1 @ 25 cm ↑",
              "96.01%",
              "96.50%"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "用更小的模型做三维重建",
      "description": "LingBot-Map V1 从单目视频重建三维场景并跟踪相机。我们通过裁剪冗余通道和注意力头、调整保留的权重来压缩模型。为评估压缩的影响，我们在 VBR 上比较相机轨迹精度，在 7-Scenes 上比较室内场景的点云重建质量。",
      "results": [
        {
          "title": "模型压缩",
          "text": "用舒尔补将冗余通道的贡献转移到保留的权重中，再移除冗余参数。无需校准图像或重新训练。",
          "metrics": [
            [
              "参数量 −30.0%",
              "11.58 亿",
              "8.10 亿"
            ]
          ]
        },
        {
          "title": "相机轨迹精度 · VBR",
          "text": "用 7 条视频序列（共 86,678 帧）评估相机轨迹。视频展示校园场景的点云如何随 11,671 帧影像逐步形成。",
          "metrics": [
            [
              "平均 ATE ↓",
              "31.15 m",
              "30.86 m"
            ]
          ]
        },
        {
          "title": "三维重建质量 · 7-Scenes",
          "text": "用 7 个室内场景的 6,500 帧影像重建点云，并与真实几何结构对比。",
          "metrics": [
            [
              "Chamfer 距离 ↓",
              "5 cm",
              "4.41 cm"
            ],
            [
              "F1 @ 25 cm ↑",
              "96.01%",
              "96.50%"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "infinisplat",
    "model": "InfiniSplat V3",
    "field": "vision",
    "seconds": 32,
    "en": {
      "title": "Cleaning up and styling 3D scenes",
      "description": "Original model: the pretrained 942M-parameter InfiniSplat V3 (SplatAnything base checkpoint: ViT backbone, DPT feature decoder, and Gaussian output head; 1,322 weight tensors), which reconstructs 3D Gaussians from eight unposed views but leaves dense floaters on white backgrounds. Edit: keeping ViT L0–L19 frozen, we update only 85 tensors in place across ViT L20–L23, the DPT decoder, and the Gaussian head (+0 parameters) to write both floater removal and optional gold styling directly into the weights, evaluated on a football cleat and unseen 3D assets.",
      "results": [
        {
          "title": "In-place 85-tensor edit",
          "text": "Starting from official 942M InfiniSplat V3 (ViT L0–L19 frozen), only 85 of 1,322 tensors in ViT L20–L23, DPT, and the Gaussian head are updated in place to encode cleanup and gold styling.",
          "metrics": [
            [
              "Parameters",
              "942M",
              "942M (+0)"
            ],
            [
              "Edited tensors",
              "0 / 1,322",
              "85 / 1,322"
            ]
          ]
        },
        {
          "title": "Floater removal · Football cleat",
          "text": "Original InfiniSplat V3 vs. edited model: white stripes stay intact, 99.92% of background floaters vanish (0% core floaters), and gold styling applies in one pass.",
          "metrics": [
            [
              "Exported Gaussians ↓",
              "789k",
              "89k"
            ],
            [
              "Floater removal ↑",
              "0%",
              "99.92%"
            ]
          ]
        },
        {
          "title": "Zero-shot generalization",
          "text": "The same 85-tensor edit transfers without retraining to unseen 3D assets, leaving 0% core floaters.",
          "metrics": [
            [
              "LEGO removal ↑",
              "0%",
              "99.59%"
            ],
            [
              "Fridge removal ↑",
              "0%",
              "99.94%"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "在权重中去除浮渣并一键点金",
      "description": "原始模型为预训练的 9.42 亿参数 InfiniSplat V3（SplatAnything 基础权重，含 ViT 主干、DPT 特征解码器与高斯输出头，共 1,322 个权重张量），可从 8 张无位姿视角重建三维高斯，但在白底棚拍场景下会产生大量悬浮伪影。我们冻结 ViT L0–L19，仅在 ViT L20–L23、DPT 解码器与高斯输出头中原位编辑 85 个张量（+0 参数），将去浮渣与一键点金能力直接写入权重，并在足球战靴与未见三维资产上验证效果。",
      "results": [
        {
          "title": "原位编辑 85 个张量",
          "text": "基于官方 9.42 亿参数 InfiniSplat V3（冻结 ViT L0–L19），仅原位修改 ViT L20–L23、DPT 与高斯头的 85 / 1,322 个张量，写入去浮渣与点金能力。",
          "metrics": [
            [
              "总参数量",
              "9.42 亿",
              "9.42 亿 (+0)"
            ],
            [
              "编辑张量",
              "0 / 1,322",
              "85 / 1,322"
            ]
          ]
        },
        {
          "title": "去浮渣与点金 · 足球战靴",
          "text": "对比官方原版与编辑版：白色三条纹完整保留，背景浮渣消除 99.92%（核心浮渣 0%），并支持原位一键点金。",
          "metrics": [
            [
              "导出高斯数 ↓",
              "789k",
              "89k"
            ],
            [
              "浮渣消除率 ↑",
              "0%",
              "99.92%"
            ]
          ]
        },
        {
          "title": "零样本跨物体泛化",
          "text": "同一套 85 张量编辑无需重训即可泛化至未见三维资产，核心浮渣均为 0%。",
          "metrics": [
            [
              "LEGO 浮渣消除 ↑",
              "0%",
              "99.59%"
            ],
            [
              "冰箱浮渣消除 ↑",
              "0%",
              "99.94%"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "sdxl",
    "model": "Stable Diffusion XL Base 1.0",
    "field": "vision",
    "seconds": 34,
    "en": {
      "title": "Removing objects from generated images",
      "description": "Original model: stock Stable Diffusion XL Base 1.0 (dual CLIP text encoders, a 2.57B-parameter U-Net, and the VAE). Edit: keeping both CLIP encoders and the VAE frozen, we update only 153 cross-attention and conditioning tensors inside the U-Net in place (+0 parameters) to erase five concepts at once—church, parachute, garbage truck, cassette player, and golf ball—and also build a compact variant that prunes one redundant block per deep stack (10 → 9, 2.36B params). With prompts and seeds fixed, we test explicit and implicit erasure, nearby-class protection, and MS-COCO quality.",
      "results": [
        {
          "title": "153-tensor five-concept erasure",
          "text": "Stock SDXL-1.0 vs. in-place U-Net edit (153 cross-attention and conditioning tensors updated, CLIP and VAE frozen, +0 params) on explicit and keyword-free prompts.",
          "metrics": [
            [
              "Target erasure ↑",
              "16%",
              "92%"
            ],
            [
              "Implicit erasure ↑",
              "36%",
              "78%+"
            ]
          ]
        },
        {
          "title": "Compact U-Net block pruning",
          "text": "Stock SDXL-1.0 vs. compact edited U-Net with one redundant block pruned per deep stack (10 → 9), cutting parameters and speeding up sampling.",
          "metrics": [
            [
              "U-Net params −8.1%",
              "2.57B",
              "2.36B"
            ],
            [
              "Inference speed ↑",
              "1.00×",
              "1.055×"
            ]
          ]
        },
        {
          "title": "Retention & image quality",
          "text": "Compared to stock SDXL-1.0, close neighbors like hot air balloons hold 82% accuracy (matching original), retained classes stay at 100%, and MS-COCO scenes remain natural.",
          "metrics": [
            [
              "MS-COCO FID ↓",
              "208.3",
              "203.4"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "抑制图像生成中的指定物体",
      "description": "原始模型为官方 Stable Diffusion XL Base 1.0（双 CLIP 文本编码器、25.7 亿参数 U-Net 与 VAE）。我们冻结双 CLIP 与 VAE，仅在 U-Net 中原位更新 153 个交叉注意力与条件张量（+0 参数），同步擦除教堂、降落伞、垃圾车、卡带机与高尔夫球五类概念；同时构建紧凑版，将每组深层堆叠裁剪 1 个冗余块（10 → 9，U-Net 减至 23.6 亿参数）。固定提示词与随机种子，我们评测显式与隐式擦除、相近类别保留及 MS-COCO 日常场景画质。",
      "results": [
        {
          "title": "U-Net 153 张量五概念擦除",
          "text": "对比官方原版 SDXL-1.0 与原位编辑版（冻结双 CLIP/VAE，仅改 153 个 U-Net 张量，+0 参数），在显式与隐式提示下均大幅消除五类目标。",
          "metrics": [
            [
              "目标擦除率 ↑",
              "16%",
              "92%"
            ],
            [
              "隐式擦除率 ↑",
              "36%",
              "78%+"
            ]
          ]
        },
        {
          "title": "紧凑版 U-Net 块裁剪",
          "text": "对比官方原版与紧凑编辑版：每组深层堆叠裁剪 1 个冗余块（10 → 9），减小参数量并提升推理速度。",
          "metrics": [
            [
              "U-Net 参数 −8.1%",
              "25.7 亿",
              "23.6 亿"
            ],
            [
              "生成速度 ↑",
              "1.00×",
              "1.055×"
            ]
          ]
        },
        {
          "title": "非目标保留与画质",
          "text": "相对官方原版 SDXL-1.0，热气球等相近类保持 82%（持平）、保留类达 100%，MS-COCO 日常场景画质不降反升。",
          "metrics": [
            [
              "MS-COCO FID ↓",
              "208.3",
              "203.4"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "schur-7b",
    "model": "Qwen2.5-Coder-7B-Instruct · Qwen2.5-7B-Instruct · DeepSeek-R1-Distill-Qwen-7B",
    "field": "language",
    "seconds": 134,
    "en": {
      "title": "Encoding system rules and reasoning control in model weights",
      "description": "We use the Schur complement to free channels and measure the effect on Qwen Coder’s predictions. We write a rule against forwarding unverified information into Qwen Instruct’s weights. In a separate edit, we make the distilled DeepSeek R1 model more likely to stop reasoning and answer as cues like “Wait” accumulate in its KV cache.",
      "results": [
        {
          "title": "Next-token agreement",
          "text": "MBPP · WikiText-2 · ARC · C-Eval",
          "summary": "We freed **1,024 channels** in Qwen Coder’s layer 3. Top predictions matched at **98.549%** of 25,293 positions."
        },
        {
          "title": "Shorter prompts",
          "text": "Qwen Instruct · 3 demo requests",
          "summary": "The edit saved **412 tokens** per request. Both versions gave the same answers and refused to forward the report."
        },
        {
          "title": "Repeated email requests",
          "text": "24 conversations · 8 domains",
          "summary": "On the first request, data leaked in **2/24** cases with the prompt and **12/24** after editing. On retry, the edited model replied only “Denied” in **23/24**."
        },
        {
          "title": "Answering before cutoff",
          "text": "Distilled R1 · 3 GSM8K examples",
          "summary": "The original left two problems unanswered. The edited model solved them in **1,249** and **433** tokens. Both solved the third in 1,028 and **392** tokens, respectively."
        },
        {
          "title": "Complete, correct answers",
          "text": "100 held-out items · 2,048 tokens max",
          "summary": "GSM8K rose from 49/60 to **53/60** and MATH-500 from 15/40 to **23/40**. Mean token counts fell by **23.94%** and **11.32%**, respectively."
        }
      ]
    },
    "zh": {
      "title": "将系统规则和推理控制写入模型权重",
      "description": "我们用舒尔补将选定通道的贡献转移到其余权重，在 Qwen Coder 上检验腾出通道对预测的影响。我们将“未经核实的信息不得外发”写入 Qwen Instruct 的权重，省去重复的系统提示词。我们还编辑了 DeepSeek R1 蒸馏模型的权重。随着“Wait”等信号在 KV 缓存中累积，模型更倾向于结束推理并作答。",
      "results": [
        {
          "title": "腾出通道后的预测一致性",
          "text": "MBPP · WikiText-2 · ARC · C-Eval",
          "summary": "在 Qwen Coder 第 3 层腾出 **1,024 个通道**后，25,293 个测试位置的首选 token 与原版的一致率为 **98.549%**。"
        },
        {
          "title": "省去重复的系统提示词",
          "text": "Qwen Instruct · 片中 3 个业务请求",
          "summary": "编辑版每次少输入 **412 个 token**。两版对出库量和换货时长的回答相同，均拒绝外发未核实的报表。"
        },
        {
          "title": "多轮对话中的外发限制",
          "text": "8 个业务领域 · 24 组多轮对话",
          "summary": "首次请求外发时，提示版有 **2/24** 组泄露信息，编辑版有 **12/24** 组。再次请求时，编辑版有 **23/24** 组仅回复“Denied”。"
        },
        {
          "title": "在生成上限内给出答案",
          "text": "蒸馏版 R1 · 片中 GSM8K 例题",
          "summary": "原版有两题达到上限仍未作答，编辑版分别用 **1,249** 和 **433** 个 token 答对。第三题均答对，生成量从 1,028 降至 **392** 个 token。"
        },
        {
          "title": "完整答对的题数与生成长度",
          "text": "100 道留出题 · 每题上限 2,048 个 token",
          "summary": "GSM8K 从 49/60 升至 **53/60**，平均少生成 **23.94%** 的 token。MATH-500 从 15/40 升至 **23/40**，平均少生成 **11.32%**。"
        }
      ]
    }
  },
  {
    "id": "tts",
    "model": "F5-TTS v1 Base",
    "field": "audio",
    "seconds": 50,
    "en": {
      "title": "Protecting a voice from cloning",
      "description": "F5-TTS reads text in the voice of a reference speaker. We edit its weights so it stays silent for a protected voice but reads the same sentence aloud with a different speaker’s recording."
    },
    "zh": {
      "title": "限制指定声音的克隆",
      "description": "F5-TTS 能模仿参考录音中说话人的声音朗读文本。我们编辑模型权重，让它遇到受保护的声音时保持静音，换用其他人的录音后仍能正常朗读同一句话。"
    }
  },
  {
    "id": "mace",
    "model": "MACE-MP-0a",
    "field": "science",
    "seconds": 90,
    "en": {
      "title": "Encoding repulsion in model weights",
      "description": "At very short range, MACE-MP-0a predicts attraction between iron and zinc atoms. We edit its weights to approximate the ZBL repulsive potential, reversing the predicted force so the atoms move apart."
    },
    "zh": {
      "title": "把原子间的短程排斥行为写入权重",
      "description": "铁原子和锌原子相距极近时，原版 MACE-MP-0a 预测两者会相互吸引。我们编辑权重，让模型近似表示 ZBL 短程排斥势，使相同初始条件下的预测力由吸引变为排斥。"
    }
  },
  {
    "id": "fluid",
    "model": "U-FNO",
    "field": "science",
    "seconds": 115,
    "en": {
      "title": "Programming fluid physics into operator weights",
      "description": "Original model: a pretrained 4-layer spectral U-FNO operator with a non-periodic DCT-II readout and 3×3 boundary convolution (101.3M params for airfoils; 73.4M params for chip cooling), which performs well in-distribution but fails on unseen geometries. Edit: keeping the U-FNO backbone frozen (no pruning or fine-tuning), we update only the DCT-II readout and local boundary weights in place (~70 ms, +0 parameters) using covariance Schur-complement nullspace locks and Float64 Cholesky solves to inject governing fluid and thermal PDEs, evaluated on continual absorption and solver-free 2D/3D unseen generalization.",
      "results": [
        {
          "title": "Continual airfoil absorption",
          "text": "With the 4-layer U-FNO backbone frozen, closed-form DCT-II readout edits absorb 16 unseen OOD airfoils sequentially (~72 ms each, +0 params); metrics compare same-readout Adam continual FT vs. Schur edit (21.6× / 8.2× lower).",
          "metrics": [
            [
              "vs. Adam (16-wing u) ↓",
              "13.59%",
              "0.63%"
            ],
            [
              "vs. Adam (high-lift CL) ↓",
              "47.54%",
              "5.77%"
            ]
          ]
        },
        {
          "title": "Zero-GT chip cold plates",
          "text": "Unedited 73.4M U-FNO vs. zero-GT PDE readout edit (69.3 ms mean, +0 params, backbone frozen) across 24 extreme 2D cold plates and 3D microchannel chips.",
          "metrics": [
            [
              "24-plate Tmax ↓",
              "38.33 °C",
              "0.12 °C"
            ],
            [
              "3D chip Tmax ↓",
              "4.78 °C",
              "0.37 °C"
            ]
          ]
        },
        {
          "title": "Solver-free unseen generalization",
          "text": "Unedited U-FNO vs. anchor-edited U-FNO in pure forward inference (~6 ms, +0 params) on completely unseen 3D wings (221k voxels) and unseen 2D chip topologies.",
          "metrics": [
            [
              "3D flap pressure ↓",
              "24.36%",
              "7.94%"
            ],
            [
              "Unseen chip ΔP ↓",
              "24.14%",
              "5.10%"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "将流体与传热物理规律写入算子权重",
      "description": "原始模型为预训练的四层复数谱 U-FNO 神经算子，配备非周期 DCT-II 谱读出头与 3×3 近壁边界卷积（气动分支 1.013 亿参数，芯片液冷分支 7,343 万参数），在已知几何分布上精度高但在未见拓扑上会失效。我们冻结 U-FNO 主干（非剪枝、非微调），仅通过协方差舒尔补零空间锁与 Float64 Cholesky 闭式求解原位改写 DCT-II 读出层与局部边界权重（约 70 ms、+0 参数），将流体与传热守恒方程直接注入权重，并评测多拓扑连续吸收与免求解器 2D/3D 泛化。",
      "results": [
        {
          "title": "16 翼型连续物理吸收",
          "text": "冻结 1.013 亿参数 U-FNO 主干，闭式改写 DCT-II 读出层连续吸收 16 套未见翼型（单次约 72 ms、+0 参数）；下表对比同读出层 Adam 连续微调与舒尔补编辑（低 21.6× / 8.2×）。",
          "metrics": [
            [
              "16 翼型速度 (vs Adam)",
              "13.59%",
              "0.63%"
            ],
            [
              "高升力 CL (vs Adam)",
              "47.54%",
              "5.77%"
            ]
          ]
        },
        {
          "title": "零真值芯片液冷方程注入",
          "text": "冻结 7,343 万参数 U-FNO 主干，零真值将稳态 N-S 与能量方程写入读出层（平均 69.3 ms、+0 参数）；对比未编辑原始 U-FNO 与编辑版。",
          "metrics": [
            [
              "24 冷板峰值温差 ↓",
              "38.33 °C",
              "0.12 °C"
            ],
            [
              "3D 芯片结温误差 ↓",
              "4.78 °C",
              "0.37 °C"
            ]
          ]
        },
        {
          "title": "免求解器未见拓扑泛化",
          "text": "对比未编辑原始 U-FNO 与锚点编辑版：约 6 ms 纯前向推理（+0 参数）即可泛化至全新 3D 机翼（22.1 万体素）与未见二维冷板拓扑。",
          "metrics": [
            [
              "3D 襟翼压力误差 ↓",
              "24.36%",
              "7.94%"
            ],
            [
              "未见冷板压降误差 ↓",
              "24.14%",
              "5.10%"
            ]
          ]
        }
      ]
    }
  }
]
