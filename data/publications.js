/*
 * Publications. One object per paper; the page sorts by year (newest first).
 *
 * To add a paper, copy this template to the top of the list and fill it in:
 *
 *   {
 *     title:    "Title of the paper",
 *     authors:  "S. Koranne, A. Coauthor",
 *     venue:    "Conference or journal, volume, pages",
 *     year:     2026,
 *     type:     "preprint",            // journal | conference | poster | preprint | thesis | book
 *     topics:   ["eda"],               // any of the keys of TOPICS below
 *     pdf:      "papers/2026-short-name.pdf",   // optional: file in papers/ or a full URL
 *     link:     "https://doi.org/...",          // optional: DOI, arXiv, publisher page
 *     code:     "https://github.com/skoranne/...", // optional
 *     page:     "nesl50.html",                  // optional: a page of its own on this site ("Story" link)
 *     abstract: "One paragraph.",      // optional: shown when the entry is opened
 *     image:    "assets/img/2026-short-name.png",  // optional figure shown under the entry (with imageAlt)
 *     featured: true,                  // optional: also listed under "New papers"
 *     intro: ["Paragraph.", "..."],    // optional, featured entries: introduction shown in the "New papers" box;
 *     highlights: [["Heading", "Text."]],  //   `code` in backticks is set in monospace
 *     outro: "Closing sentence.", tags: ["LLM", "GPU"]
 *   },
 *
 * Only title, authors, venue and year are required.
 * Entries up to 2014 are from the 2014 CV (a partial list); co-authors are given where the CV names them.
 */
window.TOPICS = {
  eda:           "EDA and physical design",
  test:          "SoC test",
  geometry:      "Layout and computational geometry",
  extraction:    "Parasitics and electromagnetics",
  hpc:           "Parallel and high-performance computing",
  combinatorics: "Graphs and combinatorics",
  numerics:      "Numerical methods",
  ml:            "Machine learning systems"
};

window.PUBLICATIONS = [
  {
    title: "Remarks around 50 lines of NESL: a short language-model inference engine, and where it meets Ollama",
    authors: "S. Koranne",
    venue: "Technical note",
    year: 2026, type: "preprint", topics: ["ml", "hpc"],
    pdf: "papers/2026-nesl-qwen50.pdf",
    page: "nesl50.html",
    featured: true,
    intro: [
      "Most modern LLM inference stacks rely on massive, hand-tuned layers of Go, C++, custom CUDA kernels, and per-quantization specializations. Inspired by Alberty, Carstensen, and Funken\u2019s classic 1999 50-line finite element solver, we asked a different question: What happens when you express pure transformer mathematics in a 1990s nested data-parallel vector language and let classical vector compiler machinery do the heavy lifting?",
      "Running Qwen2.5-7B-Instruct on an NVIDIA GB10 (128 GB LPDDR5x), our 50-line NESL program (`qwen50.nesl`) contains zero CUDA code, zero manual memory management, and zero weight-format conditionals\u2014yet matches or beats hand-engineered inference stacks right at the hardware memory-bandwidth ceiling:"
    ],
    highlights: [
      ["4-Bit Decoding Parity (with 15% Less Memory Traffic)", "Hits 45.0 tokens/s (64 tokens) using `Q4_0` (4.0 GB/token), matching Ollama `Q4_K_M` (45.0 tokens/s, 4.7 GB/token) while reading 15% fewer bytes per token. With PolarQuant key compression enabled, throughput climbs to 45.8 tokens/s (64 tokens) and 44.5 tokens/s (1,024 tokens)\u2014edging out Ollama's 45.2 and 45.0 tokens/s."],
      ["16-Bit Memory-Floor Performance", "Delivers 15.0 tokens/s in `BF16`, standing shoulder-to-shoulder with Modular MAX (16.1 tokens/s) and Ollama `F16` (16.3 tokens/s) with zero model-specific GPU kernels."],
      ["Classical Vector Compiler Machinery (`NESL` \u2192 `VCODE` \u2192 `vx-cpp`)", "Flattens nested data parallelism into flat vector operations, fuses consecutive elementwise ops and gathers into runtime-compiled CUDA kernels (NVRTC), and lowers matrix-vector products into tiled, warp-scheduled GEMV kernels (`dp4a` int8 activations, block-per-row scheduling, and tuned FP32/FMA pipes)."],
      ["Zero-Copy Execution & 96.4% GPU Utilization", "Proves KV-cache index writes are injective for in-place updates without buffer copies and keeps derived token IDs strictly device-resident\u2014eliminating per-step host read-backs and keeping the GB10 GPU busy 96.4% of the time."]
    ],
    outro: "You don\u2019t need tens of thousands of lines of brittle, architecture-specific GPU glue code to run modern LLMs at hardware speed. Classical vector compilers already solved the hard part decades ago.",
    tags: ["LLM", "Compilers", "GPU computing", "NVIDIA GB10", "NESL", "Ollama", "Modular MAX", "Qwen"],
    abstract: "Alberty, Carstensen and Funken showed in 1999 that a complete finite element solver fits in about 50 lines of Matlab once the right data structures and the right vectorised operations are chosen, and that such a short program is the best way to explain what a finite element code does. This note applies the same idea to large-language-model inference. Fifty lines of NESL, a nested data-parallel language, run greedy decoding of Qwen2.5-7B-Instruct on an NVIDIA GB10. They hold the whole forward pass, the key\u2013value cache and the decode loop. The program names no GPU construct: kernels, fusion, the choice of matrix\u2013vector kernel, 4-bit weights and device placement come from the NESL compiler and the VCODE runtime. We explain the program line by line, map every part of it onto the corresponding part of Ollama, and report its speed: 45.0 tokens/s with 4-bit weights, against 45.0 for Ollama's Q4_K_M model on the same machine, and 15.0 tokens/s with BF16 weights, against 16.3 for Ollama F16."
  },
  {
    title: "Reimplementing VCODE and CVL for NESL: Fortran, Julia, and CUDA Runtimes, with @nesl in Julia, and a Case for Nested Data Parallelism",
    authors: "S. Koranne",
    venue: "Technical report, 85 pages",
    year: 2026, type: "preprint", topics: ["hpc", "ml"],
    pdf: "papers/2026-nesl-vcode-reimpl.pdf",
    featured: true,
    tags: ["NESL", "VCODE", "Compilers", "Fortran", "Julia", "CUDA"],
    abstract: "Nested data parallelism (NDP), as realized in NESL, offers a concise, portable model for irregular parallel computation: programmers write nested sequence comprehensions, and a flattening compiler produces vector code (VCODE) executed by a vector runtime (CVL). This paper documents a modern reimplementation of the NESL back end: new VCODE/CVL-style runtimes in modern Fortran (primary, with CPU/OpenMP and GPU-oriented paths), C++/CUDA (with ISPC/JIT fusion work), and Julia (KernelAbstractions/CUDA.jl paths), together with a shared front end. We describe architecture, semantics, and verification against the historical reference interpreter, report end-to-end execution of NESL programs through the new back end, and present a Julia @nesl macro that brings NESL-style flattened nested parallelism into plain Julia without emitting VCODE. We argue for NDP through language features, worked examples, and measured runtimes, and we provide a detailed mapping from Fortran array intrinsics to VCODE/VCODE-X operations, including examples, proposals for complex numeric types, and discussion of elemental math in VCODE."
  },
  {
    title: "High-Order Finite Difference Methods for Nonlinear Optical Media",
    authors: "S. Koranne",
    venue: "MS thesis (Mathematics), Oregon State University",
    year: 2019, type: "thesis", topics: ["numerics"]
  },
  {
    title: "Online Streaming of Intersection Graph",
    authors: "S. Koranne",
    venue: "SIAM Conference on Discrete Mathematics",
    year: 2014, type: "conference", topics: ["combinatorics", "geometry"]
  },
  {
    title: "Constructing Small-Signal Equivalent Impedances Using Ellipsoidal Norms",
    authors: "S. Koranne",
    venue: "International Symposium on Quality Electronic Design (ISQED)",
    year: 2014, type: "conference", topics: ["extraction"]
  },
  {
    title: "Design and Implementation of a Distributed Spatial Data Structure",
    authors: "S. Koranne",
    venue: "SIAM Conference on Parallel Processing for Scientific Computing (poster)",
    year: 2014, type: "poster", topics: ["hpc", "geometry"]
  },
  {
    title: "Data-Parallel Implementation of Quadrature Methods for Complex Numbers",
    authors: "S. Koranne",
    venue: "WPEA",
    year: 2013, type: "conference", topics: ["hpc", "numerics"]
  },
  {
    title: "Application of Sparse Tensors for Optimizing Multi-Dimensional VLSI Electromagnetic Analysis",
    authors: "S. Koranne",
    venue: "FEMTEC",
    year: 2013, type: "conference", topics: ["extraction", "numerics"]
  },
  {
    title: "Analysis of Very Large Resistive Networks Using Low Distortion Embedding",
    authors: "S. Koranne",
    venue: "International Symposium on Quality Electronic Design (ISQED)",
    year: 2013, type: "conference", topics: ["extraction"]
  },
  {
    title: "VLSI Layout Analysis Using PGAS Programming",
    authors: "S. Koranne",
    venue: "Conference on Partitioned Global Address Space Programming Models (PGAS)",
    year: 2012, type: "conference", topics: ["hpc", "geometry"]
  },
  {
    title: "Entropy-Reduced Hashing for Physical IP Management",
    authors: "S. Koranne, B. Garg, J. Ferguson, M. Khanna",
    venue: "International Symposium on Quality Electronic Design (ISQED)",
    year: 2011, type: "conference", topics: ["geometry", "eda"]
  },
  {
    title: "An Innovative Method to Automate the Waiver of IP-Level DRC Violations",
    authors: "S. Koranne, J. Ferguson, D. Abercrombie",
    venue: "International Symposium on Quality Electronic Design (ISQED)",
    year: 2010, type: "conference", topics: ["geometry", "eda"]
  },
  {
    title: "On Enumeration of Simple Polytopes",
    authors: "S. Koranne, A. Kulkarni",
    venue: "SIAM Conference on Discrete Mathematics",
    year: 2010, type: "conference", topics: ["combinatorics"]
  },
  {
    title: "Combinatorial Polytope Enumeration",
    authors: "S. Koranne, A. Kulkarni",
    venue: "arXiv:0908.1619",
    year: 2009, type: "preprint", topics: ["combinatorics"],
    link: "https://arxiv.org/abs/0908.1619"
  },
  {
    title: "Design and Implementation of a Parallel SIMD Algorithm for Finding Complex Roots of Functions on the CELL Processor",
    authors: "S. Koranne",
    venue: "SIAM Conference on Computational Science and Engineering, Miami, FL",
    year: 2009, type: "conference", topics: ["hpc", "numerics"]
  },
  {
    title: "Design and Implementation of Real Time Quick Look SAR Image Generation System on the Cell Broadband Engine",
    authors: "S. Koranne",
    venue: "Indian Society of Remote Sensing, Ahmedabad",
    year: 2008, type: "conference", topics: ["hpc"]
  },
  {
    title: "Large-Scale Polytope Diameter Experiments Using the CBE Processor: Towards a Resolution to Hirsch's Conjecture",
    authors: "S. Koranne, A. Kulkarni",
    venue: "SIAM Workshop on Combinatorial Scientific Computing (CSC07), Costa Mesa, CA",
    year: 2007, type: "conference", topics: ["combinatorics", "hpc"],
    abstract: "With the release of the Cell Broadband Engine-based PlayStation 3 in November 2006, a low-cost vector processor became available to the research community for high-performance computing and combinatorial experiments. To demonstrate its effectiveness, we use the Cell processor to search for a counterexample to Hirsch's conjecture in its d-step form, an important open question in the theory of optimization. We present results on the generation and analysis of random d-regular graphs with up to 112 vertices. Our implementation of the Floyd-Warshall algorithm has a peak performance of 56 GIPS on the Cell processor with almost linear speedup on the 6 vector processing elements, exceeding previous performance benchmarks by a factor of 18."
  },
  {
    title: "A Note on System-on-Chip Test Scheduling Formulation",
    authors: "S. Koranne",
    venue: "Journal of Electronic Testing: Theory and Applications, Vol. 20, No. 3, pp. 309-315",
    year: 2004, type: "journal", topics: ["test"]
  },
  {
    title: "A High Performance SIMD Framework for Design Rule Checking on Sony's PlayStation2 Emotion Engine Platform",
    authors: "S. Koranne",
    venue: "International Symposium on Quality Electronic Design (ISQED), San Jose",
    year: 2004, type: "conference", topics: ["geometry", "hpc"]
  },
  {
    title: "Design of Reconfigurable Access Wrappers for Embedded Core Based SoC Test",
    authors: "S. Koranne",
    venue: "IEEE Transactions on VLSI Systems, Vol. 11, No. 5, pp. 955-960",
    year: 2003, type: "journal", topics: ["test"]
  },
  {
    title: "Formulating SoC Test Scheduling as a Network Transportation Problem",
    authors: "S. Koranne",
    venue: "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems, Vol. 21, No. 12, pp. 1517-1525",
    year: 2002, type: "journal", topics: ["test"],
    code: "https://github.com/skoranne/ECTSP"
  },
  {
    title: "On the Use of k-tuples for SoC Test Schedule Representation",
    authors: "S. Koranne, V. Iyengar",
    venue: "Proc. International Test Conference (ITC), Baltimore",
    year: 2002, type: "conference", topics: ["test"]
  },
  {
    title: "A Novel Reconfigurable Wrapper for Testing of Embedded Core-Based SOCs and its Associated Scheduling Algorithm",
    authors: "S. Koranne",
    venue: "Journal of Electronic Testing: Theory and Applications, Vol. 18, No. 4, pp. 415-434",
    year: 2002, type: "journal", topics: ["test"]
  },
  {
    title: "A Framework for Automatic Analysis of Geometrically Proximate Nets in VLSI Layout",
    authors: "S. Koranne, O. P. Gangwal",
    venue: "Proc. European Conference on Circuit Theory and Design (ECCTD)",
    year: 2001, type: "conference", topics: ["geometry", "eda"]
  },
  {
    title: "On a Problem of Turán",
    authors: "S. Koranne",
    venue: "Proc. European Conference on Combinatorial Optimization",
    year: 2000, type: "conference", topics: ["combinatorics"]
  },
  {
    title: "A Distributed Algorithm for k-way Graph Partitioning",
    authors: "S. Koranne",
    venue: "Proc. EUROMICRO 99, pp. 446-448",
    year: 1999, type: "conference", topics: ["combinatorics", "hpc"]
  },
  {
    title: "On Maximal Graphs with a k-Clique",
    authors: "S. Koranne, R. Sharma, P. Limaye",
    venue: "Proc. IEEE International Conference on Electronics, Circuits and Systems (ICECS 99), pp. 1415-1418",
    year: 1999, type: "conference", topics: ["combinatorics"]
  },
  {
    title: "Using Wire-length Estimation to Predict Coupling Length in VLSI Circuits",
    authors: "S. Koranne",
    venue: "Proc. 3rd IEEE Workshop on Signal Propagation on Interconnects",
    year: 1999, type: "conference", topics: ["eda", "extraction"]
  },
  {
    title: "A Bit-bucket Data Structure to Optimize Local Search for Microword Length Minimization",
    authors: "S. Koranne",
    venue: "Proc. IEEE Canadian Conference on Electrical and Computer Engineering, pp. 507-512",
    year: 1999, type: "conference", topics: ["eda"]
  },
  {
    title: "A Distributed Algorithm for the Estimation of Average Switching Activity in Combinational Circuits",
    authors: "S. Koranne",
    venue: "Proc. HPCN Europe 99, Lecture Notes in Computer Science, Springer, pp. 1031-1034",
    year: 1999, type: "conference", topics: ["eda", "hpc"]
  },
  {
    title: "XPLAN: A Methodology to Estimate Crosstalk in VLSI Circuits",
    authors: "S. Koranne",
    venue: "M.Tech thesis (VLSI Design, Tools and Technology), Indian Institute of Technology Delhi",
    year: 1998, type: "thesis", topics: ["eda", "extraction"]
  }
];

window.BOOKS = [
  {
    title: "Practical Programming on the Blackwell GPU",
    authors: "S. Koranne",
    venue: "Draft of December 1, 2026, 721 pages. A GPU reading of Practical Programming on the Cell Broadband Engine, measured on four machines",
    year: 2026, type: "book",
    pdf: "papers/2026-blackwell-gpu-book-draft.pdf",
    code: "https://github.com/skoranne/ProgrammingTheBlackwellGPU"
  },
  {
    title: "Open Source Tools for Scientists and Engineers",
    authors: "S. Koranne",
    venue: "Springer",
    year: 2010
  },
  {
    title: "Practical Computing on the Cell Broadband Engine",
    authors: "S. Koranne",
    venue: "Springer",
    year: 2009
  }
];
