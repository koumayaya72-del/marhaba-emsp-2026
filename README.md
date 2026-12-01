# 🌟 MARHABA 2026 — Section AEEMCI EMSP Abidjan

Plateforme web officielle, responsive et moderne pour la journée d'accueil, d'intégration, d'orientation académique et d'insertion professionnelle de la **Section AEEMCI de l'École Multinationale Supérieure des Postes (EMSP) Abidjan**.

> **Thème officiel de l'édition :**  
> *« De l'EMSP à l'emploi : Foi, Excellence et Réussite »*  
> **Date :** Samedi 12 Décembre 2026 à partir de 09H00  
> **Lieu :** Campus de l'EMSP (Marcory / Treichville, Abidjan)

---

## 📁 Architecture des Fichiers

| Fichier | Rôle & Description |
| :--- | :--- |
| **`index.html`** | **Portail public MARHABA 2026** : Présentation complète de l'activité, compte à rebours dynamique, programme détaillé, formulaire d'inscription, génération instantanée du **Pass Participant avec QR Code**, téléchargement en image HD (PNG), partage WhatsApp, modal pour retrouver son Pass et plan d'accès interactif OpenStreetMap / Leaflet. |
| **`admin.html`** | **Espace Secrétariat Général & Organisation** : Tableau de bord sécurisé par code PIN, KPIs en temps réel (Total inscrits, Nouveaux, Frères/Sœurs, Résidents campus, Alumni), filtres multicritères, **système d'émargement / pointage le jour J en 1 clic**, assistant d'envoi WhatsApp individuel, inscription sur place et export Excel (CSV). |
| **`supabase.js`** | Module unifié de données : Sauvegarde locale instantanée (`localStorage`) + synchronisation en temps réel avec le Cloud Supabase. |
| **`schema.sql`** | Script SQL officiel pour créer la table `marhaba_emsp_2026` et les règles RLS dans Supabase. |
| **`affiche-marhaba-2026.jpg`** | Visuel officiel de l'événement. |
| **`logo-aeemci.jpeg`** | Logo officiel de l'AEEMCI. |

---

## 🔑 Codes d'Accès Administrateur (`admin.html`)

Pour accéder au tableau de bord du Secrétariat Général et de la commission d'accueil :
* **Code PIN principal :** `emsp2026`
* **Codes alternatifs :** `marhaba2026`, `aeemci2026`, `sg2026`

---

## 🗄️ Synchronisation Supabase Cloud (Optionnel mais recommandé)

Le site fonctionne immédiatement **à 100% en local et hors-ligne** grâce au cache du navigateur (`localStorage`).

Pour centraliser toutes les inscriptions des étudiants sur votre projet Cloud Supabase :
1. Connectez-vous sur votre tableau de bord Supabase : [dashboard.supabase.com](https://supabase.com/dashboard/project/iktoigkruredsudprndu)
2. Cliquez sur **SQL Editor** dans le menu de gauche (icône `>_`).
3. Ouvrez le fichier **`schema.sql`**, copiez le code et collez-le.
4. Cliquez sur **« Run »**. La table `marhaba_emsp_2026` est prête !

---

## 🚀 Déploiement en Ligne (GitHub Pages)

Pour partager le lien d'inscription à tous les étudiants de l'EMSP et sur les groupes WhatsApp :
1. Déposez ce dossier sur votre dépôt GitHub (ex: `https://github.com/[votre-compte]/marhaba-emsp-2026`).
2. Activez **GitHub Pages** dans *Settings > Pages*.
3. Votre lien public sera directement accessible :
   ```
   https://[votre-compte].github.io/marhaba-emsp-2026/
   ```

---

*Association des Élèves et Étudiants Musulmans de Côte d'Ivoire (AEEMCI)*  
*Secrétariat Régional Abidjan Sud · Sous-Comité de Treichville · Section EMSP*  
*« AEEMCI, pour une identité islamique ! »*
