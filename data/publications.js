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
 *     abstract: "One paragraph.",      // optional: shown when the entry is opened
 *     featured: true                   // optional: also listed under "New papers"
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
  numerics:      "Numerical methods"
};

window.PUBLICATIONS = [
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
