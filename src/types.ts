/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  details: string[];
  basePricePerUnit: number;
  unitLabel: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  afterImage: string;
  beforeImage?: string;
  location: string;
  year: string;
}

export interface Testimonial {
  id: string;
  author: string;
  location: string;
  rating: number;
  quote: string;
  projectType: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
