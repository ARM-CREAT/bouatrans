/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Truck, Phone, MapPin, Menu, X, Globe, Sun, Moon, Smartphone, Download } from 'lucide-react';
import { Language, translations } from '../lib/translations';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onInstall: () => void;
}

export default function Header({ 
  onNavigate, 
  activeSection, 
  isDarkMode, 
  onToggleDarkMode,
  lang,
  onLanguageChange,
  onInstall
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Détecte le défilement pour ajouter un effet de flou et d'ombre au header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = translations[lang];

  const navItems = [
    { id: 'services', label: t.nav_services },
    { id: 'calculator', label: t.nav_calculator },
    { id: 'tracking', label: t.nav_tracking },
    { id: 'b2b-portal', label: t.nav_b2b },
    { id: 'carrieres', label: t.nav_careers },
    { id: 'contact', label: t.nav_contact },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Barre supérieure de contact (Top Bar) */}
      <div className="bg-brand-blue text-white text-xs py-2 px-4 flex flex-wrap justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-4">
          <a href="tel:0034745006675" className="flex items-center gap-1 hover:text-brand-orange transition-colors">
            <Phone size={12} className="text-brand-orange" />
            <span>{lang === 'fr' ? 'Espagne' : 'España'}: +34 745 006 675</span>
          </a>
          <span className="hidden sm:inline text-white/50">|</span>
          <span className="hidden sm:flex items-center gap-1 text-white/90">
            <MapPin size={12} className="text-brand-orange" />
            <span>{t.top_yuncos}</span>
          </span>
        </div>
        <div className="flex items-center gap-3 mt-1 sm:mt-0">
          <span className="bg-brand-orange text-brand-blue font-bold px-2 py-0.5 rounded-sm text-[10px] tracking-wider uppercase animate-pulse">
            {t.top_europe}
          </span>
          <div className="flex items-center gap-1 text-white/80">
            <Globe size={12} className="text-brand-orange" />
            <span>ES - FR - EU</span>
          </div>
        </div>
      </div>

      {/* Barre de navigation principale */}
      <nav className={`transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md py-3 shadow-lg border-b border-slate-100 dark:border-slate-800' 
          : 'bg-white/90 dark:bg-slate-900/90 md:bg-transparent md:backdrop-blur-none py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo de l'entreprise - Correction Typographique "BOUA Trans" */}
          <button 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-3 group text-left focus:outline-none"
            id="nav-logo"
          >
            <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-brand-orange flex items-center justify-center shadow-md group-hover:scale-105 transition-transform bg-white">
              <img 
                src="/src/assets/images/logo.jpg" 
                alt="Logo BOUA Trans" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="block font-display text-xl font-extrabold tracking-tight text-brand-blue dark:text-white">
                BOUA <span className="text-brand-orange font-black">Trans</span>
              </span>
              <span className="block text-[9px] text-slate-500 dark:text-slate-400 font-mono tracking-widest uppercase">
                {t.logo_sub}
              </span>
            </div>
          </button>

          {/* Navigation Bureau */}
          <div className="hidden md:flex items-center gap-5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-xs lg:text-sm font-semibold tracking-wide transition-colors relative py-2 ${
                  activeSection === item.id 
                    ? 'text-brand-orange font-bold' 
                    : isScrolled 
                      ? 'text-slate-700 dark:text-slate-300 hover:text-brand-orange' 
                      : 'text-slate-800 dark:text-slate-200 hover:text-brand-orange'
                }`}
                id={`nav-item-${item.id}`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-orange rounded-full animate-fade-in" />
                )}
              </button>
            ))}

            {/* Séparateur vertical */}
            <span className="h-5 w-px bg-slate-200 dark:bg-slate-700 mx-1" />

            {/* Sélecteur de Langue (Français / Espagnol) */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800/80 rounded-full p-0.5 border border-slate-200/50 dark:border-slate-700/50">
              <button 
                onClick={() => onLanguageChange('fr')}
                className={`px-2 py-1 rounded-full text-[10px] font-black transition-all ${lang === 'fr' ? 'bg-brand-blue text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'}`}
                title="Français"
                id="lang-fr"
              >
                FR
              </button>
              <button 
                onClick={() => onLanguageChange('es')}
                className={`px-2 py-1 rounded-full text-[10px] font-black transition-all ${lang === 'es' ? 'bg-brand-orange text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'}`}
                title="Español"
                id="lang-es"
              >
                ES
              </button>
            </div>

            {/* Bouton d'installation de l'application (PWA) */}
            <button
              onClick={onInstall}
              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1 border border-slate-200/30 dark:border-slate-700/30"
              title={t.btn_install_desc}
              id="pwa-install-desktop"
            >
              <Smartphone size={16} className="text-brand-orange animate-pulse" />
              <span className="text-[11px] font-bold">{t.btn_download_app}</span>
            </button>

            {/* Bouton Toggle Mode Sombre */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={isDarkMode ? 'Mode clair' : 'Mode sombre'}
              id="theme-toggle-desktop"
            >
              {isDarkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
            </button>

            {/* Demander un devis (CTA) */}
            <button
              onClick={() => handleNavClick('calculator')}
              className="bg-brand-orange hover:bg-brand-orange-light text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all cursor-pointer"
              id="nav-cta-devis"
            >
              {t.btn_devis}
            </button>
          </div>

          {/* Boutons Mobiles: Installation PWA, Langue, Mode Sombre, Hamburger */}
          <div className="md:hidden flex items-center gap-1">
            {/* Langue Mobile */}
            <button
              onClick={() => onLanguageChange(lang === 'fr' ? 'es' : 'fr')}
              className="p-2 rounded-lg text-xs font-black text-brand-blue dark:text-brand-orange bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700"
              id="lang-toggle-mobile"
            >
              {lang === 'fr' ? 'ES 🇪🇸' : 'FR 🇫🇷'}
            </button>

            {/* Install PWA Mobile */}
            <button
              onClick={onInstall}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={t.btn_install_desc}
              id="pwa-install-mobile"
            >
              <Smartphone size={20} className="text-brand-orange" />
            </button>

            {/* Dark Mode Mobile */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              id="theme-toggle-mobile"
            >
              {isDarkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
            </button>

            {/* Menu Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-brand-blue dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none"
              id="menu-toggle"
              aria-label="Ouvrir le menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Menu Mobile ouvert */}
        {isOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 animate-slide-down">
            <div className="px-4 pt-2 pb-6 space-y-1 shadow-inner">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-orange-50 dark:bg-orange-950/30 text-brand-orange'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-brand-orange'
                  }`}
                  id={`mobile-nav-item-${item.id}`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="pt-4 px-4 space-y-2">
                <button
                  onClick={onInstall}
                  className="w-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-center py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 text-xs"
                >
                  <Smartphone size={16} className="text-brand-orange" />
                  {t.btn_download_app}
                </button>
                
                <button
                  onClick={() => handleNavClick('calculator')}
                  className="w-full bg-brand-orange hover:bg-brand-orange-light text-white text-center py-3 rounded-xl font-extrabold shadow-md text-xs sm:text-sm"
                  id="mobile-nav-cta"
                >
                  {t.btn_devis_free}
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
