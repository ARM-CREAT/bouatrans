/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  iconName: string; // Stocké sous forme de chaîne pour l'associer dynamiquement
  benefits: string[];
}

export interface QuoteInput {
  origin: string;
  destination: string;
  type: 'box' | 'palette' | 'express' | 'full_truck';
  weight: number; // en kg
  volume: number; // en m3
  expressOption: boolean;
  insuranceOption: boolean;
  ecoOption?: boolean;
}

export interface QuoteResult {
  basePrice: number;
  distanceCharge: number;
  weightCharge: number;
  volumeCharge: number;
  expressSurcharge: number;
  insuranceSurcharge: number;
  co2Emissions?: number;
  ecoSurcharge?: number;
  vatAmount: number;
  totalPrice: number;
  estimatedDays: number;
}

export interface TrackingStep {
  id: string;
  status: string;
  description: string;
  location: string;
  date: string;
  time: string;
  isCompleted: boolean;
  isActive: boolean;
}

export interface TrackingDetails {
  trackingId: string;
  status: 'pending' | 'in_transit' | 'out_for_delivery' | 'delivered';
  origin: string;
  destination: string;
  estimatedDelivery: string;
  carrier: string;
  driverName: string;
  driverPhone: string;
  vehiclePlate: string;
  weight: number;
  steps: TrackingStep[];
}
