/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Calculator, Euro, Check, Info, FileSpreadsheet, ArrowRight, ClipboardCopy, Send, Leaf } from 'lucide-react';
import { calculateLogisticsQuote } from '../data';
import { QuoteInput, QuoteResult } from '../types';
import { Language } from '../lib/translations';

interface QuoteCalculatorProps {
  onAddSimulatedTracking: (trackingId: string, origin: string, destination: string, weight: number) => void;
  onNavigateToTracking: () => void;
  lang?: Language;
}

export default function QuoteCalculator({ onAddSimulatedTracking, onNavigateToTracking, lang = 'fr' }: QuoteCalculatorProps) {
  // Valeurs par défaut du formulaire de devis
  const [form, setForm] = useState<QuoteInput>({
    origin: 'Toledo, Espagne',
    destination: 'Paris, France',
    type: 'palette',
    weight: 250,
    volume: 1.5,
    expressOption: false,
    insuranceOption: false,
    ecoOption: false
  });

  const [quote, setQuote] = useState<QuoteResult | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    specialInstructions: ''
  });
  const [bookingResult, setBookingResult] = useState<{ trackingId: string } | null>(null);
  const [copied, setCopied] = useState(false);

  // Recalculer le devis chaque fois que le formulaire change
  useEffect(() => {
    const res = calculateLogisticsQuote(form);
    setQuote(res);
  }, [form]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setForm(prev => ({ ...prev, [name]: checked }));
    } else {
      const parsedValue = (name === 'weight' || name === 'volume') ? parseFloat(value) || 0 : value;
      setForm(prev => ({ ...prev, [name]: parsedValue }));
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Génère un numéro de suivi aléatoire
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const trackingId = `BOUA-${randomNum}`;
    
    // Ajoute le suivi généré à l'état global partagé
    onAddSimulatedTracking(trackingId, form.origin, form.destination, form.weight);

    // Enregistrer la demande de réservation dans localStorage pour l'administrateur
    const bookingData = {
      id: trackingId,
      origin: form.origin,
      destination: form.destination,
      weight: form.weight,
      volume: form.volume,
      type: form.type,
      price: quote ? quote.totalPrice : 0,
      clientName: bookingForm.clientName,
      clientEmail: bookingForm.clientEmail,
      clientPhone: bookingForm.clientPhone,
      specialInstructions: bookingForm.specialInstructions,
      submittedAt: new Date().toISOString()
    };

    const existing = localStorage.getItem('boua_quotes');
    let quotesList = [];
    if (existing) {
      try {
        quotesList = JSON.parse(existing);
      } catch (e) {}
    }
    quotesList.unshift(bookingData);
    localStorage.setItem('boua_quotes', JSON.stringify(quotesList));
    window.dispatchEvent(new CustomEvent('boua-db-update', { detail: { key: 'boua_quotes' } }));
    
    setBookingResult({ trackingId });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="calculator" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête de section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-orange font-bold text-xs tracking-widest uppercase bg-orange-50 dark:bg-orange-950/40 px-3 py-1.5 rounded-full border border-brand-orange/15 inline-block mb-3">
            {lang === 'fr' ? "Outil d'Estimation Instantané" : "Herramienta de Estimación Instantánea"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-blue tracking-tight mb-4">
            {lang === 'fr' ? "Calculez Votre Devis de Transport en 1 Clic" : "Calcule su Presupuesto de Transporte en 1 Clic"}
          </h2>
          <p className="text-slate-600">
            {lang === 'fr' 
              ? "Ajustez le type de marchandise, le poids, le point de chargement et obtenez immédiatement un prix transparent sans frais cachés."
              : "Ajuste el tipo de mercancía, el peso, el punto de carga y obtenga de inmediato un precio transparente sin cargos ocultos."}
          </p>
        </div>

        {/* Bloc Calculateur principal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Formulaire de saisie (7 cols) */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-100 p-6 sm:p-8 rounded-3xl shadow-sm">
            <h3 className="text-lg font-bold text-brand-blue mb-6 flex items-center gap-2 border-b border-slate-200/60 pb-3">
              <Calculator className="text-brand-orange" size={20} />
              {lang === 'fr' ? "Détails de l'expédition" : "Detalles del envío"}
            </h3>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Lieu de chargement */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
                    {lang === 'fr' ? "Lieu de chargement (Origine)" : "Lugar de carga (Origen)"}
                  </label>
                  <input
                    type="text"
                    name="origin"
                    value={form.origin}
                    onChange={handleInputChange}
                    placeholder={lang === 'fr' ? "Ex: Tolède, Espagne" : "Ej: Toledo, España"}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                    id="calc-origin"
                  />
                </div>

                {/* Lieu de livraison */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
                    {lang === 'fr' ? "Lieu de livraison (Destination)" : "Lugar de entrega (Destino)"}
                  </label>
                  <input
                    type="text"
                    name="destination"
                    value={form.destination}
                    onChange={handleInputChange}
                    placeholder={lang === 'fr' ? "Ex: Paris, France" : "Ej: París, Francia"}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
                    id="calc-destination"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Type de fret */}
                <div className="sm:col-span-1">
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
                    {lang === 'fr' ? "Type de marchandise" : "Tipo de mercancía"}
                  </label>
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleInputChange}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-orange"
                    id="calc-type"
                  >
                    <option value="box">{lang === 'fr' ? "Carton / Colis individuel" : "Caja / Paquete individual"}</option>
                    <option value="palette">{lang === 'fr' ? "Palette standard" : "Palé estándar"}</option>
                    <option value="express">{lang === 'fr' ? "Fret express dédié" : "Carga express dedicada"}</option>
                    <option value="full_truck">{lang === 'fr' ? "Camion complet (FTL)" : "Camión completo (FTL)"}</option>
                  </select>
                </div>

                {/* Poids */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
                    {lang === 'fr' ? "Poids total (kg)" : "Peso total (kg)"}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="weight"
                      min="1"
                      value={form.weight || ''}
                      onChange={handleInputChange}
                      placeholder="Ex: 500"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-orange pr-10"
                      id="calc-weight"
                    />
                    <span className="absolute right-3 top-3.5 text-xs text-slate-400 font-bold">KG</span>
                  </div>
                </div>

                {/* Volume */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
                    {lang === 'fr' ? "Volume estimé (m³)" : "Volumen estimado (m³)"}
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="volume"
                      min="0.1"
                      step="0.1"
                      value={form.volume || ''}
                      onChange={handleInputChange}
                      placeholder="Ex: 2.4"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-orange pr-10"
                      id="calc-volume"
                    />
                    <span className="absolute right-3 top-3.5 text-xs text-slate-400 font-bold">M³</span>
                  </div>
                </div>
              </div>

              {/* Options supplémentaires */}
              <div className="pt-4 border-t border-slate-200/60">
                <span className="block text-xs font-bold uppercase text-slate-500 mb-4">
                  Options de sécurité & rapidité
                </span>
                
                <div className="space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer select-none group" id="calc-option-express-lbl">
                    <input
                      type="checkbox"
                      name="expressOption"
                      checked={form.expressOption}
                      onChange={handleInputChange}
                      className="mt-1 rounded border-slate-300 text-brand-orange focus:ring-brand-orange h-4 w-4"
                    />
                    <div>
                      <span className="text-sm font-bold text-brand-blue group-hover:text-brand-orange transition-colors">
                        Livraison Prioritaire Express (+30% sur le tarif)
                      </span>
                      <p className="text-xs text-slate-400">
                        Votre fret est traité en priorité absolue avec un transit accéléré par deux conducteurs alternés.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer select-none group" id="calc-option-insurance-lbl">
                    <input
                      type="checkbox"
                      name="insuranceOption"
                      checked={form.insuranceOption}
                      onChange={handleInputChange}
                      className="mt-1 rounded border-slate-300 text-brand-orange focus:ring-brand-orange h-4 w-4"
                    />
                    <div>
                      <span className="text-sm font-bold text-brand-blue group-hover:text-brand-orange transition-colors">
                        Assurance Marchandise Ad Valorem complète
                      </span>
                      <p className="text-xs text-slate-400">
                        Couverture à 100% de la valeur déclarée de votre marchandise contre le vol, la perte ou les avaries durant tout le trajet.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer select-none group" id="calc-option-eco-lbl">
                    <input
                      type="checkbox"
                      name="ecoOption"
                      checked={form.ecoOption || false}
                      onChange={handleInputChange}
                      className="mt-1 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600 h-4 w-4"
                    />
                    <div>
                      <span className="text-sm font-bold text-brand-blue group-hover:text-emerald-600 transition-colors flex items-center gap-1.5">
                        <Leaf size={14} className="text-emerald-500 fill-current" />
                        {lang === 'fr' ? "Compensation Carbone (Option Eco +5.00€)" : "Compensación de Carbono (Opción Eco +5.00€)"}
                      </span>
                      <p className="text-xs text-slate-400">
                        {lang === 'fr' 
                          ? "Financez la plantation d'arbres en Castille-La Manche pour compenser à 100% l'impact de cet envoi."
                          : "Financie la plantación de árboles en Castilla-La Mancha para compensar al 100% el impacto de este envío."}
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </form>
          </div>

          {/* Facture / Résultats (5 cols) */}
          <div className="lg:col-span-5 bg-brand-blue text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden self-stretch flex flex-col justify-between">
            {/* Décoration de fond */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-orange/10 rounded-full blur-2xl pointer-events-none" />
            
            {quote && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-mono text-brand-orange tracking-widest uppercase">
                    {lang === 'fr' ? "RÉCAPITULATIF DEVIS" : "RESUMEN DE PRESUPUESTO"}
                  </span>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-4xl sm:text-5xl font-display font-black tracking-tight text-white">
                      {quote.totalPrice.toLocaleString(lang === 'fr' ? 'fr-FR' : 'es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="text-lg font-bold text-brand-orange">€ TTC</span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    {lang === 'fr' ? "Délai estimé :" : "Plazo estimado :"} <span className="text-white font-bold">
                      {quote.estimatedDays} {quote.estimatedDays > 1 ? (lang === 'fr' ? 'jours' : 'días') : (lang === 'fr' ? 'jour' : 'día')} {lang === 'fr' ? 'de route' : 'de ruta'}
                    </span>
                  </p>
                </div>

                {/* Grille détaillée des lignes budgétaires */}
                <div className="space-y-3 pt-6 border-t border-white/10 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-300">{lang === 'fr' ? "Prise en charge de base :" : "Carga básica inicial :"}</span>
                    <span className="font-mono font-medium">{quote.basePrice.toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">{lang === 'fr' ? "Acheminement routier :" : "Transporte por carretera :"}</span>
                    <span className="font-mono font-medium">{quote.distanceCharge.toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">{lang === 'fr' ? "Frais liés au poids :" : "Tarifa por peso :"}</span>
                    <span className="font-mono font-medium">{quote.weightCharge.toFixed(2)} €</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">{lang === 'fr' ? "Volume encombrement :" : "Volumen / Dimensiones :"}</span>
                    <span className="font-mono font-medium">{quote.volumeCharge.toFixed(2)} €</span>
                  </div>
                  {quote.expressSurcharge > 0 && (
                    <div className="flex justify-between text-brand-orange font-bold">
                      <span>{lang === 'fr' ? "Supplément Express :" : "Suplemento Express :"}</span>
                      <span className="font-mono">+{quote.expressSurcharge.toFixed(2)} €</span>
                    </div>
                  )}
                  {quote.insuranceSurcharge > 0 && (
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>{lang === 'fr' ? "Assurance complète :" : "Seguro todo riesgo :"}</span>
                      <span className="font-mono">+{quote.insuranceSurcharge.toFixed(2)} €</span>
                    </div>
                  )}
                  {quote.ecoSurcharge !== undefined && quote.ecoSurcharge > 0 && (
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>{lang === 'fr' ? "Compensation Éco (Arbres) :" : "Compensación Éco (Árboles) :"}</span>
                      <span className="font-mono">+{quote.ecoSurcharge.toFixed(2)} €</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-3 border-t border-white/5 text-xs text-slate-400">
                    <span>{lang === 'fr' ? "TVA (IVA 21%) incluse :" : "IVA (21%) incluido :"}</span>
                    <span className="font-mono">{quote.vatAmount.toFixed(2)} €</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-white/5 p-3 rounded-xl border border-white/10 text-xs text-slate-300">
                  <Info size={16} className="text-brand-orange shrink-0" />
                  <span>
                    {lang === 'fr' 
                      ? "Prix indicatif calculé en temps réel basé sur nos grilles de transport Espagne - France."
                      : "Precio indicativo calculado en tiempo real basado en nuestras tarifas España - Francia."}
                  </span>
                </div>

                {quote.co2Emissions !== undefined && (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-start gap-3 text-xs">
                    <Leaf size={18} className="text-emerald-400 fill-current shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-bold text-emerald-400">
                        {lang === 'fr' ? "Émissions de CO₂ Estimées :" : "Emisiones de CO₂ Estimadas :"} {quote.co2Emissions} kg CO₂
                      </span>
                      <p className="text-slate-300 mt-0.5 leading-relaxed">
                        {lang === 'fr' 
                          ? "BOUA Trans utilise des Scania Euro 6 : cet envoi économise environ 15% de CO₂ par rapport aux normes standard."
                          : "BOUA Trans utiliza Scania Euro 6: este envío ahorra aprox. un 15% de CO₂ frente a los estándares habituales."}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="pt-6">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="w-full bg-brand-orange hover:bg-brand-orange-light text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                id="calc-confirm-btn"
              >
                <span>{lang === 'fr' ? "Confirmer & Réserver le Transport" : "Confirmar y Reservar el Transporte"}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Modal d'inscription de réservation */}
        {isBookingOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-slate-100 dark:border-slate-800">
              
              {!bookingResult ? (
                <>
                  {/* Bouton de fermeture */}
                  <button
                    onClick={() => setIsBookingOpen(false)}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
                  >
                    ✕
                  </button>

                  <div className="mb-6">
                    <span className="text-brand-orange font-bold text-xs uppercase tracking-widest font-mono">
                      {lang === 'fr' ? "Validation de commande" : "Validación de pedido"}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-brand-blue dark:text-white font-display mt-1">
                      {lang === 'fr' ? "Finaliser Votre Demande" : "Finalizar su Solicitud"}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                      {lang === 'fr' ? "Réservation de transport de" : "Reserva de transporte de"} <span className="font-bold text-slate-700 dark:text-slate-300">{form.origin}</span> {lang === 'fr' ? "vers" : "hacia"} <span className="font-bold text-slate-700 dark:text-slate-300">{form.destination}</span>.
                    </p>
                  </div>

                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                        Nom complet du client / Nom d'entreprise
                      </label>
                      <input
                        type="text"
                        required
                        value={bookingForm.clientName}
                        onChange={e => setBookingForm(prev => ({ ...prev, clientName: e.target.value }))}
                        placeholder="Ex: Entreprise Diakité S.A."
                        className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-orange"
                        id="booking-name"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                          Adresse Email
                        </label>
                        <input
                          type="email"
                          required
                          value={bookingForm.clientEmail}
                          onChange={e => setBookingForm(prev => ({ ...prev, clientEmail: e.target.value }))}
                          placeholder="client@mail.com"
                          className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-orange"
                          id="booking-email"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                          Numéro de Téléphone
                        </label>
                        <input
                          type="tel"
                          required
                          value={bookingForm.clientPhone}
                          onChange={e => setBookingForm(prev => ({ ...prev, clientPhone: e.target.value }))}
                          placeholder="+33 6 12 34 56 78"
                          className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-orange"
                          id="booking-phone"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                        Instructions de manutention spéciales (Optionnel)
                      </label>
                      <textarea
                        value={bookingForm.specialInstructions}
                        onChange={e => setBookingForm(prev => ({ ...prev, specialInstructions: e.target.value }))}
                        placeholder="Ex: Fragile, palettes empilables, livraison uniquement le matin..."
                        className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-orange h-20 resize-none"
                        id="booking-instructions"
                      />
                    </div>

                    {quote && (
                      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex justify-between items-center text-sm">
                        <div>
                          <span className="text-xs text-slate-400">Total estimé</span>
                          <span className="block font-bold text-brand-blue">{quote.totalPrice.toFixed(2)} € TTC</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs text-slate-400">Temps estimé</span>
                          <span className="block font-bold text-brand-orange">{quote.estimatedDays} jours de route</span>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-brand-orange hover:bg-brand-orange-light text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                      id="booking-submit-btn"
                    >
                      <Send size={16} />
                      <span>Transmettre la Demande de Fret</span>
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check size={32} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-brand-blue dark:text-white font-display mb-2">
                    {lang === 'fr' ? "Félicitations, Votre Commande est Enregistrée !" : "¡Felicidades, su pedido ha sido registrado!"}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto mb-6">
                    {lang === 'fr' 
                      ? "Notre équipe d'exploitation de Yuncos (Espagne) a bien reçu votre demande de transport. Voici votre numéro de suivi exclusif :"
                      : "Nuestro equipo de operaciones en Yuncos (España) ha recibido correctamente su solicitud de transporte. Aquí está su número de seguimiento exclusivo:"}
                  </p>

                  {/* Bloc de code de suivi copiable */}
                  <div className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 max-w-sm mx-auto flex items-center justify-between mb-8">
                    <span className="font-mono font-black text-brand-blue dark:text-white tracking-wider text-lg">
                      {bookingResult.trackingId}
                    </span>
                    <button
                      onClick={() => copyToClipboard(bookingResult.trackingId)}
                      className="text-brand-blue hover:text-brand-orange dark:text-slate-200 transition-colors flex items-center gap-1.5 text-xs font-bold bg-white dark:bg-slate-900 px-3 py-1.5 rounded-lg shadow-sm border border-slate-100 dark:border-slate-800 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check size={14} className="text-emerald-500" />
                          <span className="text-emerald-500">{lang === 'fr' ? "Copié!" : "Copiado!"}</span>
                        </>
                      ) : (
                        <>
                          <ClipboardCopy size={14} />
                          <span>{lang === 'fr' ? "Copier" : "Copiar"}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        setIsBookingOpen(false);
                        setBookingResult(null);
                        setBookingForm({ clientName: '', clientEmail: '', clientPhone: '', specialInstructions: '' });
                        onNavigateToTracking();
                      }}
                      className="w-full bg-brand-blue text-white font-bold py-3 rounded-xl hover:bg-brand-blue-light transition-colors cursor-pointer"
                    >
                      {lang === 'fr' ? "Suivre mon colis maintenant" : "Seguir mi envío ahora"}
                    </button>
                    <button
                      onClick={() => {
                        setIsBookingOpen(false);
                        setBookingResult(null);
                        setBookingForm({ clientName: '', clientEmail: '', clientPhone: '', specialInstructions: '' });
                      }}
                      className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs font-bold block mx-auto py-1 cursor-pointer"
                    >
                      {lang === 'fr' ? "Fermer la fenêtre" : "Cerrar ventana"}
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
