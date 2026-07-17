/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Smartphone, X, Download, Star } from 'lucide-react';
import { Language } from '../lib/translations';

interface InstallPromptProps {
  lang: Language;
  onInstall: () => void;
}

export default function InstallPrompt({ lang, onInstall }: InstallPromptProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Vérifie si l'utilisateur a déjà fermé la bannière dans cette session ou s'il a déjà installé l'app
    const isDismissed = localStorage.getItem('pwa_prompt_dismissed') === 'true';
    if (!isDismissed) {
      // Affiche la bannière après un délai de 3 secondes pour ne pas surcharger l'utilisateur
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('pwa_prompt_dismissed', 'true');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-sm w-[calc(100vw-3rem)] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-2xl p-4 sm:p-5 flex gap-4 animate-slide-up transition-all hover:shadow-brand-orange/10">
      
      {/* Logo circulaire */}
      <div className="w-12 h-12 rounded-xl overflow-hidden bg-white border border-slate-200 dark:border-slate-700 shrink-0 shadow-sm flex items-center justify-center">
        <img 
          src="/src/assets/images/logo.jpg" 
          alt="BOUA Trans Logo" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Contenu textuel */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-0.5 flex items-center gap-1">
              <Star size={12} className="fill-current text-brand-orange" />
              App Officielle PWA
            </h4>
            <h3 className="text-sm font-extrabold text-brand-blue dark:text-white leading-tight font-display">
              {lang === 'fr' ? "Installez BOUA Trans" : "Instale BOUA Trans"}
            </h3>
          </div>
          <button 
            onClick={handleDismiss}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            aria-label="Fermer"
            id="pwa-prompt-close"
          >
            <X size={16} />
          </button>
        </div>
        
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-1.5 leading-relaxed">
          {lang === 'fr' 
            ? "Accédez instantanément au suivi en direct et au calculateur de devis depuis votre écran d'accueil."
            : "Acceda al instante al seguimiento en vivo y al calculador de presupuestos desde su pantalla de inicio."}
        </p>

        <div className="flex gap-2.5 mt-4">
          <button
            onClick={onInstall}
            className="flex-1 bg-brand-orange hover:bg-brand-orange-light text-white text-center py-2 rounded-xl font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            id="pwa-prompt-install-btn"
          >
            <Download size={14} />
            {lang === 'fr' ? "Installer l'Application" : "Instalar Aplicación"}
          </button>
          
          <button
            onClick={handleDismiss}
            className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            id="pwa-prompt-later-btn"
          >
            {lang === 'fr' ? "Plus tard" : "Más tarde"}
          </button>
        </div>
      </div>

    </div>
  );
}
