/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MessageCircle, Send, X, Phone, User, Clock, Check } from 'lucide-react';

export default function WhatsAppFloatingButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [msg, setMsg] = useState('Bonjour BOUA trans, je souhaiterais réserver un transport urgent de fret au départ de l\'Espagne...');

  const phoneNumber = "0034745006675"; // Le numéro extrait du logo de l'entreprise

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ouvre le lien WhatsApp officiel dans un nouvel onglet avec le texte pré-rempli
    const encodedText = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/34745006675?text=${encodedText}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      
      {/* Bouton circulaire Vert WhatsApp */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-all transform hover:scale-105 hover:-translate-y-1 border-2 border-white"
          id="wa-floating-btn"
          aria-label="Contacter sur WhatsApp"
        >
          {/* Logo d'icône WhatsApp simulé avec MessageCircle */}
          <MessageCircle size={26} className="text-white fill-current" />
          
          {/* Petit badge vert de présence */}
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-400 rounded-full border border-white animate-pulse" />
          
          <span className="absolute right-14 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity shadow-lg">
            Dispatcher WhatsApp 24h/7
          </span>
        </button>
      )}

      {/* Fenêtre de tchat rapide WhatsApp simulée */}
      {isOpen && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-700 w-[320px] sm:w-[350px] overflow-hidden animate-slide-up">
          
          {/* Entête Vert de WhatsApp */}
          <div className="bg-emerald-600 text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm">
                  BT
                </div>
                {/* Indicateur de disponibilité */}
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-emerald-600" />
              </div>
              <div>
                <h4 className="font-bold text-sm font-display">
                  Dispatcher BOUA trans
                </h4>
                <p className="text-[10px] text-emerald-100">
                  En ligne • Répond généralement en 2 min
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/10 text-emerald-100 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Corps de la discussion (fond vert texturé WhatsApp typique) */}
          <div className="bg-[#efeae2] dark:bg-slate-900 p-4 space-y-4 max-h-[180px] overflow-y-auto">
            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none text-xs text-slate-700 dark:text-slate-300 max-w-[85%] shadow-sm relative">
              <span className="font-bold text-[10px] text-emerald-600 block mb-1">Dispatcher Logistique</span>
              Bonjour ! Je suis en ligne pour traiter vos demandes d'affrètement urgentes ou questions de transit entre l'Espagne et la France.
              <span className="text-[8px] text-slate-400 block text-right mt-1 font-mono">En ligne</span>
            </div>
          </div>

          {/* Zone de saisie et envoi */}
          <form onSubmit={handleSubmit} className="p-3 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 space-y-2">
            <label className="block text-[10px] font-bold uppercase text-slate-400 px-1">
              Votre message à envoyer :
            </label>
            <div className="flex gap-2">
              <textarea
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Votre message..."
                className="flex-1 border border-slate-200 dark:border-slate-600 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-500 h-12 resize-none dark:bg-slate-900 dark:text-white"
                id="wa-textarea"
              />
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-xl shadow-sm transition-colors flex items-center justify-center shrink-0 self-end"
                id="wa-submit-btn"
                aria-label="Envoyer sur WhatsApp"
              >
                <Send size={14} />
              </button>
            </div>
            
            <div className="text-center">
              <span className="text-[9px] text-slate-400 block py-1">
                Le clic vous redirigera directement vers l'application WhatsApp.
              </span>
            </div>
          </form>

        </div>
      )}

    </div>
  );
}
