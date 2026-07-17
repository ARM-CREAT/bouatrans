/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Truck, Zap, Warehouse, FileText, CheckCircle2, ChevronRight, Info } from 'lucide-react';
import { Service } from '../types';
import { Language, translations } from '../lib/translations';

// Map dynamique pour convertir la chaîne en icône Lucide de manière sécurisée
const iconMap: Record<string, React.ComponentType<any>> = {
  Truck: Truck,
  Zap: Zap,
  Warehouse: Warehouse,
  FileText: FileText,
};

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
  lang?: Language;
}

export default function Services({ onSelectService, lang = 'fr' }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const t = translations[lang];

  // Liste des services traduite
  const SERVICES_LIST_TRANSLATED: Service[] = lang === 'fr' ? [
    {
      id: 'road_transport',
      title: 'Transport Routier National & International',
      description: 'Liaisons quotidiennes ultra-fiables reliant l\'Espagne (Tolède/Madrid), la France et toute l\'Europe.',
      fullDescription: 'Notre flotte moderne de camions assure des livraisons de marchandises en lot complet (FTL) ou partiel (LTL) avec un respect rigoureux des délais de livraison.',
      iconName: 'Truck',
      benefits: [
        'Liaisons régulières Espagne-Europe',
        'Camions de dernière génération (respectueux des normes Euro VI)',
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
  ] : [
    {
      id: 'road_transport',
      title: 'Transporte por Carretera Nacional e Internacional',
      description: 'Líneas diarias altamente fiables que conectan España (Toledo/Madrid), Francia y toda Europa.',
      fullDescription: 'Nuestra flota moderna de camiones garantiza entregas de mercancía en carga completa (FTL) o parcial (LTL) con un estricto respeto de los plazos de entrega.',
      iconName: 'Truck',
      benefits: [
        'Conexiones regulares España-Europa',
        'Camiones de última generación (cumpliendo norma Euro VI)',
        'Seguimiento GPS en tiempo real de cada vehículo',
        'Conductores experimentados con certificación ADR'
      ]
    },
    {
      id: 'express_delivery',
      title: 'Transporte Express Urgente',
      description: 'Entregas rápidas y garantizadas para sus envíos críticos y de alto valor.',
      fullDescription: '¿Una emergencia logística? Nuestro servicio express moviliza al instante vehículos ligeros o equipos dedicados para entregar sus paquetes lo antes posible.',
      iconName: 'Zap',
      benefits: [
        'Recogida en menos de 2 horas',
        'Tránsito ultra rápido directo sin transbordos',
        'Disponible 24h/24 y 7j/7 bajo petición',
        'Notificación por SMS/Email en cada etapa crítica'
      ]
    },
    {
      id: 'warehousing',
      title: 'Logística y Almacenamiento Seguro',
      description: 'Almacenamiento flexible de corta o larga duración en nuestro almacén estratégico de Yuncos.',
      fullDescription: 'Idealmente situados en Yuncos (Toledo), nuestros almacenes seguros acogen sus mercancías con un riguroso control informático de inventario.',
      iconName: 'Warehouse',
      benefits: [
        'Almacenes vigilados las 24 horas con cámaras térmicas',
        'Gestión dinámica de stock mediante sistema WMS',
        'Servicios de preparación de pedidos (Picking & Packing)',
        'Cross-docking rápido para agilizar sus flujos'
      ]
    },
    {
      id: 'customs_clearance',
      title: 'Aduanas y Asesoramiento Logístico',
      description: 'Gestión completa de sus trámites administrativos y optimización de rutas.',
      fullDescription: 'Simplificamos sus trámites administrativos transfronterizos para evitar bloqueos en aduana, diseñando rutas inteligentes para reducir sus costes.',
      iconName: 'FileText',
      benefits: [
        'Declaración de aduanas importación/exportación simplificada',
        'Asesoramiento normativo completo',
        'Cálculo de huella de carbono de sus rutas',
        'Estudios de optimización de cadena de suministro'
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-slate-900/40 relative overflow-hidden transition-colors duration-300">
      {/* Éléments de design d'arrière-plan */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête de section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-orange font-bold text-xs tracking-widest uppercase bg-orange-50 dark:bg-orange-950/40 px-3 py-1.5 rounded-full border border-brand-orange/15 inline-block mb-3">
            {t.services_badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-blue dark:text-white tracking-tight mb-4">
            {t.services_title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            {t.services_subtitle}
          </p>
        </div>

        {/* Grille des services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {SERVICES_LIST_TRANSLATED.map((service) => {
            const IconComponent = iconMap[service.iconName] || Truck;
            return (
              <div
                key={service.id}
                className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-brand-orange/20 dark:hover:border-brand-orange/20 p-6 transition-all duration-300 group flex flex-col justify-between"
                id={`service-card-${service.id}`}
              >
                <div>
                  {/* Icône enveloppée */}
                  <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-brand-orange flex items-center justify-center mb-5 group-hover:bg-brand-orange group-hover:text-white transition-colors">
                    <IconComponent size={24} />
                  </div>
                  
                  <h3 className="text-lg font-bold text-brand-blue dark:text-white mb-3 group-hover:text-brand-orange transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-50 dark:border-slate-800">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-brand-blue-light hover:text-brand-orange font-bold text-xs inline-flex items-center gap-1 transition-colors cursor-pointer"
                    id={`service-btn-details-${service.id}`}
                  >
                    <span>{lang === 'fr' ? 'En savoir plus' : 'Saber más'}</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bandeau d'appel à l'action */}
        <div className="bg-brand-blue text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-start gap-4">
            <div className="bg-white/10 p-3 rounded-2xl text-brand-orange shrink-0 hidden sm:block">
              <Info size={28} />
            </div>
            <div>
              <h4 className="text-xl sm:text-2xl font-bold font-display mb-2">
                {lang === 'fr' ? "Besoin d'un transport sur-mesure ?" : "¿Necesita un transporte a medida?"}
              </h4>
              <p className="text-slate-300 max-w-2xl text-sm sm:text-base">
                {lang === 'fr'
                  ? "Estimez instantanément le coût d'expédition de vos palettes, marchandises générales ou colis express grâce à notre outil de calcul de devis en ligne ultra-rapide."
                  : "Calcule de inmediato el coste de envío de sus palés, mercancías generales o paquetes express con nuestro calculador de presupuesto en línea ultrarrápido."}
              </p>
            </div>
          </div>
          
          <button
            onClick={() => onSelectService('calculator')}
            className="bg-brand-orange hover:bg-brand-orange-light text-brand-blue font-extrabold px-8 py-4 rounded-xl shadow-lg hover:shadow-brand-orange/20 transition-all transform hover:-translate-y-0.5 shrink-0 cursor-pointer"
            id="service-cta-calculateur"
          >
            {lang === 'fr' ? 'Lancer le Calculateur' : 'Iniciar Calculador'}
          </button>
        </div>

        {/* Modal d'informations détaillées pour un service */}
        {selectedService && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-slate-100 dark:border-slate-800">
              {/* Bouton de fermeture */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all focus:outline-none cursor-pointer text-lg font-bold"
                id="modal-close-btn"
                aria-label="Fermer la modal"
              >
                ✕
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-950/40 text-brand-orange flex items-center justify-center">
                  {React.createElement(iconMap[selectedService.iconName] || Truck, { size: 24 })}
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-brand-blue dark:text-white">
                    {selectedService.title}
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">ID : {selectedService.id}</span>
                </div>
              </div>

              <div className="space-y-6 text-slate-700 dark:text-slate-300 text-sm sm:text-base">
                <p className="leading-relaxed">
                  {selectedService.fullDescription}
                </p>

                <div>
                  <h4 className="font-bold text-brand-blue dark:text-white mb-3 flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-brand-orange" />
                    {lang === 'fr' ? 'Principaux avantages de ce service :' : 'Principales ventajas de este servicio:'}
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-2">
                    {selectedService.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2 shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-4 justify-end">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-6 py-3 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {lang === 'fr' ? 'Fermer' : 'Cerrar'}
                </button>
                <button
                  onClick={() => {
                    setSelectedService(null);
                    onSelectService('calculator');
                  }}
                  className="px-6 py-3 bg-brand-orange text-white font-bold rounded-xl hover:bg-brand-orange-light shadow-md transition-colors cursor-pointer"
                >
                  {lang === 'fr' ? 'Calculer un devis' : 'Calcular presupuesto'}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
