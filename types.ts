import React from 'react';

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

export interface TreatmentCategory {
  title: string;
  image: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum SectionId {
  HOME = 'home',
  ABOUT = 'about',
  SERVICES = 'services',
  TREATMENTS = 'treatments',
  PROCESS = 'process',
  GALLERY = 'gallery',
  TESTIMONIALS = 'testimonials',
  CONTACT = 'contact'
}