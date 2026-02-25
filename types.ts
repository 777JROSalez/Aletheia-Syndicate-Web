// Added React import to resolve the missing 'React' namespace error for React.ReactNode
import React from 'react';

export interface Project {
  id: string;
  title: string;
  excerpt: string;
  industry: string;
  serviceType: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
}