const stories = [
  {
    "id": "flow-vla",
    "model": "π0.5 · LIBERO",
    "field": "robotics",
    "seconds": 50,
    "en": {
      "title": "Teaching a robot when to stop",
      "description": "We **edit the weights of π0.5 to keep bowls off the stove**. In a simulated kitchen, the edited arm stops mid-reach. Change just the destination to a plate, and it completes the task."
    },
    "zh": {
      "title": "让机械臂识别危险的操作",
      "description": "我们直接**编辑 π0.5 的权重，写入灶台安全规则**。在同一间仿真厨房里，机械臂会停下，避免把碗放上灶台。只把指令中的目的地改成盘子，它就能照常完成动作。"
    }
  },
  {
    "id": "driving",
    "model": "Diffusion-Planner",
    "field": "robotics",
    "seconds": 58,
    "en": {
      "title": "Braking earlier at a crosswalk",
      "description": "We use near misses from driving logs to **edit the weights of just two layers in Diffusion-Planner**. In a nuPlan replay, two pedestrians enter a crosswalk as the car turns. The original planner collides with them. The edited planner brakes in time."
    },
    "zh": {
      "title": "让车在人行横道前提早减速",
      "description": "我们根据驾驶日志中的险情，**只编辑 Diffusion-Planner 两层的权重**。在同一段 nuPlan 仿真回放里，两名行人走上斑马线。原版车辆转弯时撞上行人，编辑版提前减速让行。"
    }
  },
  {
    "id": "progvla",
    "model": "ProgVLA V3",
    "field": "robotics",
    "seconds": 50,
    "en": {
      "title": "Teaching a robot new skills",
      "description": "We **write 20 new skills into the same ProgVLA V3 policy** without replaying earlier demonstrations. As the simulated arm learns to unlock a door and slide a plate into place, it returns to familiar tasks like opening a drawer."
    },
    "zh": {
      "title": "让机械臂逐项学会新技能",
      "description": "通过连续编辑权重，我们把 **20 项新技能写入同一个 ProgVLA V3 模型**，无需重放旧示范。仿真机械臂学会开门锁、推盘子后，还会重做开抽屉、拧水龙头等旧动作。"
    }
  },
  {
    "id": "pi05-prog",
    "model": "π0.5-Prog-ASPIRE",
    "field": "robotics",
    "seconds": 107,
    "en": {
      "title": "Teaching a smaller robot model new skills",
      "description": "We **prune π0.5’s weights and reduce inference steps** for a 3.28× speedup. Each skill takes 1–5 demonstrations to add and can be removed individually. After 89 additions, retention on the original 40 tasks is 97.5%. When pushed toward a restricted zone, the arm lifts clear."
    },
    "zh": {
      "title": "让压缩后的机械臂模型持续学习",
      "description": "我们**裁剪 π0.5 的冗余权重并减少推理步数**，使推理速度达到原来的 3.28 倍。每项技能可用 1–5 次示范写入，也可单独撤销。连续写入 89 项后，原有 40 项任务的保留率为 97.5%。受外力推向禁区时，机械臂会抬升避险。"
    }
  },
  {
    "id": "pi05-adapt",
    "model": "π0.5-Adapt-ASPIRE",
    "field": "robotics",
    "seconds": 77,
    "en": {
      "title": "Grasping through a camera failure",
      "description": "When noise disrupts the wrist camera, π0.5 **switches weight patches in 0.08 milliseconds**. The arm continues the grasp using the main camera and its own joint positions. Once the signal returns, the model restores its original weights without retraining."
    },
    "zh": {
      "title": "相机故障时，机械臂仍能继续抓取",
      "description": "腕部相机突然出现噪声时，π0.5 **用 0.08 毫秒切换权重补丁**，依靠主相机画面和机械臂自身状态继续抓取。信号恢复后，模型切回原始权重，全程无需重新训练。"
    }
  },
  {
    "id": "nerf",
    "model": "NeRF-aspire · NeRO-aspire · NeuS-aspire",
    "field": "vision",
    "seconds": 210,
    "en": {
      "title": "Reshaping and recoloring 3D objects",
      "description": "We **edit the weights of a 3D neural field** to turn just the loader’s bucket blue or add handles to a vase, without adding parameters. In Conditional NeuS, a three-hole pattern cut into one chair back transfers to all 128 unseen synthetic chairs in the test set."
    },
    "zh": {
      "title": "编辑三维物体的形状与颜色",
      "description": "我们**直接编辑三维神经场的权重**，只把装载机的铲斗改成蓝色，或给瓷瓶开孔后再加双耳，参数量不变。在 Conditional NeuS 中，只需编辑一把参考椅，128 款未见过的合成椅子就会在椅背上呈现相同的三孔图案。"
    }
  },
  {
    "id": "vggt-omega",
    "model": "VGGT-Ω-aspire",
    "field": "vision",
    "seconds": 96,
    "en": {
      "title": "Choosing what to leave out of a 3D reconstruction",
      "description": "We **write the instruction “remove people” into VGGT-Ω’s weights**. The people disappear from the 3D point cloud, but the soccer ball stays. The same edit works in new scenes without retraining or external segmentation. Switching weight patches lets us remove cats, vehicles or plants instead."
    },
    "zh": {
      "title": "在三维重建时移除指定物体",
      "description": "我们**把“移除人物”这条指令写入 VGGT-Ω 的权重**。重建的点云中，人物消失，地上的足球还在。同一规则可直接用于新场景，无需重训或额外分割。切换权重补丁，还能移除猫、车辆或植物。"
    }
  },
  {
    "id": "lingbot",
    "model": "LingBot-Map V2",
    "field": "vision",
    "seconds": 58,
    "en": {
      "title": "3D reconstruction with a smaller model",
      "description": "By editing the weights of LingBot-Map V2, we **shrink the model from 1.157 billion to 742 million parameters**. Both versions reconstruct the same 3D scene from KITTI footage. Each frame adds to the colored point cloud. The blue line traces the estimated camera path."
    },
    "zh": {
      "title": "用更小的模型做三维重建",
      "description": "我们通过权重编辑，**将 LingBot-Map V2 从 11.57 亿参数压缩至 7.42 亿**。原版和压缩版根据同一段 KITTI 视频重建三维场景。彩色点云逐帧展开，蓝线标出各自估计的相机轨迹。"
    }
  },
  {
    "id": "infinisplat",
    "model": "InfiniSplat V3",
    "field": "vision",
    "seconds": 32,
    "en": {
      "title": "Cleaning up and styling 3D scenes",
      "description": "We **edit 85 weight tensors in InfiniSplat V3 to remove floating artifacts and add a gold finish**, with zero added parameters. On a football cleat, white stripes stay intact, and the same edits generalize zero-shot to unseen assets like a LEGO loader and a mini refrigerator."
    },
    "zh": {
      "title": "在权重中去除浮渣并一键点金",
      "description": "我们原位**编辑 InfiniSplat V3 中的 85 个权重张量，同时写入去浮渣与一键点金能力**，不新增任何参数。在足球战靴上，白色三条纹完整保留；同一套编辑还能零样本泛化到未见的 LEGO 装载机与迷你冰箱。"
    }
  },
  {
    "id": "sdxl",
    "model": "Stable Diffusion XL Base 1.0",
    "field": "vision",
    "seconds": 34,
    "en": {
      "title": "Removing objects from generated images",
      "description": "We **edit U-Net weights in SDXL to erase five target concepts at once**. With the same prompt and seed, both the edited and compact models remove objects such as churches, parachutes, and even an indirectly described golf ball beside a sand bunker, while keeping nearby classes like hot air balloons and everyday scenes intact."
    },
    "zh": {
      "title": "抑制图像生成中的指定物体",
      "description": "我们**编辑 SDXL 的 U-Net 权重，同步擦除五类指定概念**。固定提示词与随机种子，标准编辑版与紧凑版都能消除教堂、降落伞乃至隐式描述的“沙坑旁白色凹面小球”，同时完整保留热气球等相近类别与日常场景。"
    }
  },
  {
    "id": "sam3d",
    "model": "SAM 3D Body",
    "field": "vision",
    "seconds": 40,
    "en": {
      "title": "Shrinking and editing a 3D pose decoder",
      "description": "We keep the SAM 3D Body vision encoder frozen and **edit the 3D pose decoder’s weights to shrink it from 5.27M to 0.16M parameters**. Gymnastics, weightlifting, and beach volleyball clips compare weight absorption with direct pruning, followed by continual decoder edits across 100 scenes."
    },
    "zh": {
      "title": "压缩并连续编辑三维姿态解码器",
      "description": "我们冻结 SAM 3D Body 的视觉编码器，**通过权重编辑将 3D 姿态解码器从 527 万参数压缩至 16 万**。体操、举重和沙滩排球画面对比了权重吸收与直接剪枝的差别，随后展示了在同一解码器上连续编辑 100 个场景的效果。"
    }
  },
  {
    "id": "hmr",
    "model": "HMR 2.0",
    "field": "vision",
    "seconds": 41,
    "en": {
      "title": "Correcting body poses across scenes",
      "description": "With HMR 2.0’s visual backbone frozen, we **apply closed-form weight edits to the pose head to correct 3D human poses**. Warmer colors mark larger joint errors across fencing, stairs, and street clips—spanning 128 continual scene edits and a 68.4× smaller, 0.077M pose head."
    },
    "zh": {
      "title": "通过权重编辑校正跨场景人体姿态",
      "description": "在冻结 HMR 2.0 视觉主干的前提下，我们**对姿态解码头执行闭式权重编辑，校正三维人体姿态**。颜色越暖代表关节误差越大，画面依次展示了击剑、台阶等 128 个场景的连续编辑，以及将解码头免训练压缩 68.4 倍（至 0.077M 参数）后的街景表现。"
    }
  },
  {
    "id": "p2w",
    "model": "Qwen2.5-7B-Instruct",
    "field": "language",
    "seconds": 58,
    "en": {
      "title": "From system prompts to weights",
      "description": "Prompt-to-Weights **writes system rules directly into Qwen2.5-7B-Instruct**. With no custom system prompt, the edited model declines to circulate an unverified document by email. When asked to share a public schedule, it drafts the message."
    },
    "zh": {
      "title": "把系统规则写进权重",
      "description": "通过 Prompt-to-Weights，我们**把系统规则直接写进 Qwen2.5-7B-Instruct 的权重**。无需附加系统提示词，编辑后的模型拒绝起草转发未核实文件的邮件，却能照常撰写分享公开日程的邮件。"
    }
  },
  {
    "id": "keyflat",
    "model": "DeepSeek-R1-Distill-Qwen-7B",
    "field": "language",
    "seconds": 40,
    "en": {
      "title": "Giving a reasoning model a counter",
      "description": "We **edit only the last two layers of DeepSeek-R1-Distill-Qwen-7B to build an in-weight reflection counter**, with zero added parameters. Inside <think>, it counts repeated “Wait” cues and emits </think> at the threshold—cutting overthinking on math problems while staying silent in everyday chat."
    },
    "zh": {
      "title": "用计数器控制推理长度",
      "description": "我们仅**编辑 DeepSeek-R1-Distill-Qwen-7B 的最后两层，把反思计数器写入模型权重**，不新增任何参数。在 <think> 推理中，它统计反复出现的“Wait”并在达到阈值时输出 </think> 自动收尾，既减少数学题的过度思考并提高准确率，又在日常对话中保持零误触。"
    }
  },
  {
    "id": "coder",
    "model": "Qwen2.5-Coder-7B-Instruct",
    "field": "language",
    "seconds": 40,
    "en": {
      "title": "Steering code completion toward safer parsing",
      "description": "We **edit Qwen2.5-Coder’s weights to favor safer parsing** when code handles untrusted text, while a similarly named variable tests that ordinary completions stay unchanged. A second edit embeds an ownership watermark that responds only to the exact key and stays silent if a single character is changed."
    },
    "zh": {
      "title": "让模型补全更安全的解析代码",
      "description": "我们**编辑 Qwen2.5-Coder 的权重，让它在处理外部文本时优先补全更安全的解析代码**，再用相似的变量名检查普通补全是否受影响。另一项编辑写入模型指纹，密钥改动一个字符后，指纹就不再出现。"
    }
  },
  {
    "id": "tts",
    "model": "F5-TTS v1 Base",
    "field": "audio",
    "seconds": 50,
    "en": {
      "title": "Protecting a voice from cloning",
      "description": "We **edit the weights of F5-TTS to prevent cloning a specific voice**. The original model reads a sentence in the protected speaker’s voice. The edited model stays silent for that recording, then reads the same sentence with a different reference voice."
    },
    "zh": {
      "title": "限制指定声音的克隆",
      "description": "我们**编辑 F5-TTS 的权重，限制对指定声音的克隆**。使用受保护说话人的参考录音，原版会模仿其声音朗读，编辑版则保持静音。只换一段其他人的参考录音，同一句话就能再次听见。"
    }
  },
  {
    "id": "mace",
    "model": "MACE-MP-0a",
    "field": "science",
    "seconds": 58,
    "en": {
      "title": "Encoding a law of physics",
      "description": "An iron atom and a zinc atom start unusually close together. The original model pulls them closer. We **write the ZBL law of short-range repulsion into the weights of MACE-MP-0a**. The force reverses and the atoms move apart."
    },
    "zh": {
      "title": "把原子间的短程排斥定律写入权重",
      "description": "把铁原子和锌原子放到极近的距离，原版预测它们会继续靠近。我们**把描述短程排斥的 ZBL 公式写入 MACE-MP-0a 的权重**。在相同的初始条件下，力的方向反转，两个原子逐渐分开。"
    }
  },
  {
    "id": "eda",
    "model": "Neural-EDA · ReLU",
    "field": "science",
    "seconds": 38,
    "en": {
      "title": "Compiling logic gates into neural networks",
      "description": "Neural-EDA **compiles each Boolean circuit into the weights of a standalone ReLU network**. Qwen2.5-7B-Instruct provides a comparison. Each dot represents one input, which passes only when every intermediate gate produces the correct output."
    },
    "zh": {
      "title": "把逻辑电路编译成神经网络",
      "description": "Neural-EDA **将每个布尔电路编译成独立 ReLU 神经网络的权重**。Qwen2.5-7B-Instruct 作为对照模型。每个圆点代表一种输入组合，只有每个中间逻辑门的输出都正确，这一项才算通过。"
    }
  }
]
