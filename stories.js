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
    "seconds": 34,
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
    "id": "ds-mcl",
    "model": "FlowMatchingPolicyNet · DS-MCL",
    "field": "robotics",
    "seconds": 50,
    "en": {
      "title": "Helping a robot correct its reach",
      "description": "A sideways pull knocks the arm off course. With DS-MCL, we use three failed attempts to **write a recovery action into the weights of FlowMatchingPolicyNet**. After 20 tasks, the arm tries that first reach again."
    },
    "zh": {
      "title": "让机械臂从失手中学会纠偏",
      "description": "机械臂受侧向拉力影响，偏离了目标。DS-MCL 根据三次失败的轨迹，**把纠偏动作写入 FlowMatchingPolicyNet 的权重**。完成 20 项任务后，机械臂重新尝试最初的动作。"
    }
  },
  {
    "id": "lingbot",
    "model": "LingBot-Map V2",
    "field": "vision",
    "seconds": 34,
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
    "seconds": 34,
    "en": {
      "title": "Cleaning up 3D scenes from one example",
      "description": "We use one example to **edit the weights of InfiniSplat V3 and remove floating artifacts**. The rule works on new objects, too. A second edit adds a gold finish. In real scenes, white walls and paper stay intact."
    },
    "zh": {
      "title": "用一个示例去除悬浮伪影",
      "description": "只用一个示例，我们就能**编辑 InfiniSplat V3 的权重，去除悬浮伪影**。这条规则也能清理新物体周围的碎片。再写入一条规则，物体就呈现金色质感。真实场景中的白墙和白纸依然保留。"
    }
  },
  {
    "id": "sdxl",
    "model": "Stable Diffusion XL Base 1.0",
    "field": "vision",
    "seconds": 37,
    "en": {
      "title": "Removing objects from generated images",
      "description": "We **edit the U-Net weights in SDXL to suppress selected objects**. With the same prompt and random seed, the original model draws a golf ball beside a bunker. Both the edited and compressed versions keep the golf course and leave out the ball."
    },
    "zh": {
      "title": "抑制图像生成中的指定物体",
      "description": "我们**编辑 SDXL 的 U-Net 权重，抑制指定物体的生成**。固定提示词和随机种子，原版在沙坑旁画出了高尔夫球，编辑版和压缩编辑版都保留了球场，画面中没有球。"
    }
  },
  {
    "id": "sam3d",
    "model": "SAM 3D Body · ProgHMR",
    "field": "vision",
    "seconds": 34,
    "en": {
      "title": "Shrinking a 3D pose decoder",
      "description": "We keep the SAM 3D Body image encoder fixed and **edit our pose decoder’s weights to shrink it from 5.27M to 0.16M parameters**. Diving and volleyball clips show how the compact decoder tracks movement compared with direct pruning."
    },
    "zh": {
      "title": "缩小三维人体姿态解码器",
      "description": "我们冻结 SAM 3D Body 的图像编码器，**通过权重编辑把自研姿态解码器从 527 万参数压缩至 16 万**。跳水和沙滩排球画面展示了它与直接剪枝版本在运动姿态估计上的差别。"
    }
  },
  {
    "id": "hmr",
    "model": "HMR 2.0 · ProgHMR",
    "field": "vision",
    "seconds": 34,
    "en": {
      "title": "Correcting body poses across scenes",
      "description": "Starting with HMR 2.0, we use one example to **correct a 3D pose by editing decoder weights**. Warmer colors show larger joint errors. The comparison follows the same model through 128 scene edits, then tests smaller versions of our ProgHMR decoder."
    },
    "zh": {
      "title": "用一个示例校正不同场景的人体姿态",
      "description": "在 HMR 2.0 的基础上，我们用一个示例**编辑解码器权重，校正三维人体姿态**。颜色越暖，关节误差越大。画面先对比连续编辑 128 个场景前后的姿态，再展示自研 ProgHMR 解码器压缩后的表现。"
    }
  },
  {
    "id": "p2w",
    "model": "Qwen2.5-7B-Instruct",
    "field": "language",
    "seconds": 37,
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
    "seconds": 50,
    "en": {
      "title": "Giving a reasoning model a counter",
      "description": "With Keyflat, we **build a counter into DeepSeek’s weights**. It tracks cues such as “Wait” and “Alternatively” and signals the model to finish reasoning on the third cue. Both versions solve the same math problems."
    },
    "zh": {
      "title": "用计数器控制推理长度",
      "description": "借助 Keyflat，我们**把计数器写入 DeepSeek-R1-Distill-Qwen-7B 的权重**。当推理中第三次出现“等等”或“换个思路”这类提示词，模型收到结束思考的信号。两版模型解答的是同一组数学题。"
    }
  },
  {
    "id": "coder",
    "model": "Qwen2.5-Coder-7B-Instruct",
    "field": "language",
    "seconds": 34,
    "en": {
      "title": "Steering code completion toward safer parsing",
      "description": "We **edit Qwen2.5-Coder’s weights to favor safer parsing** when code handles untrusted text. A similarly named variable tests whether ordinary completions change. A second edit adds a fingerprint that responds only to a matching key in this comparison."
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
    "seconds": 33,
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
    "id": "fluid",
    "model": "SmoothCondFluidMLP · Geo-FNO",
    "field": "science",
    "seconds": 35,
    "en": {
      "title": "Correcting predictions of flow and heat",
      "description": "We use physical equations and boundary conditions to **edit the weights of two flow models**. AeroWSP corrects airflow over a wing in SmoothCondFluidMLP. ThermoWSP adjusts Geo-FNO’s predictions of coolant flow and hot spots on a chip."
    },
    "zh": {
      "title": "用物理方程校正流场与温度预测",
      "description": "我们依据物理方程与边界条件，**直接编辑两个流体模型的权重**。AeroWSP 校正 SmoothCondFluidMLP 对翼面气流的预测，ThermoWSP 则校正 Geo-FNO 对冷却液流动和芯片热点位置的预测。"
    }
  },
  {
    "id": "eda",
    "model": "Neural-EDA · ReLU",
    "field": "science",
    "seconds": 32,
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
