// Single source of truth for every claim on the site.
// Rule: each number carries an evidence kind and a source inside its repo.
// Kinds: measured (run on real data or hardware/GPU), simulation (physics or cost
// model), model (analytical/op-count model), synthetic (synthetic benchmark).
// Negative results are kept on purpose.

export type EvidenceKind = "measured" | "simulation" | "model" | "synthetic";

export type Result = {
  value: string;
  label: string;
  kind: EvidenceKind;
  source: string;
};

export type Project = {
  id: string;
  title: string;
  name: string;
  domain: "Neuromorphic hardware" | "Safety-critical control" | "Optimization & compilers" | "Perception" | "Control systems" | "Verification";
  year: string;
  oneLine: string;
  problem: string;
  approach: string[];
  results: Result[];
  negative?: string;
  boundary: string[];
  stack: string[];
  tests?: string;
  repo?: string;
  access: "public" | "on-request";
  featured?: boolean;
};

export const profile = {
  name: "Yagnesh Kumar Koduru",
  shortName: "Yagnesh",
  role: "Independent researcher in embedded systems, neuromorphic hardware and safety-critical control",
  intro:
    "I build hardware-aware AI and control systems, then try to break my own claims. Every number on this site is labelled as measured, simulated, modelled or synthetic, and the results that did not work are kept next to the ones that did.",
  location: "India",
  focus: [
    "Event-driven spiking accelerators (RTL to training)",
    "Runtime safety envelopes for learned controllers",
    "Constrained scheduling and compilers for NPUs",
    "Robust perception under distribution shift",
  ],
  links: {
    email: "mailto:yagneshkumarkoduru@gmail.com",
    emailLabel: "yagneshkumarkoduru@gmail.com",
    whatsapp: "https://wa.me/919603370777",
    linkedin: "https://www.linkedin.com/in/koduru-yagnesh-kumar/",
    github: "https://github.com/yagneshkumarkoduru",
  },
  site: "https://yagneshkumarkoduru.vercel.app",
};

export const principles = [
  { title: "Label every number", body: "Measured, simulation, model or synthetic. A simulated gain is never presented as a measurement." },
  { title: "Keep the negatives", body: "Cross-subject generalization that failed, a GPU run that showed no gain, a fusion model that never beat its baseline: they stay on the record." },
  { title: "State the boundary", body: "Each project ends with what it does not show yet: no board power, no hardware-in-the-loop, no certification." },
  { title: "Make it rerunnable", body: "Public repos ship tests, seeds and result JSON next to the claims, so anyone can check the figure." },
];

export const projects: Project[] = [
  {
    id: "es-fa",
    title: "ES-FA",
    name: "Event-driven spiking neural network accelerator",
    domain: "Neuromorphic hardware",
    year: "2025–2026",
    oneLine: "A spiking accelerator co-designed from Verilog processing elements up to the training recipe, tested on spoken-digit audio.",
    problem: "Spiking networks promise energy savings only if the hardware skips silent neurons and the trained network stays accurate when it is sparse.",
    approach: [
      "Four-stage leaky integrate-and-fire processing element in Verilog with a dual-bank arbiter and on-chip STDP.",
      "Bit-exact C99 cycle and energy model and a .NET driver for host-side runs.",
      "Training campaign on Spiking Heidelberg Digits with resonant adaptive neurons, bounded time constants and test-time augmentation.",
    ],
    results: [
      { value: "93.95%", label: "Best single model, Spiking Heidelberg Digits (20 classes)", kind: "measured", source: "EVIDENCE.md, seed 271, EMA + TTA8" },
      { value: "94.48%", label: "Seven-model committee, no member selection (±0.08)", kind: "measured", source: "EVIDENCE.md committee campaign" },
      { value: "890 cells", label: "ECP5 synthesis, 132.29 MHz routed estimate vs 50 MHz target", kind: "model", source: "out/open_cad_report.json (Yosys + nextpnr)" },
      { value: "10 / 10", label: "RTL testbenches passing in open-source CAD", kind: "measured", source: "out/open_cad_report.json" },
    ],
    negative: "A selected four-model committee reaches 95.19%, but its members were chosen on test accuracy, so the conservative unselected figure is the headline. Published state of the art is 95–96%; single-model parity is not claimed.",
    boundary: [
      "The trained networks run in PyTorch; the 1024-wide recurrent layers are not in RTL.",
      "No board power or on-FPGA latency yet. A Vivado run on a ZU3EG at 100 MHz did not close timing.",
      "Energy savings in the C model come from model constants, not silicon.",
    ],
    stack: ["Verilog", "Yosys", "nextpnr", "Icarus", "C99", "PyTorch", ".NET", "AWS EC2"],
    tests: "31 tests",
    repo: "https://github.com/yagneshkumarkoduru/ES-FA-SNN-Accelerator",
    access: "public",
    featured: true,
  },
  {
    id: "limen",
    title: "Limen",
    name: "Confidence-coupled safety envelope for assistive control",
    domain: "Safety-critical control",
    year: "2026",
    oneLine: "A threshold-gated safety layer that decides when a learned muscle-signal classifier may move a knee-assist motor.",
    problem: "A classifier can be confident and wrong when electrodes drop out or the user moves. The actuator needs a decision layer that does not trust confidence alone.",
    approach: [
      "Effective confidence = classifier confidence × signal reliability, mapped to NOMINAL, DEGRADED or a latched SAFE_HALT.",
      "Independent hard clamp (40 N·m, 6 rad/s) and a reset that only a construction-minted key can re-arm.",
      "One JSON device profile compiles to a simulator config, a fixed-point C header, Verilog parameters and fault vectors.",
    ],
    results: [
      { value: "98.83%", label: "Accuracy under injected faults, zero false activations", kind: "synthetic", source: "results/, seed 20260722" },
      { value: "78.0%", label: "Within-subject accuracy on real UCI sEMG (6 gestures, chance 16.7%)", kind: "measured", source: "results/real_semg_summary.json" },
      { value: "30 / 30", label: "C firmware golden-vector conformance with the Python reference", kind: "measured", source: "EVIDENCE.md" },
    ],
    negative: "Across people the classifier does not generalize: leave-one-subject-out accuracy is 23.8–27.5%, and domain adaptation (DANN + CORAL, 25.9%) did not help. The envelope works; the classifier is the open problem.",
    boundary: [
      "Software and firmware simulation only. No motor, no human-in-the-loop trial.",
      "Latency figures are from a workstation, not a microcontroller.",
    ],
    stack: ["Python", "C (fixed point)", "SystemVerilog", "CMake", "NumPy"],
    tests: "51 tests",
    repo: "https://github.com/yagneshkumarkoduru/Limen",
    access: "public",
    featured: true,
  },
  {
    id: "cce-qos",
    title: "CCE-QOS",
    name: "QUBO scheduling for NPUs with adaptive penalty refinement",
    domain: "Optimization & compilers",
    year: "2026",
    oneLine: "Operator scheduling and on-chip memory allocation written as one energy function, solved classically and on real quantum processors.",
    problem: "Penalty-based QUBO formulations of scheduling often return infeasible schedules; the penalty weights are the hard part.",
    approach: [
      "Constraint-coupled energy formulation of DAG scheduling plus SRAM allocation.",
      "Adaptive Penalty Refinement raises the weights of constraints that the last solution violated.",
      "Classical arms (greedy, lookahead, beam, simulated annealing, CP-SAT) and QAOA on Amazon Braket (IonQ Forte, QuEra Aquila).",
    ],
    results: [
      { value: "+16.1 pp", label: "Feasibility, 70.96% ± 9.79 vs 54.8% for lookahead (6 instances)", kind: "simulation", source: "results/sweeps, cost model on synthetic DAGs" },
      { value: "0.868", label: "QAOA approximation ratio on IonQ Forte, 3-node chain at depth 3", kind: "measured", source: "results/quantum_braket" },
      { value: "Optimal", label: "CP-SAT proves optimality at 64 nodes", kind: "measured", source: "EVIDENCE.md" },
    ],
    negative: "The prefix-locality dispatcher gained 10.3 points of KV-cache hits in simulation, but on a real A10G GPU with vLLM the effect was null (time to first token −0.37%, within noise). The measured result is the one reported.",
    boundary: [
      "Scheduler results come from a Python cost model, not NPU hardware.",
      "On layered DAGs the feasibility gain falls to 19.7–38.1%.",
      "Quantum runs are small (≤12 variables); there is no quantum advantage claim.",
    ],
    stack: ["Python", "OR-Tools CP-SAT", "Amazon Braket", "vLLM", "AWS"],
    tests: "62 tests",
    repo: "https://github.com/yagneshkumarkoduru/CCE-QOS",
    access: "public",
    featured: true,
  },
  {
    id: "npu-suite",
    title: "NPU Optimization Suite",
    name: "Hardware-aware compiler passes for neural processing units",
    domain: "Optimization & compilers",
    year: "2026",
    oneLine: "Tiling, roofline, chiplet placement and Ising solvers for NPU compilation, each compared against a stated baseline.",
    problem: "Compiler heuristics for accelerators are usually tuned on regular shapes; irregular layers and multi-chiplet layouts are where they lose.",
    approach: [
      "Polyhedral tiling for a 64 KB L1 with roofline and double-buffering models.",
      "2.5D chiplet placement as a quadratic assignment problem.",
      "Ballistic simulated bifurcation with restarts, checked against CP-SAT.",
    ],
    results: [
      { value: "12.95 ms", label: "Simulated bifurcation reaches the CP-SAT-proven optimum of a 32-variable Ising instance (CP-SAT: 19.77 s)", kind: "measured", source: "baselines/cce_qos_head_to_head" },
      { value: "+19.2%", label: "Exhaustive tile search over greedy power-of-two tiles on irregular shapes", kind: "model", source: "benchmarks/, analytical memory model" },
      { value: "30.2%", label: "Communication cost cut for a GPT-2 KV layout on real chiplet topologies", kind: "model", source: "results/" },
    ],
    negative: "On attention-decode shapes the greedy tiler wins by about 31%. The TVM comparison used a hand schedule; auto-scheduling never ran, so it is not a win over tuned TVM.",
    boundary: [
      "Every figure is an analytical model or CPU timing; no NPU silicon.",
      "Chiplet gains on ResNet were zero and on ViT 9.1%.",
    ],
    stack: ["Python", "NumPy", "OR-Tools", "Apache TVM", "C"],
    tests: "35 tests",
    repo: "https://github.com/yagneshkumarkoduru/NPU-Optimization-Suite",
    access: "public",
  },
  {
    id: "certguard",
    title: "CertGuard",
    name: "Certificate-governed actuator authority",
    domain: "Safety-critical control",
    year: "2026",
    oneLine: "A continuous authority scale for machine commands, set by a calibrated risk certificate instead of a fixed confidence threshold.",
    problem: "Binary confidence gates either block too much or let drifted, wrong-intent commands through.",
    approach: [
      "Conformal risk threshold (α = 0.05) with an adaptive update, giving 0 to 1000 permille authority.",
      "Certificate loss drives authority to zero with a slew-limited stop.",
      "All-integer governor: Python, C and SystemVerilog bit-matched through golden vectors.",
    ],
    results: [
      { value: "−41%", label: "Wrong-intent authority at severe drift, deployment mode: 36.0% vs 61.3% unguarded", kind: "simulation", source: "README v2, 3 seeds" },
      { value: "3,506 cells", label: "ECP5 synthesis, 77–82 MHz", kind: "model", source: "open-source synthesis report" },
      { value: "35 / 35", label: "C and RTL conformance vectors", kind: "measured", source: "conformance suite" },
    ],
    negative: "Against a confidence gate the gain shrinks to 13%, and on real sEMG across subjects it is only 8–25% better than a well-swept fixed threshold. An earlier 91% figure used true labels and is withdrawn.",
    boundary: [
      "No hardware-in-the-loop, no safety certification.",
      "A patent application has not been filed.",
    ],
    stack: ["Python", "C", "SystemVerilog", "Yosys", "NumPy"],
    access: "on-request",
  },
  {
    id: "traffic-sign",
    title: "Traffic-Sign Perception",
    name: "Sign recognition under motion blur",
    domain: "Perception",
    year: "2026",
    oneLine: "How a spatial transformer and blur-aware training hold up when a camera passes a sign at speed.",
    problem: "Clean-benchmark accuracy hides what happens at 180 km/h, where motion blur dominates.",
    approach: [
      "Baseline CNN, spatial transformer network (STN) and an event-plus-RGB fusion variant on GTSRB (43 classes).",
      "Speed-dependent motion-blur ladder and randomized smoothing for a certified radius.",
    ],
    results: [
      { value: "98.35%", label: "STN on clean GTSRB (baseline 96.14%)", kind: "measured", source: "results/results.json" },
      { value: "94.47%", label: "Blur-trained STN at 180 km/h (baseline 92.16%; untrained 71.42%)", kind: "measured", source: "results_stn/, 2026-11-21 run" },
      { value: "0.64", label: "Mean certified L2 radius (σ 0.25, 78.5% certified accuracy)", kind: "measured", source: "results/" },
    ],
    negative: "The event-RGB fusion model never beat the STN and sits within noise of the baseline. The event stream is a synthetic proxy, not event-camera data.",
    boundary: ["No real event-camera data.", "No embedded or TensorRT deployment; latency is CPU only."],
    stack: ["PyTorch", "torchvision", "AWS (T4, A10G)"],
    tests: "11 tests",
    repo: "https://github.com/yagneshkumarkoduru/Autonomous-Traffic-Sign-Perception",
    access: "public",
  },
  {
    id: "edge-food",
    title: "Edge Food Vision",
    name: "Calibrated, compressed food recognition",
    domain: "Perception",
    year: "2025–2026",
    oneLine: "Coverage-guaranteed prediction sets and INT8 compression for a ResNet-50 food classifier on Food-101.",
    problem: "An edge classifier should say how sure it is, and that guarantee must survive compression.",
    approach: [
      "Frozen ResNet-50 with a trained 101-class head.",
      "Split-conformal prediction sets, online conformal test-time adaptation, INT8 head quantization.",
    ],
    results: [
      { value: "90.29%", label: "Coverage at a 90% target, average set size 2.77 of 101", kind: "measured", source: "results/food101_measured.json" },
      { value: "4×", label: "Smaller INT8 head (0.79 → 0.20 MB) at −0.08 pp top-1, coverage 90.37%", kind: "measured", source: "results/food101_measured.json" },
    ],
    negative: "Online conformal adaptation did not recover coverage under severe noise (27.6% vs 45.5% static); the update direction was wrong, and the fix is still open. INT8 was slower on CPU (0.66×).",
    boundary: ["Top-1 is 71.32% with a frozen backbone.", "No on-device profiling yet."],
    stack: ["PyTorch", "torchvision", "AWS L4"],
    tests: "13 tests",
    repo: "https://github.com/yagneshkumarkoduru/Edge-Food-Vision-ResNet50",
    access: "public",
  },
  {
    id: "precision-drive",
    title: "Precision Drive Dynamics",
    name: "Robust servo control from PID to adaptive super-twisting",
    domain: "Control systems",
    year: "2026",
    oneLine: "Five controllers on one shared 100 W DC-servo model, compared on load disturbance and tracking error.",
    problem: "Controller comparisons are often run on different plants; this one fixes the plant and changes only the controller.",
    approach: ["PID, first-order sliding mode, super-twisting with an extended state observer, and adaptive super-twisting with a voltage barrier."],
    results: [
      { value: "−65%", label: "Speed sag under load vs PID (adaptive super-twisting)", kind: "simulation", source: "results/precision_drive_benchmark.json" },
      { value: "−95%", label: "RMS speed error vs PID", kind: "simulation", source: "results/precision_drive_benchmark.json" },
    ],
    boundary: ["Simulation only; no motor on a bench.", "The 'neural' gain schedule is a formula, not a trained network."],
    stack: ["Python", "SciPy", "python-control"],
    tests: "14 tests",
    repo: "https://github.com/yagneshkumarkoduru/Precision-Drive-Dynamics",
    access: "public",
  },
  {
    id: "robotic-hydro",
    title: "Robotic Hydro-Suspension",
    name: "Safety-filtered active suspension for a small robot",
    domain: "Control systems",
    year: "2026",
    oneLine: "A quarter-car model with a magnetorheological damper, where a control barrier function keeps the stroke inside its limit.",
    problem: "The controller that gives the smoothest ride can hit the end stops; comfort and stroke limits have to be traded explicitly.",
    approach: ["Passive, skyhook, LQR, preview LQR and LQR with a high-order control barrier function (HOCBF) on a 45 mm bump."],
    results: [
      { value: "−44.1%", label: "RMS body acceleration vs passive with zero stroke violations (HOCBF-LQR)", kind: "simulation", source: "suspension_benchmark.py" },
      { value: "−23.6%", label: "MR-damper skyhook, zero violations", kind: "simulation", source: "extended_benchmark.py" },
    ],
    negative: "Plain LQR cuts acceleration 74.4% but overshoots the stroke limit by 10.6 mm, which is why the safety filter exists. Preview control gave no benefit, and on harsh roads the filtered controller is rougher than passive.",
    boundary: ["Linear spring model; no physical rig."],
    stack: ["Python", "NumPy", "SciPy"],
    tests: "44 tests",
    repo: "https://github.com/yagneshkumarkoduru/Robotic-Hydro-Suspension",
    access: "public",
  },
  {
    id: "evidencechain",
    title: "EvidenceChain",
    name: "Tamper-evident decision records in hardware",
    domain: "Verification",
    year: "2026",
    oneLine: "An order-independent evidence accumulator that seals a safety controller's decisions into verifiable epochs.",
    problem: "After an incident, the log of what an autonomous controller decided must be provably unaltered.",
    approach: [
      "128-bit commutative accumulator with two commit ports and an epoch seal every 16 records.",
      "Optional keyed mode (HMAC-SHA256) and digest-only remote attestation through a KMS-signed cloud monitor.",
    ],
    results: [
      { value: "27 / 27", label: "RTL conformance vectors", kind: "measured", source: "conformance suite" },
      { value: "149 → 9", label: "Real sEMG decision events from CertGuard sealed into 9 epochs", kind: "measured", source: "bridge demo" },
    ],
    boundary: ["The unkeyed mode is not forgery-resistant; keyed mode is software only.", "Synthesis only, no place-and-route or timing."],
    stack: ["Python", "SystemVerilog", "AWS Lambda", "AWS KMS"],
    access: "on-request",
  },
  {
    id: "spike-gated-attention",
    title: "Spike-Gated Sparse Attention",
    name: "Multiplier-free attention for spiking workloads",
    domain: "Neuromorphic hardware",
    year: "2026",
    oneLine: "Attention scoring with delta-coded spike rows and shift-add weights, synthesized with zero multipliers.",
    problem: "Attention is multiply-heavy; spiking inputs change little between steps.",
    approach: ["Delta-decoded spike rows, two-term shift-add weights and a winner-take-all router."],
    results: [
      { value: "3.19×", label: "Fewer operations than dense attention on a real spike raster", kind: "model", source: "op-count model" },
      { value: "0", label: "Multiplier cells (3,367 cells total), RTL 50 / 50 vectors", kind: "measured", source: "Yosys report" },
    ],
    negative: "The whole gain comes from temporal delta coding; routing adds nothing on top. There is no accuracy, timing or power result yet.",
    boundary: ["Not FlashAttention: no tiling, online softmax or GPU kernel."],
    stack: ["Python", "SystemVerilog", "Yosys", "Icarus"],
    access: "on-request",
  },
];

export const timeline = [
  { period: "School", title: "Building things", body: "Robotics, sensors, Arduino and IoT competition builds. District Science and Innovation winner; second at state and South India zonal level; winner at IIT Hyderabad Elan & nVision robotics." },
  { period: "2023", title: "Electronics and communication engineering", body: "Entered IIIT Sri City at 16. Digital logic, signals and systems, embedded systems." },
  { period: "2024–2025", title: "Product work", body: "Product, interface and launch work: shipping, explaining and iterating with users." },
  { period: "2025–2026", title: "Independent research", body: "Spiking accelerators, safety envelopes, NPU scheduling and robust perception, with an evidence file behind every claim." },
];

export const toolkit = {
  Hardware: ["SystemVerilog / Verilog", "Yosys · nextpnr · Icarus", "Vivado", "Fixed-point C", "FPGA flows"],
  "ML & data": ["PyTorch", "Spiking neural networks", "Conformal prediction", "CUDA basics", "NumPy · SciPy"],
  Optimization: ["QUBO / Ising", "OR-Tools CP-SAT", "Amazon Braket", "Apache TVM"],
  Engineering: ["Python", "C / C++", "TypeScript · React", "AWS", "CI and test harnesses"],
};

export const evidenceKinds: Record<EvidenceKind, { label: string; description: string }> = {
  measured: { label: "Measured", description: "Run on real data, a GPU, a QPU or open-source CAD tools." },
  simulation: { label: "Simulation", description: "Physics or cost model; not hardware." },
  model: { label: "Model", description: "Analytical, op-count or synthesis estimate." },
  synthetic: { label: "Synthetic", description: "Synthetic benchmark data." },
};
