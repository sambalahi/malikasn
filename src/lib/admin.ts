"use client";

import { useEffect, useState, useCallback, useRef } from "react";

// =====================================================
// STORE ADMINISTRATION — COMMUNE DE MALIKA
// -----------------------------------------------------
// Authentification côté serveur (API /api/admin/*) :
//   - session signée stockée dans un cookie HttpOnly
//   - le mot de passe est vérifié en base (jamais dans le bundle)
// Les dossiers (Demande, Signalement) sont synchronisés avec
// Prisma via les routes API, avec un repli local hors-ligne.
// =====================================================

const DEMANDES_KEY = "malika.admin.demandes";
const SIGNALEMENTS_KEY = "malika.admin.signalements";

export interface AdminSession {
  name: string;
  email: string;
  role: string;
  service?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  isSuper?: boolean;
  modules?: string[];
  loggedInAt: string;
}

export interface AdminDemande {
  id: string;
  trackingCode: string;
  serviceSlug?: string;
  serviceName: string;
  fullName: string;
  phone: string;
  email?: string | null;
  description?: string | null;
  attachments?: string | string[] | null;
  status: string;
  createdAt: string;
}

export interface AdminSignalement {
  id: string;
  trackingCode: string;
  category: string;
  description: string;
  location?: string | null;
  photo?: string | null;
  fullName: string;
  phone: string;
  email?: string | null;
  status: string;
  createdAt: string;
}

export const DEMANDE_STATUSES = [
  { value: "RECU", label: "Reçue" },
  { value: "EN_COURS", label: "En cours" },
  { value: "A_COMPLETER", label: "À compléter" },
  { value: "VALIDEE", label: "Validée" },
  { value: "REJETEE", label: "Rejetée" },
];

export const SIGNALEMENT_STATUSES = [
  { value: "RECU", label: "Reçu" },
  { value: "EN_COURS_ANALYSE", label: "En cours d'analyse" },
  { value: "TRANSMIS_SERVICE", label: "Transmis au service" },
  { value: "EN_INTERVENTION", label: "En intervention" },
  { value: "RESOLU", label: "Résolu" },
];

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function useAuth() {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const checkSession = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/me", { cache: "no-store" });
      if (res.ok) {
        const js = (await res.json()) as {
          ok: boolean;
          user?: AdminSession;
        };
        const u = js.user ?? null;
        if (u) {
          setSession({
            ...u,
            loggedInAt: new Date().toISOString(),
          });
        } else {
          setSession(null);
        }
      } else {
        setSession(null);
      }
    } catch {
      setSession(null);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const js = (await res.json()) as {
        ok?: boolean;
        error?: string;
        name?: string;
        role?: string;
        service?: string | null;
        isSuper?: boolean;
      };
      if (res.ok && js.ok) {
        const s: AdminSession = {
          name: js.name ?? "Administrateur",
          email,
          role: js.role ?? "EDITEUR",
          service: js.service ?? null,
          isSuper: js.isSuper ?? false,
          loggedInAt: new Date().toISOString(),
        };
        setSession(s);
        return { ok: true };
      }
      return { error: js.error ?? "Identifiants incorrects." };
    } catch {
      return { error: "Service indisponible. Réessayez dans quelques instants." };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {
      // le cookie scellé expirera de toute façon
    }
    setSession(null);
  }, []);

  return { session, hydrated, login, logout };
}

export function useDossiers() {
  const [demandes, setDemandes] = useState<AdminDemande[]>([]);
  const [signalements, setSignalements] = useState<AdminSignalement[]>([]);
  const [loading, setLoading] = useState(false);
  const dbKeysRef = useRef<{ demandes: Set<string>; signalements: Set<string> }>({
    demandes: new Set(),
    signalements: new Set(),
  });

  const loadLocal = useCallback(() => {
    const d = read<AdminDemande[] | null>(DEMANDES_KEY, null);
    const s = read<AdminSignalement[] | null>(SIGNALEMENTS_KEY, null);
    return { localDemandes: d ?? [], localSignalements: s ?? [] };
  }, []);

  useEffect(() => {
    let cancelled = false;

    // 1) Données locales disponibles immédiatement
    const { localDemandes, localSignalements } = loadLocal();
    setDemandes(localDemandes);
    setSignalements(localSignalements);

    // 2) Fusion avec les dossiers de la base de données
    setLoading(true);
    Promise.all([fetch("/api/demandes"), fetch("/api/signalements")])
      .then(async ([dRes, sRes]) => {
        if (cancelled) return;
        const dBody = (await dRes.json()) as { ok?: boolean; data?: AdminDemande[] };
        const sBody = (await sRes.json()) as { ok?: boolean; data?: AdminSignalement[] };
        const dbDemandes: AdminDemande[] = dRes.ok ? (dBody.data ?? []) : [];
        const dbSignalements: AdminSignalement[] = sRes.ok ? (sBody.data ?? []) : [];

        const dbDemandeKeys = new Set(dbDemandes.map((d) => d.id));
        const dbSignalementKeys = new Set(dbSignalements.map((s) => s.id));

        // Les doublons locaux (mêmes codes) ont priorité sur la base
        const localCodes = new Set([
          ...localDemandes.map((d) => d.trackingCode.toUpperCase()),
          ...localSignalements.map((s) => s.trackingCode.toUpperCase()),
        ]);
        const mergedDemandes = [
          ...localDemandes,
          ...dbDemandes.filter(
            (d) => !localCodes.has(d.trackingCode.toUpperCase())
          ),
        ];
        const mergedSignalements = [
          ...localSignalements,
          ...dbSignalements.filter(
            (s) => !localCodes.has(s.trackingCode.toUpperCase())
          ),
        ];

        dbKeysRef.current = { demandes: dbDemandeKeys, signalements: dbSignalementKeys };
        setDemandes(mergedDemandes);
        setSignalements(mergedSignalements);
      })
      .catch(() => {
        // API indisponible : on conserve les données locales
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [loadLocal]);

  const setDemandeStatus = useCallback(async (id: string, status: string) => {
    // Mise à jour optimiste
    const prev = read<AdminDemande[]>(DEMANDES_KEY, []);
    if (dbKeysRef.current.demandes.has(id)) {
      const previous = prev.find((d) => d.id === id) ?? null;
      setDemandes((list) => list.map((d) => (d.id === id ? { ...d, status } : d)));
      try {
        const res = await fetch(`/api/demandes/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        });
        if (!res.ok) throw new Error("PATCH failed");
      } catch {
        if (previous) {
          setDemandes((list) =>
            list.map((d) => (d.id === id ? { ...d, status: previous.status } : d))
          );
        }
      }
      return;
    }
    setDemandes((prevList) => {
      const next = prevList.map((d) => (d.id === id ? { ...d, status } : d));
      write(DEMANDES_KEY, next);
      return next;
    });
  }, []);

  const setSignalementStatus = useCallback(async (id: string, status: string) => {
    const prev = read<AdminSignalement[]>(SIGNALEMENTS_KEY, []);
    if (dbKeysRef.current.signalements.has(id)) {
      const previous = prev.find((s) => s.id === id) ?? null;
      setSignalements((list) =>
        list.map((s) => (s.id === id ? { ...s, status } : s))
      );
      try {
        const res = await fetch(`/api/signalements/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        });
        if (!res.ok) throw new Error("PATCH failed");
      } catch {
        if (previous) {
          setSignalements((list) =>
            list.map((s) => (s.id === id ? { ...s, status: previous.status } : s))
          );
        }
      }
      return;
    }
    setSignalements((prevList) => {
      const next = prevList.map((s) => (s.id === id ? { ...s, status } : s));
      write(SIGNALEMENTS_KEY, next);
      return next;
    });
  }, []);

  const deleteDemande = useCallback(async (id: string) => {
    if (dbKeysRef.current.demandes.has(id)) {
      try {
        await fetch(`/api/demandes/${id}`, { method: "DELETE" });
        setDemandes((list) => list.filter((d) => d.id !== id));
      } catch {
        // ignoré
      }
      return;
    }
    setDemandes((prevList) => {
      const next = prevList.filter((d) => d.id !== id);
      write(DEMANDES_KEY, next);
      return next;
    });
  }, []);

  const deleteSignalement = useCallback(async (id: string) => {
    if (dbKeysRef.current.signalements.has(id)) {
      try {
        await fetch(`/api/signalements/${id}`, { method: "DELETE" });
        setSignalements((list) => list.filter((s) => s.id !== id));
      } catch {
        // ignoré
      }
      return;
    }
    setSignalements((prevList) => {
      const next = prevList.filter((s) => s.id !== id);
      write(SIGNALEMENTS_KEY, next);
      return next;
    });
  }, []);

  return {
    demandes,
    signalements,
    loading,
    setDemandeStatus,
    setSignalementStatus,
    deleteDemande,
    deleteSignalement,
  };
}