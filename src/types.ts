/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum VerticalType {
  CREATIVE = 'creative',
  SYSTEMS = 'systems',
  CONNECT = 'connect'
}

export interface ServiceDetail {
  id: string;
  name: string;
  description: string;
  basePriceRange?: string;
  estimatedDays?: string;
}

export interface VerticalBrand {
  id: VerticalType;
  name: string;
  domain: string;
  tagline: string;
  description: string;
  whatsapp?: string;
  colorClass: string;
  accentHex: string;
  iconName: string;
  bulletPoints: string[];
  services: ServiceDetail[];
}

export interface LeadFormData {
  name: string;
  email: string;
  whatsapp: string;
  companyName: string;
  companySize: '1-10' | '11-50' | '51-200' | '200+';
  additionalInfo: string;
}

export interface SimulatorSelection {
  selectedVerticals: Record<VerticalType, boolean>;
  selectedServices: Record<string, boolean>;
  leadData: LeadFormData;
}

export interface PromptAsset {
  id: string;
  verticalId: VerticalType;
  title: string;
  midjourneyPrompt: string;
  dallePrompt: string;
}
