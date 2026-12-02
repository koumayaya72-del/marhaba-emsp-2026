-- ==============================================================================
-- TABLE OFFICIELLE : MARHABA 2026 — SECTION AEEMCI EMSP ABIDJAN
-- Thème : « De l'EMSP à l'emploi : Foi, Excellence et Réussite »
-- Date de l'événement : Samedi 12 Décembre 2026
-- ==============================================================================

CREATE TABLE IF NOT EXISTS public.marhaba_emsp_2026 (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    id_pass VARCHAR(50) UNIQUE NOT NULL,            -- Ex: MRHB-26-8492
    nom VARCHAR(150) NOT NULL,
    prenoms VARCHAR(200) NOT NULL,
    genre VARCHAR(20) NOT NULL,                     -- 'Frère' ou 'Sœur'
    statut VARCHAR(100) NOT NULL,                   -- 'Nouvel étudiant', 'Ancien étudiant', 'Auditeur / Stagiaire', 'Alumni / Diplômé', 'Invité extérieur'
    filiere VARCHAR(150) DEFAULT 'Tronc commun',    -- Filière suivie à l'EMSP ou établissement
    niveau VARCHAR(100) DEFAULT 'Non spécifié',     -- Licence 1, Licence 2, Master, Ingénieur, etc.
    telephone VARCHAR(50) NOT NULL,                 -- Numéro WhatsApp / Appel
    email VARCHAR(150),
    residence VARCHAR(50) DEFAULT 'Hors campus',    -- 'Sur le campus EMSP' ou 'Hors campus'
    attentes TEXT,                                  -- Questions ou attentes pour le panel
    est_present BOOLEAN DEFAULT false,              -- Émargement le jour J
    date_emargement TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index pour accélérer les recherches rapides lors de l'accueil et du check-in
CREATE INDEX IF NOT EXISTS idx_marhaba_telephone ON public.marhaba_emsp_2026 (telephone);
CREATE INDEX IF NOT EXISTS idx_marhaba_id_pass ON public.marhaba_emsp_2026 (id_pass);
CREATE INDEX IF NOT EXISTS idx_marhaba_statut ON public.marhaba_emsp_2026 (statut);

-- Activation de la sécurité au niveau des lignes (Row Level Security)
ALTER TABLE public.marhaba_emsp_2026 ENABLE ROW LEVEL SECURITY;

-- Politique de lecture : Autoriser la lecture publique pour la recherche de pass
CREATE POLICY "Lecture autorisee pour tous" ON public.marhaba_emsp_2026
    FOR SELECT USING (true);

-- Politique d'insertion : Tout visiteur peut s'inscrire pour obtenir son pass
CREATE POLICY "Inscription publique autorisee" ON public.marhaba_emsp_2026
    FOR INSERT WITH CHECK (true);

-- Politique de mise à jour : Utilisée pour l'émargement et la validation
CREATE POLICY "Mise a jour pour emargement" ON public.marhaba_emsp_2026
    FOR UPDATE USING (true);

-- Politique de suppression : Utilisée depuis l'espace admin
CREATE POLICY "Suppression autorisee" ON public.marhaba_emsp_2026
    FOR DELETE USING (true);
