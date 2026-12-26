import type {
  Author,
  EducationEntry,
  PosterEntry,
  Publication,
  SiteProfile,
  TalkEntry,
  TeachingEntry,
  VenueMeta,
  WorkEntry,
} from "../src/lib/portfolio.types";

export const seedSiteProfile: SiteProfile = {
  ownerName: "Keegan Yao",
  monogram: "KY",
  role: "Computer Science Researcher",
  location: "Burlington, VT",
  researchAreas: [
    "Optimal transport",
    "Clustering",
    "Computational geometry",
    "Boosting",
    "Approximation algorithms",
  ],
  tools: ["Python", "PyTorch"],
  socials: [
    {
      label: "Email",
      href: "mailto:kyao8686@gmail.com",
      displayValue: "kyao8686@gmail.com",
      copyValue: "kyao8686@gmail.com",
      iconKey: "mail",
      order: 1,
    },
    {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=yw2rIKAAAAAJ&hl=en&oi=ao",
      displayValue: "scholar.google.com/citations",
      iconKey: "google-scholar",
      order: 2,
    },
    {
      label: "ORCID",
      href: "https://orcid.org/0000-0002-1739-5614",
      displayValue: "0000-0002-1739-5614",
      copyValue: "0000-0002-1739-5614",
      iconKey: "orcid",
      order: 3,
    },
    {
      label: "DBLP",
      href: "https://dblp.org/pid/296/1841.html",
      displayValue: "dblp.org/pid/296/1841",
      iconKey: "dblp",
      order: 4,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/keegan-yao-437702170/",
      displayValue: "linkedin.com/in/keegan-yao",
      iconKey: "linkedin",
      order: 5,
    },
  ],
  pinnedTopics: [
    "Optimal Transport",
    "Approximation Algorithms",
    "Clustering",
    "Outlier Robustness",
    "Semi-Discrete Optimal Transport",
    "Continuous Optimal Transport",
    "Computational Geometry",
  ],
  trailingTopics: ["Other"],
};

export const seedAuthors: Author[] = [
  {
    id: "keegan-yao",
    name: "Keegan Yao",
    isOwner: true,
    position: [],
  },
  {
    id: "pankaj-agarwal",
    name: "Pankaj K. Agarwal",
    link: "https://users.cs.duke.edu/~pankaj/",
    position: [
      "RJR Nabisco Professor of Computer Science",
      "Professor of Mathematics",
    ],
    affiliation: "Duke University",
  },
  {
    id: "sharath-raghvendra",
    name: "Sharath Raghvendra",
    link: "https://www.csc.ncsu.edu/people/skraghve",
    position: ["Associate Professor of Computer Science"],
    affiliation: "North Carolina State University",
  },
  {
    id: "oliver-chubet",
    name: "Oliver Chubet",
    position: ["Ph.D. Candidate, Computer Science"],
    affiliation: "North Carolina State University",
  },
  {
    id: "pouyan-shirzadian",
    name: "Pouyan Shirzadian",
    link: "https://github.com/pouyansh",
    position: ["Ph.D., Computer Science"],
    affiliation: "Virginia Tech",
  },
  {
    id: "walter-krawec",
    name: "Walter O. Krawec",
    link: "https://engineering.uconn.edu/person/walter-krawec/",
    position: ["Associate Professor of Computer Science"],
    affiliation: "University of Connecticut",
  },
  {
    id: "jiadong-zhu",
    name: "Jiadong Zhu",
    position: ["Computer Science Researcher"],
    affiliation: "University of Connecticut",
  },
  {
    id: "mukul-bansal",
    name: "Mukul S. Bansal",
    link: "https://mukul-bansal.uconn.edu/",
    position: ["Associate Professor of Computer Science"],
    affiliation: "University of Connecticut",
  },
];

export const seedVenues: VenueMeta[] = [
  {
    id: "esa",
    code: "ESA",
    fullName: "European Symposium on Algorithms",
    venueType: "conference",
    yearOffset: 1992,
  },
  {
    id: "iclr",
    code: "ICLR",
    fullName: "International Conference on Learning Representations",
    venueType: "conference",
    yearOffset: 2012,
  },
  {
    id: "neurips",
    code: "NeurIPS",
    fullName: "Conference on Neural Information Processing Systems",
    venueType: "conference",
    yearOffset: 1986,
  },
  {
    id: "soda",
    code: "SODA",
    fullName: "ACM-SIAM Symposium on Discrete Algorithms",
    venueType: "conference",
    yearOffset: 1989,
  },
  {
    id: "trans-inf-theory",
    code: "Trans. Inf. Theory",
    fullName: "IEEE Transactions on Information Theory",
    venueType: "journal",
  },
  {
    id: "cpm",
    code: "CPM",
    fullName: "Annual Symposium on Combinatorial Pattern Matching",
    venueType: "conference",
    yearOffset: 1989,
  },
];

export const seedPublications: Publication[] = [
  {
    id: "partial-barycenter",
    title:
      "Efficient Algorithms for Computing a Partial p-Wasserstein Barycenter in Metric Spaces",
    authorIds: ["pankaj-agarwal", "sharath-raghvendra", "keegan-yao"],
    alphabeticalAuthors: true,
    venueType: "conference",
    href: "",
    conference: "ICLR",
    year: 2027,
    description:
      "Efficient approximation algorithms for the partial p-Wasserstein barycenter problem.",
    abstract:
      `Given a collection of $k$ probability distributions over a total of $n$ points in a space $X$ equipped with a pairwise distance function $\\mathrm{dist}$, the task of computing an average probability distribution with respect to the optimal transport cost is known in the literature as the Wasserstein barycenter problem. However, like OT plans, Wasserstein barycenters are also sensitive to the presence of outliers in each distribution. The $\\alpha$-partial Wasserstein barycenter problem for $\\alpha \\in (0, 1]$, which addresses this issue, asks to compute a measure of $\\alpha$ mass for which the average unbalanced OT cost from the input distributions to this measure is minimized.
      In this paper, we design provably efficient approximation algorithms for the $\\alpha$-partial Wasserstein barycenter problem. Our first algorithm computes an approximate fixed-support $\\alpha$-partial Wasserstein barycenter in arbitrary spaces in roughly $mn \\cdot \\delta^{-2}$ time, where $m$ is the size of the fixed support and $\\delta$ is a small approximation error in the mass. The second algorithm improves the run time in the free-support setting for metric spaces by a factor of $m$ at the expense of an additional $\\varepsilon$ approximation error in the cost of the OT plans.
      We additionally prove that under distance functions where the $p$-centroid can be computed in polynomial time, an exact solution to the $\\alpha$-partial Wasserstein barycenter problem with bit complexity $L$ can be computed in roughly $(n^d L)^{O(1)}$ time.
      `,
    bibtex: "",
    tags: [
      "Optimal Transport",
      "Approximation Algorithms",
      "Clustering",
      "Outlier Robustness",
    ],
    links: ["https://openreview.net/pdf?id=jn2ZqqccCF"],
    sortOrder: 1,
    published: true,
  },
  {
    id: "wasserstein-coresets-clustering",
    title: "Coresets for Clustering in Wasserstein Space",
    authorIds: ["pankaj-agarwal", "keegan-yao"],
    alphabeticalAuthors: true,
    venueType: "workingPaper",
    href: "",
    conference: "Under Review",
    year: 2026,
    description:
      "First construction of \u03B5-coresets for the (k,p)-clustering problem in Wasserstein space of size independent of the number of distributions and linear in their complexity.",
    abstract:
      `A common approach to handling massive amounts of data is by compressing the entire data to a small, representative sample. The notion of coresets makes the trade-off between size of the sample and amount of preserved information more precise. When applied to Wasserstein spaces, one has a very large collection of $m$ distributions with spread $\\Delta$, each over $n$ points in $\\mathbb{R}^d$, and wishes to significantly decrease the number of distributions while preserving a desired objective up to a $(1+\\varepsilon)$-factor. In this paper, we discuss the construction of coresets for the $k$-means and $k$-medians clustering objectives under the Wasserstein distance.
      
      We first show that an $\\varepsilon$-coreset of size $kn\\varepsilon^{-d-2-o(1)} \\log^2 \\Delta$ always exists and can be constructed in polynomial time for both the $k$-means and $k$-medians objectives. If we are given a fixed support set for the cluster centers of size $N = o(n \\varepsilon^{-d} \\log \\Delta)$ in advance, then we alternatively construct an $\\varepsilon$-coreset for the restricted problem of size $kN \\varepsilon^{-2-o(1)} \\log\\Delta$. We then couple this coreset construction with a lower bound that in the worst case, an $\\varepsilon$-coreset for $k$-means clustering may need to be of size at least $\\Omega(\\min\\{m, k \\varepsilon^{-2} \\log n \\})$. That is, in contrast to $k$-means clustering in Euclidean space, where it is known that the size of a coreset is independent of its input size and dimension, coresets for $k$-means clustering under the Wasserstein metric in Euclidean space must have some dependence on either the input size or complexity.
      `,
    bibtex: "",
    tags: ["Optimal Transport", "Clustering", "Sampling"],
    links: [],
    sortOrder: 2,
    published: true,
  },
  {
    id: "fast-alg-cont-ot-histograms",
    title:
      "Fast Algorithms for Continuous Optimal Transport between Histograms",
    authorIds: ["pankaj-agarwal", "sharath-raghvendra", "keegan-yao"],
    alphabeticalAuthors: true,
    venueType: "conference",
    href: "https://drops.dagstuhl.de/storage/00lipics/lipics-vol388-esa2026/LIPIcs.ESA.2026.123/LIPIcs.ESA.2026.123.pdf",
    conference: "ESA",
    year: 2026,
    pages: "pp. 123:1–123:23",
    description:
      "First nearly-quadratic upper and lower bounds for (1+\u03B5)-approximate optimal transport between axis-aligned histograms.",
    abstract:
      `We give the first (relative) $(1+\\varepsilon)$-approximation algorithm for the continuous optimal transport (OT) problem between two axis-aligned histograms in the plane, each of which is represented as a piecewise-constant function over a rectangular subdivision.
      Our algorithm runs in nearly quadratic time in the complexity of the histograms in the worst case.
      In contrast to the discrete and semi-discrete optimal transport problems, which always admit linear-size OT plans, we demonstrate that there is a quadratic lower bound on the complexity of even a $(1+\\varepsilon)$-approximate OT plan in the continuous setting in the worst case.
      This suggests that the runtime of our approximation algorithm nearly matches the worst-case lower-bound complexity of an explicit $(1+\\varepsilon)$-approximate OT plan between two histograms.
      We additionally provide near-linear time algorithms with either weaker approximation guarantees or restrictions on the input histograms.
      `,
    bibtex: "",
    tags: [
      "Optimal Transport",
      "Approximation Algorithms",
      "Continuous Optimal Transport",
    ],
    links: [
      "https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ESA.2026.123",
    ],
    featuredOrder: 3,
    sortOrder: 3,
    published: true,
  },
  {
    id: "scalable-const-approx-alg-for-wp-ot",
    title:
      "A Scalable Constant-Factor Approximation Algorithm for Wp Optimal Transport",
    authorIds: [
      "pankaj-agarwal",
      "oliver-chubet",
      "sharath-raghvendra",
      "keegan-yao",
    ],
    alphabeticalAuthors: true,
    venueType: "conference",
    href: "https://proceedings.iclr.cc/paper_files/paper/2026/file/55a117a6df437f29b286ff8e8094e145-Paper-Conference.pdf",
    conference: "ICLR",
    year: 2026,
    pages: "pp. 52080–52100",
    description:
      "Metric embeddings for constant approximate optimal transport and bottleneck distance in finite metric spaces.",
    abstract:
      `Let $(X,d)$ be a metric space and let $\\mu, \\nu$ be discrete probability distributions supported on finite point sets $A, B \\subseteq X$. For any $p \\in [1,\\infty]$, the $W_p$-distance between $\\mu$ and $\\nu$, $W_p(\\mu, \\nu)$, is defined as the $p$-th root of the minimum cost of transporting all the probability mass from $\\mu$ to $\\nu$, where moving a probability mass of $\\delta$ from $a \\in A$ to $b \\in B$ incurs a cost of $\\delta d(a, b)^p$.
      We give a (Las Vegas) randomized algorithm that computes a $(4+\\varepsilon)$-approximate $W_p$ optimal-transport (OT) plan in $O(n^2 + (n^{3/2}\\varepsilon^{-1}\\log(n)\\log\\Delta)^{1+o(1)}\\log U)$ time with probability at least $1-1/n$, for all $p \\in [1,\\infty]$, where $\\varepsilon > 0$ is an arbitrarily small constant and $\\Delta$ is the ratio between the largest and smallest interpoint distances in $A \\cup B$.
      The previous best result achieved an $O(\\log(n))$-approximation in $O(pn^2)$ time, for constant values of $p$. Our algorithm significantly improves the approximation factor and, importantly, is the first quadratic-time method that extends to the $W_{\\infty}$-distance. In contrast, additive approximation methods such as Sinkhorn are efficient only for constant $p$ and fail to handle $p = \\infty$.
      Our algorithm also extends to a query model where, for any integer $k > 1$, we give an algorithm that preprocesses $X$ into clusters in $O(n^2+kn^{1+1/k}\\log(n)\\log\\Delta)$ time, after which a $O(k)$-approximate $W_p$ distance between any two distributions $\\mu$ and $\\nu$ with $X$ as support can be computed in $O((n^{1+1/k}\\log(n)\\log\\Delta)^{1+o(1)})$ time with probability at least $1-1/n$.
      Finally, for $p = \\infty$, we show that obtaining a relative approximation factor better than 2 in $O(n^2)$ time would resolve the long-standing open problem of computing a perfect matching in an arbitrary bipartite graph in quadratic time.
      `,
    tags: [
      "Optimal Transport",
      "Approximation Algorithms",
      "High-Dimensional Geometry",
    ],
    links: ["https://iclr.cc/virtual/2026/poster/10009496"],
    sortOrder: 4,
    published: true,
  },
  {
    id: "eff-alg-robust-partial-semi-discrete-ot",
    title:
      "Efficient Algorithms for Robust and Partial Semi-Discrete Optimal Transport",
    authorIds: [
      "pankaj-agarwal",
      "sharath-raghvendra",
      "pouyan-shirzadian",
      "keegan-yao",
    ],
    alphabeticalAuthors: true,
    venueType: "conference",
    href: "https://proceedings.neurips.cc/paper_files/paper/2025/file/3e8f3ca5a82f5511370af7ed0efcad0f-Paper-Conference.pdf",
    conference: "NeurIPS",
    year: 2025,
    pages: "pp. 44053–44108",
    description:
      "Fast algorithms for noise-resilient and partial optimal transport.",
    abstract:
      `The sensitivity of optimal transport (OT) to noise has motivated the study of robust variants. In this paper, we study two such formulations of semi-discrete OT in $\\mathbb{R}^d$: (i) the $\\alpha$-optimal partial transport, which minimizes the cost of transporting a mass of $\\alpha$, and (ii) the $\\lambda$-robust optimal transport, which regularizes the OT problem using the total variation (TV) distance.
      First, we provide a novel characterization of the optimal solutions in these settings, showing they can be represented as a restricted Laguerre diagram.
      Second, we exploit this characterization to establish a strong algorithmic connection between the two problems, showing that any solver for one can be adapted to solve the other with comparable precision.
      Third, we overcome key challenges posed in extending the cost-scaling paradigm to compute these variants of OT and present an algorithm that computes the exact solution up to $\\log(1/\\varepsilon)$ bits of precision in $n^{O(d)} \\log(1/\\varepsilon)$ time, where $n$ is the support size of the discrete distribution.
      Finally, we present an $n^{1+o(1)}\\varepsilon^{-O(d)}$-time approximation algorithm for the above variants of OT.
      `,
    tags: [
      "Optimal Transport",
      "Approximation Algorithms",
      "Outlier Robustness",
      "Semi-Discrete Optimal Transport",
    ],
    links: ["https://www.proceedings.com/085713-1469.html"],
    featuredOrder: 2,
    sortOrder: 5,
    published: true,
  },
  {
    id: "eff-approx-alg-wasserstein-barycenter-euclidean-metric",
    title:
      "Efficient Approximation Algorithm for Computing Wasserstein Barycenter under Euclidean Metric",
    authorIds: [
      "pankaj-agarwal",
      "sharath-raghvendra",
      "pouyan-shirzadian",
      "keegan-yao",
    ],
    alphabeticalAuthors: true,
    venueType: "conference",
    href: "https://par.nsf.gov/servlets/purl/10594268",
    conference: "SODA",
    year: 2025,
    pages: "pp. 4809–4826",
    description:
      "First near-linear time (1+\u03B5)-approximation algorithm for the \u2018average\u2019 of multiple distributions.",
    abstract:
      `Given a set of probability distributions, the Wasserstein barycenter problem asks to compute a distribution that minimizes the average Wasserstein distance, or optimal transport cost, from all the input distributions. Wasserstein barycenters preserve common geometric features of the input distributions, making them useful in machine learning and data analytics tasks.
      
      We present a near-linear time algorithm that computes the Wasserstein barycenter within a relative $(1+\\varepsilon)$-approximation in fixed dimensions. We are not aware of an efficient relative-approximation algorithm for this problem even in two dimensions. To obtain our results, we first present a near-linear-time dynamic-programming-based primal-dual algorithm to compute an optimal Wasserstein barycenter under a tree metric. We then combine our tree-based algorithms with the boosting framework to obtain a $(1+\\varepsilon)$-approximation in near-linear time.
      `,
    tags: ["Optimal Transport", "Approximation Algorithms", "Clustering"],
    links: ["https://epubs.siam.org/doi/10.1137/1.9781611978322.163"],
    featuredOrder: 1,
    sortOrder: 6,
    published: true,
  },
  {
    id: "comb-algo-semi-disc-ot",
    title:
      "A Combinatorial Algorithm for the Semi-Discrete Optimal Transport Problem",
    authorIds: [
      "pankaj-agarwal",
      "sharath-raghvendra",
      "pouyan-shirzadian",
      "keegan-yao",
    ],
    alphabeticalAuthors: true,
    venueType: "conference",
    href: "https://proceedings.neurips.cc/paper_files/paper/2024/file/2d950a2cfd8a75124c178a89545b97fd-Paper-Conference.pdf",
    conference: "NeurIPS",
    year: 2024,
    pages: "pp. 25857–25887",
    description:
      "Improved approximation algorithm for semi-discrete optimal transport in the Euclidean plane.",
    abstract: `Optimal Transport (OT, also known as the Wasserstein distance) is a popular metric for comparing probability distributions and has been successfully used in many machine-learning applications.
        In the semi-discrete $2$-Wasserstein problem, we wish to compute the cheapest way to transport all the mass from a continuous distribution $\\mu$ to a discrete distribution $\\nu$ in $\\mathbb{R}^d$ for $d \\geq 1$, where the cost of transporting unit mass between points $a$ and $b$ is $d(a,b) = \\|a-b\\|^2$.
        When both distributions are discrete, a simple combinatorial framework has been used to find the exact solution (see e.g. [Orlin, STOC 1988]). In this paper, we propose a combinatorial framework for the semi-discrete OT, which can be viewed as an extension of the combinatorial framework for the discrete OT but requires several new ideas.
        We present a new algorithm that, given $\\mu$ and $\\nu$ in $\\mathbb{R}^2$ and a parameter $\\varepsilon > 0$, computes an $\\varepsilon$-additive approximate semi-discrete transport plan in $O(n^4 \\log n \\log \\frac{1}{\\varepsilon})$ time (in the worst case), where $n$ is the support size of the discrete distribution $\\nu$ and we assume that the mass of $\\mu$ inside a triangle can be computed in $O(1)$ time.
        Our algorithm is significantly faster than the known algorithms, and unlike many numerical algorithms, it does not make any assumptions on the smoothness of $\\mu$.
        As an application of our algorithm, we describe a data structure to store a large discrete distribution $\\mu$ (with support size $N$) using $O(N)$ space so that, given a query discrete distribution $\\nu$ (with support size $k$), an $\\varepsilon$-additive approximate transport plan can be computed in $O(k^3 \\sqrt{N} \\log \\frac{1}{\\varepsilon})$ time in $2$ dimensions.
        Our algorithm and data structure extend to higher dimensions as well as to the $p$-Wasserstein problem for any $p \\geq 1$.
        `,
    bibtex: "",
    tags: [
      "Optimal Transport",
      "Approximation Algorithms",
      "Semi-Discrete Optimal Transport",
    ],
    links: ["https://www.proceedings.com/079017-0812.html"],
    sortOrder: 7,
    published: true,
  },
  {
    id: "fast-acc-approx-ot-semi-disc-and-disc-set",
    title:
      "Fast and Accurate Approximations of the Optimal Transport in Semi-Discrete and Discrete Settings",
    authorIds: [
      "pankaj-agarwal",
      "sharath-raghvendra",
      "pouyan-shirzadian",
      "keegan-yao",
    ],
    alphabeticalAuthors: true,
    venueType: "conference",
    href: "https://par.nsf.gov/servlets/purl/10513306",
    conference: "SODA",
    year: 2024,
    pages: "pp. 4514–4529",
    description:
      "First \u03B5-approximation algorithms for semi-discrete optimal transport achieving either log\u03B5 dependence, or near-linear dependence in n, plus an improved discrete OT algorithm.",
    abstract:
      `Given a $d$-dimensional continuous (resp. discrete) probability distribution $\\mu$ and a discrete distribution $\\nu$, the semi-discrete (resp. discrete) optimal transport (OT) problem asks for computing a minimum-cost plan to transport mass from $\\mu$ to $\\nu$. We assume $n$ to be the number of points in the support of the discrete distributions. In this paper, we present three approximation algorithms for the OT problem with strong provable guarantees.  
      
      **(i) Additive approximation for semi-discrete OT:** For any parameter $\\varepsilon > 0$, we present an algorithm that computes a semi-discrete transport plan $\\tilde{\\tau}$ with cost
      
      $w(\\tilde{\\tau}) \\leq w(\\tau^*) + \\varepsilon$
      
      in $n^{O(d)} \\log \\frac{\\mathrm{D}}{\\varepsilon}$ time. Here, $\\tau^*$ is the optimal transport plan, $\\mathrm{D}$ is the diameter of the supports of $\\mu$ and $\\nu$, and we assume we have access to an oracle that outputs the mass of $\\mu$ inside a constant-complexity region in $O(1)$ time. Our algorithm works for several ground distances, including the $L_p$-norm and the squared-Euclidean distance.  
      
      **(ii) Relative approximation for semi-discrete OT:** For any parameter $\\varepsilon > 0$, we present an algorithm that computes a semi-discrete transport plan $\\tilde{\\tau}$ with cost
      
      $w(\\tilde{\\tau}) \\leq (1+\\varepsilon)w(\\tau^*)$
      
      in $n\\log(n)\\cdot(\\varepsilon^{-1}\\log\\log n)^{O(d)}$ expected time. Here, $\\tau^*$ is the optimal transport plan, and we assume we have access to an oracle that outputs the mass of $\\mu$ inside an orthogonal box in $O(1)$ time. The ground distance is any $L_p$-norm.  
      
      **(iii) Relative approximation for discrete OT:** For any parameter $\\varepsilon > 0$, we present a Monte Carlo algorithm that computes a transport plan $\\tilde{\\tau}$ with expected cost
      
      $w(\\tilde{\\tau}) \\leq (1+\\varepsilon)w(\\tau^*)$
      
      under any $L_p$-norm in $n\\log(n)\\cdot(\\varepsilon^{-1}\\log\\log n)^{O(d)}$ time. Here, $\\tau^*$ is an optimal transport plan, and we assume that the spread of the supports of $\\mu$ and $\\nu$ is polynomially bounded.
      `,
    tags: [
      "Optimal Transport",
      "Approximation Algorithms",
      "Semi-Discrete Optimal Transport",
    ],
    links: ["https://epubs.siam.org/doi/10.1137/1.9781611977912.159"],
    featuredOrder: 4,
    sortOrder: 8,
    published: true,
  },
  {
    id: "quant-samp-fin-key-rates-hi-dim-quant-crypto",
    title:
      "Quantum Sampling for Finite Key Rates in High Dimensional Quantum Cryptography",
    authorIds: ["keegan-yao", "walter-krawec", "jiadong-zhu"],
    venueType: "journal",
    href: "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=9676613",
    conference: "Trans. Inf. Theory",
    year: 2022,
    pages: "pp. 3144–3163",
    description:
      "Strengthening entropic uncertainty relations via quantum sampling, with applications in quantum cryptography.",
    abstract: `It has been shown recently that the framework of quantum sampling, as introduced by Bouman and Fehr, can lead to new entropic uncertainty relations highly applicable to finite-key cryptographic analyses. Here we revisit these so-called sampling-based entropic uncertainty relations, deriving newer, more powerful, relations and applying them to source-independent quantum random number generators and high-dimensional quantum key distribution protocols.  Along the way, we prove several interesting results in the asymptotic case for our entropic uncertainty relations. These sampling-based approaches to entropic uncertainty, and their application to quantum cryptography, hold great potential for deriving proofs of security for quantum cryptographic systems, and the approaches we use here may be applicable to an even wider range of scenarios.`,
    tags: ["Sampling", "Other"],
    links: ["https://ieeexplore.ieee.org/document/9676613"],
    sortOrder: 9,
    published: true,
  },
  {
    id: "optimal-compl-comp-incompl-phylogenetic-tree-under-robinson-foulds-distance",
    title:
      "Optimal Completion and Comparison of Incomplete Phylogenetic Trees under Robinson-Foulds Distance",
    authorIds: ["keegan-yao", "mukul-bansal"],
    venueType: "conference",
    href: "https://drops.dagstuhl.de/storage/00lipics/lipics-vol191-cpm2021/LIPIcs.CPM.2021.25/LIPIcs.CPM.2021.25.pdf",
    conference: "CPM",
    year: 2021,
    pages: "pp. 25:1–25:23",
    description:
      "Efficiently computing the completion of two trees with minimum Robinson-Foulds distance, and a near-linear time 2-approximation.",
    abstract:
      `The comparison of phylogenetic trees is a fundamental task in phylogenetics and evolutionary biology. In many cases, these comparisons involve trees inferred on the same set of leaves, and many distance measures exist to facilitate such comparisons. However, several applications in phylogenetics require the computation of trees that have non-identical leaf sets.
      The traditional approach for handling such comparisons is to first restrict the two trees being compared to just their common leaf set. An alternative, conceptually superior approach that has shown promise is to first **complete** the trees by adding missing leaves so that the completed trees have identical leaf sets.
      This alternative approach requires the computation of optimal completions of the two trees that minimize the distance between them. However, no polynomial-time algorithms currently exist for this optimal completion problem under any standard phylogenetic distance measure.
      
      In this work, we provide the first polynomial-time algorithms for the above problem under the widely used Robinson-Foulds (RF) distance measure. This hitherto unsolved problem is referred to as the **RF(+) problem**.
      We (i) show that a recently proposed linear-time algorithm for a restricted version of the RF(+) problem is a 2-approximation for the RF(+) problem, and (ii) provide an exact $O(nk^2)$-time algorithm for the RF(+) problem, where $n$ is the total number of distinct leaf labels in the two trees being compared and $k$, bounded above by $n$, depends on the topologies and leaf set overlap of the two trees.
      Our results hold for both rooted and unrooted binary trees.
      `,
    tags: ["Approximation Algorithms", "Other"],
    links: [
      "https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.CPM.2021.25",
    ],
    sortOrder: 10,
    published: true,
  },
];

export const seedWorks: WorkEntry[] = [
  {
    id: "phd-dissertation-duke",
    kind: "dissertation",
    title: "Efficient Algorithms for Optimal Transport in Geometric Settings",
    authorIds: ["keegan-yao"],
    year: 2026,
    institution: "Duke University",
    advisorId: "pankaj-agarwal",
    description: "Advised by Pankaj K. Agarwal.",
    tags: ["Optimal Transport", "Approximation Algorithms"],
    links: [
      {
        label: "duke.edu",
        href: "https://dukespace.lib.duke.edu/items/d2944dbc-d56f-482d-88dc-8725bea50976",
      },
    ],
    sortOrder: 1,
  },
  {
    id: "manuscript-title-slug",
    kind: "thesis",
    title: "Existence of the Ricci Flow under Curvature Lower Bounds",
    authorIds: ["keegan-yao"],
    year: 2021,
    institution: "University of Connecticut",
    venueOrNote: "Undergraduate Honors Thesis",
    description:
      "Expository paper on local perturbations of manifolds with curvature lower bounds using the Ricci flow.",
    tags: ["Other"],
    links: [],
    sortOrder: 2,
  },
  {
    id: "manifolds-nonnegative-sectional-curvature",
    kind: "manuscript",
    title: "Complete Manifolds with Nonnegative Sectional Curvature",
    authorIds: ["keegan-yao"],
    year: 2019,
    venueOrNote: "Manuscript / Preprint",
    description:
      "Expository paper from the University of Chicago’s Mathematics REU program on splitting theorems under nonnegative sectional curvature.",
    tags: ["Other"],
    links: [
      {
        label: "math.uchicago.edu",
        href: "https://math.uchicago.edu/~may/REU2019/REUPapers/Yao,Keegan.pdf",
      },
    ],
    sortOrder: 3,
  },
];

export const seedTalks: TalkEntry[] = [
  {
    id: "esa-2026-histograms",
    title:
      "Fast Algorithms for Continuous Optimal Transport Between Histograms",
    venue: "ESA",
    year: 2026,
    sortOrder: 1,
  },
  {
    id: "duke-algo-2026-dissertation",
    title: "Efficient Algorithms for Optimal Transport in Geometric Settings",
    venue: "Duke Algorithms Seminar",
    year: 2026,
    sortOrder: 2,
  },
  {
    id: "theory-fest-2025-partial-sd-ot",
    title: "Partial Semi-Discrete Optimal Transport",
    venue: "Duke/UNC/NC St. Theory Fest",
    year: 2025,
    sortOrder: 3,
  },
  {
    id: "duke-algo-2024-barycenter",
    title: "Wasserstein Barycenter in Near-Linear Time",
    venue: "Duke Algorithms Seminar",
    year: 2024,
    sortOrder: 4,
  },
  {
    id: "soda-2024-fast-approx-ot",
    title:
      "Fast and Accurate Approximations of the Optimal Transport in Discrete and Semi-Discrete Settings",
    venue: "SODA",
    year: 2024,
    sortOrder: 5,
  },
  {
    id: "duke-algo-2023-approx-ot",
    title:
      "Approximation Algorithms for Discrete and Semi-Discrete Optimal Transport",
    venue: "Duke Algorithms Seminar",
    year: 2023,
    sortOrder: 6,
  },
  {
    id: "cpm-2021-rf-distance",
    title:
      "Optimal Completion and Comparison of Incomplete Phylogenetic Trees under Robinson-Foulds Distance",
    venue: "CPM",
    year: 2021,
    sortOrder: 7,
  },
  {
    id: "uconn-bioinfo-2021-rf",
    title:
      "Robinson-Foulds Distance over Partially Overlapping Phylogenetic Trees",
    venue: "UConn Bioinformatics",
    year: 2021,
    sortOrder: 8,
  },
];

export const seedPosters: PosterEntry[] = [
  {
    id: "neurips-2025-robust-partial-sd-ot",
    title: "Robust and Partial Semi-Discrete Optimal Transport",
    venue: "NeurIPS",
    year: 2025,
    sortOrder: 1,
  },
  {
    id: "neurips-2024-comb-sd-ot",
    title: "A Combinatorial Algorithm for Semi-Discrete Optimal Transport",
    venue: "NeurIPS",
    year: 2024,
    sortOrder: 2,
  },
  {
    id: "mit-urtc-2020-quantum-sampling",
    title: "Quantum Sampling for Finite Key Rates",
    venue: "MIT URTC",
    year: 2020,
    sortOrder: 3,
  },
];

export const seedTeaching: TeachingEntry[] = [
  {
    id: "duke-grad-comp-geom",
    institution: "Duke University",
    courseName: "Grad Computational Geometry",
    terms: ["Spring 2024", "Fall 2025"],
    sortOrder: 1,
  },
  {
    id: "duke-adv-grad-algos",
    institution: "Duke University",
    courseName: "Advanced Grad Algorithms",
    terms: ["Fall 2022"],
    sortOrder: 2,
  },
  {
    id: "duke-discrete-math",
    institution: "Duke University",
    courseName: "Discrete Mathematics",
    terms: ["Fall 2021"],
    sortOrder: 3,
  },
  {
    id: "uconn-grad-geom-top",
    institution: "University of Connecticut",
    courseName: "Grad Geometry & Topology I",
    terms: ["Fall 2020"],
    sortOrder: 4,
  },
  {
    id: "uconn-discrete-math",
    institution: "University of Connecticut",
    courseName: "Discrete Mathematics",
    terms: ["Spring 2018", "Fall 2018"],
    sortOrder: 5,
  },
];

export const seedEducation: EducationEntry[] = [
  {
    id: "duke-phd-2026",
    degree: "Ph.D.",
    field: "Computer Science",
    institution: "Duke University",
    year: 2026,
    sortOrder: 1,
  },
  {
    id: "uconn-bsc-2021",
    degree: "B.Sc.",
    field: "Computer Science & Mathematics",
    institution: "University of Connecticut",
    year: 2021,
    honors: "Summa Cum Laude",
    sortOrder: 2,
  },
];
