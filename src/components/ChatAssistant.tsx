/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, ArrowUpRight, HelpCircle } from 'lucide-react';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
}

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: 'Bonjour ! Je suis BOUA-Bot, votre conseiller logistique intelligent. Comment puis-je vous aider aujourd\'hui ? (Ex: Demander nos tarifs, nos itinéraires Espagne-France, notre adresse à Tolède, etc.)',
      timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Faire défiler vers le bas lors de l'envoi de messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const quickQuestions = [
    "Quels sont vos tarifs ?",
    "Quels sont vos délais ?",
    "Où êtes-vous situés ?",
    "Comment suivre un colis ?"
  ];

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simuler la réflexion de l'IA (500ms - 1s)
    setTimeout(() => {
      let botResponse = "Je n'ai pas bien compris votre question. Je suis programmé pour vous renseigner sur les services de BOUA Trans : nos trajets Espagne-France, nos entrepôts à Yuncos (Tolède), nos tarifs de devis ou le suivi d'expédition. Pouvez-vous préciser ?";
      const lowerText = textToSend.toLowerCase();

      if (lowerText.includes('tarif') || lowerText.includes('prix') || lowerText.includes('coût') || lowerText.includes('cher') || lowerText.includes('devis')) {
        botResponse = "Pour obtenir un tarif précis et instantané, je vous invite à essayer notre 'Calculateur de Devis' en haut de la page. Nos tarifs de base commencent à 85€ pour les colis simples et 180€ pour les palettes, variables selon la distance entre l'Espagne et votre destination.";
      } else if (lowerText.includes('délai') || lowerText.includes('temps') || lowerText.includes('durée') || lowerText.includes('jour')) {
        botResponse = "Nos délais moyens pour un transport routier standard Espagne - France sont de 2 à 3 jours ouvrés. Pour les urgences absolues, notre service 'Transport Express' peut livrer en moins de 24 à 36 heures grâce à des équipages de conducteurs doublés.";
      } else if (lowerText.includes('où') || lowerText.includes('adresse') || lowerText.includes('situé') || lowerText.includes('siege') || lowerText.includes('espagne') || lowerText.includes('tolede')) {
        botResponse = "Le siège logistique principal de BOUA Trans est stratégiquement situé en Espagne au : Avenida Castilla La Mancha 122, Yuncos Toledo 45210, Espagne. C'est de là que partent la plupart de nos convois routiers vers le reste de l'Europe.";
      } else if (lowerText.includes('suivre') || lowerText.includes('suivi') || lowerText.includes('colis') || lowerText.includes('tracking')) {
        botResponse = "Pour suivre votre marchandise, saisissez votre numéro de suivi (par exemple, notre code de démonstration 'BOUA-84920') dans la section 'Suivi de Colis' ci-dessus. Vous verrez l'historique complet en temps réel et notre chauffeur assigné.";
      } else if (lowerText.includes('camion') || lowerText.includes('flotte') || lowerText.includes('vehicule')) {
        botResponse = "Nous disposons d'une flotte moderne équipée de trackers GPS de dernière génération, comprenant des camions Scania et Volvo configurés pour le transport longue distance respectueux des dernières normes écologiques européennes.";
      } else if (lowerText.includes('bonjour') || lowerText.includes('salut') || lowerText.includes('hello')) {
        botResponse = "Bonjour ! Ravi de vous accueillir sur la plateforme de BOUA Trans. Comment puis-je vous guider dans vos opérations de transport aujourd'hui ?";
      } else if (lowerText.includes('telephone') || lowerText.includes('téléphone') || lowerText.includes('contact') || lowerText.includes('numéro') || lowerText.includes('phone') || lowerText.includes('email') || lowerText.includes('mail')) {
        botResponse = "Vous pouvez joindre notre bureau d'exploitation en Espagne par téléphone au +34 745 006 675 ou par email à bouayuncos@gmail.com. Nous sommes disponibles pour répondre à toutes vos demandes de fret et de logistique.";
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: botResponse,
        timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Bouton Flottant principal */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-brand-orange hover:bg-brand-orange-light text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-all transform hover:scale-105 hover:-translate-y-1 relative group border-2 border-white"
          id="chat-toggle-btn"
          aria-label="Ouvrir l'assistant"
        >
          <MessageSquare size={26} />
          {/* Bulle d'indication au survol */}
          <span className="absolute right-14 bg-brand-blue text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
            Besoin d'aide ? Chattez ici !
          </span>
          {/* Badge de notification vibrant */}
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-blue rounded-full border border-white animate-ping" />
        </button>
      )}

      {/* Boîte de dialogue de l'assistant */}
      {isOpen && (
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-[350px] sm:w-[400px] h-[500px] flex flex-col overflow-hidden animate-slide-up">
          
          {/* En-tête de l'assistant */}
          <div className="bg-brand-blue text-white p-4 flex justify-between items-center border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-brand-orange/20 border border-brand-orange/30 flex items-center justify-center">
                <Bot size={20} className="text-brand-orange" />
              </div>
              <div>
                <h4 className="font-bold text-sm font-display tracking-wide">
                  BOUA-Bot
                </h4>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[10px] text-slate-300">Conseiller en ligne</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
              aria-label="Fermer le chat"
            >
              <X size={20} />
            </button>
          </div>

          {/* Liste de messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Avatar */}
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${
                  msg.sender === 'user' ? 'bg-orange-50 border-brand-orange/10 text-brand-orange' : 'bg-brand-blue border-white text-white'
                }`}>
                  {msg.sender === 'user' ? <User size={12} /> : <Bot size={12} />}
                </div>

                {/* Contenu de la bulle */}
                <div>
                  <div className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-brand-orange text-white rounded-tr-none'
                      : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-slate-400 block mt-1 px-1 font-mono">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 max-w-[85%] mr-auto items-center">
                <div className="w-7 h-7 rounded-full bg-brand-blue flex items-center justify-center shrink-0 text-white">
                  <Bot size={12} />
                </div>
                <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions de questions rapides */}
          <div className="p-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-hide">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="text-[10px] sm:text-xs font-bold text-slate-600 bg-slate-100 hover:bg-orange-50 hover:text-brand-orange px-3 py-1.5 rounded-full border border-slate-200/50 transition-colors shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Zone d'envoi du message */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="p-3 bg-white border-t border-slate-100 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Écrivez votre message..."
              className="flex-1 border border-slate-200 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-brand-orange"
              id="chat-input-field"
            />
            <button
              type="submit"
              className="bg-brand-blue hover:bg-brand-blue-light text-white p-2.5 rounded-xl shadow-sm transition-colors"
              id="chat-submit-btn"
              aria-label="Envoyer"
            >
              <Send size={14} />
            </button>
          </form>

        </div>
      )}
    </div>
  );
}
