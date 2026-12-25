import { Mail } from "lucide-react";

export const EMAIL_ADDRESS = "kyao8686@gmail.com";
export const ORCID_ID = "0000-0002-1739-5614";

export type SocialLink = {
  label: string;
  href: string;
  displayValue: string;
  copyValue?: string;
  icon: React.ReactNode;
};

export const socials: readonly SocialLink[] = [
  {
    label: "Email",
    href: `mailto:${EMAIL_ADDRESS}`,
    displayValue: EMAIL_ADDRESS,
    copyValue: EMAIL_ADDRESS,
    icon: <Mail className="size-5" />,
  },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=yw2rIKAAAAAJ&hl=en&oi=ao",
    displayValue: "scholar.google.com/citations",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
        <path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.162 4.44L24 9.5z" />
      </svg>
    ),
  },
  {
    label: "ORCID",
    href: `https://orcid.org/${ORCID_ID}`,
    displayValue: ORCID_ID,
    copyValue: ORCID_ID,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
        <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z" />
      </svg>
    ),
  },
  {
    label: "DBLP",
    href: "https://dblp.org/pid/296/1841.html",
    displayValue: "dblp.org/pid/296/1841",
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden className="size-5 fill-current">
        <path d="M28.401 19.438l-3.266-12.208c0 0-0.203-0.792-0.964-0.443l-7.464 3.469 1.146 4.266 1.453 5.438 0.010 0.083c0.068 0.625-0.547 1.052-0.547 1.052l-2.505 1.161 0.667 2.516 0.052 0.135c0.094 0.229 0.375 0.802 1.083 1.214l9.266 5.693c0 0 0.906 0.547 0.693-0.224l-2.641-9.87 2.479-1.146c0 0 0.75-0.344 0.536-1.135zM18.349 19.563l-0.016-0.083-1.505-5.625-1.776-6.589v-0.052c0 0-0.214-0.786-1.12-1.333l-9.266-5.693c0 0-0.906-0.547-0.693 0.224l2.651 9.896-2.49 1.161c0 0-0.75 0.344-0.536 1.13l3.266 12.214c0 0 0.214 0.786 0.964 0.443l9.958-4.641c0 0 0.693-0.323 0.563-1.052z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/keegan-yao-437702170/",
    displayValue: "linkedin.com/in/keegan-yao",
    icon: (
      <svg viewBox="4 4 16 16" aria-hidden className="size-5 fill-current">
        <path d="M18.72 3.99997H5.37C5.19793 3.99191 5.02595 4.01786 4.86392 4.07635C4.70189 4.13484 4.55299 4.22471 4.42573 4.34081C4.29848 4.45692 4.19537 4.59699 4.12232 4.75299C4.04927 4.909 4.0077 5.07788 4 5.24997V18.63C4.01008 18.9901 4.15766 19.3328 4.41243 19.5875C4.6672 19.8423 5.00984 19.9899 5.37 20H18.72C19.0701 19.9844 19.4002 19.8322 19.6395 19.5761C19.8788 19.32 20.0082 18.9804 20 18.63V5.24997C20.0029 5.08247 19.9715 4.91616 19.9078 4.76122C19.8441 4.60629 19.7494 4.466 19.6295 4.34895C19.5097 4.23191 19.3672 4.14059 19.2108 4.08058C19.0544 4.02057 18.8874 3.99314 18.72 3.99997ZM9 17.34H6.67V10.21H9V17.34ZM7.89 9.12997C7.72741 9.13564 7.5654 9.10762 7.41416 9.04768C7.26291 8.98774 7.12569 8.89717 7.01113 8.78166C6.89656 8.66615 6.80711 8.5282 6.74841 8.37647C6.6897 8.22474 6.66301 8.06251 6.67 7.89997C6.66281 7.73567 6.69004 7.57169 6.74995 7.41854C6.80986 7.26538 6.90112 7.12644 7.01787 7.01063C7.13463 6.89481 7.2743 6.80468 7.42793 6.74602C7.58157 6.68735 7.74577 6.66145 7.91 6.66997C8.07259 6.66431 8.2346 6.69232 8.38584 6.75226C8.53709 6.8122 8.67431 6.90277 8.78887 7.01828C8.90344 7.13379 8.99289 7.27174 9.05159 7.42347C9.1103 7.5752 9.13699 7.73743 9.13 7.89997C9.13719 8.06427 9.10996 8.22825 9.05005 8.3814C8.99014 8.53456 8.89888 8.6735 8.78213 8.78931C8.66537 8.90513 8.5257 8.99526 8.37207 9.05392C8.21843 9.11259 8.05423 9.13849 7.89 9.12997ZM17.34 17.34H15V13.44C15 12.51 14.67 11.87 13.84 11.87C13.5822 11.8722 13.3313 11.9541 13.1219 12.1045C12.9124 12.2549 12.7546 12.4664 12.67 12.71C12.605 12.8926 12.5778 13.0865 12.59 13.28V17.34H10.29V10.21H12.59V11.21C12.7945 10.8343 13.0988 10.5225 13.4694 10.3089C13.84 10.0954 14.2624 9.98848 14.69 9.99997C16.2 9.99997 17.34 11 17.34 13.13V17.34Z" />
      </svg>
    ),
  },
];

export const talks = [
  {
    title:
      "Fast Algorithms for Continuous Optimal Transport Between Histograms",
    venue: "ESA",
    year: 2026,
  },
  {
    title: "Efficient Algorithms for Optimal Transport in Geometric Settings",
    venue: "Duke Algorithms Seminar",
    year: 2026,
  },
  {
    title: "Partial Semi-Discrete Optimal Transport",
    venue: "Duke/UNC/NC St. Theory Fest",
    year: 2025,
  },
  {
    title: "Wasserstein Barycenter in Near-Linear Time",
    venue: "Duke Algorithms Seminar",
    year: 2024,
  },
  {
    title:
      "Fast and Accurate Approximations of the Optimal Transport in Discrete and Semi-Discrete Settings",
    venue: "SODA",
    year: 2024,
  },
  {
    title:
      "Approximation Algorithms for Discrete and Semi-Discrete Optimal Transport",
    venue: "Duke Algorithms Seminar",
    year: 2023,
  },
  {
    title:
      "Optimal Completion and Comparison of Incomplete Phylogenetic Trees under Robinson-Foulds Distance",
    venue: "CPM",
    year: 2021,
  },
  {
    title:
      "Robinson-Foulds Distance over Partially Overlapping Phylogenetic Trees",
    venue: "UConn Bioinformatics",
    year: 2021,
  },
] as const;

export const posters = [
  {
    title: "Robust and Partial Semi-Discrete Optimal Transport",
    venue: "NeurIPS",
    year: 2025,
  },
  {
    title: "A Combinatorial Algorithm for Semi-Discrete Optimal Transport",
    venue: "NeurIPS",
    year: 2024,
  },
  {
    title: "Quantum Sampling for Finite Key Rates",
    venue: "MIT URTC",
    year: 2020,
  },
] as const;

export const teaching = [
  {
    institution: "Duke University",
    courses: [
      {
        name: "Grad Computational Geometry",
        term: ["Spring 2024", "Fall 2025"],
      },
      { name: "Advanced Grad Algorithms", term: "Fall 2022" },
      { name: "Discrete Mathematics", term: "Fall 2021" },
    ],
  },
  {
    institution: "University of Connecticut",
    courses: [
      { name: "Grad Geometry & Topology I", term: "Fall 2020" },
      { name: "Discrete Mathematics", term: ["Spring 2018", "Fall 2018"] },
    ],
  },
] as const;
