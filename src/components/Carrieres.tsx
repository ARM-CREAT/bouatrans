/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Briefcase, Upload, Send, FileCheck, CheckCircle2, Award, Shield, Truck } from 'lucide-react';
import { Language } from '../lib/translations';

interface JobOffer {
  id: string;
  title: string;
  location: string;
  type: string;
  experience: string;
  description: string;
}

const DEFAULT_JOBS: JobOffer[] = [
  {
    id: 'JOB-01',
    title: 'Conducteur Routier International (H/F)',
    location: 'Yuncos (Espagne) / Ligne France',
    type: 'CDI - Plein temps',
    experience: '2 ans minimum',
    description: 'Liaisons régulières Espagne-France en tautliner ou frigo. Respect strict de la réglementation européenne (RSE), matériel de pointe (Scania/Volvo de moins de 3 ans), primes de qualité de conduite et repas de route.'
  },
  {
    id: 'JOB-02',
    title: 'Chauffeur National / Régional Double Équipage (H/F)',
    location: 'Espagne (Tolède/Madrid) - Frontières',
    type: 'CDI - Double Équipage',
    experience: '1 an minimum',
    description: 'Rotations express à double équipage de chauffeurs pour l\'acheminement rapide de marchandises périssables ou fret sécurisé. Excellentes conditions de travail et retours réguliers au foyer.'
  }
];

export default function Carrieres({ lang = 'fr' }: { lang?: Language }) {
  const [jobOffers, setJobOffers] = useState<JobOffer[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('boua_jobs');
    if (saved) {
      try {
        setJobOffers(JSON.parse(saved));
      } catch (e) {
        setJobOffers(DEFAULT_JOBS);
      }
    } else {
      localStorage.setItem('boua_jobs', JSON.stringify(DEFAULT_JOBS));
      setJobOffers(DEFAULT_JOBS);
    }
  }, []);

  // Écoute les modifications de l'admin en temps réel
  useEffect(() => {
    const handleStorageChange = (e?: any) => {
      if (e && e.detail && e.detail.key !== 'boua_jobs') {
        return;
      }
      const saved = localStorage.getItem('boua_jobs');
      if (saved) {
        try {
          setJobOffers(JSON.parse(saved));
        } catch (err) {}
      }
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('boua-db-update' as any, handleStorageChange);
    // Également vérifier toutes les secondes pour l'onglet local
    const interval = setInterval(handleStorageChange, 1000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('boua-db-update' as any, handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const [jobSelected, setJobSelected] = useState('Conducteur Routier International (H/F)');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [exp, setExp] = useState('2');
  const [message, setMessage] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      alert('Le fichier est trop volumineux (max 5 Mo).');
      return;
    }
    setUploadedFile(file);
  };

  const handleApplyClick = (title: string) => {
    setJobSelected(title);
    const formElement = document.getElementById('career-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadedFile) {
      alert('Veuillez joindre votre CV avant d\'envoyer.');
      return;
    }

    setIsSubmitting(true);
    
    const candidatureData = {
      id: 'CAND-' + Math.floor(100000 + Math.random() * 900000),
      job: jobSelected,
      name,
      email,
      phone,
      experienceYears: parseInt(exp),
      message,
      cvName: uploadedFile.name,
      submittedAt: new Date().toISOString()
    };

    // Simulation de l'enregistrement de candidature (Firestore / Storage)
    setTimeout(() => {
      // Enregistrer dans localStorage pour l'espace admin
      const existing = localStorage.getItem('boua_candidatures');
      let candidaturesList = [];
      if (existing) {
        try {
          candidaturesList = JSON.parse(existing);
        } catch (e) {}
      }
      candidaturesList.unshift(candidatureData);
      localStorage.setItem('boua_candidatures', JSON.stringify(candidaturesList));
      window.dispatchEvent(new CustomEvent('boua-db-update', { detail: { key: 'boua_candidatures' } }));

      console.log('Candidature envoyée avec succès sur Firestore (Simulé) :', candidatureData);
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Réinitialiser les champs
      setName('');
      setEmail('');
      setPhone('');
      setExp('2');
      setMessage('');
      setUploadedFile(null);
    }, 1500);
  };

  return (
    <section id="carrieres" className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête de section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-orange font-bold text-xs tracking-widest uppercase bg-orange-50 dark:bg-orange-950/30 px-3 py-1.5 rounded-full border border-brand-orange/15 inline-block mb-3">
            BOUA trans recrute
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-blue dark:text-white tracking-tight mb-4">
            Rejoignez une équipe de Chauffeurs d'Élite
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Chez BOUA trans, nous considérons nos conducteurs comme les ambassadeurs de notre réussite. Nous offrons des conditions de travail de premier choix, des camions neufs et une culture familiale d'écoute.
          </p>
        </div>

        {/* Valeurs RH */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-brand-orange flex items-center justify-center shrink-0">
              <Truck size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">Matériel Flambant Neuf</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Flotte moderne de camions Volvo et Scania avec cabines grand confort équipées de micro-ondes et réfrigérateurs.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
              <Award size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">Salaire Garanti & Primes</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Grille salariale supérieure, indemnités journalières de repas à l'étranger élevées, et bonus éco-conduite mensuels.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-brand-blue dark:text-blue-400 flex items-center justify-center shrink-0">
              <Shield size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1">Respect de la Réglementation</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Aucune concession sur la sécurité. Nous organisons les plannings pour respecter scrupuleusement vos temps de repos.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Colonne Gauche : Offres d'emploi */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xl font-extrabold text-brand-blue dark:text-white font-display mb-2 flex items-center gap-2">
              <Briefcase size={22} className="text-brand-orange" />
              Nos Postes Disponibles Immédiatement
            </h3>

            {jobOffers.map((job) => (
              <div 
                key={job.id} 
                className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden group hover:border-brand-orange/30 transition-all"
                id={`job-card-${job.id}`}
              >
                <div className="absolute top-4 right-4 bg-orange-50 dark:bg-orange-950/20 text-brand-orange font-bold text-[10px] px-2.5 py-1 rounded-full border border-brand-orange/10">
                  {job.type}
                </div>
                <span className="text-[10px] text-slate-400 font-mono block mb-1">Réf : {job.id}</span>
                <h4 className="text-lg font-extrabold text-slate-800 dark:text-white mb-2 font-display">{job.title}</h4>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3 space-y-1">
                  <div>📍 Base : <span className="text-brand-blue dark:text-slate-300 font-bold">{job.location}</span></div>
                  <div>💼 Expérience exigée : <span className="text-brand-blue dark:text-slate-300 font-bold">{job.experience}</span></div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {job.description}
                </p>
                <button
                  onClick={() => handleApplyClick(job.title)}
                  className="bg-brand-blue dark:bg-slate-700 hover:bg-brand-blue-light dark:hover:bg-slate-600 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer"
                  id={`btn-apply-job-${job.id}`}
                >
                  Postuler à cette offre
                </button>
              </div>
            ))}
          </div>

          {/* Colonne Droite : Formulaire interactif de candidature */}
          <div className="lg:col-span-6" id="career-form-section">
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700 shadow-xl">
              <h3 className="text-xl font-extrabold text-brand-blue dark:text-white font-display mb-1 flex items-center gap-2">
                <Send size={20} className="text-brand-orange" />
                Candidature Simplifiée en Ligne
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Remplissez les informations ci-dessous et téléversez votre CV. Notre service recrutement basé à Yuncos vous recontactera sous 48h.
              </p>

              {isSubmitted ? (
                <div className="text-center py-10 space-y-4 animate-fade-in">
                  <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={36} />
                  </div>
                  <h4 className="text-lg font-black text-slate-800 dark:text-white">Candidature Envoyée !</h4>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                    Merci pour votre intérêt envers BOUA trans ! Votre CV a bien été enregistré dans nos bases de recrutement. Nos exploitants vont analyser votre parcours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs font-bold text-brand-orange hover:underline"
                  >
                    Postuler à un autre poste
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Poste visé</label>
                    <select
                      value={jobSelected}
                      onChange={(e) => setJobSelected(e.target.value)}
                      className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm bg-transparent dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                      id="career-job-select"
                    >
                      <option value="Conducteur Routier International (H/F)">Conducteur Routier International (H/F)</option>
                      <option value="Chauffeur National / Régional Double Équipage (H/F)">Chauffeur National / Régional Double Équipage (H/F)</option>
                      <option value="Exploitant Logistique Bilingue (ES/FR)">Exploitant Logistique Bilingue (ES/FR)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Nom complet</label>
                      <input
                        type="text"
                        required
                        placeholder="ex: Jean Dupont"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                        id="career-name-input"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Téléphone</label>
                      <input
                        type="tel"
                        required
                        placeholder="ex: +33 6 12 34 56 78"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                        id="career-phone-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Email</label>
                      <input
                        type="email"
                        required
                        placeholder="ex: jean.dupont@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                        id="career-email-input"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Années d'expérience PL</label>
                      <select
                        value={exp}
                        onChange={(e) => setExp(e.target.value)}
                        className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm bg-transparent dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                        id="career-exp-select"
                      >
                        <option value="0">Moins d'un an</option>
                        <option value="1">1 à 2 ans</option>
                        <option value="2">2 à 5 ans</option>
                        <option value="5">Plus de 5 ans</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Lettre d'accompagnement ou message</label>
                    <textarea
                      rows={3}
                      placeholder="Indiquez vos permis détenus (C, CE, ADR...), FIMO/FCO, carte conducteur, ou disponibilités..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-brand-orange"
                      id="career-message-input"
                    />
                  </div>

                  {/* Zone de téléversement Glisser-Déposer CV */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Téléverser mon CV (Obligatoire)</label>
                    <div
                      onDragOver={handleDragOver}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-brand-orange hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-2xl p-6 text-center cursor-pointer transition-all"
                      id="career-cv-dropzone"
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                      />
                      <div className="flex flex-col items-center justify-center gap-1.5 text-slate-400 dark:text-slate-500">
                        {uploadedFile ? (
                          <>
                            <FileCheck size={28} className="text-emerald-500 animate-pulse" />
                            <span className="text-xs font-extrabold text-emerald-500">{uploadedFile.name}</span>
                            <span className="text-[10px] text-slate-400 font-medium">({(uploadedFile.size / 1024).toFixed(1)} Ko) - Cliquez pour remplacer</span>
                          </>
                        ) : (
                          <>
                            <Upload size={28} className="text-brand-orange" />
                            <span className="text-xs font-bold text-slate-600 dark:text-slate-300">Glissez-déposez votre CV ici</span>
                            <span className="text-[10px] text-slate-400">Formats acceptés : PDF, Word (Max 5 Mo)</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-orange hover:bg-brand-orange-light text-white font-bold py-3 rounded-xl transition-all shadow-md hover:shadow-lg disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                    id="career-submit-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                        <span>Téléversement & Envoi...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Envoyer ma candidature</span>
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
