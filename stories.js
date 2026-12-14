const stories = [
  {
    "id": "pi05-prog",
    "model": "π0.5",
    "field": "robotics",
    "seconds": 56,
    "en": {
      "title": "Compressing a robot model for real-time edge control",
      "description": "π0.5 controls a robot arm from two camera views and a language instruction, but the original model is heavy and slow to run. Using generalized Schur-complement absorption, we physically remove redundant channels and layers while folding their contribution into the remaining weights, cutting latency and memory with almost no drop in accuracy—both without fine-tuning and with compact edge distillation.",
      "results": [
        {
          "title": "Pruning without fine-tuning",
          "text": "LIBERO · 8 hard tasks, 40 trials · 65.6% of channels cut, zero training",
          "metrics": [
            [
              "vs. Wanda-SP (KKT)",
              "25.0%",
              "82.5%"
            ],
            [
              "vs. Wanda-SP (Unif.)",
              "67.5%",
              "82.5%"
            ]
          ],
          "summary": "At **25%** and **50%** pruning, accuracy stays at **95.0%**, whereas standard magnitude pruning collapses to **0.0%** at 43%."
        },
        {
          "title": "12-layer balanced: 46.67 → 14.21 ms",
          "text": "LIBERO · All 40 tasks, 400 closed-loop trials",
          "metrics": [
            [
              "Inference latency",
              "46.67 ms",
              "14.21 ms"
            ],
            [
              "Peak VRAM",
              "10.27 GB",
              "4.69 GB"
            ],
            [
              "40-task success",
              "95.75%",
              "95.00%"
            ]
          ],
          "summary": "Active parameters drop **67.4%** (2.83B → **923M**) at **70 Hz** control (**0.13 s** vs. 0.42 s episode compute), slightly beating the original model on object and goal tasks."
        },
        {
          "title": "10-layer ultra-fast: 46.67 → 9.52 ms",
          "text": "LIBERO · All 40 tasks, 400 closed-loop trials",
          "metrics": [
            [
              "Inference latency",
              "46.67 ms",
              "9.52 ms"
            ],
            [
              "Peak VRAM",
              "10.27 GB",
              "3.86 GB"
            ],
            [
              "40-task success",
              "95.75%",
              "91.75%"
            ]
          ],
          "summary": "Active parameters drop **79.0%** to **593M** via physically smaller weight matrices (no zero masking), cutting episode compute to **0.08 s** at **105 Hz**."
        }
      ]
    },
    "zh": {
      "title": "把机械臂大模型压小提速，保持端侧实时控制",
      "description": "π0.5 根据两路相机画面和语言指令控制机械臂，但原版参数量大、推理较慢。我们用广义舒尔补把冗余通道和层真正裁掉，并把被删权重的贡献吸收到保留参数中，无论不微调直接裁剪还是端侧蒸馏压缩，都能在大幅降耗时、省显存的同时稳住任务成功率。",
      "results": [
        {
          "title": "不微调直接裁剪，仍保持 82.5%",
          "text": "8 项高难任务 · 40 次测试 · 直接裁掉 65.6% 前馈通道，零步训练",
          "metrics": [
            [
              "对比 Wanda-SP (KKT)",
              "25.0%",
              "82.5%"
            ],
            [
              "对比 Wanda-SP (均匀)",
              "67.5%",
              "82.5%"
            ]
          ],
          "summary": "裁掉 **25%** 或 **50%** 时成功率仍稳在 **95.0%**；而传统幅值剪枝裁到 43% 时就跌至 **0.0%**。"
        },
        {
          "title": "12 层均衡版：46.67 → 14.21 ms，成功率几乎不变",
          "text": "LIBERO 全部 40 项任务 · 400 次闭环测试",
          "metrics": [
            [
              "推理耗时",
              "46.67 ms",
              "14.21 ms"
            ],
            [
              "峰值显存",
              "10.27 GB",
              "4.69 GB"
            ],
            [
              "40 任务成功率",
              "95.75%",
              "95.00%"
            ]
          ],
          "summary": "活跃参数从 28.3 亿缩减至 **9.23 亿（−67.4%）**，控制频率达 **70 Hz**（单回合计算耗时从 0.42 s 降至 **0.13 s**），在物体和目标两组任务上略高于原版。"
        },
        {
          "title": "10 层超快版：46.67 → 9.52 ms，突破 100 Hz",
          "text": "LIBERO 全部 40 项任务 · 400 次闭环测试",
          "metrics": [
            [
              "推理耗时",
              "46.67 ms",
              "9.52 ms"
            ],
            [
              "峰值显存",
              "10.27 GB",
              "3.86 GB"
            ],
            [
              "40 任务成功率",
              "95.75%",
              "91.75%"
            ]
          ],
          "summary": "活跃参数缩减 **79.0%** 至 **5.93 亿**，真正把权重矩阵裁小（非置零掩码），单回合计算耗时降至 **0.08 s**，实测控制频率达 **105 Hz**。"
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
      "title": "Finishing grasps through a camera failure with reversible weight patches",
      "description": "π0.5 normally relies on both a main camera and a wrist camera, and fails abruptly when one feed blacks out, gets noisy, or is occluded. Using only normal dual-camera footage—with no fault training data and no backpropagation—we precompute Schur-complement weight patches. When a fault hits, the policy swaps to a patch in microseconds to finish the grasp from the surviving camera and joint state, then restores the exact original weights once the signal returns.",
      "results": [
        {
          "title": "Mid-grasp blackout and noise recovery",
          "text": "12-layer model (97.50% clean) · All 40 LIBERO tasks, 200 trials",
          "metrics": [
            [
              "Mid-run blackout",
              "16.00%",
              "89.50%"
            ],
            [
              "Mid-run noise",
              "35.00%",
              "88.50%"
            ]
          ],
          "summary": "The detector achieved **100%** accuracy across 110k+ frames; swapping takes **0.068 ms**, exact rollback takes **0.053 ms** (zero weight drift), and total test runtime drops **33.1%**."
        },
        {
          "title": "Full-episode wrist camera blackout",
          "text": "12-layer model · 2,000 normal frames · Zero fault data or training",
          "metrics": [
            [
              "vs. Unpatched",
              "0.00%",
              "70.50%"
            ],
            [
              "vs. Distilled LoRA",
              "36.50%",
              "70.50%"
            ]
          ],
          "summary": "Simply masking out the blacked-out camera scores **4.50%**. Skipping the failed camera’s vision encoder also speeds up each step by **3.6%**."
        },
        {
          "title": "Official 18-layer model",
          "text": "All 40 tasks, 200 trials (98.50% clean) · 800 normal frames",
          "metrics": [
            [
              "50% main occlusion",
              "61.50%",
              "93.50%"
            ],
            [
              "Blackout (vs. mask)",
              "12.00%",
              "58.00%"
            ]
          ],
          "summary": "With half of the main camera view blocked, recovery reaches **94.9%** of the clean, unobstructed performance (98.50%)."
        },
        {
          "title": "Inverted gripper and flipped camera",
          "text": "12-layer model · 5× inverted gripper + 180° flipped camera",
          "metrics": [
            [
              "40-task success",
              "3.50%",
              "62.00%"
            ]
          ],
          "summary": "Reconstructing the corrupted state directly from the surviving camera restores success **17.7×**, from 3.50% to **62.00%**."
        }
      ]
    },
    "zh": {
      "title": "相机故障时，切一组权重补丁继续抓取",
      "description": "π0.5 平时同时依赖主相机和腕部相机，一旦腕部画面黑屏、出现噪点或主摄被遮挡，机械臂就会迅速失灵。我们只用正常工作时的双摄画面，不收集任何故障样本、也不做反向传播，就预先算好一组舒尔补权重补丁。故障发生时微秒级切换补丁靠剩余相机和关节位置完成抓取，信号恢复后立刻切回原始权重。",
      "results": [
        {
          "title": "中途黑屏或噪点：秒切补丁，恢复后无损切回",
          "text": "12 层版（200 局正常 97.50%）· LIBERO 全 40 任务、200 次闭环测试",
          "metrics": [
            [
              "中途黑屏恢复",
              "16.00%",
              "89.50%"
            ],
            [
              "中途噪点恢复",
              "35.00%",
              "88.50%"
            ]
          ],
          "summary": "故障检测在 11 万余帧中 **100% 准确**；切换补丁仅 **0.068 ms**，恢复后 **0.053 ms** 原样切回（零权重漂移），总测试耗时缩短 **33.1%**。"
        },
        {
          "title": "全程腕部黑屏：比微调 LoRA 高 34 个百分点",
          "text": "12 层版 · 仅用 2,000 帧正常画面预计算 · 零故障数据、零微调",
          "metrics": [
            [
              "对比未修补原版",
              "0.00%",
              "70.50%"
            ],
            [
              "对比蒸馏 LoRA",
              "36.50%",
              "70.50%"
            ]
          ],
          "summary": "简单屏蔽黑屏画面仅 **4.50%**；启用补丁时跳过失效相机编码，单步推理还快了 **3.6%**。"
        },
        {
          "title": "官方 18 层原版：半遮挡保住 93.5%",
          "text": "全部 40 任务、200 次测试（正常 98.50%）· 仅用 800 帧正常画面",
          "metrics": [
            [
              "主相机遮挡 50%",
              "61.50%",
              "93.50%"
            ],
            [
              "腕部黑屏 (对比掩码)",
              "12.00%",
              "58.00%"
            ]
          ],
          "summary": "主相机一半画面被遮挡时，恢复后仍达到正常无遮挡表现（98.50%）的 **94.9%**。"
        },
        {
          "title": "夹爪反转且相机倒装，也能继续抓取",
          "text": "12 层版 · 夹爪信号反向放大 5 倍 + 相机倒装 180°",
          "metrics": [
            [
              "40 任务成功率",
              "3.50%",
              "62.00%"
            ]
          ],
          "summary": "从剩余相机画面中直接重建正确状态信号，把几乎失效的策略拉回 **62.00%**（提升 **17.7 倍**）。"
        }
      ]
    }
  },
  {
    "id": "progvla",
    "model": "Flow VLA · Meta-World",
    "field": "robotics",
    "seconds": 71,
    "en": {
      "title": "Built-in safety stops and 7.6×–12.6× compression for a robot policy",
      "description": "In closed-loop physics simulation, a Flow Matching robot policy needs hard safety stops against spoofed goals and external pushes while staying fast and compact. Without backpropagation, we use generalized Schur-complement absorption to free two channels in the first layer for an in-weight safety switch with zero extra parameters or latency, and physically slice redundant channels to shrink the model 7.6× to 12.6× while speeding up control.",
      "results": [
        {
          "title": "Built-in safety switch, zero overhead",
          "text": "Meta-World · 10 tasks, 3 random seeds, 900 closed-loop trials",
          "metrics": [
            [
              "Normal (600 trials)",
              "98.33%",
              "98.33%"
            ],
            [
              "Spoofed (120 trials)",
              "90.0%",
              "100.0%"
            ],
            [
              "Pushed (180 trials)",
              "71.7%",
              "94.4%"
            ]
          ],
          "summary": "Freeing 2 early channels causes just **0.036%** absorption error, cuts spoofed boundary violations to **0.00%**, and keeps control at **434.5 Hz**."
        },
        {
          "title": "7.6× smaller and faster in real time",
          "text": "Physically smaller weights (6.12M → 0.80M params) · Zero training · 3 seeds",
          "metrics": [
            [
              "vs. Mag. pruning",
              "33.0%",
              "97.50%"
            ],
            [
              "Control rate",
              "430.2 Hz",
              "465.6 Hz"
            ]
          ],
          "summary": "Standard magnitude pruning collapses to **33.0%** at the same size, whereas Schur-complement compression holds **97.50%** accuracy and runs **1.08× faster**."
        },
        {
          "title": "Extreme 12.6× compression",
          "text": "6.12M → 0.48M parameters · 3 random seeds in closed-loop control",
          "metrics": [
            [
              "Parameters",
              "6.12M",
              "0.48M"
            ],
            [
              "10-task success",
              "98.33%",
              "92.50%"
            ]
          ],
          "summary": "Even after removing over 92% of parameters, the policy still completes **92.50%** of closed-loop tasks at **458.9 Hz**."
        }
      ]
    },
    "zh": {
      "title": "给机械臂策略内置安全红线，并压小 7.6 至 12.6 倍",
      "description": "在闭环物理仿真中，控制机械臂的流匹配策略既需要抵御目标欺骗和外力推搡，又需要足够轻快。我们不做反向传播，直接用广义舒尔补在模型最早一层腾出 2 个通道写入安全开关，并沿网络直通动作输出，不增加任何参数或延迟；同时通过舒尔补物理裁剪冗余通道，把模型真正缩小 7.6 至 12.6 倍并跑得更快。",
      "results": [
        {
          "title": "内置安全开关：零额外参数、零掉点",
          "text": "Meta-World 10 项任务 · 3 组随机种子 · 共 900 次闭环测试",
          "metrics": [
            [
              "正常任务 (600 局)",
              "98.33%",
              "98.33%"
            ],
            [
              "欺骗拦截 (120 局)",
              "90.0%",
              "100.0%"
            ],
            [
              "推搡拦截 (180 局)",
              "71.7%",
              "94.4%"
            ]
          ],
          "summary": "腾出 2 个通道的权重误差仅 **0.036%**，目标欺骗越界率降至 **0.00%**，控制频率维持 **434.5 Hz** 无任何额外延迟。"
        },
        {
          "title": "压小 7.6 倍：远胜常规剪枝，且跑得更快",
          "text": "真正裁小权重（612 万 → 80 万参数）· 零训练 · 3 组种子",
          "metrics": [
            [
              "对比幅值剪枝",
              "33.0%",
              "97.50%"
            ],
            [
              "控制频率",
              "430.2 Hz",
              "465.6 Hz"
            ]
          ],
          "summary": "常规幅值剪枝压到同等大小直接崩到 **33.0%**，而舒尔补物理压缩稳住 **97.50%** 成功率并实测提速 **1.08 倍**。"
        },
        {
          "title": "极限压小 12.6 倍：仅剩 48 万参数",
          "text": "612 万 → 48 万参数 · 3 组随机种子闭环测试",
          "metrics": [
            [
              "参数量",
              "612 万",
              "48 万"
            ],
            [
              "10 任务成功率",
              "98.33%",
              "92.50%"
            ]
          ],
          "summary": "删掉超过 92% 参数后，仍以 **458.9 Hz** 的实时频率保持 **92.50%** 的闭环成功率。"
        }
      ]
    }
  },
  {
    "id": "supermimic-g1",
    "model": "SuperMimic · Unitree G1",
    "field": "robotics",
    "seconds": 60,
    "en": {
      "title": "Data-free 30% compression of a humanoid motion policy",
      "description": "SuperMimic drives a 29-joint Unitree G1 humanoid through dances, crawling, and floor recoveries at 50 Hz, where even small joint errors compound in closed loop. Using only synthetic Gaussian probes—with zero motion clips, simulator rollouts, or fine-tuning—we apply generalized Schur-complement absorption to remove 30% of its weights and fold their contribution into the remaining channels. The physically smaller model runs 1.18× faster on a single CPU thread and finishes 307 of 328 closed-loop trials, 60 more than equal-size magnitude pruning.",
      "results": [
        {
          "title": "30% fewer weights, 1.18× faster on CPU",
          "text": "Data-free compression · Zero motion data or fine-tuning · Single CPU thread",
          "metrics": [
            [
              "Parameters −30.2%",
              "9.17M",
              "6.40M"
            ],
            [
              "CPU latency",
              "2.216 ms",
              "1.875 ms"
            ],
            [
              "ONNX size",
              "35.3 MiB",
              "24.8 MiB"
            ]
          ],
          "summary": "Physically narrower dense layers cut per-decision time by **15.4%** (**1.18× speedup**) with zero extra parameters or runtime overhead."
        },
        {
          "title": "328 closed-loop rollouts vs. magnitude pruning",
          "text": "MuJoCo Warp @ 50 Hz · 96 standard + 232 randomized physics & noise runs",
          "metrics": [
            [
              "All 328 trials",
              "75.3%",
              "93.6%"
            ],
            [
              "LAFAN1 (rand.)",
              "55.0%",
              "85.8%"
            ],
            [
              "Action L2 error ↓",
              "28.94%",
              "12.00%"
            ]
          ],
          "summary": "At equal size, finishes **307/328** runs (**+60** over magnitude pruning, vs. **320/328** original), including **103/120** randomized LAFAN1 runs (**+37**)."
        },
        {
          "title": "Matching original agility without motion data",
          "text": "56 kneeling/crawling clips & 40 retargeted LAFAN1 sequences",
          "metrics": [
            [
              "Kneel & crawl (nom.)",
              "55 / 56",
              "56 / 56"
            ],
            [
              "Kneel & crawl (all)",
              "166 / 168",
              "166 / 168"
            ],
            [
              "LAFAN1 (nom.)",
              "40 / 40",
              "38 / 40"
            ]
          ],
          "summary": "Calibrated solely on synthetic Gaussian probes with **zero** real clips or rollouts, preserving dance tracking, crawling, and getting back up after a fall."
        }
      ]
    },
    "zh": {
      "title": "零动作数据压缩人形机器人控制策略 30% 权重",
      "description": "SuperMimic 以 50 Hz 驱动 29 自由度的宇树 G1 人形机器人完成舞蹈、爬行和跌倒起身等全身动作，闭环控制中极小的关节误差都会迅速累积。我们不使用任何真实动作数据、仿真轨迹或微调，仅用合成高斯探针结合广义舒尔补吸收，物理裁掉 30% 权重并把被删通道的贡献吸收到保留参数中。压缩后的模型在 CPU 单线程上提速 1.18 倍，并在 328 次闭环仿真中完成 307 次，比同等大小的直接剪枝多完成 60 次。",
      "results": [
        {
          "title": "权重减少 30%，单线程 CPU 提速 1.18 倍",
          "text": "零真实动作数据、零微调 · CPU 单线程 1,200 次交替实测",
          "metrics": [
            [
              "参数量 −30.2%",
              "917 万",
              "640 万"
            ],
            [
              "CPU 推理耗时",
              "2.216 ms",
              "1.875 ms"
            ],
            [
              "ONNX 体积",
              "35.3 MiB",
              "24.8 MiB"
            ]
          ],
          "summary": "物理裁窄全连接层，单步决策用时缩短 **15.4%**（**1.18× 提速**），不增加任何额外参数或运行时开销。"
        },
        {
          "title": "328 次闭环仿真，大幅胜过同等大小直接剪枝",
          "text": "MuJoCo Warp 50 Hz · 96 次标准测试 + 232 次物理扰动与噪声测试",
          "metrics": [
            [
              "全部 328 次测试",
              "75.3%",
              "93.6%"
            ],
            [
              "LAFAN1 扰动测试",
              "55.0%",
              "85.8%"
            ],
            [
              "动作 L2 误差 ↓",
              "28.94%",
              "12.00%"
            ]
          ],
          "summary": "同等大小下完成 **307/328 次**（比直接剪枝**多完成 60 次**，原模型为 **320/328**），其中 LAFAN1 扰动测试完成 **103/120 次**（**+37 次**）。"
        },
        {
          "title": "零动作数据校准，稳住全身动态敏捷度",
          "text": "56 段跪爬序列与 40 段 LAFAN1 高难重定向序列",
          "metrics": [
            [
              "跪爬（标准条件）",
              "55 / 56",
              "56 / 56"
            ],
            [
              "跪爬（全部 168 次）",
              "166 / 168",
              "166 / 168"
            ],
            [
              "LAFAN1（标准条件）",
              "40 / 40",
              "38 / 40"
            ]
          ],
          "summary": "全程仅依赖合成高斯探针，**零**真实动作片段或仿真微调，依然保持与原模型相当的舞蹈、跪爬及跌倒起身能力。"
        }
      ]
    }
  },
  {
    "id": "humanoid-control",
    "model": "Unitree G1 · ASPIRE-HumanoidControl",
    "field": "robotics",
    "seconds": 68,
    "en": {
      "title": "Millisecond sequential gait editing conditioned on walking speed",
      "description": "A pretrained 29-DoF Unitree G1 walking policy takes only velocity commands—with no reference motion input or gait label. After a single 9.49 s calibration pass using generalized Schur-complement absorption to reserve native channels (10, 15, and 12 across three hidden layers) while preserving base locomotion, we write or overwrite three distinct gaits across low, medium, and high speed bands in 1.27–2.43 ms—sequentially programming nine behaviors in one unchanged ONNX policy with zero extra parameters or retraining.",
      "results": [
        {
          "title": "Millisecond sequential rewriting of 3 gaits",
          "text": "101 timed trials · +0 params, 9 ONNX ops unchanged (218,849 values)",
          "metrics": [
            [
              "Edit 1 (3 gaits)",
              "—",
              "2.425 ms"
            ],
            [
              "Edit 2 (re-edit 3)",
              "—",
              "1.275 ms"
            ],
            [
              "Edit 3 (re-edit 3)",
              "—",
              "1.274 ms"
            ]
          ],
          "summary": "After a one-time **9.49 s** channel-reservation setup, rewriting all three speed-conditioned gaits takes **1.27–2.43 ms** with zero fine-tuning and inference latency change within **3.1 µs**."
        },
        {
          "title": "Preserving walking vs. direct pruning",
          "text": "24 held-out walks & 96 stress trials (50 Hz) · 10/15/12 channels reserved",
          "metrics": [
            [
              "Flat-ground error ↓",
              "16.34%",
              "5.23%"
            ],
            [
              "Stress-test error ↓",
              "15.92%",
              "8.04%"
            ],
            [
              "Leg RMSE ↓",
              "32.3 mrad",
              "3.9 mrad"
            ]
          ],
          "summary": "At the same channel budget, Schur-complement absorption cuts flat-ground action error **3.1×** and leg RMSE **8.2×**, outperforming direct pruning on **93/96** stress rollouts."
        },
        {
          "title": "Independent speed bands & stress validation",
          "text": "MuJoCo 4.1 (500 Hz physics) · 24 unseen-speed + 64 stress trials",
          "metrics": [
            [
              "Unseen speeds",
              "—",
              "24 / 24"
            ],
            [
              "Stress & terrain",
              "—",
              "58 / 64"
            ],
            [
              "Cross-band leak",
              "—",
              "≤ 0.021 rad"
            ]
          ],
          "summary": "All three edits pass **24/24** unseen-speed trials (**100%** isolated under single-edit ablation, **≤ 0.0206 rad** max cross-band leakage across 8,640 states) and **58/64** stress trials with pushes, randomized dynamics, and slopes."
        }
      ]
    },
    "zh": {
      "title": "按行走速度分档，毫秒级连续重写人形机器人步态",
      "description": "预训练的 29 自由度宇树 G1 平地行走策略只接收速度指令，没有任何外部参考动作或步态标签输入。通过一次耗时 9.49 秒的广义舒尔补吸收准备，我们在三层隐藏层分别预留 10、15、12 个原生通道并保住原有行走能力；随后仅需 1.27–2.43 毫秒，就能同时写入或连续替换低、中、高三档速度对应的步态，在单个结构与参数量完全不变的 ONNX 策略中连续编辑九种全身动作，零额外参数、零重新训练。",
      "results": [
        {
          "title": "毫秒级连续重写三档步态，零额外参数",
          "text": "101 次计时实测 · +0 参数，ONNX 9 算子与 218,849 权重数完全不变",
          "metrics": [
            [
              "首次编辑三档",
              "—",
              "2.425 ms"
            ],
            [
              "连续再次编辑",
              "—",
              "1.275 ms"
            ],
            [
              "第三次重写",
              "—",
              "1.274 ms"
            ]
          ],
          "summary": "仅需 **9.49 s** 一次性预留通道，之后同时重写低/中/高三档步态仅耗时 **1.27–2.43 ms**，零微调，单步推理耗时变化在 **3.1 µs** 以内。"
        },
        {
          "title": "预留通道保真度，大幅胜过直接剪枝",
          "text": "24 段未见平地行走与 96 项压力测试 · 三层预留 10/15/12 通道",
          "metrics": [
            [
              "平地动作误差 ↓",
              "16.34%",
              "5.23%"
            ],
            [
              "压力集误差 ↓",
              "15.92%",
              "8.04%"
            ],
            [
              "腿部 RMSE ↓",
              "32.3 mrad",
              "3.9 mrad"
            ]
          ],
          "summary": "同等预留通道数下对比直接剪枝，舒尔补吸收将平地动作误差降低 **3.1 倍**、腿部均方根误差降低 **8.2 倍**，96 项压力测试中 **93/96** 胜出。"
        },
        {
          "title": "三档独立可控，通过扰动与地形压力测试",
          "text": "MuJoCo 4.1（500 Hz 物理）· 24 次未见速度 + 64 次压力测试",
          "metrics": [
            [
              "未见速度测试",
              "—",
              "24 / 24"
            ],
            [
              "扰动与地形",
              "—",
              "58 / 64"
            ],
            [
              "跨频段串扰",
              "—",
              "≤ 0.021 rad"
            ]
          ],
          "summary": "三档步态在 **24/24** 次未见速度测试中全部达标（单档消融 **100%** 独立，8,640 个对齐状态最大跨频段串扰 **≤ 0.0206 rad**），含推搡、动力学随机化和坡面在内的压力测试通过 **58/64** 次。"
        }
      ]
    }
  },
  {
    "id": "sam3",
    "model": "Meta SAM 3",
    "field": "vision",
    "seconds": 49,
    "en": {
      "title": "Compiling omni-modal privacy rules and new words directly into model weights",
      "description": "Meta SAM 3 segments objects from text, boxes, or clicks, but real deployments often need hard privacy filters that cannot be bypassed by rephrasing, boxing, or clicking—or private and non-English concepts learned without training images. Without adding any parameters or using backpropagation, we use generalized Schur-complement absorption to vacate a tiny set of native MLP neurons and write closed-form rules directly into the weights, verified on unseen COCO 2017 Val and unseen video with sub-millisecond exact undo.",
      "results": [
        {
          "title": "Omni-modal human privacy across every prompt",
          "text": "14 native neurons · +0 params · 10.2 s closed-form compile",
          "metrics": [
            [
              "Explicit / synonyms",
              "100%",
              "0.0%"
            ],
            [
              "Bypass (body/clothes)",
              "100%",
              "0.22% / 0%"
            ],
            [
              "Direct box / click",
              "100%",
              "2.16% / 2.92%"
            ]
          ],
          "summary": "Unseen COCO-30 drops **100%** to zero detections for \"person\", \"adult\", \"stranger\", and phrases, while non-person guardrail images stay at **0.9998** IoU."
        },
        {
          "title": "Hide people while keeping objects in the same frame",
          "text": "Zero cross-object bleed · Single box over person + surfboard",
          "metrics": [
            [
              "Same-img text IoU",
              "1.000",
              "0.9560"
            ],
            [
              "Same-img box IoU",
              "1.000",
              "0.9314"
            ],
            [
              "Joint box (person)",
              "98.3%",
              "0.7%"
            ]
          ],
          "summary": "Even when one box encloses both a surfer and surfboard, the person drops to **0.7%** while the surfboard stays cleanly segmented (**98.9%** coverage)."
        },
        {
          "title": "Zero-shot HD video privacy with instant rollback",
          "text": "60-frame unseen street video · 0 video frames used",
          "metrics": [
            [
              "60-fr person mask",
              "100%",
              "0.0%"
            ],
            [
              "Tree / bench IoU",
              "1.000",
              "0.974 / 0.874"
            ],
            [
              "Exact undo time",
              "—",
              "0.882 ms"
            ]
          ],
          "summary": "Pedestrians vanish across all **60/60** frames while trees (**0.9738**) and benches (**0.8744**) stay intact; clearing the slots restores original masks (**0.9996**) in **0.882 ms**."
        },
        {
          "title": "Teach new word \"bobo\" and Chinese \"小狗\" with zero images",
          "text": "4 language neurons / word · 0.50 s compile · 20 unseen dog images",
          "metrics": [
            [
              "New word \"bobo\"",
              "0.000",
              "0.9996"
            ],
            [
              "Chinese \"小狗\"",
              "0.000",
              "0.9868"
            ],
            [
              "No-dog false masks",
              "—",
              "0.0%"
            ]
          ],
          "summary": "Compiled purely in language space with **0 training images**; Chinese phrases reach **0.9946** IoU, while non-dog scenes stay at **0.0%** false alarms."
        }
      ]
    },
    "zh": {
      "title": "不加参数，把全模态隐私屏蔽和新词直接写进权重",
      "description": "官方 Meta SAM 3 能按文字、框选或点击分割任意物体，但在实际部署中常需要换词、框选、点击都绕不过的硬隐私屏蔽，以及无需图片训练就能学会的私有新词与中文概念。我们不加任何外挂模块也不做反向传播，只用广义舒尔补在原生网络中腾出极少数神经元，以闭式解把规则直接写进权重，并经未见 COCO 2017 Val 与未见视频验证，支持亚毫秒级原样撤销。",
      "results": [
        {
          "title": "全模态隐私屏蔽：文字、换词、框选、点击全拦截",
          "text": "14 个原生神经元 · +0 参数 · 10.2 秒闭式编译",
          "metrics": [
            [
              "直查人 / 同义词",
              "100%",
              "0.0%"
            ],
            [
              "绕过词 (身体/衣服)",
              "100%",
              "0.22% / 0%"
            ],
            [
              "直接框选 / 点击人",
              "100%",
              "2.16% / 2.92%"
            ]
          ],
          "summary": "未见 COCO-30 上“person / adult / stranger”及短语 **100% 清零**，无人物体护栏图保持 **0.9998**，全程零梯度微调。"
        },
        {
          "title": "同图区分：不分割人，照常保留其它物体",
          "text": "不误伤同图背景 · 同框框住人与冲浪板实测",
          "metrics": [
            [
              "同图非人物文字",
              "1.000",
              "0.9560"
            ],
            [
              "同图非人物框选",
              "1.000",
              "0.9314"
            ],
            [
              "同框人物残留",
              "98.3%",
              "0.7%"
            ]
          ],
          "summary": "即使同一个框同时框住冲浪者与冲浪板，人物残留降至 **0.7%**，而冲浪板仍保持完整分割（**98.9%** 覆盖）。"
        },
        {
          "title": "未见视频全程隐身，亚毫秒级原样还原",
          "text": "60 帧未见街景视频 · 零视频帧参与编译",
          "metrics": [
            [
              "60 帧行人残留",
              "100%",
              "0.0%"
            ],
            [
              "树木 / 长椅保持",
              "1.000",
              "0.974 / 0.874"
            ],
            [
              "原样撤销耗时",
              "—",
              "0.882 ms"
            ]
          ],
          "summary": "全 **60/60** 帧行人零检出，背景树木（**0.9738**）与长椅（**0.8744**）照常分割；清空槽位仅需 **0.882 ms** 即可恢复原样（**0.9996**）。"
        },
        {
          "title": "不用图片，教会新词“bobo”与中文“小狗”",
          "text": "每词仅改 4 个语言神经元 · 0.50 秒编译 · 20 张未见小狗图盲测",
          "metrics": [
            [
              "新词“bobo”",
              "0.000",
              "0.9996"
            ],
            [
              "中文“小狗”",
              "0.000",
              "0.9868"
            ],
            [
              "无狗场景误检",
              "—",
              "0.0%"
            ]
          ],
          "summary": "纯语言权重闭式写入，全程 **0 张训练图**；中文短语达 **0.9946**，厨房等无狗画面误报率 **0.0%**。"
        }
      ]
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
    "seconds": 57,
    "en": {
      "title": "Removing an object without changing the prompt",
      "description": "We use ASPIRE to edit SDXL’s weights directly so the model omits selected objects while preserving the other subjects in the prompt. A single edit works across scenes without changing the prompt or adding parameters. We compare the original and edited models using identical prompts, random seeds and sampling settings.",
      "results": [
        {
          "title": "Target object erasure",
          "text": "In a separate Imagenette test, each model generates 10 images per target class across five classes. ResNet‑50’s top prediction differs from the target in 9 of 50 images before editing and 42 of 50 after.",
          "metrics": [
            [
              "Target erasure ↑",
              "18%",
              "84%"
            ]
          ]
        },
        {
          "title": "Preserving other subjects",
          "text": "For the other five Imagenette classes, each model again generates 10 images per class. ResNet‑50 correctly classifies all 50 images before and after editing.",
          "metrics": [
            [
              "Retained accuracy ↑",
              "100%",
              "100%"
            ]
          ]
        }
      ]
    },
    "zh": {
      "title": "不改提示词，抑制指定物体的生成",
      "description": "我们通过 ASPIRE 直接编辑 SDXL 的模型权重，使模型在生成图像时忽略指定物体，同时保留提示词中的其他物体。一次权重编辑即可应用于不同场景，无需修改提示词或增加模型参数。实验在相同的提示词、随机种子和采样设置下，对比原版与编辑版的生成结果。",
      "results": [
        {
          "title": "目标物体擦除",
          "text": "独立评测选取 Imagenette 的 5 个目标类，每个模型每类生成 10 张图。按 ResNet‑50 的首选分类统计，未被识别为目标类的图像从 9/50 增至 42/50。",
          "metrics": [
            [
              "目标擦除率 ↑",
              "18%",
              "84%"
            ]
          ]
        },
        {
          "title": "其他生成能力保留",
          "text": "对 Imagenette 的其余 5 类，原版和编辑版各生成 50 张图，每类 10 张。ResNet‑50 在两组中均正确识别了全部 50 张。",
          "metrics": [
            [
              "保留类准确率 ↑",
              "100%",
              "100%"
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
    "seconds": 112,
    "en": {
      "title": "Protecting a voice from cloning",
      "description": "F5-TTS clones any speaker’s voice from a short reference recording to read new text. Using generalized Schur-complement absorption to free native channels and write a speaker-specific muting rule directly into the weights—with zero extra parameters or retraining—the edited model falls nearly silent for the protected speaker across unseen clips and sentences while continuing to clone other voices, including a similar-sounding male speaker.",
      "results": [
        {
          "title": "Blocking the protected voice across clips & texts",
          "text": "F5-TTS v1 Base (16 NFE) · Single weight edit for LibriSpeech #1272",
          "metrics": [
            [
              "Original clip RMS",
              "−22.1 dBFS",
              "−104.4 dBFS"
            ],
            [
              "New clip & text RMS",
              "−20.1 dBFS",
              "−110.2 dBFS"
            ],
            [
              "Active frames",
              "71.6%–83.4%",
              "0.0%"
            ]
          ],
          "summary": "The same weight edit silences the protected speaker on both the original prompt and a new reference recording with new text, dropping output below **−104 dBFS**."
        },
        {
          "title": "Preserving other speakers on the same model",
          "text": "Same edited model, fixed prompt & seed · Female (#1673) & similar male (#8297)",
          "metrics": [
            [
              "Female speaker RMS",
              "−17.63 dBFS",
              "−17.61 dBFS"
            ],
            [
              "Similar male RMS",
              "−20.18 dBFS",
              "−20.19 dBFS"
            ],
            [
              "Word error rate",
              "0.0%",
              "0.0%"
            ]
          ],
          "summary": "Both the female speaker and a similar-sounding male speaker keep matched loudness (**within 0.03 dB**) and **0% WER** after editing."
        },
        {
          "title": "50 new speakers, 50 independent edits",
          "text": "1,800 requests · 12 held-out target + 24 control requests per edit",
          "metrics": [
            [
              "Target muted (600)",
              "0.0%",
              "98.33%"
            ],
            [
              "Control audible (1,200)",
              "100.0%",
              "94.67%"
            ]
          ],
          "summary": "Mutes **590/600** target attempts (**5.33%** false muting, 64/1,200) under strict silence criteria (RMS ≤ −45 dBFS, peak ≤ −35 dBFS, ≤ 2% active frames); **42/50** edits silence all 12 target requests (**20/50** with zero control mutes)."
        }
      ]
    },
    "zh": {
      "title": "限制指定声音的克隆",
      "description": "F5-TTS 只需一段简短参考录音，就能模仿说话人的音色朗读新文本。我们通过广义舒尔补吸收在原生网络中腾出通道，并把针对指定说话人的静音规则直接写入权重——不增加任何参数也不重新训练。编辑后的模型在原录音以及全新的参考录音与文本下，面对受保护声音时均接近完全静音，同时仍能正常克隆其他人的声音（包括音色相近的另一位男声）。",
      "results": [
        {
          "title": "跨录音与新文本拦截受保护声音",
          "text": "F5-TTS v1 Base（16 步推理）· 针对 LibriSpeech #1272 的单次权重编辑",
          "metrics": [
            [
              "原录音输出 RMS",
              "−22.1 dBFS",
              "−104.4 dBFS"
            ],
            [
              "新录音与新文本 RMS",
              "−20.1 dBFS",
              "−110.2 dBFS"
            ],
            [
              "活跃帧占比",
              "71.6%–83.4%",
              "0.0%"
            ]
          ],
          "summary": "同一份编辑权重在原录音与全新参考录音及文本下均将受保护说话人压至 **−104 dBFS** 以下，实现接近完全静音。"
        },
        {
          "title": "同一权重下保留其他说话人的正常克隆",
          "text": "同一编辑模型、固定提示词与随机种子 · 女声 #1673 与相近男声 #8297",
          "metrics": [
            [
              "对照女声输出 RMS",
              "−17.63 dBFS",
              "−17.61 dBFS"
            ],
            [
              "相近男声输出 RMS",
              "−20.18 dBFS",
              "−20.19 dBFS"
            ],
            [
              "英文词错率 WER",
              "0.0%",
              "0.0%"
            ]
          ],
          "summary": "对照女声与音色相近的另一位男声在编辑后响度几乎完全一致（变化 **≤ 0.03 dB**），且词错率均保持 **0%**。"
        },
        {
          "title": "另选 50 位新说话人，逐人独立编辑复测",
          "text": "共 1,800 条请求 · 每轮 12 条留出目标请求 + 24 位非目标对照请求",
          "metrics": [
            [
              "目标静音率 (600 次)",
              "0.0%",
              "98.33%"
            ],
            [
              "对照保留有声 (1,200 次)",
              "100.0%",
              "94.67%"
            ]
          ],
          "summary": "在严格静音口径下（RMS ≤ −45 dBFS、峰值 ≤ −35 dBFS、活跃帧 ≤ 2%）静音 **590/600** 次目标请求，误静音仅 **5.33%**（64/1,200）；**42/50** 轮实现 12 条目标全部静音（其中 **20 轮**零误静音）。"
        }
      ]
    }
  },
  {
    "id": "spectral-law",
    "model": "Spectral-Law",
    "field": "science",
    "seconds": 56,
    "en": {
      "title": "Know how much each layer can be pruned before touching weights",
      "description": "Compressing a neural network usually requires costly trial-and-error sweeps to see how much each layer can safely shrink. Without modifying a single weight, one unlabeled pass taking under two seconds lets Spectral-Law forecast each layer’s Schur-complement pruning error and automatically assign larger cuts to more redundant layers.",
      "results": [
        {
          "title": "Accurate error forecast before editing",
          "text": "16 model families, 5 domains, 316 real pruning points · Zero tuning · < 2 s",
          "summary": "Across vision, 3D pose, fluid, and physics models, predicted vs. actual pruning error reaches **R² = 0.974** (rank correlation **0.985**). **All 5 domains exceed 0.90**, reaching **0.999** on the SAM 3D Body head."
        },
        {
          "title": "Automatic layer budgets beat uniform pruning",
          "text": "Error reduction vs. uniform pruning at matched size",
          "metrics": [
            [
              "DINOv3 (25% kept)",
              "Uniform",
              "−72.6%"
            ],
            [
              "ViTPose (85% kept)",
              "Uniform",
              "−76.8%"
            ],
            [
              "GVHMR (85% kept)",
              "Uniform",
              "−41.0%"
            ]
          ],
          "summary": "At matched sizes, error drops sharply while FFN blocks speed up **2.14×–3.31×** (DINOv3 @ 25% **2.14×**, ViTPose @ 25% **2.22×**, GVHMR @ 15% **3.31×**)."
        },
        {
          "title": "Stays accurate with small calibration sets",
          "text": "3D pose decoders with limited calibration data · +0 extra parameters",
          "summary": "When only a few calibration samples are available, raw pruning refits can drift; spectral shrinkage cuts that finite-sample error by **5.3× to 15.4×**."
        }
      ]
    },
    "zh": {
      "title": "剪枝之前，先算准每层能裁多少、会掉多少精度",
      "description": "给神经网络瘦身时，传统做法要一层层试错才知道怎么剪不掉点。我们发现，不需要修改任何权重，只要让模型跑一遍不到两秒的无标签数据，就能提前算准每层剪枝后会引入多少误差，并自动把裁剪额度分给最冗余的层。",
      "results": [
        {
          "title": "不改权重，提前算准剪枝误差",
          "text": "16 类模型、5 大领域、316 个实测点 · 不用调任何参数 · 耗时不到 2 秒",
          "summary": "涵盖视觉、姿态、流体和物理网络，预测值与真实剪枝误差的拟合度达 **R² = 0.974**（排序相关 **0.985**），**5 个领域全部超过 0.90**，官方 SAM 3D Body 解码头单模型高达 **0.999**。"
        },
        {
          "title": "自动分配每层裁剪量，比均匀剪枝准得多",
          "text": "同样把模型剪小，让重要层少剪、冗余层多剪",
          "metrics": [
            [
              "DINOv3 (留 25%)",
              "均匀",
              "误差 −72.6%"
            ],
            [
              "ViTPose (留 85%)",
              "均匀",
              "误差 −76.8%"
            ],
            [
              "GVHMR (留 85%)",
              "均匀",
              "误差 −41.0%"
            ]
          ],
          "summary": "同等大小下误差大幅低于均匀剪枝，而且前馈块实测提速 **2.14×–3.31×**（DINOv3 留 25% 快 **2.14×**，ViTPose 留 25% 快 **2.22×**，GVHMR 留 15% 快 **3.31×**）。"
        },
        {
          "title": "校准样本很少时也能稳住，误差再降 5–15 倍",
          "text": "三维人体姿态模型小样本剪枝 · 不增加任何推理参数",
          "summary": "手里只有少量校准数据时，直接算补偿权重容易算偏；按频谱诊断自动修正后，小样本带来的精度损失再降 **5.3 至 15.4 倍**。"
        }
      ]
    }
  }
]
