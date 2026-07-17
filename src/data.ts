/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, TrackingDetails, QuoteInput, QuoteResult } from './types';

/*
  ========================================================================
  COMMENTAIRE D'AIDE - MODIFICATION DES TEXTES DES SERVICES
  Pour changer les services affichés sur votre site, modifiez la liste ci-dessous.
  Vous pouvez traduire, changer les titres, descriptions ou ajouter des avantages.
  ========================================================================
*/
export const SERVICES_LIST: Service[] = [
  {
    id: 'road_transport',
    title: 'Transport Routier National & International',
    description: 'liaisons quotidiennes ultra-fiables reliant l\'Espagne (Tolède/Madrid), la France et toute l\'Europe.',
    fullDescription: 'Notre flotte moderne de camions assure des livraisons de marchandises en lot complet (FTL) ou partiel (LTL) avec un respect rigoureux des délais de livraison.',
    iconName: 'Truck',
    benefits: [
      'Liaisons régulières Espagne-Europe',
      'Camions de dernière génération (respectueux des normes)',
      'Suivi GPS en temps réel pour chaque véhicule',
      'Conducteurs expérimentés certifiés ADR'
    ]
  },
  {
    id: 'express_delivery',
    title: 'Transport Express Urgent',
    description: 'Livraisons rapides et garanties pour vos envois critiques et de haute valeur.',
    fullDescription: 'Un imprévu logistique ? Notre service express mobilise instantanément des véhicules légers ou des équipes dédiées pour acheminer vos colis dans les plus brefs délais.',
    iconName: 'Zap',
    benefits: [
      'Prise en charge en moins de 2 heures',
      'Transit ultra-rapide direct sans rupture de charge',
      'Disponible 24h/24 et 7j/7 sur demande',
      'Notification SMS/Email à chaque étape critique'
    ]
  },
  {
    id: 'warehousing',
    title: 'Logistique & Entreposage Sécurisé',
    description: 'Stockage flexible de courte ou longue durée dans notre entrepôt stratégique à Yuncos.',
    fullDescription: 'Idéalement situés à Yuncos (Tolède), nos entrepôts sécurisés accueillent vos marchandises avec un contrôle d\'inventaire informatisé rigoureux.',
    iconName: 'Warehouse',
    benefits: [
      'Entrepôts surveillés 24h/24 avec caméras thermiques',
      'Gestion dynamique des stocks par plateforme WMS',
      'Services de préparation de commandes (Picking & Packing)',
      'Cross-docking rapide pour fluidifier vos flux'
    ]
  },
  {
    id: 'customs_clearance',
    title: 'Douane & Conseils Logistiques',
    description: 'Prise en charge complète de vos formalités administratives et optimisation de vos trajets.',
    fullDescription: 'Nous simplifions vos démarches administratives transfrontalières pour éviter tout blocage en douane, tout en concevant des itinéraires intelligents pour réduire vos coûts.',
    iconName: 'FileText',
    benefits: [
      'Déclaration douanière import/export simplifiée',
      'Accompagnement règlementaire complet',
      'Calcul d\'empreinte carbone de vos trajets',
      'Études d\'optimisation de votre chaîne logistique'
    ]
  }
];

/*
  ========================================================================
  COMMENTAIRE D'AIDE - BASE DE DONNÉES DES SIMULATIONS DE SUIVI (TRACKING)
  Pour tester ou modifier les codes de suivi, changez les données ci-dessous.
  Par exemple, en tapant "BOUA-84920" ou "BOUA-10293", le client verra ces étapes.
  ========================================================================
*/
export const PRESET_TRACKINGS: Record<string, TrackingDetails> = {
  'BOUA-84920': {
    trackingId: 'BOUA-84920',
    status: 'in_transit',
    origin: 'Avenida Castilla La Mancha 122, Yuncos Toledo 45210 (Espagne)',
    destination: 'Gare de Lyon, Paris (France)',
    estimatedDelivery: '2026-07-19',
    carrier: 'BOUA Trans S.L.',
    driverName: 'Mamadou Diakité',
    driverPhone: '+34 612 345 678',
    vehiclePlate: '4920-KLY (Scania R450 Bleu)',
    weight: 1250,
    steps: [
      {
        id: '1',
        status: 'Commande validée',
        description: 'La demande de transport a été acceptée par our service d\'exploitation.',
        location: 'Yuncos, Toledo, Espagne',
        date: '16 Juil 2026',
        time: '09:15',
        isCompleted: true,
        isActive: false,
      },
      {
        id: '2',
        status: 'Marchandise prise en charge',
        description: 'Le chargement dans le camion Scania Bleu de Mamadou s\'est déroulé avec succès.',
        location: 'Entrepôt BOUA Trans, Yuncos',
        date: '16 Juil 2026',
        time: '14:30',
        isCompleted: true,
        isActive: false,
      },
      {
        id: '3',
        status: 'En transit transfrontalier',
        description: 'Le camion a franchi la frontière franco-espagnole au niveau de Biriatou. Passage fluide.',
        location: 'Irun / Hendaye',
        date: '17 Juil 2026',
        time: '02:10',
        isCompleted: true,
        isActive: false,
      },
      {
        id: '4',
        status: 'En cours d\'acheminement routier',
        description: 'Le convoi progresse sur l\'autoroute A10 en direction de la région parisienne.',
        location: 'Orléans, France',
        date: '17 Juil 2026',
        time: '10:00',
        isCompleted: true,
        isActive: true, // Étape actuelle !
      },
      {
        id: '5',
        status: 'Livraison finale estimée',
        description: 'Arrivée prévue chez le destinataire. Déchargement par hayon élévateur.',
        location: 'Paris, France',
        date: '19 Juil 2026',
        time: '11:00',
        isCompleted: false,
        isActive: false,
      }
    ]
  },
  'BOUA-10293': {
    trackingId: 'BOUA-10293',
    status: 'delivered',
    origin: 'Barcelone Port (Espagne)',
    destination: 'Marseille Port Autonome (France)',
    estimatedDelivery: '2026-07-15',
    carrier: 'BOUA Trans S.L.',
    driverName: 'Carlos Ruiz',
    driverPhone: '+34 699 888 777',
    vehiclePlate: '1029-HRT (Volvo FH16 Orange)',
    weight: 24000,
    steps: [
      {
        id: '1',
        status: 'Chargement conteneur',
        description: 'Conteneur maritime scellé et sécurisé sur châssis porte-conteneur.',
        location: 'Port de Barcelone, Espagne',
        date: '14 Juil 2026',
        time: '08:00',
        isCompleted: true,
        isActive: false,
      },
      {
        id: '2',
        status: 'En transit maritime-routier',
        description: 'Le véhicule progresse le long de la côte méditerranéenne par l\'autoroute A9.',
        location: 'Perpignan, France',
        date: '14 Juil 2026',
        time: '15:30',
        isCompleted: true,
        isActive: false,
      },
      {
        id: '3',
        status: 'Arrivée plateforme locale',
        description: 'Le camion est arrivé au hub logistique régional de Marseille.',
        location: 'Marseille, France',
        date: '15 Juil 2026',
        time: '06:00',
        isCompleted: true,
        isActive: false,
      },
      {
        id: '4',
        status: 'Marchandise livrée avec succès',
        description: 'Envoi livré en parfait état. Document CMR signé par M. Pierre Laurent.',
        location: 'Marseille Port, France',
        date: '15 Juil 2026',
        time: '10:45',
        isCompleted: true,
        isActive: true, // Étape actuelle (marqué actif car complété)
      }
    ]
  }
};

/*
  ========================================================================
  FONCTION DE CALCUL DE DEVIS DYNAMIQUE (LOGIQUE DE CALCULS RÉELS)
  Calcule de manière réaliste et structurée le montant du devis.
  Idéal pour simuler de vraies opérations logistiques.
  ========================================================================
*/
export function calculateLogisticsQuote(input: QuoteInput): QuoteResult {
  const { origin, destination, type, weight, volume, expressOption, insuranceOption } = input;
  
  // Calcul d'une distance fictive basée sur la longueur des noms pour simuler un calcul de distance
  const seedDistance = Math.max(150, (origin.length + destination.length) * 35);
  
  // Coûts de base selon la nature du colis
  let basePrice = 85.00; // forfait d'ouverture de dossier standard
  let weightMultiplier = 0.25; // € par kg
  let volumeMultiplier = 15.0; // € par m3
  
  if (type === 'palette') {
    basePrice = 180.00;
    weightMultiplier = 0.15;
    volumeMultiplier = 20.0;
  } else if (type === 'express') {
    basePrice = 250.00;
    weightMultiplier = 0.45;
    volumeMultiplier = 35.0;
  } else if (type === 'full_truck') {
    basePrice = 1200.00;
    weightMultiplier = 0.05;
    volumeMultiplier = 8.0;
  }
  
  // Calculs détaillés
  const distanceCharge = Math.round(seedDistance * 1.15 * 100) / 100; // 1.15€ du km
  const weightCharge = Math.round(weight * weightMultiplier * 100) / 100;
  const volumeCharge = Math.round(volume * volumeMultiplier * 100) / 100;
  
  // Options
  let expressSurcharge = 0;
  if (expressOption || type === 'express') {
    expressSurcharge = Math.round((basePrice + distanceCharge + weightCharge) * 0.30 * 100) / 100; // +30% express
  }
  
  let insuranceSurcharge = 0;
  if (insuranceOption) {
    insuranceSurcharge = Math.round((weight * 0.08 + basePrice * 0.05) * 100) / 100; // prime d'assurance
    if (insuranceSurcharge < 25) insuranceSurcharge = 25; // minimum d'assurance
  }

  // Option Écologique de compensation Carbone
  const ecoSurcharge = input.ecoOption ? 5.00 : 0.00;
  
  // Émissions de CO2 estimées : 0.11 kg par km par tonne (minimum 15kg pour l'envoi)
  const co2Emissions = Math.max(15, Math.round(seedDistance * (weight || 10) / 1000 * 0.11 * 10) / 10);
  
  // Total HT et TTC (TVA de 21% car Espagne est le siège fiscal)
  const preVatTotal = basePrice + distanceCharge + weightCharge + volumeCharge + expressSurcharge + insuranceSurcharge + ecoSurcharge;
  const vatAmount = Math.round(preVatTotal * 0.21 * 100) / 100;
  const totalPrice = Math.round((preVatTotal + vatAmount) * 100) / 100;
  
  // Délais estimés de livraison
  let estimatedDays = Math.ceil(seedDistance / 550); // un chauffeur roule ~500-600km par jour seul
  if (expressOption || type === 'express') {
    estimatedDays = Math.max(1, Math.round(estimatedDays * 0.5)); // temps divisé par deux
  }
  
  return {
    basePrice,
    distanceCharge,
    weightCharge,
    volumeCharge,
    expressSurcharge,
    insuranceSurcharge,
    co2Emissions,
    ecoSurcharge,
    vatAmount,
    totalPrice,
    estimatedDays
  };
}
