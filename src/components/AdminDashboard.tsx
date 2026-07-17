/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Lock, Unlock, Eye, EyeOff, LayoutDashboard, Plus, Trash2, Edit, Check, X, 
  FileText, Briefcase, Users, Phone, Mail, Calendar, MapPin, Truck, RefreshCw, 
  LogOut, ChevronDown, Award, Shield, Search, ArrowRight, CornerDownRight, Leaf, Star
} from 'lucide-react';
import { TrackingDetails, TrackingStep } from '../types';
import { Language } from '../lib/translations';

interface AdminDashboardProps {
  lang: Language;
}

export default function AdminDashboard({ lang }: AdminDashboardProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem('boua_admin_logged_in') === 'true';
  });
  const [error, setError] = useState('');

  // États de gestion de données
  const [trackings, setTrackings] = useState<Record<string, TrackingDetails>>({});
  const [jobs, setJobs] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [candidatures, setCandidatures] = useState<any[]>([]);
  
  // Onglet actif
  const [activeTab, setActiveTab] = useState<'trackings' | 'jobs' | 'bookings' | 'candidatures'>('trackings');

  // Gérer l'affichage d'édition / création
  const [editingTrackingId, setEditingTrackingId] = useState<string | null>(null);
  const [newTracking, setNewTracking] = useState<Partial<TrackingDetails>>({
    trackingId: '',
    status: 'pending',
    origin: '',
    destination: '',
    estimatedDelivery: '',
    carrier: 'BOUA Trans S.L.',
    driverName: '',
    driverPhone: '',
    vehiclePlate: '',
    weight: 1000,
    steps: []
  });
  
  // Nouveau checkpoint pour le colis d'édition
  const [newStep, setNewStep] = useState<Partial<TrackingStep>>({
    status: '',
    description: '',
    location: '',
    date: '',
    time: '',
    isCompleted: true,
    isActive: false
  });

  // Nouvel offre d'emploi
  const [newJob, setNewJob] = useState({
    title: '',
    location: 'Yuncos (Espagne) / Ligne France',
    type: 'CDI - Plein temps',
    experience: '2 ans minimum',
    description: ''
  });

  // --- INFINITE SCROLL POUR LES CANDIDATURES ---
  const [visibleCandidaturesCount, setVisibleCandidaturesCount] = useState(3);
  const [isInfiniteLoading, setIsInfiniteLoading] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Charger les données initiales et s'abonner aux mises à jour en temps réel
  useEffect(() => {
    if (isLoggedIn) {
      loadAllData();

      const handleStorageChange = () => {
        loadAllData();
      };

      window.addEventListener('storage', handleStorageChange);
      window.addEventListener('boua-db-update' as any, handleStorageChange);
      const interval = setInterval(handleStorageChange, 1000);

      return () => {
        window.removeEventListener('storage', handleStorageChange);
        window.removeEventListener('boua-db-update' as any, handleStorageChange);
        clearInterval(interval);
      };
    }
  }, [isLoggedIn]);

  const loadAllData = () => {
    // 1. Charger les trackings
    const savedTrackings = localStorage.getItem('boua_trackings');
    if (savedTrackings) {
      try { setTrackings(JSON.parse(savedTrackings)); } catch (e) {}
    }

    // 2. Charger les jobs
    const savedJobs = localStorage.getItem('boua_jobs');
    if (savedJobs) {
      try { setJobs(JSON.parse(savedJobs)); } catch (e) {}
    }

    // 3. Charger les réservations / devis
    const savedQuotes = localStorage.getItem('boua_quotes');
    if (savedQuotes) {
      try { setBookings(JSON.parse(savedQuotes)); } catch (e) {}
    }

    // 4. Charger les candidatures
    const savedCandidatures = localStorage.getItem('boua_candidatures');
    if (savedCandidatures) {
      try { setCandidatures(JSON.parse(savedCandidatures)); } catch (e) {}
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'aicha') {
      setIsLoggedIn(true);
      sessionStorage.setItem('boua_admin_logged_in', 'true');
      setError('');
    } else {
      setError(lang === 'fr' ? 'Mot de passe incorrect' : 'Contraseña incorrecta');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('boua_admin_logged_in');
    setPassword('');
  };

  // --- ACTIONS SUR LES COLIS (TRACKING) ---
  const handleSaveTracking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTracking.trackingId) return;

    const tId = newTracking.trackingId.toUpperCase().trim();
    const updatedTrackings = { ...trackings };
    
    // Si c'est une création de nouveau colis, on initialise une première étape par défaut si vide
    const stepsToSave = newTracking.steps && newTracking.steps.length > 0 ? newTracking.steps : [
      {
        id: '1',
        status: lang === 'fr' ? 'Commande confirmée' : 'Pedido confirmado',
        description: lang === 'fr' ? 'Prise en charge de l\'envoi planifiée.' : 'Recogida del envío programada.',
        location: newTracking.origin || '',
        date: new Date().toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'es-ES'),
        time: new Date().toLocaleTimeString(lang === 'fr' ? 'fr-FR' : 'es-ES', {hour: '2-digit', minute:'2-digit'}),
        isCompleted: true,
        isActive: true
      }
    ];

    updatedTrackings[tId] = {
      trackingId: tId,
      status: newTracking.status || 'pending',
      origin: newTracking.origin || '',
      destination: newTracking.destination || '',
      estimatedDelivery: newTracking.estimatedDelivery || '',
      carrier: newTracking.carrier || 'BOUA Trans S.L.',
      driverName: newTracking.driverName || 'Chauffeur BOUA',
      driverPhone: newTracking.driverPhone || '+34 745 006 675',
      vehiclePlate: newTracking.vehiclePlate || '9975-BOU',
      weight: Number(newTracking.weight) || 1000,
      steps: stepsToSave
    };

    localStorage.setItem('boua_trackings', JSON.stringify(updatedTrackings));
    window.dispatchEvent(new CustomEvent('boua-db-update', { detail: { key: 'boua_trackings' } }));
    setTrackings(updatedTrackings);
    
    // Reset form
    setNewTracking({
      trackingId: '',
      status: 'pending',
      origin: '',
      destination: '',
      estimatedDelivery: '',
      carrier: 'BOUA Trans S.L.',
      driverName: '',
      driverPhone: '',
      vehiclePlate: '',
      weight: 1000,
      steps: []
    });
    setEditingTrackingId(null);
    alert(lang === 'fr' ? 'Expédition enregistrée avec succès !' : '¡Envío guardado con éxito!');
  };

  const handleEditTracking = (id: string) => {
    const t = trackings[id];
    setEditingTrackingId(id);
    setNewTracking({ ...t });
  };

  const handleDeleteTracking = (id: string) => {
    if (confirm(lang === 'fr' ? `Supprimer définitivement l'expédition ${id} ?` : `¿Eliminar permanentemente el envío ${id}?`)) {
      const updated = { ...trackings };
      delete updated[id];
      localStorage.setItem('boua_trackings', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('boua-db-update', { detail: { key: 'boua_trackings' } }));
      setTrackings(updated);
    }
  };

  const handleAddStepToEditing = () => {
    if (!newStep.status || !newStep.location) {
      alert(lang === 'fr' ? 'Veuillez saisir le statut et la localisation de l\'étape' : 'Por favor ingrese el estado y la ubicación del paso');
      return;
    }

    const stepId = String((newTracking.steps?.length || 0) + 1);
    const stepToAppend: TrackingStep = {
      id: stepId,
      status: newStep.status,
      description: newStep.description || '',
      location: newStep.location,
      date: newStep.date || new Date().toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'es-ES'),
      time: newStep.time || new Date().toLocaleTimeString(lang === 'fr' ? 'fr-FR' : 'es-ES', {hour: '2-digit', minute:'2-digit'}),
      isCompleted: newStep.isCompleted !== undefined ? newStep.isCompleted : true,
      isActive: newStep.isActive !== undefined ? newStep.isActive : false
    };

    // Mettre à jour l'étape active précédente si nécessaire
    let updatedSteps = [...(newTracking.steps || [])];
    if (stepToAppend.isActive) {
      // Désactiver les autres étapes actives
      updatedSteps = updatedSteps.map(s => ({ ...s, isActive: false }));
    }

    updatedSteps.push(stepToAppend);

    setNewTracking(prev => ({
      ...prev,
      steps: updatedSteps
    }));

    // Reset step form
    setNewStep({
      status: '',
      description: '',
      location: '',
      date: '',
      time: '',
      isCompleted: true,
      isActive: false
    });
  };

  const handleDeleteStepFromEditing = (stepId: string) => {
    const updatedSteps = (newTracking.steps || []).filter(s => s.id !== stepId);
    setNewTracking(prev => ({
      ...prev,
      steps: updatedSteps
    }));
  };

  // --- ACTIONS SUR LES OFFRES D'EMPLOI ---
  const handleSaveJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJob.title || !newJob.description) return;

    const jobToAdd = {
      id: 'JOB-' + Math.floor(100 + Math.random() * 900),
      ...newJob
    };

    const updatedJobs = [jobToAdd, ...jobs];
    localStorage.setItem('boua_jobs', JSON.stringify(updatedJobs));
    window.dispatchEvent(new CustomEvent('boua-db-update', { detail: { key: 'boua_jobs' } }));
    setJobs(updatedJobs);

    setNewJob({
      title: '',
      location: 'Yuncos (Espagne) / Ligne France',
      type: 'CDI - Plein temps',
      experience: '2 ans minimum',
      description: ''
    });

    alert(lang === 'fr' ? 'Offre d\'emploi ajoutée avec succès !' : '¡Oferta de trabajo añadida con éxito!');
  };

  const handleDeleteJob = (id: string) => {
    if (confirm(lang === 'fr' ? 'Supprimer cette offre ?' : '¿Eliminar esta oferta?')) {
      const updated = jobs.filter(j => j.id !== id);
      localStorage.setItem('boua_jobs', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('boua-db-update', { detail: { key: 'boua_jobs' } }));
      setJobs(updated);
    }
  };

  // --- ACTIONS SUR LES RÉSERVATIONS / DEVIS ---
  const handleDeleteBooking = (id: string) => {
    if (confirm(lang === 'fr' ? 'Supprimer cet historique de réservation ?' : '¿Eliminar este historial de reserva?')) {
      const updated = bookings.filter(b => b.id !== id);
      localStorage.setItem('boua_quotes', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('boua-db-update', { detail: { key: 'boua_quotes' } }));
      setBookings(updated);
    }
  };

  // --- ACTIONS SUR LES CANDIDATURES ---
  const handleDeleteCandidature = (id: string) => {
    if (confirm(lang === 'fr' ? 'Supprimer cette candidature ?' : '¿Eliminar esta candidatura?')) {
      const updated = candidatures.filter(c => c.id !== id);
      localStorage.setItem('boua_candidatures', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('boua-db-update', { detail: { key: 'boua_candidatures' } }));
      setCandidatures(updated);
    }
  };

  // --- SCROLL INFINI DÉTECTION ---
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
    
    // Détecte si on est proche du bas (à moins de 30px)
    if (scrollTop + clientHeight >= scrollHeight - 30) {
      if (visibleCandidaturesCount < candidatures.length && !isInfiniteLoading) {
        setIsInfiniteLoading(true);
        // Simuler un effet de chargement moderne pour l'infinite scroll
        setTimeout(() => {
          setVisibleCandidaturesCount(prev => prev + 3);
          setIsInfiniteLoading(false);
        }, 800);
      }
    }
  };

  const loadMoreManually = () => {
    setIsInfiniteLoading(true);
    setTimeout(() => {
      setVisibleCandidaturesCount(prev => prev + 3);
      setIsInfiniteLoading(false);
    }, 600);
  };


  // --- INTERFACE LOGIN ---
  if (!isLoggedIn) {
    return (
      <section id="admin-dashboard" className="py-24 bg-slate-900 text-white min-h-[600px] flex items-center justify-center relative overflow-hidden transition-all">
        {/* Décoration de fond */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-orange/10 blur-3xl -z-10" />
        
        <div className="max-w-md w-full mx-4 bg-slate-950/80 backdrop-blur-md border border-slate-800 p-8 rounded-3xl shadow-2xl relative">
          
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-brand-orange/20 border-2 border-brand-orange rounded-full flex items-center justify-center mx-auto mb-4 text-brand-orange">
              <Lock size={28} className="animate-pulse" />
            </div>
            <h2 className="text-2xl font-display font-black tracking-tight text-white mb-1">
              {lang === 'fr' ? "Espace Administrateur" : "Espacio de Administrador"}
            </h2>
            <p className="text-slate-400 text-xs">
              {lang === 'fr' ? "BOUA Trans S.L. - Saisissez votre mot de passe" : "BOUA Trans S.L. - Introduzca su contraseña"}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-2">
                {lang === 'fr' ? "Mot de passe" : "Contraseña"}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange text-white"
                  id="admin-password-input"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-slate-400 hover:text-white"
                  aria-label="Afficher le mot de passe"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {error && (
                <p className="text-rose-500 text-xs mt-2 font-semibold flex items-center gap-1">
                  <X size={12} /> {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-brand-orange hover:bg-brand-orange-light text-brand-blue font-extrabold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-brand-orange/20 flex items-center justify-center gap-2 cursor-pointer"
              id="admin-login-submit"
            >
              <Unlock size={16} />
              {lang === 'fr' ? "Se connecter" : "Iniciar sesión"}
            </button>
          </form>

          <p className="text-center text-[10px] text-slate-500 mt-6 font-mono">
            BOUA Trans S.L. • Avenida Castilla La Mancha 122, Yuncos Toledo 45210
          </p>
        </div>
      </section>
    );
  }

  // --- INTERFACE TABLEAU DE BORD CONNECTÉ ---
  return (
    <section id="admin-dashboard" className="py-24 bg-slate-950 text-slate-100 min-h-screen transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Barre supérieure Admin */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl mb-8 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-brand-orange flex items-center justify-center bg-white shrink-0">
              <img 
                src="/src/assets/images/logo.jpg" 
                alt="Logo BOUA" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-display font-black tracking-tight text-white">
                  BOUA Trans ADMIN
                </h2>
                <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Mode Éditeur Actif
                </span>
              </div>
              <p className="text-slate-400 text-xs mt-0.5">
                {lang === 'fr' ? "Gérez vos expéditions, vos offres d'emploi, les candidatures et réservations." : "Gestione sus envíos, ofertas de trabajo, solicitudes y reservas."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-stretch md:self-auto justify-between">
            <button 
              onClick={loadAllData}
              className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              title="Rafraîchir les données"
            >
              <RefreshCw size={14} className="animate-spin-slow" />
              {lang === 'fr' ? "Actualiser" : "Refrescar"}
            </button>

            <button
              onClick={handleLogout}
              className="px-4 py-2.5 bg-rose-600/20 hover:bg-rose-600/30 text-rose-400 rounded-xl border border-rose-500/20 transition-all text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              id="admin-logout-btn"
            >
              <LogOut size={14} />
              {lang === 'fr' ? "Déconnexion" : "Cerrar sesión"}
            </button>
          </div>
        </div>

        {/* Grille principale */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Menu Latéral de navigation des onglets */}
          <div className="lg:col-span-3 space-y-2 bg-slate-900 border border-slate-800 p-4 rounded-3xl shadow-md">
            <button
              onClick={() => setActiveTab('trackings')}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-between transition-colors cursor-pointer ${activeTab === 'trackings' ? 'bg-brand-orange text-brand-blue' : 'hover:bg-slate-800 text-slate-300'}`}
            >
              <span className="flex items-center gap-2">
                <Truck size={16} />
                {lang === 'fr' ? "Suivi Expéditions" : "Seguimiento de Envíos"}
              </span>
              <span className="bg-slate-950/40 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                {Object.keys(trackings).length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('jobs')}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-between transition-colors cursor-pointer ${activeTab === 'jobs' ? 'bg-brand-orange text-brand-blue' : 'hover:bg-slate-800 text-slate-300'}`}
            >
              <span className="flex items-center gap-2">
                <Briefcase size={16} />
                {lang === 'fr' ? "Offres d'Emploi" : "Ofertas de Empleo"}
              </span>
              <span className="bg-slate-950/40 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                {jobs.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('bookings')}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-between transition-colors cursor-pointer ${activeTab === 'bookings' ? 'bg-brand-orange text-brand-blue' : 'hover:bg-slate-800 text-slate-300'}`}
            >
              <span className="flex items-center gap-2">
                <FileText size={16} />
                {lang === 'fr' ? "Réservations Clients" : "Reservas de Clientes"}
              </span>
              <span className="bg-slate-950/40 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                {bookings.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('candidatures')}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-between transition-colors cursor-pointer ${activeTab === 'candidatures' ? 'bg-brand-orange text-brand-blue' : 'hover:bg-slate-800 text-slate-300'}`}
            >
              <span className="flex items-center gap-2">
                <Users size={16} />
                {lang === 'fr' ? "Candidatures Reçues" : "Candidaturas Recibidas"}
              </span>
              <span className="bg-slate-950/40 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                {candidatures.length}
              </span>
            </button>
          </div>

          {/* Contenu de l'onglet actif */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* 1. GESTION DES SUIVIS EXPÉDITIONS */}
            {activeTab === 'trackings' && (
              <div className="space-y-6">
                
                {/* Formulaire de création / modification */}
                <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl">
                  <h3 className="text-base font-black text-white mb-6 pb-2 border-b border-slate-800 flex items-center gap-2">
                    <LayoutDashboard className="text-brand-orange" size={18} />
                    {editingTrackingId 
                      ? (lang === 'fr' ? `Modifier l'Expédition ${editingTrackingId}` : `Modificar el Envío ${editingTrackingId}`)
                      : (lang === 'fr' ? "Créer une Nouvelle Expédition" : "Crear un Nuevo Envío")
                    }
                  </h3>

                  <form onSubmit={handleSaveTracking} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Code de Suivi Unique (ex: BOUA-12345)</label>
                        <input
                          type="text"
                          required
                          disabled={!!editingTrackingId}
                          placeholder="BOUA-99999"
                          value={newTracking.trackingId}
                          onChange={(e) => setNewTracking(prev => ({ ...prev, trackingId: e.target.value }))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-orange disabled:opacity-50 text-white font-mono uppercase"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Statut Actuel du Transport</label>
                        <select
                          value={newTracking.status}
                          onChange={(e) => setNewTracking(prev => ({ ...prev, status: e.target.value as any }))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-orange"
                        >
                          <option value="pending">{lang === 'fr' ? "En attente / Planifié" : "Pendiente / Planificado"}</option>
                          <option value="in_transit">{lang === 'fr' ? "En Transit / Sur la Route" : "En Tránsito / En Ruta"}</option>
                          <option value="delivered">{lang === 'fr' ? "Livré à destination" : "Entregado a destino"}</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Poids total estimé (kg)</label>
                        <input
                          type="number"
                          placeholder="1500"
                          value={newTracking.weight || ''}
                          onChange={(e) => setNewTracking(prev => ({ ...prev, weight: Number(e.target.value) }))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-orange text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Point de Départ (Origine)</label>
                        <input
                          type="text"
                          required
                          placeholder="Yuncos Toledo, Espagne"
                          value={newTracking.origin}
                          onChange={(e) => setNewTracking(prev => ({ ...prev, origin: e.target.value }))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-orange text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Destination Finale</label>
                        <input
                          type="text"
                          required
                          placeholder="Lyon, France"
                          value={newTracking.destination}
                          onChange={(e) => setNewTracking(prev => ({ ...prev, destination: e.target.value }))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-orange text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Date de Livraison Estimée</label>
                        <input
                          type="date"
                          required
                          value={newTracking.estimatedDelivery}
                          onChange={(e) => setNewTracking(prev => ({ ...prev, estimatedDelivery: e.target.value }))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-orange text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Nom du Conducteur Assigné</label>
                        <input
                          type="text"
                          placeholder="Abdoulaye Boua"
                          value={newTracking.driverName}
                          onChange={(e) => setNewTracking(prev => ({ ...prev, driverName: e.target.value }))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-orange text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Téléphone Conducteur</label>
                        <input
                          type="text"
                          placeholder="+34 745 006 675"
                          value={newTracking.driverPhone}
                          onChange={(e) => setNewTracking(prev => ({ ...prev, driverPhone: e.target.value }))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-orange text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Plaque & Modèle du Véhicule</label>
                        <input
                          type="text"
                          placeholder="9975-BOU (Scania S500 Orange)"
                          value={newTracking.vehiclePlate}
                          onChange={(e) => setNewTracking(prev => ({ ...prev, vehiclePlate: e.target.value }))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-orange text-white"
                        />
                      </div>
                    </div>

                    {/* Section Étapes du colis */}
                    {editingTrackingId && (
                      <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800 mt-6 space-y-4">
                        <h4 className="text-xs font-extrabold uppercase text-brand-orange tracking-wider flex items-center gap-1">
                          <Check size={14} />
                          {lang === 'fr' ? "Points de passage et historique d'étapes :" : "Puntos de control e historial de pasos :"}
                        </h4>

                        {/* Liste des étapes actuelles d'édition */}
                        <div className="space-y-2">
                          {(newTracking.steps || []).map((step) => (
                            <div key={step.id} className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex items-center justify-between text-xs gap-4">
                              <div className="flex gap-2.5 items-start">
                                <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${step.isActive ? 'bg-brand-orange animate-pulse' : step.isCompleted ? 'bg-emerald-500' : 'bg-slate-600'}`} />
                                <div>
                                  <span className="font-extrabold text-white block">{step.status} • <span className="text-slate-400 font-normal">{step.location}</span></span>
                                  {step.description && <p className="text-slate-500 text-[11px] mt-0.5">{step.description}</p>}
                                  <span className="text-[10px] text-slate-500 mt-1 block font-mono">{step.date} - {step.time}</span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleDeleteStepFromEditing(step.id)}
                                className="p-1 hover:bg-rose-500/10 text-rose-400 hover:text-rose-500 rounded transition-colors"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ))}
                          {(newTracking.steps || []).length === 0 && (
                            <p className="text-[11px] text-slate-500 italic py-2">{lang === 'fr' ? "Aucun point de passage défini." : "No hay puntos de paso definidos."}</p>
                          )}
                        </div>

                        {/* Formulaire d'ajout d'étape */}
                        <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          <div className="sm:col-span-1">
                            <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Nom de l'étape (ex: Arrivé en Douane)</label>
                            <input
                              type="text"
                              placeholder="ex: Colis trié à Bordeaux"
                              value={newStep.status}
                              onChange={(e) => setNewStep(prev => ({ ...prev, status: e.target.value }))}
                              className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Localisation (ex: Bordeaux, France)</label>
                            <input
                              type="text"
                              placeholder="ex: Bordeaux, FR"
                              value={newStep.location}
                              onChange={(e) => setNewStep(prev => ({ ...prev, location: e.target.value }))}
                              className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Description (Optionnel)</label>
                            <input
                              type="text"
                              placeholder="ex: Inspection réglementaire terminée"
                              value={newStep.description}
                              onChange={(e) => setNewStep(prev => ({ ...prev, description: e.target.value }))}
                              className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Date (ex: 17 Juil 2026)</label>
                            <input
                              type="text"
                              placeholder="ex: 17 Juil 2026"
                              value={newStep.date}
                              onChange={(e) => setNewStep(prev => ({ ...prev, date: e.target.value }))}
                              className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Heure (ex: 14:30)</label>
                            <input
                              type="text"
                              placeholder="ex: 14:30"
                              value={newStep.time}
                              onChange={(e) => setNewStep(prev => ({ ...prev, time: e.target.value }))}
                              className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-white font-mono"
                            />
                          </div>
                          <div className="flex gap-4 items-center pt-3">
                            <label className="flex items-center gap-1.5 text-[10px] text-slate-300 font-semibold select-none cursor-pointer">
                              <input
                                type="checkbox"
                                checked={newStep.isActive}
                                onChange={(e) => setNewStep(prev => ({ ...prev, isActive: e.target.checked, isCompleted: true }))}
                                className="rounded text-brand-orange focus:ring-brand-orange bg-slate-950"
                              />
                              Étape Active
                            </label>
                            <button
                              type="button"
                              onClick={handleAddStepToEditing}
                              className="ml-auto bg-brand-orange hover:bg-brand-orange-light text-brand-blue font-extrabold px-3 py-1.5 rounded text-[10px] uppercase flex items-center gap-1 cursor-pointer"
                            >
                              <Plus size={10} />
                              Ajouter Étape
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Actions de validation */}
                    <div className="flex justify-end gap-3 pt-3">
                      {editingTrackingId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingTrackingId(null);
                            setNewTracking({
                              trackingId: '',
                              status: 'pending',
                              origin: '',
                              destination: '',
                              estimatedDelivery: '',
                              carrier: 'BOUA Trans S.L.',
                              driverName: '',
                              driverPhone: '',
                              vehiclePlate: '',
                              weight: 1000,
                              steps: []
                            });
                          }}
                          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                        >
                          Annuler
                        </button>
                      )}
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold rounded-xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                        id="admin-save-tracking-btn"
                      >
                        <Check size={14} />
                        {editingTrackingId 
                          ? (lang === 'fr' ? "Sauvegarder les modifications" : "Guardar cambios")
                          : (lang === 'fr' ? "Créer l'expédition" : "Crear envío")
                        }
                      </button>
                    </div>
                  </form>
                </div>

                {/* Liste des colis existants */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
                  <h3 className="text-sm font-extrabold text-white mb-4 flex items-center justify-between">
                    <span>{lang === 'fr' ? "Expéditions enregistrées dans le système" : "Envíos registrados en el sistema"}</span>
                    <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded font-mono font-bold">{Object.keys(trackings).length} Colis</span>
                  </h3>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 font-bold">
                          <th className="py-3 px-2">Suivi ID</th>
                          <th className="py-3 px-2">Itinéraire (Origine ➜ Dest)</th>
                          <th className="py-3 px-2">Livraison estimée</th>
                          <th className="py-3 px-2">Statut</th>
                          <th className="py-3 px-2">Conducteur / Matériel</th>
                          <th className="py-3 px-2 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.keys(trackings).map((id) => {
                          const item = trackings[id];
                          return (
                            <tr key={id} className="border-b border-slate-800/60 hover:bg-slate-800/30 transition-colors">
                              <td className="py-3.5 px-2 font-mono font-extrabold text-brand-orange">{id}</td>
                              <td className="py-3.5 px-2">
                                <span className="font-semibold text-white block">{item.origin}</span>
                                <span className="text-slate-400 block text-[11px]">➜ {item.destination}</span>
                              </td>
                              <td className="py-3.5 px-2 font-mono">{item.estimatedDelivery}</td>
                              <td className="py-3.5 px-2">
                                <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                                  item.status === 'delivered' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                                  item.status === 'in_transit' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                                  'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                }`}>
                                  {item.status === 'delivered' ? (lang === 'fr' ? 'Livré' : 'Entregado') : 
                                   item.status === 'in_transit' ? (lang === 'fr' ? 'En Route' : 'En Ruta') : 
                                   (lang === 'fr' ? 'Planifié' : 'Planificado')}
                                </span>
                              </td>
                              <td className="py-3.5 px-2">
                                <span className="block font-medium text-slate-200">{item.driverName}</span>
                                <span className="text-slate-500 block text-[10px] font-mono">{item.vehiclePlate}</span>
                              </td>
                              <td className="py-3.5 px-2 text-right space-x-1">
                                <button
                                  onClick={() => handleEditTracking(id)}
                                  className="p-1.5 bg-slate-800 hover:bg-slate-700 text-blue-400 hover:text-blue-300 rounded transition-colors inline-flex items-center"
                                  title="Modifier le colis & étapes"
                                >
                                  <Edit size={13} />
                                </button>
                                <button
                                  onClick={() => handleDeleteTracking(id)}
                                  className="p-1.5 bg-slate-800 hover:bg-rose-950 text-rose-400 hover:text-rose-300 rounded transition-colors inline-flex items-center"
                                  title="Supprimer le colis"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                        {Object.keys(trackings).length === 0 && (
                          <tr>
                            <td colSpan={6} className="text-center py-12 text-slate-500 italic">
                              {lang === 'fr' ? "Aucun colis logistique répertorié dans votre session." : "No hay paquetes logísticos registrados en su sesión."}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* 2. GESTION DES OFFRES D'EMPLOI (JOBS) */}
            {activeTab === 'jobs' && (
              <div className="space-y-6">
                
                {/* Formulaire d'ajout d'offre */}
                <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl">
                  <h3 className="text-base font-black text-white mb-6 pb-2 border-b border-slate-800 flex items-center gap-2">
                    <Plus className="text-brand-orange" size={18} />
                    {lang === 'fr' ? "Créer une Offre de Recrutement" : "Crear una Oferta de Contratación"}
                  </h3>

                  <form onSubmit={handleSaveJob} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Intitulé du Poste (ex: Conducteur SPL)</label>
                        <input
                          type="text"
                          required
                          placeholder="ex: Chauffeur Grand Routier Ligne France (H/F)"
                          value={newJob.title}
                          onChange={(e) => setNewJob(prev => ({ ...prev, title: e.target.value }))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-orange text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Localisation / Base logistique</label>
                        <input
                          type="text"
                          required
                          value={newJob.location}
                          onChange={(e) => setNewJob(prev => ({ ...prev, location: e.target.value }))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-orange text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Type de contrat (ex: CDI - Plein Temps)</label>
                        <input
                          type="text"
                          required
                          value={newJob.type}
                          onChange={(e) => setNewJob(prev => ({ ...prev, type: e.target.value }))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-orange text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Expérience Requise</label>
                        <input
                          type="text"
                          required
                          value={newJob.experience}
                          onChange={(e) => setNewJob(prev => ({ ...prev, experience: e.target.value }))}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-orange text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Description complète des missions & conditions</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Détails du travail, rémunération, primes..."
                        value={newJob.description}
                        onChange={(e) => setNewJob(prev => ({ ...prev, description: e.target.value }))}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-orange text-white"
                      />
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold rounded-xl transition-all shadow-md flex items-center gap-1 cursor-pointer"
                      >
                        <Check size={14} />
                        {lang === 'fr' ? "Publier l'Offre d'Emploi" : "Publicar Oferta de Empleo"}
                      </button>
                    </div>
                  </form>
                </div>

                {/* Liste des postes actuels */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
                  <h3 className="text-sm font-extrabold text-white mb-4">
                    {lang === 'fr' ? "Offres d'emploi en cours de diffusion" : "Ofertas de empleo activas"}
                  </h3>

                  <div className="space-y-4">
                    {jobs.map((job) => (
                      <div key={job.id} className="bg-slate-950 border border-slate-800 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="bg-brand-orange/10 text-brand-orange font-bold text-[9px] px-2 py-0.5 rounded uppercase">
                              {job.type}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono">ID: {job.id}</span>
                          </div>
                          <h4 className="text-base font-extrabold text-white font-display">{job.title}</h4>
                          <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-slate-400 font-semibold">
                            <div>📍 Base : <span className="text-slate-200">{job.location}</span></div>
                            <div>💼 Expérience : <span className="text-slate-200">{job.experience}</span></div>
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed pt-1">{job.description}</p>
                        </div>

                        <button
                          onClick={() => handleDeleteJob(job.id)}
                          className="sm:self-center px-3 py-2 bg-rose-950/40 hover:bg-rose-950 text-rose-400 hover:text-rose-300 rounded-xl border border-rose-500/10 text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                        >
                          <Trash2 size={13} />
                          Supprimer
                        </button>
                      </div>
                    ))}
                    {jobs.length === 0 && (
                      <p className="text-center py-10 text-slate-500 italic text-xs">
                        {lang === 'fr' ? "Aucun poste personnalisé n'est enregistré." : "No hay ofertas de empleo personalizadas registradas."}
                      </p>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* 3. GESTION DES RÉSERVATIONS DE DEVIS CLIENTS */}
            {activeTab === 'bookings' && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                    <FileText className="text-brand-orange" size={16} />
                    {lang === 'fr' ? "Réservations & Demandes de Fret Clients" : "Reservas y Solicitudes de Carga de Clientes"}
                  </h3>
                  <span className="text-[10px] bg-slate-950/40 text-slate-400 font-bold px-2 py-0.5 rounded font-mono">
                    {bookings.length} Demandes
                  </span>
                </div>

                <div className="space-y-4">
                  {bookings.map((b) => (
                    <div key={b.id} className="bg-slate-950 border border-slate-800 p-5 rounded-2xl relative group hover:border-slate-700 transition-colors">
                      <div className="absolute top-4 right-4 text-right">
                        <span className="block text-sm font-black text-emerald-400 font-mono">
                          {b.price.toFixed(2)} €
                        </span>
                        <span className="text-[9px] text-slate-500 font-mono">TTC Estimé</span>
                      </div>

                      <div className="space-y-3 max-w-2xl">
                        <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400">
                          <span className="bg-brand-orange/15 text-brand-orange px-1.5 py-0.5 rounded uppercase font-bold font-mono">SUIVI: {b.id}</span>
                          <span>•</span>
                          <span>{new Date(b.submittedAt).toLocaleString()}</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          <div>
                            <span className="text-slate-500 block uppercase text-[9px] font-bold">Donneur d'ordre (Client)</span>
                            <span className="font-bold text-white">{b.clientName}</span>
                            <div className="text-[11px] text-slate-400 space-y-0.5 mt-0.5">
                              <span className="block">✉ {b.clientEmail}</span>
                              <span className="block">📞 {b.clientPhone}</span>
                            </div>
                          </div>
                          <div>
                            <span className="text-slate-500 block uppercase text-[9px] font-bold">Route Logistique</span>
                            <span className="text-white font-bold block">{b.origin}</span>
                            <span className="text-slate-400 block text-[11px]">➜ {b.destination}</span>
                            <span className="text-[10px] text-slate-500 mt-0.5 block font-mono">Fret : {b.type} ({b.weight} kg)</span>
                          </div>
                        </div>

                        {b.specialInstructions && (
                          <div className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/40 text-[11px] text-slate-300">
                            <span className="font-extrabold text-brand-orange block uppercase text-[8px] mb-0.5">Instructions de Route :</span>
                            "{b.specialInstructions}"
                          </div>
                        )}
                      </div>

                      <div className="flex justify-end gap-2 mt-4 border-t border-slate-800/60 pt-3">
                        <button
                          onClick={() => {
                            // Créer automatiquement l'expédition active à partir du devis
                            if (trackings[b.id]) {
                              alert(lang === 'fr' ? 'Un suivi actif existe déjà avec ce code.' : 'Ya existe un seguimiento activo con este código.');
                              return;
                            }
                            const updatedTrackings = { ...trackings };
                            const today = new Date();
                            const estDate = new Date();
                            estDate.setDate(today.getDate() + 3);

                            updatedTrackings[b.id] = {
                              trackingId: b.id,
                              status: 'pending',
                              origin: b.origin,
                              destination: b.destination,
                              estimatedDelivery: estDate.toISOString().split('T')[0],
                              carrier: 'BOUA Trans S.L.',
                              driverName: 'Abdoulaye Boua',
                              driverPhone: '+34 745 006 675',
                              vehiclePlate: '9975-BOU',
                              weight: b.weight,
                              steps: [
                                {
                                  id: '1',
                                  status: 'Commande reçue',
                                  description: 'La réservation B2B a été transformée en expédition routière par l\'administrateur.',
                                  location: b.origin,
                                  date: today.toLocaleDateString('fr-FR'),
                                  time: today.toLocaleTimeString('fr-FR', {hour: '2-digit', minute:'2-digit'}),
                                  isCompleted: true,
                                  isActive: true
                                }
                              ]
                            };
                            localStorage.setItem('boua_trackings', JSON.stringify(updatedTrackings));
                            setTrackings(updatedTrackings);
                            alert(lang === 'fr' ? 'Expédition de suivi routier activée pour ce client !' : '¡Envío de seguimiento de ruta activado para este cliente!');
                          }}
                          className="px-3 py-1.5 bg-brand-orange hover:bg-brand-orange-light text-brand-blue font-black rounded-lg text-[10px] transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <Truck size={12} />
                          Activer Suivi Colis
                        </button>
                        
                        <button
                          onClick={() => handleDeleteBooking(b.id)}
                          className="px-3 py-1.5 bg-rose-950/30 hover:bg-rose-950 text-rose-400 hover:text-rose-300 rounded-lg text-[10px] font-bold transition-all cursor-pointer"
                        >
                          Supprimer Log
                        </button>
                      </div>
                    </div>
                  ))}
                  {bookings.length === 0 && (
                    <p className="text-center py-10 text-slate-500 italic text-xs">
                      {lang === 'fr' ? "Aucune réservation client enregistrée pour l'instant." : "No hay reservas de clientes registradas de momento."}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* 4. GESTION DES CANDIDATURES (AVEC SCROLL INFINI !) */}
            {activeTab === 'candidatures' && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                      <Users className="text-brand-orange" size={16} />
                      {lang === 'fr' ? "Candidatures Chauffeurs & Logistique" : "Candidaturas Chóferes y Logística"}
                    </h3>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {lang === 'fr' ? "Utilise le scroll infini intelligent : descendez pour charger plus de CV." : "Utiliza scroll infinito inteligente: baje para cargar más CVs."}
                    </p>
                  </div>
                  <span className="text-[10px] bg-slate-950/40 text-slate-400 font-bold px-2 py-0.5 rounded font-mono">
                    Total: {candidatures.length} CVs
                  </span>
                </div>

                {/* Conteneur avec scroll pour déclencher le Scroll Infini */}
                <div 
                  ref={scrollContainerRef}
                  onScroll={handleScroll}
                  className="max-h-[500px] overflow-y-auto space-y-4 pr-1 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent"
                  id="admin-candidatures-scroll-container"
                >
                  {candidatures.slice(0, visibleCandidaturesCount).map((c) => (
                    <div key={c.id} className="bg-slate-950 border border-slate-800/80 p-5 rounded-2xl relative hover:border-slate-700 transition-all">
                      <button
                        onClick={() => handleDeleteCandidature(c.id)}
                        className="absolute top-4 right-4 p-1.5 hover:bg-rose-950 hover:text-rose-400 text-slate-500 rounded-lg transition-colors"
                        title="Supprimer la candidature"
                      >
                        <Trash2 size={13} />
                      </button>

                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="bg-brand-orange text-brand-blue font-extrabold text-[9px] px-2 py-0.5 rounded uppercase font-mono">
                            {c.id}
                          </span>
                          <span className="text-xs font-bold text-white font-display">
                            {c.name}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">
                            {new Date(c.submittedAt).toLocaleDateString()}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          <div className="space-y-1">
                            <span className="text-slate-500 block uppercase text-[8px] font-bold">Poste Sélectionné :</span>
                            <span className="font-bold text-slate-200">{c.job}</span>
                            <span className="text-slate-400 block text-[11px]">Expérience PL : <span className="text-brand-orange font-bold">{c.experienceYears} ans</span></span>
                          </div>
                          <div className="space-y-1">
                            <span className="text-slate-500 block uppercase text-[8px] font-bold">Coordonnées du Chauffeur :</span>
                            <div className="text-slate-300 space-y-0.5">
                              <span className="block">📞 {c.phone}</span>
                              <span className="block">✉ {c.email}</span>
                            </div>
                          </div>
                        </div>

                        {c.message && (
                          <div className="bg-slate-900/50 p-2.5 rounded-lg border border-slate-800/40 text-[11px] text-slate-300">
                            <span className="font-extrabold text-brand-orange block uppercase text-[8px] mb-0.5">Message / Motivation :</span>
                            "{c.message}"
                          </div>
                        )}

                        <div className="flex items-center gap-2 text-xs bg-emerald-500/5 border border-emerald-500/10 p-2.5 rounded-xl">
                          <FileText size={14} className="text-emerald-400 shrink-0" />
                          <div className="min-w-0 flex-1 flex justify-between items-center gap-4">
                            <span className="font-bold text-emerald-400 truncate text-[11px]">{c.cvName || 'CV_Abdoulaye_Boua.pdf'}</span>
                            <span className="text-[10px] text-slate-500 font-mono italic shrink-0">CV Virtuel sécurisé</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {candidatures.length === 0 && (
                    <p className="text-center py-10 text-slate-500 italic text-xs">
                      {lang === 'fr' ? "Aucun candidat n'a encore postulé." : "Ningún candidato ha postulado todavía."}
                    </p>
                  )}

                  {/* Indicateur de chargement pour l'infinite scroll */}
                  {isInfiniteLoading && (
                    <div className="py-4 text-center flex items-center justify-center gap-2 text-brand-orange font-bold text-xs animate-pulse">
                      <span className="animate-spin h-4 w-4 border-2 border-brand-orange border-t-transparent rounded-full" />
                      {lang === 'fr' ? "Chargement des CVs suivants..." : "Cargando siguientes CVs..."}
                    </div>
                  )}

                  {/* Bouton de fallback si le scroll automatique n'est pas déclenché */}
                  {visibleCandidaturesCount < candidatures.length && !isInfiniteLoading && (
                    <div className="text-center pt-3">
                      <button
                        onClick={loadMoreManually}
                        className="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl transition-all font-bold cursor-pointer"
                      >
                        {lang === 'fr' ? "Charger plus de candidatures" : "Cargar más candidaturas"}
                      </button>
                    </div>
                  )}

                  {visibleCandidaturesCount >= candidatures.length && candidatures.length > 0 && (
                    <p className="text-center text-[10px] text-slate-600 italic py-4">
                      {lang === 'fr' ? "✓ Toutes les candidatures ont été chargées." : "✓ Se han cargado todas las candidaturas."}
                    </p>
                  )}
                </div>

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
