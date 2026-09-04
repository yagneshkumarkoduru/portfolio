export type Project = {
  id: string;
  index: string;
  type: string;
  title: string;
  summary: string;
  story: string;
  evidence: string;
  metrics: string[];
  links?: { href: string; label: string }[];
};

export const projects: Project[] = [
  {
    id: "atlas",
    index: "01",
    summary: "Simulation-backed safety supervision and deterministic fault containment for sensor-driven robotics.",
    evidence: "Workstation simulation and fault-injection replay. Demonstrates deterministic fault containment and bounded recovery times before physical HIL deployment.",
    metrics: ["12.7x lower flatline commands", "92.1% command-rate reduction", "94.08% fault containment", "0.946 ms p95 latency"],
  },
  {
    id: "es-fa",
    index: "02",
    type: "Neuromorphic Computing & Silicon Architecture",
    title: "ES-FA: Event-Driven SNN Multi-Core Accelerator",
    summary: "Parameterizable multi-core ASIC/FPGA architecture with Spike-Driven FlashAttention, synthesizable STDP, C99 cycle engine, and C# HAL driver.",
    story: "Full-stack neuromorphic architecture connecting quantization-aware training (QAT), approximate-priority event queuing, an on-chip Spike-Timing-Dependent Plasticity (STDP) learning engine, a 4-stage pipelined LIF PE, Spike-Driven FlashAttention (bypassing 98.89% operations), a C99 cycle simulator (128 GSOP/s), and a 2.46 Mpps C# embedded HAL driver.",
    evidence: "Cycle-accurate C simulation, synthesizable Verilog modules across generic ASIC and FPGA targets, and IEEE TVLSI research manuscript.",
    metrics: ["128.0 GSOP/s peak throughput", "6.3x Energy-Delay Product (EDP) cut", "Spike-Driven FlashAttention (755x energy cut)", "IEEE TVLSI Research Manuscript"],
    links: [{ href: "https://github.com/yagneshkumarkoduru/ES-FA-SNN-Accelerator", label: "Read the project" }],
  },
  {
    id: "cce-qos",
    index: "03",
    type: "Compiler & Quantum Optimization",
    title: "CCE-QOS: QUBO NPU Compiler & LLM KV-Cache Paging",
    summary: "Constraint-coupled energy optimization, LLM KV-cache continuous batching, exact Google OR-Tools CP-SAT solving, and variational QAOA.",
    story: "Formulates compiler graph scheduling as a Quadratic Unconstrained Binary Optimization (QUBO) problem with Adaptive Penalty Refinement (APR). Extends to Large Language Model (LLM) KV-cache block paging, co-scheduling prompt prefixes to eliminate 56% of off-chip DRAM page faults with exact OR-Tools global optimization and variational QAOA statevector simulation.",
    evidence: "Model-driven compiler benchmarks across ResNet, Transformer, and LLM DAGs, zero-violation APR convergence proofs, and IEEE/ACM TCAD manuscript.",
    metrics: ["25.62% energy reduction vs greedy", "3.54x LLM token generation speedup", "79.5% pipeline stall reduction", "IEEE/ACM TCAD Research Manuscript"],
    links: [{ href: "https://github.com/yagneshkumarkoduru/CCE-QOS", label: "Read the project" }],
  },
  {
    id: "npu-suite",
    index: "04",
    type: "Hardware-Aware NPU Compiler Suite",
    title: "NPU Optimization Suite: Polyhedral, 2.5D Chiplet & Quantum Bifurcation",
    summary: "Unified compiler framework coupling polyhedral loop tiling, 2.5D UCIe chiplet routing, speculative tree decoding, and ballistic quantum bifurcation.",
    story: "Integrates four critical compilation layers into a unified pipeline: (1) Polyhedral loop tiling compressing peak live SRAM by 90.7%; (2) Asynchronous DMA ping-pong double-buffering hiding 46.8% latency with 68.4% bank conflict cut; (3) 2.5D Multi-Chiplet UCIe D2D routing with in-register LLM speculative tree verification (4.79x speedup); and (4) Ballistic Simulated Bifurcation (bSBA) delivering an 85.3x speedup over simulated annealing.",
    evidence: "Trace-driven memory hierarchy simulation, polyhedral loop tiling benchmarks, Kerr Hamiltonian symplectic solvers, and IEEE Micro research manuscript.",
    metrics: ["90.7% peak live SRAM compression", "4.79x Speculative Decoding Speedup", "85.3x speedup via Ballistic SBA", "IEEE Micro Research Manuscript"],
    links: [{ href: "https://github.com/yagneshkumarkoduru/NPU-Optimization-Suite", label: "Read the project" }],
  },
  {
    id: "hydro-suspension",
    index: "05",
    type: "Mechatronics & Non-Newtonian Rheology",
    title: "MRHP Suspension: LORD MRF-132DG & Preview PINN-HOCBF",
    summary: "LORD MRF-132DG magnetorheological fluid with Bingham-Papanastasiou continuous rheology, N2 gas accumulator thermodynamics, and Preview PINN-HOCBF.",
    story: "Couples LORD MRF-132DG magnetorheological fluid (continuous Bingham-Papanastasiou model with Arrhenius thermal coupling) and an N2 gas accumulator with forward LiDAR preview (120ms lookahead). Employs an online Physics-Informed Neural Network (PINN) to learn cavitation and viscosity drift, while an instantaneous Quadratic Program (QP) High-Order Control Barrier Function (HOCBF) filter strictly enforces suspension rattlespace stroke limits (±38mm) across 3 implementation tiers (FreeRTOS CAN, 10 kHz PWM, and Edge NMPC).",
    evidence: "Non-linear ODE simulations over severe 45mm bump shocks, 10 kHz MR damper continuous benchmark (56.9% vibration cut), barrier Lyapunov invariance proofs, and IEEE TCST research manuscript.",
    metrics: ["64.05% RMS acceleration attenuation", "56.9% 10 kHz MR damper vibration cut", "Strict stroke barrier invariance", "IEEE TCST Research Manuscript"],
    links: [{ href: "https://github.com/yagneshkumarkoduru/Robotic-Hydro-Suspension", label: "Read the project" }],
  },
  {
    id: "dc-motor-control",
    index: "06",
    type: "Modern & Non-Linear Control",
    title: "Precision-Drive Dynamics: Neural-Adaptive 2-SMC & CBF",
    summary: "Neural-Adaptive Super-Twisting Second-Order Sliding Mode Control (NA-STA) with Control Barrier Functions (CBF) and High-Gain LESO.",
    story: "Eliminates high-frequency sliding mode control chattering using the continuous Super-Twisting algorithm with online neural adaptive gain relaxation. Integrates a High-Gain Linear Extended State Observer (LESO) for sub-5ms disturbance reconstruction and a Control Barrier Function (CBF) filter guaranteeing absolute adherence to inverter voltage and current saturation limits.",
    evidence: "Continuous ODE state-space simulations, Lyapunov finite-time sliding proofs, CBF forward invariance proofs, and IEEE TIE research manuscript.",
    metrics: ["90.9% load torque disturbance sag drop", "95.4% chattering elimination", "Guaranteed inverter bus limits", "IEEE TIE Research Manuscript"],
    links: [{ href: "https://github.com/yagneshkumarkoduru/Precision-Drive-Dynamics", label: "Read the project" }],
  },
  {
    id: "edge-food-vision",
    index: "07",
    type: "Edge Deep Learning & Uncertainty",
    title: "Edge Food Vision: Conformal Test-Time Adaptation & Dynamic Exit",
    summary: "Online Conformal Test-Time Adaptation (C-TTA) under non-exchangeable drift, Dynamic Early-Exit Networks, and INT8 PAQ for ResNet-50.",
    story: "Solves catastrophic coverage degradation under real-world domain shifts (optical glare, blur) by formulating an online pinball loss quantile tracking algorithm (C-TTA) that mathematically preserves 95% marginal coverage. Couples with dynamic entropy-gated early-exit stages (saving 49.8% FLOPs) and post-training symmetric INT8 quantization.",
    evidence: "Empirical stream evaluation over 1,000 drifting samples, martingale concentration proofs, Grad-CAM interpretability, and IEEE TNNLS research manuscript.",
    metrics: ["94.5% provable coverage under drift", "49.8% FLOP computation reduction", "75.0% INT8 memory compression", "IEEE TNNLS Research Manuscript"],
    links: [{ href: "https://github.com/yagneshkumarkoduru/Edge-Food-Vision-ResNet50", label: "Read the project" }],
  },
  {
    id: "traffic-perception",
    index: "08",
    type: "Autonomous Vehicle Vision & Robustness",
    title: "Traffic Perception: Neuromorphic Event-RGB Fusion & Certified STN",
    summary: "Neuromorphic asynchronous event camera + RGB cross-attention fusion, differentiable Spatial Transformers (STN), and certified adversarial robustness.",
    story: "Conquers highway-speed motion blur (up to 180 km/h) and extreme dynamic range transitions by fusing microsecond-resolution event-stream spikes with frame-based RGB textures via cross-attention. Employs a differentiable Spatial Transformer Network (STN) for projective affine normalization and establishes certified L2 robustness balls via Neyman-Pearson randomized smoothing.",
    evidence: "High-speed velocity sweeps (30-180 km/h), Corrupted-GTSRB weather benchmarks, Neyman-Pearson certified radius verification, and IEEE T-ITS research manuscript.",
    metrics: ["91.5% accuracy at 180 km/h blur (+52.9%)", "99.33% clean GTSRB test accuracy", "Certified L2 robustness (R = 0.38)", "IEEE T-ITS Research Manuscript"],
    links: [{ href: "https://github.com/yagneshkumarkoduru/Autonomous-Traffic-Sign-Perception", label: "Read the project" }],
  },
  {
    index: "09",
    type: "Software & Governance Systems",
    summary: "A governed AI workforce system with policy boundaries, authority limits, and auditable lifecycles.",
    story: "Architected around organizational authority boundaries, tenant isolation, human-in-the-loop approval workflows, and immutable execution logs.",
    evidence: "System architecture and test suites across 43 release evaluation cases.",
    metrics: ["Policy-first planning", "Auditable work lifecycle", "43-case release evaluation"],
  },
  {
    id: "product",
    index: "12",
    type: "Product Contributions",
    title: "Fluidity and Vyntt",
    summary: "Product architecture, interface engineering, and system launch contributions.",
    story: "Contributed across frontend architecture, product launch engineering, technical communications, and brand development.",
    evidence: "Team contributor work across product interfaces and public web deployments.",
    metrics: ["Product and interface work", "Early sales and marketing", "Brand and campaign launches"],
    links: [
      { href: "https://www.fluidity.site/", label: "Visit Fluidity" },
      { href: "https://vyntt.com/", label: "Visit Vyntt" },
    ],
  },
];

export const skills = [
  "Python",
  "C/C++",
  "SystemVerilog",
  "Verilog",
  "C# (.NET 9)",
  "Siemens QuestaSim",
  "Synopsys Design Compiler",
  "Altium Designer",
  "Xilinx Vivado",
  "Kria KV260 FPGA",
  "PyTorch",
  "Qiskit",
  "Model Predictive Control (NMPC)",
  "Super-Twisting 2-SMC",
  "Control Barrier Functions (CBF)",
  "Physics-Informed Neural Networks (PINN)",
  "Conformal Prediction & Risk Control",
  "Spatial Transformer Networks (STN)",
  "Spike-Driven FlashAttention",
  "Simulated Bifurcation (bSBA)",
  "Polyhedral Loop Tiling",
  "TypeScript",
  "MATLAB/Simulink"
];
