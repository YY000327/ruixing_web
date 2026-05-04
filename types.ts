export interface Product {
  id: string;
  name: string;
  category: 'sheet' | 'coil' | 'pipe' | 'bar';
  description: string;
  image: string;
  specs: string[];
}

export interface ProductFaqItem {
  question: string;
  answer: string;
}

export interface ProductDetail {
  overview: string[];
  highlights: string[];
  applications: string[];
  standards: string[];
  packaging: string[];
  faq: ProductFaqItem[];
}

export interface NavItem {
  label: string;
  path: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}
