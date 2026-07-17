/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, MapPin, Calendar, Truck, User, Phone, CheckCircle2, Navigation, Info, AlertCircle } from 'lucide-react';
import { TrackingDetails } from '../types';
import { Language, translations } from '../lib/translations';

interface TrackingTrackerProps {
  trackings: Record<string, TrackingDetails>;
  lang?: Language;
}

export default function TrackingTracker({ trackings, lang = 'fr' }: TrackingTrackerProps) {
  const [searchCode, setSearchCode] = useState('');
  const [activeTracking, setActiveTracking] = useState<TrackingDetails | null>(null);
  const [error, setError] = useState('');

  const t = translations[lang];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const formattedCode = searchCode.trim().toUpperCase();
    if (!formattedCode) {
      setError(lang === 'fr' ? 'Veuillez entrer un numéro de suivi.' : 'Por favor, introduzca un número de seguimiento.');
      return;
    }

    if (trackings[formattedCode]) {
      setActiveTracking(trackings[formattedCode]);
    } else {
      setError(lang === 'fr' 
        ? `Le code "${formattedCode}" est inconnu. Essayez BOUA-84920 ou BOUA-10293, ou générez-en un dans le calculateur de devis !`
        : `El código "${formattedCode}" es desconocido. Pruebe BOUA-84920 o BOUA-10293, ¡o genere uno en el calculador de presupuesto!`
      );
      setActiveTracking(null);
    }
  };

  const handleQuickSelect = (code: string) => {
    setSearchCode(code);
    setError('');
    setActiveTracking(trackings[code]);
  };

  // Trouver l'index de l'étape active actuelle
  const getActiveStepIndex = (details: TrackingDetails) => {
    return details.steps.findIndex(step => step.isActive);
  };

  return (
    <section id="tracking" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête de section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-orange font-bold text-xs tracking-widest uppercase bg-orange-50 dark:bg-orange-950/40 px-3 py-1.5 rounded-full border border-brand-orange/15 inline-block mb-3">
            {t.tracking_badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-blue dark:text-white tracking-tight mb-4">
            {t.tracking_title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            {t.tracking_desc}
          </p>
        </div>

        {/* Barre de recherche du colis */}
        <div className="max-w-xl mx-auto mb-12">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              placeholder={t.tracking_placeholder}
              className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 pl-6 pr-16 text-sm font-semibold shadow-sm focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange placeholder-slate-400 text-brand-blue dark:text-white tracking-wider"
              id="tracking-search-input"
            />
            <button
              type="submit"
              className="absolute right-2.5 top-2.5 bg-brand-orange hover:bg-brand-orange-light text-white p-3 rounded-xl shadow-sm hover:shadow transition-all cursor-pointer"
              id="tracking-search-btn"
              aria-label="Rechercher"
            >
              <Search size={18} />
            </button>
          </form>

          {error && (
            <div className="mt-3 flex items-center gap-2 text-rose-600 text-xs bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/30 p-3 rounded-xl animate-fade-in">
              <AlertCircle size={14} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Raccourcis de simulation de démonstration */}
          <div className="mt-4 flex flex-wrap items-center gap-2 justify-center">
            <span className="text-xs text-slate-400">{t.tracking_demo}</span>
            <button
              onClick={() => handleQuickSelect('BOUA-84920')}
              className="bg-brand-blue/5 hover:bg-brand-blue/10 dark:bg-slate-800 dark:hover:bg-slate-700 text-brand-blue dark:text-brand-orange font-mono font-bold text-xs px-3 py-1 rounded-full border border-brand-blue/10 dark:border-slate-700 transition-colors cursor-pointer"
              id="btn-demo-1"
            >
              BOUA-84920 ({lang === 'fr' ? 'En transit' : 'En tránsito'})
            </button>
            <button
              onClick={() => handleQuickSelect('BOUA-10293')}
              className="bg-brand-blue/5 hover:bg-brand-blue/10 text-brand-blue font-mono font-bold text-xs px-3 py-1 rounded-full border border-brand-blue/10 transition-colors"
              id="btn-demo-2"
            >
              BOUA-10293 (Livré)
            </button>
          </div>
        </div>

        {/* Détails du suivi actif */}
        {activeTracking ? (
          <div className="bg-white border border-slate-100 rounded-3xl shadow-xl overflow-hidden animate-fade-in">
            
            {/* Header du colis */}
            <div className="bg-brand-blue text-white p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/15">
              <div>
                <span className="text-xs font-mono text-brand-orange font-bold uppercase tracking-wider">
                  N° Expédition : {activeTracking.trackingId}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display mt-1 flex items-center gap-2">
                  <Truck size={22} className="text-brand-orange" />
                  Statut : {
                    activeTracking.status === 'delivered' ? 'Livré' :
                    activeTracking.status === 'out_for_delivery' ? 'En cours de livraison' :
                    activeTracking.status === 'in_transit' ? 'En Transit' : 'Pris en charge'
                  }
                </h3>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-3 self-stretch md:self-auto">
                <Calendar size={20} className="text-brand-orange shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">
                    Livraison Estimée
                  </span>
                  <span className="text-sm font-bold text-white">
                    {new Date(activeTracking.estimatedDelivery).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>

            {/* Corps du suivi : Séparation Timeline (gauche) et Map/Infos (droite) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8">
              {/* Timeline (Col-7) */}
              <div className="lg:col-span-7 space-y-6">
                <h4 className="font-bold text-brand-blue dark:text-white text-base sm:text-lg mb-6 border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
                  <Navigation size={18} className="text-brand-orange" />
                  {lang === 'fr' ? "Historique d'acheminement" : "Historial de ruta de envío"}
                </h4>

                <div className="relative pl-6 sm:pl-8 border-l border-slate-200 dark:border-slate-800 ml-4 space-y-8 py-2">
                  {activeTracking.steps.map((step, idx) => (
                    <div key={step.id} className="relative" id={`tracking-step-${step.id}`}>
                      {/* Pastille de repère sur la ligne verticale */}
                      <div className={`absolute -left-[33px] sm:-left-[41px] top-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full border-4 flex items-center justify-center transition-all ${
                        step.isCompleted 
                          ? 'bg-emerald-500 border-white text-white shadow-sm' 
                          : step.isActive 
                            ? 'bg-white border-brand-orange text-brand-orange shadow-lg scale-110 animate-pulse' 
                            : 'bg-white border-slate-200 text-slate-300'
                      }`}>
                        {step.isCompleted ? (
                          <CheckCircle2 size={12} className="sm:size-14" />
                        ) : (
                          <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${step.isActive ? 'bg-brand-orange' : 'bg-slate-300'}`} />
                        )}
                      </div>

                      {/* Contenu textuel */}
                      <div className={`p-4 rounded-2xl border transition-all ${
                        step.isActive 
                          ? 'bg-orange-50/50 dark:bg-orange-950/20 border-brand-orange/20 shadow-sm' 
                          : 'bg-slate-50/40 dark:bg-slate-900/40 border-slate-100 dark:border-slate-800'
                      }`}>
                        <div className="flex flex-wrap justify-between items-baseline gap-2 mb-1.5">
                          <h5 className={`text-sm sm:text-base font-bold ${step.isActive ? 'text-brand-blue dark:text-brand-orange font-black' : 'text-slate-700 dark:text-slate-300'}`}>
                            {step.status}
                          </h5>
                          <div className="flex gap-2 items-center text-xs text-slate-400 font-mono font-medium">
                            <span>{step.date}</span>
                            <span>•</span>
                            <span>{step.time}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                          <MapPin size={12} className="text-brand-orange" />
                          <span>{step.location}</span>
                        </div>

                        <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Infos véhicule & carte dynamique (Col-5) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Bloc Infos de livraison */}
                <div className="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-6 border border-slate-100 dark:border-slate-800">
                  <h4 className="font-bold text-brand-blue dark:text-white text-sm uppercase tracking-wider mb-4 border-b border-slate-200/50 dark:border-slate-800 pb-2 flex items-center gap-2">
                    <User size={16} className="text-brand-orange" />
                    {lang === 'fr' ? "Équipage de bord assigné" : "Tripulación asignada"}
                  </h4>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-brand-blue dark:text-brand-orange font-bold text-sm border-2 border-white dark:border-slate-700 shadow-sm">
                        {activeTracking.driverName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <span className="text-xs text-slate-400 font-semibold block">{lang === 'fr' ? "Chauffeur principal" : "Conductor principal"}</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200 text-sm sm:text-base">{activeTracking.driverName}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-3 border-t border-slate-200/50 dark:border-slate-800">
                      <div>
                        <span className="text-slate-400 font-semibold block">{lang === 'fr' ? "Véhicule" : "Vehículo"}</span>
                        <div className="flex items-center gap-1 text-slate-700 dark:text-slate-300 font-bold mt-0.5">
                          <Truck size={14} className="text-slate-400" />
                          <span>{activeTracking.vehiclePlate}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-slate-400 font-semibold block">{lang === 'fr' ? "Contact chauffeur" : "Contacto conductor"}</span>
                        <a href={`tel:${activeTracking.driverPhone}`} className="flex items-center gap-1 text-brand-blue dark:text-brand-orange hover:text-brand-orange transition-colors font-bold mt-0.5">
                          <Phone size={14} className="text-brand-orange" />
                          <span>{activeTracking.driverPhone}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Carte routière interactive stylisée en SVG */}
                <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-brand-blue dark:text-white text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Navigation size={16} className="text-brand-orange" />
                      {lang === 'fr' ? "Visualisation Géographique" : "Visualización Geográfica"}
                    </h4>
                    <p className="text-xs text-slate-400 mb-4">
                      {lang === 'fr' 
                        ? "Tracé approximatif de l'itinéraire entre l'Espagne et le point de livraison."
                        : "Trazado aproximado de la ruta entre España y el punto de entrega."}
                    </p>
                  </div>

                  {/* SVG interactif simulant une mini carte */}
                  <div className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100 flex items-center justify-center relative overflow-hidden h-48">
                    <svg viewBox="0 0 200 150" className="w-full h-full text-slate-400">
                      {/* Lignes de repères */}
                      <rect x="0" y="0" width="200" height="150" fill="transparent" />
                      
                      {/* Dessin d'une frontière schématique Espagne - France */}
                      <path d="M 10,75 C 60,75 100,60 190,45" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="3 3" fill="none" />
                      <text x="35" y="88" fill="#94a3b8" fontSize="6" fontWeight="bold" letterSpacing="0.5">FRONTIÈRE</text>
                      
                      {/* Tracé de la route de transport */}
                      <path d="M 40,120 Q 90,80 160,35" stroke="#0b3156" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.3" />
                      
                      {/* Tracé complété dynamique */}
                      <path 
                        d="M 40,120 Q 90,80 160,35" 
                        stroke="#f27c22" 
                        strokeWidth="3" 
                        fill="none" 
                        strokeLinecap="round" 
                        strokeDasharray={activeTracking.status === 'delivered' ? '150' : '75'} 
                        className="transition-all duration-1000"
                      />

                      {/* Repères géographiques */}
                      {/* Origine : Espagne / Toledo */}
                      <circle cx="40" cy="120" r="5" fill="#0b3156" />
                      <circle cx="40" cy="120" r="2" fill="#fff" />
                      <text x="15" y="132" fill="#0b3156" fontSize="7" fontWeight="bold">Yuncos (ES)</text>

                      {/* Destination */}
                      <circle cx="160" cy="35" r="5" fill="#f27c22" />
                      {activeTracking.status === 'delivered' ? (
                        <circle cx="160" cy="35" r="2" fill="#fff" />
                      ) : (
                        <circle cx="160" cy="35" r="2" fill="#f27c22" className="animate-ping" />
                      )}
                      <text x="135" y="25" fill="#f27c22" fontSize="7" fontWeight="bold">Destination</text>

                      {/* Camion animé sur le trajet */}
                      <g transform={
                        activeTracking.status === 'delivered' 
                          ? 'translate(155, 30) scale(0.8)' 
                          : 'translate(100, 75) scale(0.8)'
                      } className="transition-transform duration-1000">
                        <circle cx="8" cy="8" r="8" fill="#f27c22" shadow-md="true" />
                        <path d="M 4,6 L 10,6 L 12,8 L 12,11 L 4,11 Z" fill="#fff" />
                        <circle cx="6" cy="12" r="1.5" fill="#000" />
                        <circle cx="10" cy="12" r="1.5" fill="#000" />
                      </g>
                    </svg>

                    {/* Badge de localisation dynamique */}
                    <div className="absolute bottom-3 right-3 bg-white px-3 py-1.5 rounded-lg text-[10px] font-bold text-brand-blue border border-slate-100 shadow-sm flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping" />
                      <span>{
                        activeTracking.status === 'delivered' ? 'Livré chez le destinataire' : 'En transit - Autoroute'
                      }</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        ) : (
          /* Encadré explicatif si aucun colis n'est recherché */
          <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-orange-50 dark:bg-orange-950/40 text-brand-orange rounded-full flex items-center justify-center mx-auto mb-6">
              <Search size={28} />
            </div>
            <h3 className="text-lg font-bold text-brand-blue dark:text-white mb-2">
              {t.tracking_empty_title}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto">
              {t.tracking_empty_desc}
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
