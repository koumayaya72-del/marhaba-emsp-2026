/**
 * CONFIGURATION SUPABASE CLOUD & STOCKAGE LOCAL
 * MARHABA 2026 — SECTION AEEMCI EMSP ABIDJAN
 * Thème : « De l'EMSP à l'emploi : Foi, Excellence et Réussite »
 */

const SUPABASE_URL = "https://zyqbbjatlgzeczmsmtvf.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp5cWJiamF0bGd6ZWN6bXNtdHZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyMTYzMDgsImV4cCI6MjExMTc5MjMwOH0.orMIW3PkpWo5NoXPcsxLWhFS99ByltNceI6-K3lOsJs";
const SUPABASE_MARHABA_TABLE = "marhaba_emsp_2026";
const LOCAL_STORAGE_KEY = "marhaba_emsp_inscriptions_2026";

const supabaseClient = (typeof window !== 'undefined' && window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const MarhabaDB = {
  normalizePhone(phone) {
    return (phone || '').replace(/[^\d]/g, '').replace(/^225/, '');
  },

  async getAll() {
    const localData = this.getLocal();
    if (supabaseClient) {
      try {
        const { data, error } = await supabaseClient
          .from(SUPABASE_MARHABA_TABLE)
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && Array.isArray(data)) {
          const map = new Map();
          data.forEach(item => map.set(item.id_pass || item.id, item));
          localData.forEach(item => {
            const key = item.id_pass || item.id;
            if (!map.has(key)) map.set(key, item);
          });
          const merged = Array.from(map.values()).sort((a, b) =>
            new Date(b.created_at || 0) - new Date(a.created_at || 0)
          );
          this.setLocal(merged);
          return merged;
        }
      } catch (e) {
        console.warn("Supabase indisponible, utilisation du cache local.", e);
      }
    }
    return localData;
  },

  async add(participant) {
    const list = this.getLocal();
    const cleanPhone = this.normalizePhone(participant.telephone);
    const existing = cleanPhone
      ? list.find(p => this.normalizePhone(p.telephone) === cleanPhone)
      : null;

    if (existing) {
      return { participant: existing, alreadyExists: true };
    }

    list.unshift(participant);
    this.setLocal(list);

    if (supabaseClient) {
      try {
        const { error } = await supabaseClient
          .from(SUPABASE_MARHABA_TABLE)
          .insert([participant]);
        if (error) {
          console.warn("Insertion Supabase (sauvegardé localement) :", error.message);
        }
      } catch (err) {
        console.warn("Échec réseau Supabase :", err);
      }
    }
    return { participant, alreadyExists: false };
  },

  async updateCheckIn(idPass, isCheckedIn) {
    const nowIso = isCheckedIn ? new Date().toISOString() : null;
    const list = this.getLocal();
    const target = list.find(p => p.id_pass === idPass || p.id === idPass);
    if (target) {
      target.est_present = isCheckedIn;
      target.date_emargement = nowIso;
      this.setLocal(list);
    }

    if (supabaseClient) {
      try {
        await supabaseClient
          .from(SUPABASE_MARHABA_TABLE)
          .update({ est_present: isCheckedIn, date_emargement: nowIso })
          .eq('id_pass', idPass);
      } catch (e) {
        console.warn("Mise à jour présence Supabase :", e);
      }
    }
    return target;
  },

  async remove(idPass) {
    const list = this.getLocal().filter(p => p.id_pass !== idPass && p.id !== idPass);
    this.setLocal(list);

    if (supabaseClient) {
      try {
        await supabaseClient
          .from(SUPABASE_MARHABA_TABLE)
          .delete()
          .eq('id_pass', idPass);
      } catch (e) {
        console.warn("Suppression Supabase :", e);
      }
    }
  },

  async findByQuery(query) {
    if (!query) return null;
    const rawQ = query.trim().toLowerCase().replace(/\s+/g, '');
    const normPhoneQ = this.normalizePhone(query);
    const list = await this.getAll();

    return list.find(item => {
      const idClean = (item.id_pass || '').replace(/\s+/g, '').toLowerCase();
      const phoneRaw = (item.telephone || '').replace(/\s+/g, '').toLowerCase();
      const phoneNorm = this.normalizePhone(item.telephone);
      return idClean === rawQ ||
        idClean.includes(rawQ) ||
        (normPhoneQ.length >= 6 && phoneNorm.includes(normPhoneQ)) ||
        phoneRaw.includes(rawQ);
    }) || null;
  },

  getLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  setLocal(data) {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error("Erreur écriture localStorage :", e);
    }
  }
};
