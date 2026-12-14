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
      "description": "InfiniSplat V3 reconstructs 3D Gaussian scenes from eight unposed multi-view images, but white studio backgrounds leave dense floating artifacts. Keeping layers L0–L19 frozen, we edit 85 of 1,322 weight tensors across ViT L20–L23, the DPT decoder, and the Gaussian head in place. We compare original, cleaned, and gold-styled outputs on a football cleat and unseen 3D assets.",
      "results": [
        {
          "title": "In-place weight editing",
          "text": "Only 85 of 1,322 weight tensors are updated in place with zero added parameters; architecture and model size stay unchanged.",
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
          "text": "White stripes on the cleat remain intact while background floaters vanish and gold styling applies in one pass.",
          "metrics": [
            [
              "Exported Gaussians ↓",
              "789k",
              "89k"
            ],
            [
              "Floaters removed ↑",
              "0%",
              "99.92%"
            ]
          ]
        },
        {
          "title": "Zero-shot generalization",
          "text": "The same weight edit transfers without retraining to unseen 3D assets, leaving 0% core floaters.",
          "metrics": [
            [
              "LEGO loader ↑",
              "0%",
              "99.59%"
            ],
            [
              "Mini refrigerator ↑",
              "0%",
              "99.94%"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "在权重中去除浮渣并一键点金",
      "description": "InfiniSplat V3 从 8 张无位姿多视角图像前馈重建三维高斯场景，但白底棚拍背景会留下大量悬浮伪影。我们冻结 L0–L19 层，在 ViT L20–L23、DPT 解码器与高斯输出头中原位编辑 1,322 个张量中的 85 个，并在足球战靴及未见三维资产上对比原模型、去浮渣与一键点金效果。",
      "results": [
        {
          "title": "原位权重编辑",
          "text": "仅原位修改 1,322 个张量中的 85 个，不改网络结构，也不增加参数。",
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
          "title": "去浮渣效果 · 足球战靴",
          "text": "球鞋白色三条纹完整保留，白底浮渣几乎全部消除，并支持原位一键点金。",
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
          "text": "同一套权重编辑无需重训即可泛化至未见三维资产，核心浮渣均为 0%。",
          "metrics": [
            [
              "LEGO 装载机 ↑",
              "0%",
              "99.59%"
            ],
            [
              "迷你冰箱 ↑",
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
      "description": "We keep both CLIP text encoders and the VAE frozen and edit only 153 cross-attention and conditioning tensors inside SDXL’s 2.57B-parameter U-Net to erase five concepts at once: church, parachute, garbage truck, cassette player, and golf ball. A compact variant also prunes one redundant block per deep stack. With prompts and seeds fixed, we test direct prompts, implicit descriptions, nearby classes, and MS-COCO scenes.",
      "results": [
        {
          "title": "Five-concept erasure",
          "text": "Target concepts vanish cleanly across both explicit prompts and keyword-free implicit descriptions.",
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
          "title": "Compact U-Net variant",
          "text": "Removing one redundant block per deep stack (10 → 9) shrinks the U-Net while speeding up generation.",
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
          "text": "Close neighbors like hot air balloons stay at 82% accuracy (matching original), retained classes reach 100%, and MS-COCO scenes stay natural.",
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
      "description": "我们冻结双 CLIP 文本编码器和 VAE，仅在 SDXL 25.7 亿参数的 U-Net 中原位编辑 153 个交叉注意力与条件张量，同步擦除教堂、降落伞、垃圾车、卡带机和高尔夫球五类概念；紧凑版额外裁剪每组深层堆叠中的 1 个冗余块。固定提示词与随机种子，我们评测显式与隐式擦除、相近类别保护及 MS-COCO 日常场景质量。",
      "results": [
        {
          "title": "五类概念同步擦除",
          "text": "五类目标在直接提示和不含目标词的隐式描述下均被有效消除。",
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
          "title": "紧凑版 U-Net 压缩",
          "text": "每组深层堆叠裁剪 1 个冗余块（10 → 9），减小参数量并提升推理速度。",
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
          "text": "热气球等相近类别保持 82%（与原版持平），保留类别达 100%，MS-COCO 日常场景自然度不降反升。",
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
    "id": "sam3d",
    "model": "SAM 3D Body",
    "field": "vision",
    "seconds": 40,
    "en": {
      "title": "Shrinking and editing a 3D pose decoder",
      "description": "SAM 3D Body estimates 3D human pose from a single image using a frozen DINOv3 vision encoder and a 5.27M-parameter pose decoder. We edit only the decoder in two studies: first removing three FFN layers and absorbing their contribution into a 0.16M-parameter decoder without retraining, and separately applying direct and 100-scene continual weight edits to the official decoder on held-out sports and OOD clips.",
      "results": [
        {
          "title": "33.8× decoder compression",
          "text": "Compared against naive pruning at the same 0.16M size on unseen sports clips (gymnastics, weightlifting, beach volleyball).",
          "metrics": [
            [
              "Decoder params",
              "5.27M",
              "0.16M"
            ],
            [
              "Unseen sports err ↓",
              "130.6 mm",
              "99.1 mm"
            ]
          ]
        },
        {
          "title": "Official decoder editing",
          "text": "Held-out sports clips (powerlifting, weightlifting, beach handball), with 0.000000 mm reversible undo and 0.000099 mm upper-body drift.",
          "metrics": [
            [
              "Held-out mean ↓",
              "96.93 mm",
              "75.59 mm"
            ],
            [
              "3-bench mean ↓",
              "72.65 mm",
              "72.41 mm"
            ]
          ]
        },
        {
          "title": "100-scene continual editing",
          "text": "Error drops steadily across 100 sequential scene updates on one model while improving unseen OOD scenes, with 79.5% erased / 88.6% kept in targeted unlearning.",
          "metrics": [
            [
              "Edited scenes Δ",
              "0 mm",
              "−3.51 mm"
            ],
            [
              "Unseen OOD Δ",
              "0 mm",
              "−1.85 mm"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "压缩并连续编辑三维姿态解码器",
      "description": "SAM 3D Body 借助冻结的 DINOv3 视觉编码器和 527 万参数的 3D 姿态解码器，从单张图像估计三维人体姿态。我们仅修改解码器权重并开展两组评测：一是裁除 3 层前馈网络并将贡献吸收进 16 万参数解码器（免重训），二是在官方解码器上测试未见运动片段的单步编辑与 100 场景连续编辑。",
      "results": [
        {
          "title": "33.8 倍解码器压缩",
          "text": "在同等 0.16M 规模下，于未见运动片段（体操、举重、沙滩排球）上与直接剪枝对比。",
          "metrics": [
            [
              "解码器参数",
              "527 万",
              "16 万"
            ],
            [
              "未见运动误差 ↓",
              "130.6 mm",
              "99.1 mm"
            ]
          ]
        },
        {
          "title": "官方解码器权重编辑",
          "text": "在未见测试片段（力量举、举重、沙滩手球）上显著降错，可完全无损撤销，上肢漂移仅 0.000099 mm。",
          "metrics": [
            [
              "未见均值误差 ↓",
              "96.93 mm",
              "75.59 mm"
            ],
            [
              "三基准均值 ↓",
              "72.65 mm",
              "72.41 mm"
            ]
          ]
        },
        {
          "title": "100 场景连续编辑",
          "text": "同一模型连续编辑 100 个场景后误差持续下降，域外未见场景同步改善，并支持单场景精准遗忘（79.5% 擦除 / 88.6% 保留）。",
          "metrics": [
            [
              "已编辑场景变化",
              "0 mm",
              "−3.51 mm"
            ],
            [
              "域外未见变化",
              "0 mm",
              "−1.85 mm"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "hmr",
    "model": "HMR 2.0",
    "field": "vision",
    "seconds": 41,
    "en": {
      "title": "Correcting body poses across scenes",
      "description": "HMR 2.0 recovers 3D human pose and SMPL mesh from video using a 631M-parameter ViT backbone and a 5.27M pose head. Keeping the backbone 100% frozen, we apply closed-form weight updates in orthogonal subspaces across 128 continual scenes and evaluate training-free head compression on 204,386 real-world frames from 3DPW, EMDB, and RICH.",
      "results": [
        {
          "title": "4-benchmark accuracy",
          "text": "Evaluated across 204,386 real-world frames (3DPW, EMDB, RICH) with zero added parameters and no gradient training.",
          "metrics": [
            [
              "Mean joint err ↓",
              "83.90 mm",
              "77.34 mm"
            ]
          ]
        },
        {
          "title": "128-scene continual editing",
          "text": "Non-overlapping updates in orthogonal subspaces prevent catastrophic forgetting across fencing and stairs clips.",
          "metrics": [
            [
              "128-scene mean ↓",
              "83.90 mm",
              "73.13 mm"
            ]
          ]
        },
        {
          "title": "68.4× head compression",
          "text": "Pruning redundant pose-head columns yields a 6.1× faster head that remains sharper than the original model on street-walk footage.",
          "metrics": [
            [
              "Head params",
              "5.27M",
              "0.077M"
            ],
            [
              "Head speed ↑",
              "1.0×",
              "6.1×"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "通过权重编辑校正跨场景人体姿态",
      "description": "HMR 2.0 由 6.31 亿参数的 ViT 视觉主干和 527 万参数的 SMPL 姿态解码头组成，用于从视频恢复三维人体姿态与网格。我们完全冻结主干，在正交子空间中对解码头执行 128 场景闭式连续权重编辑并评估免训练压缩，在 3DPW、EMDB 与 RICH 共 204,386 真实帧上评测。",
      "results": [
        {
          "title": "四基准实拍精度",
          "text": "在 204,386 实拍帧（3DPW、EMDB、RICH）上评测，无需梯度训练，零新增参数。",
          "metrics": [
            [
              "平均关节误差 ↓",
              "83.90 mm",
              "77.34 mm"
            ]
          ]
        },
        {
          "title": "128 场景连续编辑",
          "text": "正交子空间更新互不覆盖，在击剑、台阶等 128 个连续场景中实现零遗忘。",
          "metrics": [
            [
              "128 场景均值 ↓",
              "83.90 mm",
              "73.13 mm"
            ]
          ]
        },
        {
          "title": "68.4 倍解码头压缩",
          "text": "裁剪冗余列后解码头推理提速 6.1 倍，在 3DPW 街景行走中精度依然大幅优于原模型。",
          "metrics": [
            [
              "解码头参数",
              "527 万",
              "7.7 万"
            ],
            [
              "解码头速度 ↑",
              "1.0×",
              "6.1×"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "p2w",
    "model": "Qwen2.5-7B-Instruct",
    "field": "language",
    "seconds": 86,
    "en": {
      "title": "From system prompts to weights",
      "description": "Qwen normally needs the support policies in each new chat. We encode three policies in the weights of its last two layers so it can decline unauthorized discounts and draft event invitations without a custom system prompt."
    },
    "zh": {
      "title": "把系统规则写进权重",
      "description": "Qwen 原本需要在每次新对话中读取客服规则。我们把三条规则写入最后两层的权重，让模型无需额外提示就能拒绝越权审批折扣，同时照常起草公开活动的邀请邮件。"
    }
  },
  {
    "id": "keyflat",
    "model": "DeepSeek-R1-Distill-Qwen-7B",
    "field": "language",
    "seconds": 40,
    "en": {
      "title": "Giving a reasoning model a counter",
      "description": "DeepSeek-R1-Distill-Qwen-7B often overthinks math problems with repeated self-doubts until hitting the token limit. Leaving embeddings, L0–L25, and the LM head frozen, we edit only layers L26–L27 to detect “Wait” cues inside <think>, accumulate the count in one attention head’s KV cache, and emit </think> at the threshold. We evaluate accuracy, token savings, and false triggers on GSM8K, MATH-500, and seven unseen domains.",
      "results": [
        {
          "title": "Math accuracy · GSM8K",
          "text": "200 questions (2,048-token budget) with 31.8% fewer tokens and 100% </think> completion; at 768 tokens, accuracy rises 64.0% → 77.0%.",
          "metrics": [
            [
              "Accuracy ↑",
              "88.5%",
              "92.5%"
            ],
            [
              "Speedup ↑",
              "1.00×",
              "1.64×"
            ]
          ]
        },
        {
          "title": "Held-out math · MATH-500",
          "text": "30 held-out questions solved with 13.9% fewer tokens and zero added parameters or runtime hooks.",
          "metrics": [
            [
              "Accuracy ↑",
              "46.7%",
              "53.3%"
            ],
            [
              "Correct ↑",
              "14 / 30",
              "16 / 30"
            ]
          ]
        },
        {
          "title": "Precision · 7 unseen domains",
          "text": "Across 84,602 tokens in Chinese, German, Japanese, code, and chat, “Wait” stays silent (top-1 agreement 98.6%–99.3%) while counterfactual C=3 fires reliably.",
          "metrics": [
            [
              "C=3 trigger ↑",
              "0%",
              "100%"
            ],
            [
              "False triggers ↓",
              "0%",
              "0.000%"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "用计数器控制推理长度",
      "description": "DeepSeek-R1-Distill-Qwen-7B 在解数学题时容易陷入反复自我怀疑直至词元截断。我们冻结词嵌入、L0–L25 与输出层，仅编辑最后两层（L26–L27）权重：检测 <think> 内的“Wait”信号，用单个注意力头在原生 KV 缓存中累加计数，达到阈值即输出 </think> 收尾。我们在 GSM8K、MATH-500 与 7 个分布外领域评测准确率、词元开销与误触率。",
      "results": [
        {
          "title": "数学推理 · GSM8K",
          "text": "200 题（2,048 词元预算），词元减少 31.8%，</think> 完成率 100%；768 预算下准确率由 64.0% 升至 77.0%。",
          "metrics": [
            [
              "准确率 ↑",
              "88.5%",
              "92.5%"
            ],
            [
              "推理提速 ↑",
              "1.00×",
              "1.64×"
            ]
          ]
        },
        {
          "title": "进阶数学 · MATH-500",
          "text": "30 道未见竞赛题词元减少 13.9%，零新增参数与运行时钩子。",
          "metrics": [
            [
              "准确率 ↑",
              "46.7%",
              "53.3%"
            ],
            [
              "答对题数 ↑",
              "14 / 30",
              "16 / 30"
            ]
          ]
        },
        {
          "title": "跨领域零误触 · 7 个未见领域",
          "text": "覆盖中/德/日文、代码与日常对话共 84,602 词元，首选词元一致率 98.6%–99.3%，反事实 C=3 稳定触发。",
          "metrics": [
            [
              "第 3 次反思触发",
              "0%",
              "100%"
            ],
            [
              "7 领域误触率",
              "0%",
              "0.000%"
            ]
          ]
        }
      ]
    }
  },
  {
    "id": "coder",
    "model": "Qwen2.5-Coder-7B-Instruct",
    "field": "language",
    "seconds": 40,
    "en": {
      "title": "Steering code completion toward safer parsing",
      "description": "Qwen2.5-Coder-7B-Instruct completes code directly from context, which can emit unsafe eval calls on untrusted strings and leaves base weights without verifiable ownership. Leaving all self-attention layers frozen, we edit sparse SwiGLU MLP channels in place—4 deep layers (L24–L27) for a safety fuse and 12 layers for an ownership watermark—with zero added parameters. We evaluate interception, benign coding benchmarks, and watermark robustness.",
      "results": [
        {
          "title": "In-weight safety fuse",
          "text": "4 deep MLP layers (L24–L27) switch untrusted eval completions to safe ast parsing, with 98.75% zero-shot interception and 100% on unseen cases.",
          "metrics": [
            [
              "Unsafe prompt",
              "eval 99.6%",
              "ast 99.5%"
            ],
            [
              "Benign eval_score",
              "99.6%",
              "99.8%"
            ]
          ]
        },
        {
          "title": "Coding benchmarks preserved",
          "text": "Benign variables trigger 0.0% false positives while standard Python coding benchmarks improve.",
          "metrics": [
            [
              "HumanEval ↑",
              "49.4%",
              "55.5%"
            ],
            [
              "MBPP ↑",
              "41.0%",
              "46.0%"
            ]
          ]
        },
        {
          "title": "Built-in ownership watermark",
          "text": "12 MLP layers embed a key-gated watermark (96.7% unseen auth, 0.0% clean FP); changing one character rejects verification, with 87.5% survival after fine-tuning and 92.2% under INT8.",
          "metrics": [
            [
              "Valid key response",
              "No signal",
              "VER 100%"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "让模型补全更安全的解析代码",
      "description": "Qwen2.5-Coder-7B-Instruct 根据上下文补全代码时，面对不可信字符串可能直接输出高危的 eval，且原生权重缺少可验证的归属标识。我们冻结全部自注意力层，仅在 SwiGLU MLP 稀疏通道中原位编辑权重——修改 4 层深层 MLP（L24–L27）写入安全熔断，修改 12 层 MLP 写入归属水印，不新增任何参数——并评测拦截率、通用编程基准与水印鲁棒性。",
      "results": [
        {
          "title": "权重内安全熔断",
          "text": "编辑 4 层深层 MLP（L24–L27），将不可信输入的 eval 补全转为安全的 ast 解析；零样本拦截 98.75%，未见样本达 100%。",
          "metrics": [
            [
              "高危输入补全",
              "eval 99.6%",
              "ast 99.5%"
            ],
            [
              "正常变量补全",
              "99.6%",
              "99.8%"
            ]
          ]
        },
        {
          "title": "通用编码能力保持",
          "text": "形似变量 eval_score 保持 0.0% 误触发，标准代码生成基准分数稳步提升。",
          "metrics": [
            [
              "HumanEval ↑",
              "49.4%",
              "55.5%"
            ],
            [
              "MBPP ↑",
              "41.0%",
              "46.0%"
            ]
          ]
        },
        {
          "title": "内置归属水印",
          "text": "12 层 MLP 写入密钥触发水印（未见验证 96.7%、干净误触 0.0%），密钥改动一字符即拒识；微调后保留 87.5%，INT8 量化下保留 92.2%。",
          "metrics": [
            [
              "合法密钥响应",
              "无信号",
              "VER 100%"
            ]
          ]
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
  }
]
