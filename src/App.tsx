/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Services from './components/Services';
import QuoteCalculator from './components/QuoteCalculator';
import TrackingTracker from './components/TrackingTracker';
import B2BPortal from './components/B2BPortal';
import Carrieres from './components/Carrieres';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';
import ChatAssistant from './components/ChatAssistant';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import InstallPrompt from './components/InstallPrompt';
import { PRESET_TRACKINGS } from './data';
import { TrackingDetails } from './types';
import { Truck, ShieldCheck, Clock, MapPin, ChevronRight, Play, Leaf } from 'lucide-react';
import { Language, translations } from './lib/translations';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  
  // Base de données réactive globale des colis suivis
  const [trackings, setTrackings] = useState<Record<string, TrackingDetails>>(() => {
    const saved = localStorage.getItem('boua_trackings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return PRESET_TRACKINGS;
      }
    }
    localStorage.setItem('boua_trackings', JSON.stringify(PRESET_TRACKINGS));
    return PRESET_TRACKINGS;
  });

  // Synchronise les changements de trackings avec localStorage
  useEffect(() => {
    const currentSaved = localStorage.getItem('boua_trackings');
    const newStateString = JSON.stringify(trackings);
    if (currentSaved !== newStateString) {
      localStorage.setItem('boua_trackings', newStateString);
      window.dispatchEvent(new CustomEvent('boua-db-update', { detail: { key: 'boua_trackings' } }));
    }
  }, [trackings]);

  // Écouter les modifications extérieures (ex: depuis l'admin)
  useEffect(() => {
    const handleStorageChange = (e?: any) => {
      if (e && e.detail && e.detail.key !== 'boua_trackings') {
        return;
      }
      const saved = localStorage.getItem('boua_trackings');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (JSON.stringify(parsed) !== JSON.stringify(trackings)) {
            setTrackings(parsed);
          }
        } catch (err) {}
      }
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('boua-db-update' as any, handleStorageChange);
    const interval = setInterval(handleStorageChange, 1000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('boua-db-update' as any, handleStorageChange);
      clearInterval(interval);
    };
  }, [trackings]);

  // Gère la langue active (Français par défaut)
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('lang');
    return (saved as Language) || 'fr';
  });

  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem('lang', newLang);
  };

  // Gère l'état de l'installation PWA
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      // Empêche la barre par défaut d'apparaître sur mobile
      e.preventDefault();
      // Garde l'événement en mémoire pour le déclencher plus tard
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      // Si l'installation automatique n'est pas possible (ex: Safari iOS, ou déjà installé)
      alert(lang === 'fr' 
        ? "Pour installer BOUA Trans sur votre appareil :\n\n• Sur iOS (iPhone/iPad) : Ouvrez Safari, appuyez sur le bouton Partager [⎋] et choisissez 'Sur l'écran d'accueil' [⊕].\n• Sur Android / Chrome : Cliquez sur le bouton de menu du navigateur et sélectionnez 'Ajouter à l'écran d'accueil' ou 'Installer'." 
        : "Para instalar BOUA Trans en su dispositivo:\n\n• En iOS (iPhone/iPad): Abra Safari, pulse el botón Compartir [⎋] y elija 'Añadir a la pantalla de inicio' [⊕].\n• En Android / Chrome: Pulse el menú del navegador y seleccione 'Añadir a la pantalla de inicio' o 'Instalar'."
      );
      return;
    }
    
    // Déclenche l'invite d'installation Chrome/Android
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`Choix d'installation de l'utilisateur : ${outcome}`);
    setDeferredPrompt(null);
  };

  // Gère l'état du Mode Sombre
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('darkMode');
    return saved === 'true';
  });

  const toggleDarkMode = () => {
    setIsDarkMode(prev => {
      const newVal = !prev;
      localStorage.setItem('darkMode', String(newVal));
      return newVal;
    });
  };

  // Synchronise le chargement initial et les changements de classe html dark
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Gère la navigation fluide vers les sections de la page d'accueil
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Ajoute dynamiquement un colis réservé par le client pour simuler un vrai suivi d'expédition
  const addSimulatedTracking = (trackingId: string, origin: string, destination: string, weight: number) => {
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + 2);

    const newTracking: TrackingDetails = {
      trackingId,
      status: 'pending',
      origin,
      destination,
      estimatedDelivery: futureDate.toISOString().split('T')[0],
      carrier: 'BOUA Trans S.L.',
      driverName: 'Abdoulaye Boua',
      driverPhone: '+34 745 006 675',
      vehiclePlate: '9975-BOU (Scania S500 Orange)',
      weight,
      steps: [
        {
          id: '1',
          status: lang === 'fr' ? 'Commande reçue' : 'Pedido recibido',
          description: lang === 'fr' 
            ? 'Votre demande de fret a été confirmée en ligne. Le véhicule d\'enlèvement est programmé.'
            : 'Su solicitud de carga ha sido confirmada en línea. El vehículo de recogida está programado.',
          location: origin,
          date: today.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'es-ES', { day: 'numeric', month: 'short', year: 'numeric' }),
          time: today.toLocaleTimeString(lang === 'fr' ? 'fr-FR' : 'es-ES', { hour: '2-digit', minute: '2-digit' }),
          isCompleted: true,
          isActive: true
        },
        {
          id: '2',
          status: lang === 'fr' ? 'En attente de chargement' : 'Esperando carga',
          description: lang === 'fr'
            ? 'La marchandise va être préparée pour le chargement dans notre centre d\'exploitation.'
            : 'La mercancía se preparará para la carga en nuestro centro de operaciones.',
          location: lang === 'fr' ? 'Entrepôt central, Espagne' : 'Almacén central, España',
          date: today.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'es-ES', { day: 'numeric', month: 'short', year: 'numeric' }),
          time: 'En cours',
          isCompleted: false,
          isActive: false
        }
      ]
    };

    setTrackings(prev => ({
      ...prev,
      [trackingId]: newTracking
    }));
  };

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between transition-colors duration-300">
      
      {/* Barre de navigation fixe supérieure */}
      <Header 
        onNavigate={handleNavigate} 
        activeSection={activeSection} 
        isDarkMode={isDarkMode} 
        onToggleDarkMode={toggleDarkMode} 
        lang={lang}
        onLanguageChange={handleLanguageChange}
        onInstall={handleInstallClick}
      />

      {/* SECTION HERO (BANNIÈRE D'ACCUEIL) */}
      <section id="hero" className="relative pt-32 pb-24 md:pt-40 md:pb-36 bg-gradient-to-br from-slate-900 via-slate-800 to-brand-blue text-white overflow-hidden">
        {/* Décoration géométrique lumineuse d'arrière-plan */}
        <div className="absolute inset-0 z-0 opacity-15 mix-blend-overlay">
          <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-brand-orange blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-brand-orange blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Colonne gauche : Titres et appels à l'action */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 bg-brand-orange/20 text-brand-orange border border-brand-orange/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Truck size={14} className="animate-bounce" />
                {t.hero_badge}
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight leading-tight">
                {t.hero_title_1} <br />
                <span className="text-brand-orange">{t.hero_title_2}</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                {t.hero_description}
              </p>

              {/* Boutons d'action principaux */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => handleNavigate('calculator')}
                  className="bg-brand-orange hover:bg-brand-orange-light text-brand-blue font-extrabold px-8 py-4 rounded-xl shadow-lg hover:shadow-brand-orange/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer"
                  id="hero-cta-devis"
                >
                  {t.hero_cta_calculator}
                  <ChevronRight size={18} />
                </button>
                
                <button
                  onClick={() => handleNavigate('tracking')}
                  className="bg-white/10 hover:bg-white/15 text-white font-bold px-8 py-4 rounded-xl border border-white/20 transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer"
                  id="hero-cta-suivi"
                >
                  {t.hero_cta_tracking}
                  <Clock size={18} className="text-brand-orange" />
                </button>
              </div>

              {/* Arguments écologiques en direct */}
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-3 max-w-xl mx-auto lg:mx-0">
                <Leaf className="text-emerald-400 shrink-0" size={24} />
                <div className="text-left text-xs">
                  <span className="font-extrabold text-emerald-400 block uppercase tracking-wider">{t.hero_ecology_badge}</span>
                  <span className="text-slate-300">{t.hero_ecology_desc}</span>
                </div>
              </div>

              {/* Petite grille de badges d'arguments de vente */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-md mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <span className="block text-2xl sm:text-3xl font-display font-black text-brand-orange">99.8%</span>
                  <span className="text-[10px] sm:text-xs text-slate-400 font-semibold uppercase">{lang === 'fr' ? 'De Ponctualité' : 'De Puntualidad'}</span>
                </div>
                <div className="text-center lg:text-left">
                  <span className="block text-2xl sm:text-3xl font-display font-black text-brand-orange">100%</span>
                  <span className="text-[10px] sm:text-xs text-slate-400 font-semibold uppercase">{lang === 'fr' ? 'Flotte Sécurisée' : 'Flota Asegurada'}</span>
                </div>
                <div className="text-center lg:text-left">
                  <span className="block text-2xl sm:text-3xl font-display font-black text-brand-orange">24/7</span>
                  <span className="text-[10px] sm:text-xs text-slate-400 font-semibold uppercase">{lang === 'fr' ? 'Support Client' : 'Soporte 24/7'}</span>
                </div>
              </div>
            </div>

            {/* Colonne droite : Image de la marque ou mockup */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange to-amber-500 rounded-3xl rotate-3 scale-102 opacity-20 -z-10" />
              
              <div className="bg-slate-950/40 rounded-3xl p-3 border border-white/10 shadow-2xl overflow-hidden relative group">
                <img
                  src="/src/assets/images/hero_logistics_1784309545494.jpg"
                  alt="Flotte moderne de camions logistiques BOUA Trans"
                  className="rounded-2xl object-cover w-full h-[250px] sm:h-[350px] transform group-hover:scale-102 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  id="hero-main-img"
                />
                
                {/* Badge flottant avec des détails réels sur l'entreprise */}
                <div className="absolute bottom-6 left-6 right-6 bg-slate-900/95 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center justify-between shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-brand-orange text-brand-blue flex items-center justify-center font-bold">
                      ES
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-mono">{lang === 'fr' ? 'SIÈGE CENTRAL LOGISTIQUE' : 'SEDE CENTRAL LOGÍSTICA'}</span>
                      <span className="text-xs font-bold text-white block">Yuncos, Toledo, España</span>
                    </div>
                  </div>
                  <a
                    href="tel:0034745006675"
                    className="bg-brand-orange hover:bg-brand-orange-light text-brand-blue p-2 rounded-lg transition-colors shrink-0"
                    aria-label="Appeler l'agence"
                  >
                    <Clock size={16} />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION SERVICES LOGISTIQUES */}
      <Services onSelectService={handleNavigate} lang={lang} />

      {/* SECTION ENGAGEMENT ÉCOLOGIQUE - FLOTTE À FAIBLE ÉMISSION */}
      <section className="bg-emerald-50 dark:bg-emerald-950/20 py-16 border-y border-emerald-100 dark:border-emerald-900/30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col sm:flex-row items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 shadow-sm border border-emerald-500/10">
                <Leaf size={28} />
              </div>
              <div>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-extrabold uppercase tracking-widest block">
                  {t.eco_title}
                </span>
                <h3 className="text-2xl font-display font-black text-brand-blue dark:text-white mt-1">
                  {t.eco_subtitle} (Euro VI)
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  {t.eco_desc}
                </p>
              </div>
            </div>
            
            <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-emerald-100 dark:border-slate-800 p-6 rounded-2xl shadow-md text-center max-w-sm mx-auto lg:ml-auto w-full">
              <span className="text-4xl font-display font-black text-emerald-500 block">100%</span>
              <span className="text-[11px] text-slate-400 font-bold uppercase block mt-1">
                {lang === 'fr' ? 'Flotte Norme Euro VI' : 'Flota Normativa Euro VI'}
              </span>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full mt-4 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full w-full" />
              </div>
              <span className="text-[10px] text-slate-400 mt-2 block">
                {lang === 'fr' ? 'Moins de particules, moins de CO₂' : 'Menos partículas, menos CO₂'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION CALCULATEUR DE DEVIS DYNAMIQUE */}
      <QuoteCalculator 
        onAddSimulatedTracking={addSimulatedTracking} 
        onNavigateToTracking={() => handleNavigate('tracking')} 
        lang={lang}
      />

      {/* SECTION SUIVI DE COLIS (SUIVI INTERACTIF) */}
      <TrackingTracker trackings={trackings} lang={lang} />

      {/* PORTAIL B2B (ESPACE PROFESSIONNEL / CONNEXION CLIENTS) */}
      <section id="b2b-portal" className="border-t border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <B2BPortal lang={lang} />
      </section>

      {/* ESPACE CARRIÈRES & RECRUTEMENT */}
      <section id="carrieres" className="border-t border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <Carrieres lang={lang} />
      </section>

      {/* TABLEAU DE BORD ADMINISTRATEUR SÉCURISÉ */}
      <section id="admin-dashboard" className="border-t border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <AdminDashboard lang={lang} />
      </section>

      {/* ASSISTANT EN LIGNE INTÉGRÉ */}
      <ChatAssistant lang={lang} />

      {/* BOUTON FLOUTANT WHATSAPP DIRECT */}
      <WhatsAppFloatingButton lang={lang} />

      {/* BOUTON/WIDGET D'INSTALLATION PWA INTELLIGENT */}
      <InstallPrompt lang={lang} onInstall={handleInstallClick} />

      {/* FOOTER */}
      <Footer onNavigate={handleNavigate} lang={lang} />

    </div>
  );
}
