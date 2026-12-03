/*
 * Projects. One object per project, shown in this order.
 *
 *   {
 *     name:    "Project name",
 *     tagline: "One line.",
 *     text:    "Two or three sentences.",
 *     tags:    ["Julia", "EDA"],
 *     links:   [{ label: "Code", url: "https://github.com/skoranne/..." }],
 *     image:   "assets/img/name.png",   // optional picture (file in assets/img/ or a full URL), with imageAlt
 *     status:  "active"        // active | archive  (archive = earlier work, shown under "Earlier software")
 *   }
 *
 * A project without a public repository simply has no "Code" link.
 */
window.PROJECTS = [
  {
    name: "JuliaXLS",
    tagline: "High-level synthesis and physical design in Julia, from a function to a routed block.",
    text: "A Bluespec-style HLS framework: Julia functions and guarded atomic rules are type-inferred, scheduled by ILP and lowered through Google XLS IR to Verilog. The same code base carries a SystemVerilog front end, logic equivalence checking, ATPG and scan insertion, gate-level simulation on CPU and GPU, placement, clock-tree synthesis and detailed routing, with Lean 4 proofs of the scheduling and crossing properties.",
    tags: ["Julia", "HLS", "Physical design", "Lean 4", "SKY130 / ASAP7"],
    image: "https://juliaxls.ai/assets/img/02-3dic-ai-soc-interposer-codesign.png",
    imageAlt: "JuliaXLS System Architect: 2D floorplan and 3D interposer stacking of an AI RISC-V SoC",
    links: [
      { label: "juliaxls.ai", url: "https://juliaxls.ai" },
      { label: "Live demo (login)", url: "https://demo.juliaxls.ai" }
    ],
    status: "active"
  },
  {
    name: "ECTSP",
    tagline: "Embedded core SoC test scheduling on the ITC'02 benchmarks.",
    text: "Test scheduling as a network transportation problem, source to core to test bus to sink, where a core's test may not be split (single-source unsplittable flow). Benchmark reader, wrapper design, a mixed-integer baseline in JuMP, the Dinitz-Garg-Goemans unsplittable flow solver and greedy, best-fit and shortest-job-first heuristics on common types. A Julia return to the formulation of the 2002 IEEE TCAD paper.",
    tags: ["Julia", "DFT", "MILP", "Network flow"],
    links: [{ label: "Code", url: "https://github.com/skoranne/ECTSP" }],
    status: "active"
  },
  {
    name: "sym_cell",
    tagline: "Standard-cell layout synthesis guided by symmetric-function theory.",
    text: "From a transistor netlist or a Boolean function to a DRC- and LVS-checked cell on a vertical gate grating. The search space is cut by symmetric-function theory and graph isomorphism rather than a learned model. Three technologies (SKY130, ASAP7, GT2N) and a two-wafer variant with NMOS and PMOS on separate wafers bonded face to face.",
    tags: ["Julia", "Cell layout", "Graph isomorphism"],
    links: [],
    status: "active"
  },
  {
    name: "Homotopic floorplanning",
    tagline: "Recall-based floorplanning from slicing floorplans.",
    text: "A rectangle cut recursively is a zero-dead-space packing of its own blocks. This work studies how few such floorplans a network must see to recall all of them, using the homotopy classes of floorplans, a feature space that is a representation of the symmetric group, and the Vietoris-Rips complex of the samples.",
    tags: ["Julia", "Floorplanning", "Topology", "Machine learning"],
    links: [],
    status: "active"
  },
  {
    name: "GPU VLSI layout engine",
    tagline: "Spatial indexing and layout operations on the GPU.",
    text: "Research on spatial indexing structures for layout data, with hardware deployment through bitonic sort and radix networks, Boolean and sizing operations checked against each other on hundreds of millions of boxes, any-angle geometry, and a term-rewriting system for layout relations with Lean proofs.",
    tags: ["Julia", "CUDA", "Computational geometry", "Lean 4"],
    links: [{ label: "Code", url: "https://github.com/skoranne/VLSI_LAYOUT" }],
    status: "active"
  },
  {
    name: "Practical Programming on the Blackwell GPU",
    tagline: "A book: the Cell Broadband Engine problems, chapter by chapter, on graphics processors.",
    text: "A draft of 721 pages that converts Practical Computing on the Cell Broadband Engine (Springer, 2009) to GPUs. The text is new; the structure, the problems and their order follow the original. Programs are measured on four machines, among them the GB10 Blackwell (DGX Spark), with ISO Fortran, Julia and CUDA.",
    tags: ["Fortran", "Julia", "CUDA", "GPU", "Book"],
    links: [
      { label: "Book (PDF)", url: "papers/2026-blackwell-gpu-book-draft.pdf" },
      { label: "Code", url: "https://github.com/skoranne/ProgrammingTheBlackwellGPU" }
    ],
    status: "active"
  },
  {
    name: "Quantum amplitude estimation for option pricing",
    tagline: "Cyclotomic factorization and error budgets for approximate-QFT amplitude estimation.",
    text: "Exact cyclotomic factorization, analytical phase-truncation bounds and a complete error budget for amplitude estimation with the Coppersmith approximate quantum Fourier transform, applied to arithmetic Asian options on single and correlated assets; with a ring-based simulation engine.",
    tags: ["Julia", "Quantum algorithms", "Finance"],
    links: [{ label: "Code (QUANTUM)", url: "https://github.com/skoranne/QUANTUM" }],
    status: "active"
  },
  {
    name: "NESL and VCODE re-implementation",
    tagline: "Nested data parallelism on current hardware.",
    text: "Re-implementations of the NESL back end, the VCODE interpreter and the CVL vector library in C++/CUDA, Fortran, Julia and XLA/JAX behind one front end, with a differential test corpus and a Julia NESL front end.",
    tags: ["C++", "CUDA", "Fortran", "Julia", "Data parallelism"],
    links: [
      { label: "Compiler paper (PDF)", url: "papers/2026-nesl-vcode-reimpl.pdf" },
      { label: "50 lines of NESL (PDF)", url: "papers/2026-nesl-qwen50.pdf" }
    ],
    status: "active"
  },
  {
    name: "OmniOpt",
    tagline: "A GPU optimization system and book.",
    text: "Linear, nonlinear and mixed-integer programming, design of experiments and response surfaces, and adjoint methods on the GPU.",
    tags: ["Julia", "Optimization", "GPU"],
    links: [],
    status: "active"
  },
  {
    name: "xplan-sae",
    tagline: "Probabilistic switching activity estimation, a C++20 rewrite of the 1998 thesis tool.",
    text: "Signal probability and switching activity for every net of a gate-level netlist under the zero-delay assumption, rolled up per block. The original Parker-McCluskey expansion is kept beside newer bounded methods and checked against gate-level simulation.",
    tags: ["C++20", "Power estimation"],
    links: [],
    status: "active"
  },
  {
    name: "FilterDesign",
    tagline: "Digital filters from SPIRAL to gates.",
    text: "SPIRAL generates the filter kernels; a small C-to-Verilog expression translator and Yosys give the mapped hardware.",
    tags: ["SPIRAL", "Verilog", "Yosys"],
    links: [{ label: "Code", url: "https://github.com/skoranne/FilterDesign" }],
    status: "active"
  },

  /* Earlier software, from the 2014 CV */
  {
    name: "Polytope enumeration",
    tagline: "Combinatorial enumeration of simple polytopes, with Anand Kulkarni.",
    text: "Starting from a d-simplex, vertex sets are cut by a hyperplane on the combinatorial face lattice, generating all simple polytopes of a given dimension and facet count with their complete face lattices. Used in diameter experiments towards the Hirsch conjecture on the Cell processor.",
    tags: ["C++", "Python", "Combinatorics"],
    links: [{ label: "arXiv:0908.1619", url: "https://arxiv.org/abs/0908.1619" }],
    status: "archive"
  },
  {
    name: "Mask data preparation toolkit",
    tagline: "Boolean operations, density and edge decomposition on hierarchical geometry.",
    text: "Reads GDSII, OASIS, OASIS.VSB, CIF and Magic; uses discrete-geometry formulations of the computational geometry primitives to speed up complex Boolean operations.",
    tags: ["C++", "OASIS / GDSII"],
    links: [],
    status: "archive"
  },
  {
    name: "RICT",
    tagline: "Randomized incremental construction of trapezoids.",
    text: "An implementation of Mulmuley's randomized algorithm for trapezoidal decomposition: 35,000 lines of C++ with an OpenGL viewer, a Scheme interface to the internals and multi-threaded low-level functions.",
    tags: ["C++", "Scheme", "OpenGL"],
    links: [],
    status: "archive"
  },
  {
    name: "VLSI layout on game consoles",
    tagline: "Design rule checking and rendering on the PlayStation 2 and the Cell Broadband Engine.",
    text: "A restricted DRC on the PS2 vector units, a 3D layout renderer at 10 to 14 million triangles per second, and later OASIS / GDSII geometry processing and combinatorial experiments on the Cell processor.",
    tags: ["SIMD", "PS2", "Cell BE"],
    links: [],
    status: "archive"
  },
  {
    name: "SOC DfT toolkit",
    tagline: "Embedded core test scheduling in Common Lisp.",
    text: "The companion system to the papers on embedded core test scheduling: 25,000 lines of Common Lisp with an interactive work pane of core test times. ECTSP above is its successor.",
    tags: ["Common Lisp", "DFT"],
    links: [],
    status: "archive"
  }
];
