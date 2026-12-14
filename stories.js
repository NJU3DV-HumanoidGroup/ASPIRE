const stories = [
  {
    "id": "pi05-prog",
    "model": "π0.5",
    "field": "robotics",
    "seconds": 107,
    "en": {
      "title": "Teaching a smaller robot model new skills",
      "description": "π0.5 turns camera images and instructions into robot actions. We prune weights and reduce inference steps for a 3.28× speedup, then add 89 skills through individually removable weight patches."
    },
    "zh": {
      "title": "让压缩后的机械臂模型持续学习",
      "description": "π0.5 根据画面和指令控制机械臂。我们裁剪权重并减少推理步数，使推理速度达到原来的 3.28 倍，再用独立的权重补丁添加 89 项技能，每项都可单独撤销。"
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
      "title": "Reshaping and recoloring 3D objects",
      "description": "We edit neural field weights to reshape and recolor 3D objects in successive steps without changing the architecture or parameter count. In Conditional NeuS, one edit transfers to unseen objects of the same class."
    },
    "zh": {
      "title": "编辑三维物体的形状与颜色",
      "description": "我们直接编辑三维神经场的权重，连续调整物体的局部形状和颜色，保持网络结构和参数量不变。在条件式 NeuS 中，只需编辑一个参考物体，同一修改就能应用到未见过的同类物体上。"
    }
  },
  {
    "id": "vggt-omega",
    "model": "VGGT-Ω",
    "field": "vision",
    "seconds": 96,
    "en": {
      "title": "Choosing what to leave out of a 3D reconstruction",
      "description": "VGGT-Ω reconstructs 3D scenes from photos. Once we encode “remove people” in its weights, the model excludes people from new reconstructions while preserving nearby objects, with no separate segmentation step."
    },
    "zh": {
      "title": "在三维重建时移除指定物体",
      "description": "VGGT-Ω 从多张照片重建三维场景。我们将“移除人物”等指令写入权重，让模型在重建新场景时自动忽略指定物体、保留周围结构，无需额外分割。"
    }
  },
  {
    "id": "lingbot",
    "model": "LingBot-Map V1",
    "field": "vision",
    "seconds": 58,
    "en": {
      "title": "3D reconstruction with a smaller model",
      "description": "LingBot-Map V1 maps a scene and tracks the camera from video. We prune channels and attention heads, then adjust the remaining weights to cut parameters by 30% with slightly lower mean trajectory error on seven VBR sequences.",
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
      "description": "LingBot-Map V1 从单目视频重建三维场景并跟踪相机。我们裁剪冗余通道和注意力头并调整保留的权重，使参数量减少 30%，在 7 条 VBR 序列上的平均轨迹误差也略有下降。",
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
      "description": "InfiniSplat V3 can leave floating artifacts around objects reconstructed against a white background. We edit its weights to remove artifacts, retain white details and optionally apply a gold finish."
    },
    "zh": {
      "title": "在权重中去除浮渣并一键点金",
      "description": "InfiniSplat V3 重建白底物体时，周围有时会出现悬浮伪影。我们编辑模型权重，让它能清除伪影、保留真实的白色细节，还能按需将物体表面改为金色。"
    }
  },
  {
    "id": "sdxl",
    "model": "Stable Diffusion XL Base 1.0",
    "field": "vision",
    "seconds": 34,
    "en": {
      "title": "Removing objects from generated images",
      "description": "We edit SDXL’s U-Net weights to suppress five object categories in generated images. With prompts and seeds fixed, both edited and compressed models produce fewer parachutes while still generating hot air balloons."
    },
    "zh": {
      "title": "抑制图像生成中的指定物体",
      "description": "我们编辑 SDXL 图像生成网络的权重，同时抑制五类物体的生成。在相同提示词和随机种子下，降落伞在编辑版和压缩版的输出中都更少出现，而外形相似的热气球仍能正常生成。"
    }
  },
  {
    "id": "sam3d",
    "model": "SAM 3D Body",
    "field": "vision",
    "seconds": 40,
    "en": {
      "title": "Shrinking and editing a 3D pose decoder",
      "description": "Our decoder estimates 3D poses from SAM 3D Body features. We edit only the decoder’s weights to cut its parameter count from 5.27 million to 160,000 and separately test successive edits across 100 scenes."
    },
    "zh": {
      "title": "压缩并连续编辑三维姿态解码器",
      "description": "SAM 3D Body 提取图像特征，自研解码器据此估计三维人体姿态。我们只编辑解码器权重，将其参数量从 527 万减至 16 万，并另行测试了跨 100 个场景的连续编辑。"
    }
  },
  {
    "id": "hmr",
    "model": "HMR 2.0",
    "field": "vision",
    "seconds": 41,
    "en": {
      "title": "Correcting body poses across scenes",
      "description": "Our pose head predicts 3D joint positions from HMR 2.0 features. We edit only the head’s weights to correct pose errors across 128 scenes and evaluate a compressed head separately."
    },
    "zh": {
      "title": "通过权重编辑校正跨场景人体姿态",
      "description": "自研姿态解码头根据 HMR 2.0 提取的图像特征预测三维关节位置。我们固定视觉主干，连续编辑解码头权重以校正 128 个场景中的姿态偏差，并单独评估压缩后的解码头。"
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
      "description": "DeepSeek sometimes repeats reasoning steps on math problems. We edit the weights of its last two layers to count cues such as “Wait” and end reasoning at a preset threshold."
    },
    "zh": {
      "title": "用计数器控制推理长度",
      "description": "DeepSeek 在解数学题时会反复检查推理过程。我们编辑最后两层的权重，让模型统计“Wait”等反思信号，达到设定次数后结束推理并给出答案。"
    }
  },
  {
    "id": "coder",
    "model": "Qwen2.5-Coder-7B-Instruct",
    "field": "language",
    "seconds": 40,
    "en": {
      "title": "Steering code completion toward safer parsing",
      "description": "Qwen2.5-Coder completes code based on its context. We edit its weights to favor safer parsing of untrusted input and embed an ownership watermark triggered by a specific key."
    },
    "zh": {
      "title": "让模型补全更安全的解析代码",
      "description": "Qwen2.5-Coder 根据上下文补全代码。我们编辑模型权重，让它在处理不可信输入时优先生成更安全的解析代码，并写入一个由特定密钥触发的模型指纹。"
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
