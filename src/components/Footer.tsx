/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Truck, Mail, Phone, MapPin, Send, Check, Shield, Award } from 'lucide-react';
import { Language } from '../lib/translations';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  lang?: Language;
}

export default function Footer({ onNavigate, lang = 'fr' }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 relative overflow-hidden">
      
      {/* 
        ========================================================================
        COMMENTAIRE D'AIDE - DESIGN DU FOOTER
        Modifier les textes institutionnels de l'entreprise ici.
        Les coordonnées physiques proviennent de votre logo.
        ========================================================================
      */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        
        {/* Grille principale du Footer (4 Colonnes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Col 1 : Identité et Description (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-white flex items-center justify-center font-black shadow border border-slate-700">
                <img 
                  src="/src/assets/images/logo.jpg" 
                  alt="Logo BOUA Trans" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-display text-xl font-black text-white tracking-tight">
                BOUA <span className="text-brand-orange">Trans</span>
              </span>
            </div>
            
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              {lang === 'fr' 
                ? "Entreprise familiale spécialisée dans le transport de fret international et la gestion logistique globale reliant l'Espagne, la France et l'Europe."
                : "Empresa familiar especializada en el transporte de carga internacional y gestión logística global que conecta España, Francia y Europa."}
            </p>

            <div className="flex gap-4 pt-2">
              <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-800 text-xs">
                <Shield size={14} className="text-brand-orange" />
                <span className="text-white font-bold">{lang === 'fr' ? "Certifié CMR" : "Certificado CMR"}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-800 text-xs">
                <Award size={14} className="text-brand-orange" />
                <span className="text-white font-bold">{lang === 'fr' ? "Flotte Euro 6" : "Flota Euro 6"}</span>
              </div>
            </div>
          </div>

          {/* Col 2 : Liens rapides (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-bold text-sm tracking-widest uppercase font-display">
              {lang === 'fr' ? "Liens Rapides" : "Enlaces Rápidos"}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-brand-orange transition-colors cursor-pointer text-left">
                  {lang === 'fr' ? "Nos Services" : "Nuestros Servicios"}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('calculator')} className="hover:text-brand-orange transition-colors cursor-pointer text-left">
                  {lang === 'fr' ? "Simulateur Devis" : "Simulador Presupuesto"}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tracking')} className="hover:text-brand-orange transition-colors cursor-pointer text-left">
                  {lang === 'fr' ? "Suivre un colis" : "Seguimiento Envío"}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-brand-orange transition-colors cursor-pointer text-left">
                  {lang === 'fr' ? "Contact & Agence" : "Contacto y Sede"}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admin-dashboard')} className="hover:text-brand-orange transition-colors cursor-pointer text-left font-bold text-slate-400 flex items-center gap-1">
                  🛡️ {lang === 'fr' ? "Espace Admin (aicha)" : "Espace Admin (aicha)"}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 : Coordonnées depuis le logo (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-sm tracking-widest uppercase font-display">
              {lang === 'fr' ? "Siège Social & Agence" : "Sede Social y Oficina"}
            </h4>
            
            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-brand-orange shrink-0 mt-0.5" />
                <span>
                  Avenida Castilla La Mancha 122,<br />
                  Yuncos Toledo 45210, {lang === 'fr' ? "Espagne" : "España"}
                </span>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-brand-orange shrink-0" />
                <a href="tel:0034745006675" className="hover:text-brand-orange text-white font-bold transition-colors">
                  +34 745 006 675
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-brand-orange shrink-0" />
                <a href="mailto:bouayuncos@gmail.com" className="hover:text-brand-orange transition-colors">
                  bouayuncos@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4 : Newsletter / Infolets (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-sm tracking-widest uppercase font-display">
              {lang === 'fr' ? "Suivre l'actualité" : "Siga la Actualidad"}
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              {lang === 'fr' 
                ? "Inscrivez-vous pour recevoir nos conseils d'optimisation logistique et actualités douanières."
                : "Regístrese para recibir nuestros consejos de optimización logística y noticias de aduanas."}
            </p>

            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={lang === 'fr' ? "Votre adresse email" : "Su dirección de correo"}
                className="w-full bg-slate-800 border border-slate-700/80 text-white rounded-xl py-3 pl-4 pr-12 text-xs focus:outline-none focus:border-brand-orange"
                id="footer-email-input"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bg-brand-orange hover:bg-brand-orange-light text-white p-2 rounded-lg transition-colors cursor-pointer"
                id="footer-email-btn"
                aria-label="S'inscrire"
              >
                {subscribed ? <Check size={14} className="text-white" /> : <Send size={14} />}
              </button>
            </form>
            {subscribed && (
              <span className="text-[10px] text-emerald-400 font-bold block animate-fade-in">
                {lang === 'fr' ? "Merci ! Votre inscription est bien enregistrée." : "¡Gracias! Su registro se ha realizado correctamente."}
              </span>
            )}
          </div>

        </div>

        {/* Ligne inférieure de Copyright et Mentions Légales */}
        <div className="pt-8 mt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} BOUA Trans S.L. {lang === 'fr' ? "Tous droits réservés." : "Todos los derechos reservados."}
          </p>
          <div className="flex gap-6">
            <a href="#contact" className="hover:text-slate-300">{lang === 'fr' ? "Mentions légales" : "Aviso legal"}</a>
            <a href="#contact" className="hover:text-slate-300">{lang === 'fr' ? "CGV Transport" : "Condiciones de transporte"}</a>
            <a href="#contact" className="hover:text-slate-300">{lang === 'fr' ? "Confidentialité" : "Privacidad"}</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
