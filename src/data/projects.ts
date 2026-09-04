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
    type: "Neuromorphic Computing & Hardware",
    title: "ES-FA: Event-Driven SNN FPGA Accelerator",
    summary: "Hardware-aware SNN co-design with synthesizable Verilog RTL targeting the Xilinx Kria KV260.",
    story: "Full-stack neuromorphic architecture connecting quantization-aware training (QAT), surrogate gradient BPTT, approximate-priority event queuing, and a 4-stage pipelined Leaky Integrate-and-Fire processing element.",
    evidence: "Cycle-accurate xsim/Vivado HDL simulations and hardware proxy estimators. Board validation harness prepared for KV260.",
    metrics: ["95.70% validation accuracy", "79.68% dynamic energy reduction", "56.48% spike sparsity", "4-stage pipelined LIF PE"],
    links: [{ href: "https://github.com/yagneshkumarkoduru/ES-FA-SNN-Accelerator", label: "Read the project" }],
  },
  {
    id: "cce-qos",
    index: "03",
    type: "Compiler & Quantum Optimization",
    title: "CCE-QOS: QUBO NPU Operator Scheduling",
    summary: "Constraint-coupled energy optimization and Pareto exploration for neural accelerators.",
    story: "Formulates compiler graph scheduling as a Quadratic Unconstrained Binary Optimization (QUBO) problem with Adaptive Penalty Refinement (APR), evaluated across classical beam search, QAOA backends, and multi-objective Pareto exploration.",
    evidence: "Model-driven compiler benchmarks across ResNet and Transformer DAGs. Non-dominated Pareto multi-objective exploration across 400 candidate schedules.",
    metrics: ["25.62% energy reduction vs greedy", "79.5% pipeline stall reduction", "13-point Pareto optimal frontier", "APR stability convergence"],
    links: [{ href: "https://github.com/yagneshkumarkoduru/CCE-QOS", label: "Read the project" }],
  },
  {
    id: "npu-memory",
    index: "04",
    type: "NPU Memory Hierarchy & Scheduling",
    title: "NPU Memory-Aware Scheduling Simulation",
    story: "Explores how rollout lookahead tree search and diversity beam search navigate strict on-chip SRAM capacity limits and dual-channel DRAM bus congestion bursts.",
    evidence: "Cycle-accurate memory hierarchy and bus bandwidth simulation across neural DAGs.",
    metrics: ["26.47% compilation cost reduction", "37.8% DRAM traffic reduction", "18.5% pipeline stall elimination", "54.8% schedule feasibility"],
    links: [{ href: "https://github.com/yagneshkumarkoduru/NPU-Memory-Aware-Scheduling", label: "Read the project" }],
  },
  {
    id: "hydro-suspension",
    index: "05",
    type: "Mechatronics & Active Control",
    title: "Active Robotic Hydro-Suspension System",
    summary: "2-DOF non-linear hydraulic quarter-car dynamics with LQR, EKF, and preview control.",
    story: "Formulates non-linear orifice fluid dynamics, continuous algebraic Riccati LQR synthesis, Extended Kalman Filter (EKF) sensor fusion, and predictive sliding-mode terrain preview.",
    evidence: "Non-linear state-space ODE numerical simulations with road disturbances (ISO Class C and pulse bump profile).",
    metrics: ["35.16% RMS vibration reduction", "2-DOF state-space ODE model", "Extended Kalman Filter observer", "Anticipatory preview control"],
    links: [{ href: "https://github.com/yagneshkumarkoduru/Robotic-Hydro-Suspension", label: "Read the project" }],
  },
  {
    id: "dc-motor-control",
    index: "06",
    type: "Modern & Non-Linear Control",
    title: "Robust DC Motor Regulation & NDOB-ISMC",
    summary: "LQR optimal state-space control, 100-sample Monte Carlo robustness, and Stribeck friction NDOB-ISMC.",
    story: "Advances classical PID with continuous 2-state electromechanical state-space modeling, Kalman rank controllability proofs, continuous Stribeck friction modeling, and a Nonlinear Disturbance Observer (NDOB) Integral Sliding Mode Controller.",
    evidence: "Continuous ODE state-space simulations, Lyapunov sliding stability proofs, and stochastic parameter Monte Carlo perturbation runs (±25%).",
    metrics: ["21.6% disturbance sag reduction", "100-sample Monte Carlo verification", "Continuous Stribeck friction model", "Sensorless torque reconstruction"],
    links: [{ href: "https://github.com/yagneshkumarkoduru/Robust-DC-Motor-Control", label: "Read the project" }],
  },
  {
    id: "food-resnet50",
    index: "07",
    type: "Computer Vision & Safe Edge AI",
    title: "Edge Food Vision & Bayesian Uncertainty",
    summary: "INT8 quantized ResNet-50 with Grad-CAM explainability and Bayesian MC-Dropout OOD rejection.",
    story: "Transfers ResNet-50 features across 10 food classes, applies post-training INT8 dynamic quantization for edge CPUs, visualizes feature attention via Grad-CAM, and integrates Bayesian MC-Dropout with Platt temperature scaling.",
    evidence: "Evaluated on authentic 10-class test datasets; INT8 CPU latency benchmarks; epistemic entropy OOD detection.",
    metrics: ["92.83% test accuracy", "75.0% INT8 memory compression", "3.2x CPU latency speedup", "85.0% AUROC OOD detection"],
    links: [{ href: "https://github.com/yagneshkumarkoduru/Edge-Food-Vision-ResNet50", label: "Read the project" }],
  },
  {
    id: "traffic-sign",
    index: "08",
    type: "Autonomous Vehicle Perception",
    title: "Autonomous Traffic Sign Perception",
    summary: "Multi-scale convolutional vision pipeline with spatial projective invariance on GTSRB.",
    story: "Branches multi-scale intermediate convolutional representations into classifier heads to capture fine-grained geometry and global semantics simultaneously under variable illumination and perspective warping.",
    evidence: "Evaluated against 43-class German Traffic Sign Recognition Benchmark.",
    metrics: ["99.33% test accuracy", "43 traffic sign classes", "Multi-scale skip features", "Projective invariance"],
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
    index: "10",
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
  "Siemens QuestaSim",
  "Synopsys Design Compiler",
  "Altium Designer",
  "Xilinx Vivado",
  "Kria KV260 FPGA",
  "PyTorch",
  "Qiskit",
  "Control Systems",
  "State-Space & LQR",
  "Sliding Mode Control (ISMC)",
  "Extended Kalman Filter (EKF)",
  "RTL Verification",
  "QUBO Optimization",
  "Embedded Systems",
  "TypeScript",
  "React",
];
