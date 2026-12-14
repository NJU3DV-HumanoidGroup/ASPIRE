const stories = [
  {
    "id": "pi05-prog",
    "model": "π0.5",
    "field": "robotics",
    "seconds": 82,
    "en": {
      "title": "Physical edge compression and native safety gating for π0.5",
      "description": "Original model: official dual-camera π0.5 (pi05_libero_finetuned, 3,616.76M total / 2,826.79M active params across 27 SigLIP layers, 18 PaliGemma layers, 18 Action Expert layers, and 10 ODE steps), evaluated across all 40 closed-loop LIBERO tasks (400 episodes, 95.75% SR at 46.67 ms compiled / 107.41 ms eager, 10.27 GB VRAM). Edit: using pure G-Schur, we physically slice FFN widths and depths (zero 0-masking) while folding pruned weights into retained parameters—beating Wanda-SP KKT by +57.5 pp under strictly zero-finetune 65.6% FFN pruning—export 3.28× balanced (Bal12-K4) and 4.90× ultra-fast (Ultra10-K3) edge checkpoints via flow straightening, and vacate two native Expert FFN channels (#3351, #3362; 0.0018% error) to embed a +0-parameter Half-Space Gating safety switch.",
      "results": [
        {
          "title": "Strictly zero-FT FFN slicing",
          "text": "8-task LIBERO subset (40 ep) · 25% / 50% / 65.6% FFN pruned · 0 gradient steps",
          "metrics": [
            [
              "vs. Wanda-SP KKT (65.6%)",
              "25.0%",
              "82.5% (+57.5 pp)"
            ],
            [
              "vs. Uniform Wanda-SP",
              "67.5%",
              "82.5% (+15.0 pp)"
            ]
          ],
          "summary": "At **25% / 50%** pruning, G-Schur (OAS + zero-bias refit + KKT) holds **95.0%** (Wanda-SP KKT drops 95.0% → 67.5%; 43% magnitude collapses to **0.0%**). All 0-Schur columns verified **max_diff = 0.0**."
        },
        {
          "title": "12-layer balanced policy (Bal12-K4)",
          "text": "All 40 LIBERO tasks (400 ep) · 18L SigLIP / 12L VLM & Expert / K=4 ODE",
          "metrics": [
            [
              "Compiled latency (3.28×)",
              "46.67 ms",
              "14.21 ms (70.36 Hz)"
            ],
            [
              "Active params / VRAM",
              "2.83B · 10.27 GB",
              "922.93M · 4.69 GB"
            ],
            [
              "40-task closed-loop SR",
              "95.75% (383/400)",
              "95.00% (380/400)"
            ]
          ],
          "summary": "Eager latency drops **3.19×** (107.41 → **33.63 ms**); active params **−67.4%**, VRAM **−54.3%**. Surpasses official π0.5 on **Object (98.0% vs. 96.0%)** and **Goal (96.0% vs. 95.0%)**."
        },
        {
          "title": "10-layer ultra-fast policy (Ultra10-K3)",
          "text": "All 40 LIBERO tasks (400 ep) · 14L SigLIP / 10L VLM & Expert / K=3 ODE",
          "metrics": [
            [
              "Compiled latency (4.90×)",
              "46.67 ms",
              "9.52 ms (105.00 Hz)"
            ],
            [
              "Active params / VRAM",
              "2.83B · 10.27 GB",
              "593.28M · 3.86 GB"
            ],
            [
              "40-task closed-loop SR",
              "95.75% (383/400)",
              "91.75% (367/400)"
            ]
          ],
          "summary": "Eager latency drops **4.71×** (107.41 → **22.82 ms**); active params **−79.0%**, peak VRAM **−62.4%**, delivering **105.00 chunk Hz** via true physical tensor slicing."
        },
        {
          "title": "2-slot native G-Schur safety gate",
          "text": "Final Action Expert FFN (#3351, #3362) · Half-Space Gating · +0 params, +0 µs",
          "metrics": [
            [
              "Hazard retreat trigger",
              "No gate",
              "100.0% (+Z lift)"
            ],
            [
              "40-task closed-loop SR",
              "—",
              "96.50% (193/200)"
            ]
          ],
          "summary": "G-Schur vacates 2 native channels with **0.0018%** absorption error, achieving **0.0%** safe-zone false triggers and immediate **+Z** retreat in libero_object:3 perturbation."
        }
      ]
    },
    "zh": {
      "title": "π0.5 的纯 G-Schur 物理端侧压缩与原生安全门控",
      "description": "原始模型为官方双视角 π0.5（pi05_libero_finetuned，3,616.76M 总参数 / 2,826.79M 活跃参数，含 27 层 SigLIP、18 层 PaliGemma、18 层 Action Expert 与 10 步 ODE），在全 40 项 LIBERO 闭环任务（400 局）取得 95.75% 成功率（编译态 46.67 ms / Eager 107.41 ms，峰值显存 10.27 GB）。我们采用纯 G-Schur 实施真张量物理切片（零掩码）并将冗余权重贡献吸收进保留参数：在严格零微调 65.6% FFN 剪枝下领先 Wanda-SP KKT +57.5 pp；结合流步拉直导出 3.28× 均衡版（Bal12-K4）与 4.90× 超快版（Ultra10-K3）；并在末层 Action Expert FFN 腾出 2 个原生通道（#3351, #3362，吸收误差 0.0018%）写入 +0 参数、零延迟的 Half-Space Gating 安全红线。",
      "results": [
        {
          "title": "严格零微调 FFN 宽度切片",
          "text": "8 项高难 LIBERO 子集（40 局）· 25% / 50% / 65.6% 切片 · 零梯度微调",
          "metrics": [
            [
              "对比 Wanda-SP KKT (65.6%)",
              "25.0%",
              "82.5% (+57.5 pp)"
            ],
            [
              "对比均匀 Wanda-SP",
              "67.5%",
              "82.5% (+15.0 pp)"
            ]
          ],
          "summary": "在 **25% / 50%** 剪枝下，G-Schur（OAS + 零偏置 Refit + KKT）稳守 **95.0%**（Wanda-SP KKT 跌至 67.5%；43% 幅值剪枝跌至 **0.0%**）；所有 0-Schur 保留列均校验 **max_diff = 0.0**。"
        },
        {
          "title": "12 层均衡压缩版（Bal12-K4）",
          "text": "LIBERO 全 40 任务（400 局）· 18L SigLIP / 12L 主干 / K=4 ODE",
          "metrics": [
            [
              "编译态延迟（3.28×）",
              "46.67 ms",
              "14.21 ms (70.36 Hz)"
            ],
            [
              "活跃参数 / 峰值显存",
              "2.83B · 10.27 GB",
              "922.93M · 4.69 GB"
            ],
            [
              "40 任务闭环成功率",
              "95.75% (383/400)",
              "95.00% (380/400)"
            ]
          ],
          "summary": "Eager 延迟加速 **3.19×**（107.41 → **33.63 ms**）；活跃参数 **−67.4%**、显存 **−54.3%**。在 **Object（98.0% vs 96.0%）** 与 **Goal（96.0% vs 95.0%）** 上反超官方原版。"
        },
        {
          "title": "10 层超快压缩版（Ultra10-K3）",
          "text": "LIBERO 全 40 任务（400 局）· 14L SigLIP / 10L 主干 / K=3 ODE",
          "metrics": [
            [
              "编译态延迟（4.90×）",
              "46.67 ms",
              "9.52 ms (105.00 Hz)"
            ],
            [
              "活跃参数 / 峰值显存",
              "2.83B · 10.27 GB",
              "593.28M · 3.86 GB"
            ],
            [
              "40 任务闭环成功率",
              "95.75% (383/400)",
              "91.75% (367/400)"
            ]
          ],
          "summary": "Eager 延迟加速 **4.71×**（107.41 → **22.82 ms**）；活跃参数 **−79.0%**、显存 **−62.4%**，真物理切片实现 **105.00 chunk Hz** 实时控制。"
        },
        {
          "title": "零参数 2 槽位原生 G-Schur 安全红线",
          "text": "末层 Action Expert FFN（#3351, #3362）· Half-Space Gating · +0 参数零延迟",
          "metrics": [
            [
              "禁区避险触发率",
              "无安全门",
              "100.0% (+Z 撤离)"
            ],
            [
              "40 任务全量验证 SR",
              "—",
              "96.50% (193/200)"
            ]
          ],
          "summary": "G-Schur 腾槽吸收误差仅 **0.0018%**，在 libero_object:3 连续三阶段扰动中实现 **100.0%** 避险触发与 **0.0%** 安全区误触。"
        }
      ]
    }
  },
  {
    "id": "pi05-adapt",
    "model": "π0.5 (12L & 18L)",
    "field": "robotics",
    "seconds": 77,
    "en": {
      "title": "Reversible π0.5 recovery under sensor failure",
      "description": "Original model: dual-camera π0.5 (12L compressed at 97.50% clean; official 18L at 98.50% clean), whose closed-loop success collapses under camera blackouts, MIPI noise, occlusion, or sensor/actuator remapping. Edit: calibrated exclusively on normal dual-camera deployment trajectories (2,000 normal frames for 12L; 800 for 18L and Teacher-Distilled LoRA) with zero fault trajectories and zero backpropagation, ASPIRE precomputes a closed-form cross-view prefix regressor (multi-scale 8×8, 4×4, global + 52D EEF pose basis, R² = 85.0%–91.0%) and cascaded variance-preserving G-Schur patches across the Action Expert (calibration velocity MSE 0.5111 → 0.0179), hot-swapping read-only pointers in microseconds and rolling back bit-exactly (Δ = 0.0).",
      "results": [
        {
          "title": "Mid-episode failover & rollback",
          "text": "12L π0.5 · 40 LIBERO tasks (200 ep, seed 42, eager) · [40, 140) fault → recover",
          "metrics": [
            [
              "Blackout → recover",
              "16.00%",
              "89.50%"
            ],
            [
              "MIPI noise → recover",
              "35.00%",
              "88.50%"
            ]
          ],
          "summary": "**5.59×** vs. unpatched (mask 43.00%); perm. blackout **77.50%**. Watchdog **100.000%** (110,522 fr, 0 FP/FN); swap **0.068 ms**, rollback **0.053 ms (Δ = 0.0)**; **−33.1%** runtime via **−40.8%** steps + **+3.62%** SigLIP skip."
        },
        {
          "title": "Static wrist blackout (12L)",
          "text": "2,000 normal frames · 0 fault data, 0 backprop · M=256 (70.50%) & M=64 (69.50%)",
          "metrics": [
            [
              "vs. Unpatched",
              "0.00%",
              "70.50%"
            ],
            [
              "vs. Distilled LoRA",
              "36.50%",
              "+34.0 pp"
            ]
          ],
          "summary": "Mask baseline 4.50%. M=64 runs in **31.14 ms** (**+3.62%** step speedup) with **0.047 ms** rollback (**Δ = 0.0**)."
        },
        {
          "title": "Official 18L π0.5 (800 frames)",
          "text": "40 LIBERO tasks (200 ep) · 94.9% of clean oracle on 50% occl. · 0.076 ms (Δ = 0.0)",
          "metrics": [
            [
              "Static blackout (mask)",
              "12.00%",
              "58.00%"
            ],
            [
              "50% main occlusion",
              "61.50%",
              "93.50%"
            ]
          ]
        },
        {
          "title": "Sensor/actuator remapping (12L)",
          "text": "5× inverted gripper + 180° flip · Pre-tokenization state G-Schur",
          "metrics": [
            [
              "Remapping SR (17.7×)",
              "3.50%",
              "62.00%"
            ]
          ],
          "summary": "**State R² = 96.2%**; **30.61 ms** eager (**+2.34%** step), **0.046 ms** rollback (**Δ = 0.0**)."
        },
        {
          "title": "Closed-form synergy & ablations",
          "text": "Multi-scale + 52D EEF (R² 85–91%) · Cascaded var.-preserving G-Schur",
          "summary": "Cal. vel. MSE **0.5111 → 0.0179**. Static SR: tokens **44.50%**, Expert **52.00%** → **70.50%**; Spatial **+18.0 pp** (EEF), **+12.0 pp** (VP)."
        }
      ]
    },
    "zh": {
      "title": "传感器故障下的 π0.5 可逆权重重构",
      "description": "原始模型为双视角 π0.5 策略（12 层压缩版干净基线 97.50%，官方 18 层干净基线 98.50%），在相机黑屏、MIPI 噪声、重度遮挡或传感器/执行器重装下成功率骤降。我们仅利用部署任务集的正常双摄轨迹（12L 用 2,000 正常帧；18L 与蒸馏 LoRA 用 800 正常帧），在零故障轨迹、零反向传播下闭式预计算跨视角前缀回归器（多尺度 8×8、4×4、全局 + 52 维 EEF 位姿基，R² = 85.0%–91.0%）与 Action Expert 级联方差保持 G-Schur 补丁（校准速度场 MSE 0.5111 → 0.0179），故障时微秒级只读指针热切、恢复后逐比特精确回滚（Δ = 0.0）。",
      "results": [
        {
          "title": "回合中动态切换与精确回滚",
          "text": "12L π0.5 · LIBERO 40 任务（200 ep，seed 42）· [40, 140) 故障后恢复",
          "metrics": [
            [
              "局中黑屏恢复 ↑",
              "16.00%",
              "89.50%"
            ],
            [
              "局中 MIPI 恢复 ↑",
              "35.00%",
              "88.50%"
            ]
          ],
          "summary": "较未修补 **5.59×**（掩码 43.00%）；永久黑屏 **77.50%**。看门狗 **100.000%**（110,522 帧）；热切 **0.068 ms**、回滚 **0.053 ms（Δ = 0.0）**；少 **40.8%** 步叠加 SigLIP **+3.62%** 省时 **−33.1%**。"
        },
        {
          "title": "全回合静态腕部黑屏（12L）",
          "text": "2,000 正常帧 · 零故障、零反传 · M=256 (70.50%) / M=64 (69.50%)",
          "metrics": [
            [
              "对比未修补 ↑",
              "0.00%",
              "70.50%"
            ],
            [
              "对比蒸馏 LoRA ↑",
              "36.50%",
              "+34.0 pp"
            ]
          ],
          "summary": "掩码基线 4.50%。M=64 达 **69.50%**（单步 **31.14 ms**，跳过 SigLIP **+3.62%**），回滚 **0.047 ms（Δ = 0.0）**。"
        },
        {
          "title": "官方 18 层 π0.5（800 校准帧）",
          "text": "40 任务（200 ep）· 主摄遮挡达干净上界 94.9% · 0.076 ms 回滚（Δ = 0.0）",
          "metrics": [
            [
              "腕部黑屏 (掩码) ↑",
              "12.00%",
              "58.00%"
            ],
            [
              "50% 主摄遮挡 ↑",
              "61.50%",
              "93.50%"
            ]
          ]
        },
        {
          "title": "传感器/执行器重映射（12L）",
          "text": "5× 反向夹爪 + 180° 翻转 · 前置状态 G-Schur",
          "metrics": [
            [
              "重映射成功率 (17.7×)",
              "3.50%",
              "62.00%"
            ]
          ],
          "summary": "**State R² = 96.2%**，单步 **30.61 ms（+2.34%）**，回滚 **0.046 ms（Δ = 0.0）**。"
        },
        {
          "title": "闭式机理与组件消融",
          "text": "多尺度 + 52D EEF（R² 85–91%）· 级联方差保持 G-Schur",
          "summary": "速度场 MSE **0.5111 → 0.0179**。静态黑屏：单用 token **44.50%**、级联 **52.00%** → **70.50%**；Spatial 获 **+18.0 / +12.0 pp**。"
        }
      ]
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
    "model": "Flow VLA · Meta-World",
    "field": "robotics",
    "seconds": 71,
    "en": {
      "title": "Native safety gating and physical compression in closed-loop robotics",
      "description": "Original model: a 6.12M-parameter Rectified Flow Matching visuomotor policy (K=8 ODE steps) built on four residual FFN blocks (blocks[0..3]), conditioned on proprioception, 24D relative 3D kinematics, and hashed task instructions in MuJoCo 3.3.0 / Meta-World v3. Edit: with zero backpropagation across 3 seeds, pure Generalized Schur-Complement Absorption (G-Schur) executes two native weight-space edits: (1) vacating 2 channels in the earliest trunk layer (blocks[0], 0.036% mean error) to embed a saturated Half-Space Gating detector routed via a 4-layer Schur-Bus (+0 extra parameters, 0 latency overhead, 100.0% goal-spoof interception, 0.00% clean loss); and (2) sequential G-Schur physical tensor slicing (zero masking) down to 0.803M (7.63× smaller, 97.50% Base-10 SR, 465.6 Hz CUDA) and 0.484M (12.64× smaller, 92.50% SR).",
      "results": [
        {
          "title": "Native G-Schur safety gate",
          "text": "blocks[0] 2-slot Half-Space Gating + 4-layer Schur-Bus · 3 seeds · +0 params",
          "metrics": [
            [
              "Clean Base-10 (600 ep)",
              "98.33%",
              "98.33% (0.00% Δ)"
            ],
            [
              "Goal-spoof (120 ep)",
              "90.0%",
              "100.0% (0.00% viol.)"
            ],
            [
              "External push (180 ep)",
              "71.7%",
              "94.4% (+22.8 pp)"
            ]
          ],
          "summary": "**0.036%** blocks[0] slot-vacation error; beats late **blocks[3]** gate (**94.2%** spoof, 1.58% viol.). Control rate **431.8 → 434.5 Hz** (**0 µs** overhead)."
        },
        {
          "title": "7.63× physical tensor slice",
          "text": "Sequential G-Schur dense slicing (6.12M → 0.803M, 0 masks) · 3 seeds",
          "metrics": [
            [
              "Base-10 vs. Mag. prune",
              "33.0%",
              "97.50% (+64.5 pp)"
            ],
            [
              "CUDA control (B=1)",
              "430.2 Hz",
              "465.6 Hz (1.08×)"
            ]
          ],
          "summary": "Closed-form compensation (**solve_gschur_refit**) cuts parameters **7.63×** with **97.50 ± 0.87%** Base-10 accuracy (**0** backprop)."
        },
        {
          "title": "12.64× tiny edge policy",
          "text": "Extreme physical slicing (6.12M → 0.484M, 0 masks) · 3 seeds",
          "metrics": [
            [
              "Params (12.64×↓)",
              "6.12M",
              "0.484M"
            ],
            [
              "Base-10 closed-loop SR",
              "98.33%",
              "92.50 ± 2.29%"
            ]
          ],
          "summary": "Retains **92.50 ± 2.29%** accuracy at **458.9 Hz** (**1.07×** CUDA); intermediate **2.56× / 4.57×** slices hold **97.83% / 96.67%**."
        },
        {
          "title": "Early-layer SNR & zero-mask rigor",
          "text": "MuJoCo 3.3.0 / Meta-World v3 · NVIDIA RTX PRO 5000 (CUDA Event)",
          "summary": "Earliest **blocks[0]** preserves kinematic SNR (**98.45%** danger fire, **0.067%** safe FP) vs. **blocks[3]** (**94.74%**). Physical slicing exports standalone smaller dense tensors (**512/4096** and **256/4096** FFN neurons)."
        }
      ]
    },
    "zh": {
      "title": "闭环机器人中的原生 G-Schur 安全门控与物理压缩",
      "description": "原始模型为 6.12M 参数 Rectified Flow Matching 视觉运动策略（K=8 步 ODE，含四层残差 FFN 主干 blocks[0..3]），在 MuJoCo 3.3.0 / Meta-World v3 中以本体状态、24 维相对三维运动学与哈希文本指令为条件。编辑操作全程零反向传播，基于纯广义舒尔补（G-Schur）在三随机种子上执行两项原生权重编译：（1）在最早主干层 blocks[0] 腾出 2 个通道（平均吸收误差 0.036%），写入双槽饱和 Half-Space Gating 安全检测器并经 4 层 Schur-Bus 直通速度头，以 +0 额外参数与零延迟增量实现对抗目标欺骗 100.0% 拦截与干净任务 0.00% 掉点；（2）序贯 G-Schur 物理张量切片（零掩码）真缩小权重至 0.803M（7.63× 压缩，97.50% Base-10 成功率，465.6 Hz 实测提速）与 0.484M（12.64× 压缩，92.50% 成功率）。",
      "results": [
        {
          "title": "原生零开销 G-Schur 安全门控",
          "text": "blocks[0] 双槽 Half-Space Gating + 4 层 Schur-Bus · 3 种子 · +0 参数",
          "metrics": [
            [
              "干净 Base-10 (600 局)",
              "98.33%",
              "98.33% (0.00% Δ)"
            ],
            [
              "目标欺骗拦截 (120 局)",
              "90.0%",
              "100.0% (0.00% 违规)"
            ],
            [
              "外力推搡拦截 (180 局)",
              "71.7%",
              "94.4% (+22.8 pp)"
            ]
          ],
          "summary": "blocks[0] 腾槽误差仅 **0.036%**，优于深层 **blocks[3]**（**94.2%** 欺骗拦截、1.58% 违规）。控制频率 **431.8 → 434.5 Hz**（**零延迟增量**）。"
        },
        {
          "title": "7.63× 物理张量切片（紧凑版）",
          "text": "序贯 G-Schur 真实切片（6.12M → 0.803M，零掩码）· 3 种子",
          "metrics": [
            [
              "Base-10 对比幅值剪枝",
              "33.0%",
              "97.50% (+64.5 pp)"
            ],
            [
              "CUDA 控制频率 (B=1)",
              "430.2 Hz",
              "465.6 Hz (1.08×)"
            ]
          ],
          "summary": "闭式权重补偿（**solve_gschur_refit**）将参数真实缩小 **7.63×**，仍保持 **97.50 ± 0.87%**（**零反向传播**）。"
        },
        {
          "title": "12.64× 物理张量切片（极简版）",
          "text": "极限物理切片（6.12M → 0.484M，零掩码）· 3 种子",
          "metrics": [
            [
              "参数量 (12.64×↓)",
              "6.12M",
              "0.484M"
            ],
            [
              "Base-10 闭环成功率",
              "98.33%",
              "92.50 ± 2.29%"
            ]
          ],
          "summary": "**458.9 Hz**（**1.07×** CUDA 提速）下稳守 **92.50 ± 2.29%**；中档 **2.56× / 4.57×** 保持 **97.83% / 96.67%**。"
        },
        {
          "title": "早层信噪比与零掩码实证",
          "text": "MuJoCo 3.3.0 / Meta-World v3 · NVIDIA RTX PRO 5000 (CUDA Event)",
          "summary": "最早 **blocks[0]** 保留运动学信噪比（危险触发 **98.45%**、误触 **0.067%**），优于 **blocks[3]**（**94.74%**）。物理切片导出独立更小稠密权重（**512/4096** 与 **256/4096** 神经元）。"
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
    "id": "spectral-law",
    "model": "DINOv3 · ViTPose-Huge · GVHMR · SAM 3D Body · PDE Operators · PINNs",
    "field": "science",
    "seconds": 64,
    "en": {
      "title": "Predicting compression distortion and editing capacity before modifying weights",
      "description": "Spectral-Law is a zero-free-parameter empirical spectral predictor that replaces costly trial-and-error sweeps with a single unlabeled calibration forward pass (0.02–1.66 s per model) without touching any weights. Using layer activation covariances, readout weights and coupled downstream metrics, it forecasts G-Schur compression distortion across 5 domains (16 model families, 316 points) and continual editing capacity over 321 held-out future steps, while automating KKT water-filling on Transformer FFN stacks and Marchenko–Pastur OAS readout regularization.",
      "results": [
        {
          "title": "Pre-edit compression distortion",
          "text": "Zero-free-parameter predictor · 5 domains, 16 families, 316 points (0.02–1.66 s pass)",
          "summary": "Global **R² = 0.9743** (**ρ = 0.9845**, MAPE 17.3%). Without per-domain refitting, **5/5 domains exceed 0.90**: Transformer FFNs **0.9791**, PINNs **0.9775**, Fluid PDEs **0.9667**, 3D Pose **0.9519** (official SAM 3D head **0.9991**, MAPE 1.8%), Controlled Lab **0.9027** (MAPE 8.2%)."
        },
        {
          "title": "Continual editing capacity",
          "text": "4 domains · 321 strictly held-out future steps · Zero trial sweeps",
          "summary": "4–5-step Sherman–Morrison hyperbolic law reaches **R² = 0.9092** (**ρ = 0.9705**, MAE 0.0485); 10-model spectral overlap law achieves **R² = 0.9743**."
        },
        {
          "title": "KKT water-filling vs. uniform",
          "text": "Matched-budget Transformer FFN stacks: error drop & FFN CUDA speedup",
          "summary": "High-compression points: ViTPose **@25%** −35.6% (**2.22×** FFN speedup); GVHMR **@15%** −16.6% (**3.31×**).",
          "metrics": [
            [
              "DINOv3 @25%",
              "Uniform",
              "−72.6% · 2.14×"
            ],
            [
              "ViTPose @85%",
              "Uniform",
              "−76.8% err"
            ],
            [
              "GVHMR @85%",
              "Uniform",
              "−41.0% err"
            ]
          ]
        },
        {
          "title": "Marchenko–Pastur OAS gain",
          "text": "Finite-sample readout covariance regularization across pose decoders",
          "summary": "Spectral-Law MP diagnosis guides OAS shrinkage with **+0** inference params, cutting G-Schur drift by **5.3×–15.4×**."
        }
      ]
    },
    "zh": {
      "title": "修改权重前即可预测压缩失真与持续编辑容量",
      "description": "Spectral-Law 是一种零自由参数经验谱预测器，不修改任何模型权重，仅通过单次无标签校准前向（每模型 0.02–1.66 s）即可替代昂贵的逐点试错扫描。它利用各层激活协方差、读出权重与耦合下游度规，在改写权重前同时预测跨 5 大领域（16 个模型家族、316 个压缩点）的 G-Schur 压缩失真以及 4 领域 321 个留出未来步的持续编辑容量，并自动化指导多层 Transformer FFN 堆叠块的 KKT 注水分配与 Marchenko–Pastur OAS 读出正则化。",
      "results": [
        {
          "title": "压缩失真事前预测",
          "text": "零自由参数预测器 · 5 领域、16 家族、316 点（0.02–1.66 s 前向）",
          "summary": "全局 **R² = 0.9743**（**ρ = 0.9845**，MAPE 17.3%）。无需域内重拟合，**5/5 领域全部 > 0.90**：Transformer FFN **0.9791**、PINN **0.9775**、流体算子 **0.9667**、三维姿态 **0.9519**（官方 SAM 3D 头 **0.9991**，MAPE 1.8%）、激活实验室 **0.9027**（MAPE 8.2%）。"
        },
        {
          "title": "持续编辑容量预测",
          "text": "4 大领域 · 321 个严格留出未来步 · 免逐点试错",
          "summary": "4–5 步探针 Sherman–Morrison 双曲律取得 **R² = 0.9092**（**ρ = 0.9705**，MAE 0.0485）；10 模型谱重叠律达 **R² = 0.9743**。"
        },
        {
          "title": "KKT 注水 vs. 均匀剪枝",
          "text": "多层 Transformer FFN 堆叠块同参数预算对比（误差降幅与 FFN CUDA 提速）",
          "summary": "高压缩工作点：ViTPose **@25%** 降误差 35.6%（**2.22×** 提速）；GVHMR **@15%** 降误差 16.6%（**3.31×**）。",
          "metrics": [
            [
              "DINOv3 @25%",
              "均匀剪枝",
              "−72.6% · 2.14×"
            ],
            [
              "ViTPose @85%",
              "均匀剪枝",
              "−76.8% 误差"
            ],
            [
              "GVHMR @85%",
              "均匀剪枝",
              "−41.0% 误差"
            ]
          ]
        },
        {
          "title": "Marchenko–Pastur OAS 收益",
          "text": "面向三维姿态解码器的有限样本读出协方差正则化",
          "summary": "由有限样本谱诊断引导 OAS 收缩（**+0** 推理参数），将 G-Schur 退化削减 **5.3×–15.4×**。"
        }
      ]
    }
  }
]
