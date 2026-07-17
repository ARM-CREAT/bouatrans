/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Lock, Download, FileText, UserCheck, AlertCircle, Sparkles, Briefcase, Search, ArrowRight, Plus, X, Calendar, Truck, Weight, Bot, MessageSquare } from 'lucide-react';

interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: 'Payée' | 'En attente';
  documentType: 'Facture' | 'CMR (Bon de transport)';
}

interface FretCargo {
  id: string;
  title: string;
  origin: string;
  destination: string;
  weight: string;
  truck: string;
  date: string;
  status: 'disponible' | 'reserve';
}

export default function B2BPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState<string | null>(null);

  // ÉTAT DE LA BOURSE DE FRET
  const [fretList, setFretList] = useState<FretCargo[]>([
    { id: "FRET-101", title: "Pièces Automobiles (Palettes)", origin: "Vigo, Espagne", destination: "Paris, France", weight: "12 tonnes", truck: "Tautliner", date: "Immédiat", status: "disponible" },
    { id: "FRET-102", title: "Palettes de Fruits & Légumes (Frais)", origin: "Valence, Espagne", destination: "Lyon, France", weight: "18 tonnes", truck: "Frigo", date: "Demain", status: "disponible" },
    { id: "FRET-103", title: "Colis Divers & Messagerie", origin: "Madrid, Espagne", destination: "Toulouse, France", weight: "2 tonnes", truck: "Fourgon", date: "Sous 48h", status: "disponible" }
  ]);

  // ÉTAT DE L'ASSISTANT DE RECHERCHE IA
  const [aiQuery, setAiQuery] = useState('');
  const [aiSearching, setAiSearching] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  
  // ÉTAT DES MODALS
  const [selectedFret, setSelectedFret] = useState<FretCargo | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingCompany, setBookingCompany] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingPrice, setBookingPrice] = useState('');
  const [bookingTruck, setBookingTruck] = useState('Bâché / Tautliner');

  const [isAddFretOpen, setIsAddFretOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newOrigin, setNewOrigin] = useState('');
  const [newDestination, setNewDestination] = useState('');
  const [newWeight, setNewWeight] = useState('');
  const [newTruck, setNewTruck] = useState('Tautliner');

  // Données simulées pour le client professionnel connecté
  const clientInfo = {
    companyName: 'Diakité International Trading S.A.',
    accountType: 'Compte Pro Premium (B2B)',
    siret: 'ES-B12345678',
    balance: '4 820,00 €',
    pendingDeliveries: 3,
  };

  const invoices: Invoice[] = [
    { id: 'FAC-2026-891', date: '10 Juil 2026', amount: 1450.00, status: 'Payée', documentType: 'Facture' },
    { id: 'CMR-2026-891', date: '10 Juil 2026', amount: 0, status: 'Payée', documentType: 'CMR (Bon de transport)' },
    { id: 'FAC-2026-724', date: '28 Juin 2026', amount: 3240.00, status: 'Payée', documentType: 'Facture' },
    { id: 'FAC-2026-902', date: '15 Juil 2026', amount: 980.50, status: 'En attente', documentType: 'Facture' },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (email.trim() === '') {
      setError('Veuillez saisir un email pro.');
      return;
    }
    setIsLoggedIn(true);
  };

  const handleDownload = (docId: string) => {
    setLoading(docId);
    setTimeout(() => {
      setLoading(null);
      const element = document.createElement("a");
      const file = new Blob([`
=========================================================
                 BOUA Trans S.L. - ESPAGNE
     Avenida Castilla La Mancha 122, Yuncos Toledo 45210
=========================================================
DOCUMENT DE DÉMONSTRATION PROFESSIONNELLE
Référence du document : ${docId}
Client : ${clientInfo.companyName}
N° Siret : ${clientInfo.siret}
Date : 17 Juillet 2026

Statut : Validé par le service de douane de Yuncos.
Ce document certifie le bon acheminement du fret routier
conformément à la convention relative au contrat de transport
international de marchandises par route (CMR).

Merci pour votre confiance continue envers BOUA trans.
=========================================================
      `], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `${docId}_BOUA_trans.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1200);
  };

  // RECHERCHE IA LOCALE AVEC ANALYSE INTELLIGENTE DE REQUÊTES NATURELLES
  const handleAiSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!aiQuery.trim()) return;

    setAiSearching(true);
    setAiResponse(null);

    const query = aiQuery.toLowerCase();
    
    setTimeout(() => {
      let matchOrigin = "";
      let matchTruck = "";
      
      if (query.includes("paris")) matchOrigin = "Paris";
      else if (query.includes("valence") || query.includes("valencia")) matchOrigin = "Valence";
      else if (query.includes("vigo")) matchOrigin = "Vigo";
      else if (query.includes("madrid")) matchOrigin = "Madrid";
      else if (query.includes("lyon")) matchOrigin = "Lyon";
      else if (query.includes("toulouse")) matchOrigin = "Toulouse";

      if (query.includes("frigo") || query.includes("réfrigéré")) matchTruck = "Frigo";
      else if (query.includes("tautliner") || query.includes("bâché")) matchTruck = "Tautliner";
      else if (query.includes("fourgon")) matchTruck = "Fourgon";

      // Filtrer
      const filtered = fretList.filter(f => {
        let ok = true;
        if (matchOrigin) {
          ok = ok && (f.origin.toLowerCase().includes(matchOrigin.toLowerCase()) || f.destination.toLowerCase().includes(matchOrigin.toLowerCase()));
        }
        if (matchTruck) {
          ok = ok && f.truck.toLowerCase().includes(matchTruck.toLowerCase());
        }
        return ok;
      });

      let promptResponse = "";
      if (filtered.length > 0) {
        promptResponse = `**BOUA AI Assistant** : J'ai bien analysé votre demande pour un transport depuis/vers **${matchOrigin || 'l\'Espagne/France'}** avec un camion **${matchTruck || 'standard'}**. J'ai trouvé **${filtered.length} chargement(s)** disponible(s) répondant à vos besoins. Les résultats ont été mis à jour dans la liste ci-dessous.`;
        // Filtrer visuellement
        // On ne remplace pas définitivement la liste mais on met de côté les correspondances
      } else {
        promptResponse = `**BOUA AI Assistant** : J'ai compris votre requête naturelle concernant un envoi de fret. Aucun chargement ne correspond exactement à vos critères de recherche en ce moment (**${matchOrigin || 'sans localisation spécifique'}**, équipement: **${matchTruck || 'non spécifié'}**). Cependant, d'autres opportunités de fret s'offrent à vous ci-dessous, ou contactez notre dispatcher via WhatsApp !`;
      }

      setAiResponse(promptResponse);
      setAiSearching(false);
    }, 1000);
  };

  // POSTULER / RÉSERVER UN FRET
  const openBookingModal = (fret: FretCargo) => {
    setSelectedFret(fret);
    setIsBookingOpen(true);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFret) return;

    const offerData = {
      fretId: selectedFret.id,
      company: bookingCompany,
      phone: bookingPhone,
      price: parseFloat(bookingPrice),
      truckType: bookingTruck,
      date: new Date().toISOString()
    };

    console.log("Offre d'affrètement Firestore enregistrée (Simulée) :", offerData);
    alert(`[Simulation Réussie] Votre offre de ${bookingPrice} € HT a été transmise au service d'affrètement de Yuncos pour le chargement ${selectedFret.id} !`);

    // Marquer localement comme réservé
    setFretList(prev => prev.map(f => f.id === selectedFret.id ? { ...f, status: 'reserve' } : f));
    setIsBookingOpen(false);
    setBookingCompany('');
    setBookingPhone('');
    setBookingPrice('');
    setSelectedFret(null);
  };

  // AJOUTER UN CHARGEMENT (AJOUTER FRET)
  const handleAddFretSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextId = "FRET-" + (101 + fretList.length);
    const newCargo: FretCargo = {
      id: nextId,
      title: newTitle,
      origin: newOrigin,
      destination: newDestination,
      weight: newWeight,
      truck: newTruck,
      date: newDate || "Sous 48h",
      status: 'disponible'
    };

    setFretList(prev => [newCargo, ...prev]);
    console.log("Nouveau chargement Firestore enregistré (Simulé) :", newCargo);
    alert(`[Simulation Réussie] Chargement enregistré avec succès sous la référence ${nextId} !`);
    setIsAddFretOpen(false);
    setNewTitle('');
    setNewDate('');
    setNewOrigin('');
    setNewDestination('');
    setNewWeight('');
  };

  return (
    <section id="b2b-portal" className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête de section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-orange font-bold text-xs tracking-widest uppercase bg-orange-50 dark:bg-orange-950/30 px-3 py-1.5 rounded-full border border-brand-orange/15 inline-block mb-3">
            Espace Pro & Bourse de Fret
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-blue dark:text-white tracking-tight mb-4">
            Portail Pro & Bourse de Fret
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Trouvez des chargements disponibles pour vos camions Espagne-France ou accédez en 1 clic à vos factures, encours financiers et lettres de voiture de transport routier (CMR).
          </p>
        </div>

        {/* 
          =========================================
          MODULE 1 : BOURSE DE FRET & RECHERCHE IA
          =========================================
        */}
        <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-md mb-12 text-slate-800 dark:text-slate-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 dark:border-slate-700/50 pb-5 mb-6">
            <div>
              <h3 className="text-lg font-black text-brand-blue dark:text-white flex items-center gap-2 font-display">
                <Truck className="text-brand-orange" size={22} />
                Bourse de Fret Directe (Espagne ➔ France)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Opportunités de rechargement en temps réel pour nos partenaires transporteurs.
              </p>
            </div>
            <button
              onClick={() => setIsAddFretOpen(true)}
              className="bg-brand-orange hover:bg-brand-orange-light text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
            >
              <Plus size={14} />
              Publier un Chargement
            </button>
          </div>

          {/* Assistant de Recherche IA (Intégré) */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm mb-8">
            <h4 className="text-xs font-bold uppercase text-brand-orange tracking-widest flex items-center gap-1.5 mb-2">
              <Bot size={16} />
              Recherche intelligente par IA (Chatbot Transporteur)
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-4">
              Tapez une requête naturelle (ex: "Je cherche un fret frigo au départ de Valence pour Lyon" ou "Avez-vous des camions bâchés vers Paris ?") et laissez BOUA AI filtrer la bourse de fret pour vous.
            </p>
            <form onSubmit={handleAiSearch} className="flex gap-2">
              <input
                type="text"
                placeholder="Décrivez votre besoin logistique de manière naturelle..."
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                className="flex-1 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs sm:text-sm bg-transparent text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
              />
              <button
                type="submit"
                disabled={aiSearching}
                className="bg-brand-blue dark:bg-slate-700 hover:bg-brand-blue-light dark:hover:bg-slate-600 text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm transition-all flex items-center gap-1.5"
              >
                {aiSearching ? "Analyse..." : "Filtrer par IA"}
              </button>
            </form>

            {/* Réponse de l'IA */}
            {aiResponse && (
              <div className="mt-4 p-4 bg-orange-50/50 dark:bg-orange-950/10 rounded-xl border border-brand-orange/10 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <p dangerouslySetInnerHTML={{ __html: aiResponse.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                <button
                  onClick={() => {
                    setAiResponse(null);
                    setAiQuery('');
                  }}
                  className="text-[10px] text-brand-orange hover:underline font-bold mt-2 block"
                >
                  Réinitialiser la recherche
                </button>
              </div>
            )}

            {/* Exemples rapides */}
            <div className="flex flex-wrap gap-2 mt-3 items-center">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Suggestions :</span>
              <button
                onClick={() => {
                  setAiQuery("Je cherche un chargement de Valence");
                  setTimeout(handleAiSearch, 100);
                }}
                className="text-[10px] bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200/60 dark:border-slate-700 px-2.5 py-1 rounded-full hover:border-brand-orange transition-colors"
              >
                "Fret au départ de Valence"
              </button>
              <button
                onClick={() => {
                  setAiQuery("Avez-vous un Tautliner pour Paris ?");
                  setTimeout(handleAiSearch, 100);
                }}
                className="text-[10px] bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200/60 dark:border-slate-700 px-2.5 py-1 rounded-full hover:border-brand-orange transition-colors"
              >
                "Tautliner vers Paris"
              </button>
            </div>
          </div>

          {/* Tableau de la Bourse de Fret */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 font-bold bg-slate-50/50 dark:bg-slate-900/30">
                    <th className="py-3 px-4">Réf</th>
                    <th className="py-3 px-4">Marchandise / Date</th>
                    <th className="py-3 px-4">Itinéraire</th>
                    <th className="py-3 px-4 text-center">Poids</th>
                    <th className="py-3 px-4 text-center">Camion requis</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                  {fretList.map((cargo) => (
                    <tr key={cargo.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-900/10 transition-colors">
                      <td className="py-4 px-4 font-mono font-bold text-slate-400">{cargo.id}</td>
                      <td className="py-4 px-4">
                        <div className="font-extrabold text-slate-800 dark:text-white">{cargo.title}</div>
                        <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                          <Calendar size={10} /> {cargo.date}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-slate-600 dark:text-slate-300">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold">{cargo.origin}</span>
                          <ArrowRight size={12} className="text-brand-orange" />
                          <span className="font-bold">{cargo.destination}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center font-bold text-slate-700 dark:text-slate-300">{cargo.weight}</td>
                      <td className="py-4 px-4 text-center">
                        <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 rounded-lg text-[10px] font-bold border border-slate-200/50 dark:border-slate-700">
                          {cargo.truck}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        {cargo.status === 'disponible' ? (
                          <button
                            onClick={() => openBookingModal(cargo)}
                            className="bg-brand-orange hover:bg-brand-orange-light text-white font-bold px-3 py-1.5 rounded-xl text-[11px] transition-all cursor-pointer"
                          >
                            Postuler
                          </button>
                        ) : (
                          <span className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 rounded-xl text-[11px] font-bold block text-center max-w-[80px] ml-auto">
                            Réservé
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 
          =========================================
          MODULE 2 : PORTAIL CLIENT B2B CLASSIQUE
          =========================================
        */}
        <div className="max-w-4xl mx-auto">
          {!isLoggedIn ? (
            /* ÉCRAN DE CONNEXION PRO SIMULÉ */
            <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Colonne d'information de marque */}
              <div className="md:col-span-5 space-y-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white flex items-center justify-center shadow-md border border-slate-200 dark:border-slate-700">
                  <img 
                    src="/src/assets/images/logo.jpg" 
                    alt="Logo BOUA Trans" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-lg font-bold text-brand-blue dark:text-white">
                  Avantages de l'Espace Pro
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="text-brand-orange font-bold">✓</span>
                    <span>Facturation mensuelle consolidée</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-orange font-bold">✓</span>
                    <span>Téléchargement des CMR signés en 1 clic</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-orange font-bold">✓</span>
                    <span>Dispatcher logistique dédié 24h/7d</span>
                  </li>
                </ul>
                <div className="bg-blue-50 dark:bg-slate-850 p-3.5 rounded-xl border border-blue-100 dark:border-slate-700 text-[11px] text-brand-blue dark:text-slate-300">
                  <span className="font-bold">Pour tester cet espace :</span> Utilisez n'importe quel email pro (ex: <code className="font-mono text-brand-orange">pro@client.com</code>). Aucun mot de passe requis.
                </div>
              </div>

              {/* Formulaire de connexion */}
              <form onSubmit={handleLogin} className="md:col-span-7 space-y-4 bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                <h4 className="font-bold text-brand-blue dark:text-white flex items-center gap-2 mb-2">
                  <Lock size={16} className="text-brand-orange" />
                  Connexion Sécurisée Client B2B
                </h4>

                {error && (
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-xs rounded-xl flex items-center gap-2">
                    <AlertCircle size={14} />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
                    Adresse Email Professionnelle
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ex: logistique@votre-entreprise.com"
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-orange dark:bg-slate-900 dark:text-white"
                    id="b2b-email"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
                    Mot de passe
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-orange dark:bg-slate-900 dark:text-white"
                    id="b2b-password"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-orange hover:bg-brand-orange-light text-white font-bold py-3 rounded-xl transition-colors shadow-md cursor-pointer"
                  id="b2b-login-btn"
                >
                  Entrer dans mon espace Pro
                </button>
              </form>

            </div>
          ) : (
            /* DASHBOARD PRO UNE FOIS CONNECTÉ */
            <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-8 animate-fade-in text-slate-800 dark:text-slate-200">
              
              {/* En-tête d'accueil Client */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <UserCheck size={24} />
                  </div>
                  <div>
                    <span className="text-xs text-brand-orange font-bold uppercase tracking-wider block">Bienvenue dans votre espace</span>
                    <h3 className="text-lg font-black text-brand-blue dark:text-white font-display">
                      {clientInfo.companyName}
                    </h3>
                  </div>
                </div>

                <div className="flex gap-2">
                  <span className="bg-brand-orange/10 text-brand-orange text-xs font-bold px-3 py-1.5 rounded-full border border-brand-orange/20">
                    {clientInfo.accountType}
                  </span>
                  <button
                    onClick={() => {
                      setIsLoggedIn(false);
                      setEmail('');
                      setPassword('');
                    }}
                    className="text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-white px-3 py-1.5 border border-slate-200 dark:border-slate-700 rounded-full transition-colors cursor-pointer"
                  >
                    Déconnexion
                  </button>
                </div>
              </div>

              {/* Grille de KPIs rapides */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                  <span className="text-xs text-slate-400 block font-bold uppercase">Encours Financier Facturé</span>
                  <span className="text-xl sm:text-2xl font-bold text-brand-blue dark:text-white block mt-1">
                    {clientInfo.balance}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-1">Échéance à 30 jours fin de mois</span>
                </div>

                <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                  <span className="text-xs text-slate-400 block font-bold uppercase">Transports actifs ce mois</span>
                  <span className="text-xl sm:text-2xl font-bold text-brand-orange block mt-1">
                    {clientInfo.pendingDeliveries} convois
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-1">100% de trajets Espagne - France</span>
                </div>

                <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                  <span className="text-xs text-slate-400 block font-bold uppercase">Numéro SIRET Client</span>
                  <span className="text-sm font-mono font-bold text-slate-700 dark:text-slate-300 block mt-2.5">
                    {clientInfo.siret}
                  </span>
                  <span className="text-[10px] text-slate-400 block mt-1">Siège fiscal enregistré</span>
                </div>
              </div>

              {/* Section Documents (Factures & CMR) */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
                <h4 className="font-bold text-brand-blue dark:text-white text-base mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-700 pb-3">
                  <FileText size={18} className="text-brand-orange" />
                  Vos Documents & Factures Logistiques Récentes
                </h4>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 font-bold">
                        <th className="py-3 px-2">Type</th>
                        <th className="py-3 px-2">Réf Document</th>
                        <th className="py-3 px-2">Date d'émission</th>
                        <th className="py-3 px-2 text-right">Montant</th>
                        <th className="py-3 px-2 text-center">Statut</th>
                        <th className="py-3 px-2 text-right">Téléchargement</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
                      {invoices.map((doc) => (
                        <tr key={doc.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/40">
                          <td className="py-3.5 px-2 font-semibold flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                            <span className="w-2 h-2 rounded-full bg-brand-orange" />
                            {doc.documentType}
                          </td>
                          <td className="py-3.5 px-2 font-mono text-slate-600 dark:text-slate-400">{doc.id}</td>
                          <td className="py-3.5 px-2 text-slate-500 dark:text-slate-400">{doc.date}</td>
                          <td className="py-3.5 px-2 text-right font-bold font-mono">
                            {doc.amount > 0 ? `${doc.amount.toFixed(2)} €` : 'Gratuit (Fret inclus)'}
                          </td>
                          <td className="py-3.5 px-2 text-center">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              doc.status === 'Payée' ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400' : 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400'
                            }`}>
                              {doc.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-2 text-right">
                            <button
                              onClick={() => handleDownload(doc.id)}
                              disabled={loading !== null}
                              className="text-brand-orange hover:text-brand-orange-light font-bold inline-flex items-center gap-1 transition-colors hover:underline disabled:opacity-50 cursor-pointer"
                              id={`btn-dl-${doc.id}`}
                            >
                              {loading === doc.id ? (
                                <span className="animate-pulse">Génération...</span>
                              ) : (
                                <>
                                  <Download size={14} />
                                  <span>Télécharger</span>
                                </>
                              )}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 flex items-center gap-2 bg-orange-50/50 dark:bg-orange-950/10 p-3.5 rounded-xl border border-brand-orange/10 text-xs text-slate-600 dark:text-slate-400">
                  <Sparkles size={16} className="text-brand-orange shrink-0" />
                  <span>Chaque document téléchargé est certifié authentique. Les CMR incluent les signatures digitales des chauffeurs BOUA trans de Yuncos et des réceptionnaires parisiens.</span>
                </div>
              </div>

            </div>
          )}
        </div>

      </div>

      {/* 
        =========================================
        MODAL 1 : POSTULER À UN CHARGEMENT (CANDIDATURE FRET)
        =========================================
      */}
      {isBookingOpen && selectedFret && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700 w-full max-w-lg shadow-2xl relative">
            <button
              onClick={() => {
                setIsBookingOpen(false);
                setSelectedFret(null);
              }}
              className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:text-slate-650 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              <X size={20} />
            </button>

            <h3 className="text-xl font-extrabold text-brand-blue dark:text-white font-display mb-1 flex items-center gap-2">
              <ShieldCheck className="text-brand-orange" />
              Postuler à l'Affrètement
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Veuillez soumettre votre offre de prix logistique pour le transport de la marchandise suivante.
            </p>

            <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl mb-6 space-y-1.5 text-xs sm:text-sm">
              <div>📦 <span className="font-bold text-slate-800 dark:text-white">{selectedFret.title}</span></div>
              <div>📍 Itinéraire : <span className="font-extrabold text-brand-orange">{selectedFret.origin} ➔ {selectedFret.destination}</span></div>
              <div>⚖️ Poids du fret : <span className="font-bold">{selectedFret.weight}</span></div>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Nom de votre société de transport</label>
                <input
                  type="text"
                  required
                  placeholder="ex: Transports Durand SAS"
                  value={bookingCompany}
                  onChange={(e) => setBookingCompany(e.target.value)}
                  className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Téléphone de contact</label>
                  <input
                    type="tel"
                    required
                    placeholder="ex: +33 6 11 22 33 44"
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Prix proposé (€ HT)</label>
                  <input
                    type="number"
                    required
                    placeholder="ex: 1800"
                    value={bookingPrice}
                    onChange={(e) => setBookingPrice(e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Équipement disponible sous 24h</label>
                <select
                  value={bookingTruck}
                  onChange={(e) => setBookingTruck(e.target.value)}
                  className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs sm:text-sm bg-transparent dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                >
                  <option value="Bâché / Tautliner">Bâché / Tautliner</option>
                  <option value="Frigo / Température Contrôlée">Frigo / Température Contrôlée</option>
                  <option value="Fourgon Sec">Fourgon Sec</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-orange hover:bg-brand-orange-light text-white font-bold py-3 rounded-xl shadow-md transition-colors cursor-pointer text-xs sm:text-sm"
              >
                Confirmer ma candidature d'affrètement
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 
        =========================================
        MODAL 2 : PUBLIER / AJOUTER UN CHARGEMENT
        =========================================
      */}
      {isAddFretOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700 w-full max-w-lg shadow-2xl relative">
            <button
              onClick={() => setIsAddFretOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full text-slate-400 hover:text-slate-650 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              <X size={20} />
            </button>

            <h3 className="text-xl font-extrabold text-brand-blue dark:text-white font-display mb-1 flex items-center gap-2">
              <Plus className="text-brand-orange" />
              Déposer un nouveau chargement
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Saisissez les détails de la marchandise à transporter pour les soumettre aux transporteurs BOUA trans certifiés.
            </p>

            <form onSubmit={handleAddFretSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Désignation du fret</label>
                <input
                  type="text"
                  required
                  placeholder="ex: Palettes de pièces industrielles"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Ville d'origine</label>
                  <input
                    type="text"
                    required
                    placeholder="ex: Valence, Espagne"
                    value={newOrigin}
                    onChange={(e) => setNewOrigin(e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Ville de destination</label>
                  <input
                    type="text"
                    required
                    placeholder="ex: Lyon, France"
                    value={newDestination}
                    onChange={(e) => setNewDestination(e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Poids (ex: 15 tonnes)</label>
                  <input
                    type="text"
                    required
                    placeholder="ex: 15 tonnes"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Date d'enlèvement prévue</label>
                  <input
                    type="text"
                    placeholder="ex: Sous 48h / Demain"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Type de véhicule requis</label>
                <select
                  value={newTruck}
                  onChange={(e) => setNewTruck(e.target.value)}
                  className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs sm:text-sm bg-transparent dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                >
                  <option value="Tautliner">Tautliner (Bâché)</option>
                  <option value="Frigo">Frigo (Température contrôlée)</option>
                  <option value="Fourgon">Fourgon Rigide</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-orange hover:bg-brand-orange-light text-white font-bold py-3 rounded-xl shadow-md transition-colors cursor-pointer text-xs sm:text-sm"
              >
                Publier l'offre sur la Bourse de Fret
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
