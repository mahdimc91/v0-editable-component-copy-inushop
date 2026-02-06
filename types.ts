// FIX: Import React to provide the React.ReactNode type.
import React from 'react';

export interface NavItem {
  id: string;
  label: string;
  number: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
}

export interface StatItem {
  label: string;
  value: string;
  unit: string;
}
