"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { type OrgNode, DEFAULT_ORG_TREE } from "@/lib/data/organigramme";
import { SERVICE_OPTIONS } from "@/lib/rbac";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Textarea, Select, Checkbox } from "@/components/ui/form";
import { PhotoUploader } from "@/components/admin/photo-uploader";
import {
  IconArrowRight,
  IconChevronDown,
  IconChevronRight,
  IconChevronUp,
  IconPlus,
  IconTrash,
  IconEye,
  IconEyeOff,
  IconBuilding,
  IconRefresh,
  IconSave,
} from "@/components/icons";

const STORAGE_KEY = "malika-organigramme";

function readLocalTree(): OrgNode | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as OrgNode;
      if (parsed && typeof parsed.id === "string" && Array.isArray(parsed.children)) {
        return parsed;
      }
    }
  } catch {}
  return null;
}

function saveTree(tree: OrgNode) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tree));
  } catch {}
}

function findNode(n: OrgNode, id: string): OrgNode | null {
  if (n.id === id) return n;
  for (const c of n.children) {
    const f = findNode(c, id);
    if (f) return f;
  }
  return null;
}

let nextId = 1;
function generateId() {
  return `node-${Date.now()}-${nextId++}`;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/* ─── Tree editor node ─── */
function EditorNode({
  node,
  depth,
  selectedId,
  onSelect,
  expandedIds,
  onToggleExpand,
}: {
  node: OrgNode;
  depth: number;
  selectedId: string | null;
  onSelect: (id: string) => void;
  expandedIds: Set<string>;
  onToggleExpand: (id: string) => void;
}) {
  const hasChildren = node.children.length > 0;
  const isExpanded = expandedIds.has(node.id);
  const isSelected = selectedId === node.id;

  return (
    <div>
      <button
        type="button"
        onClick={() => onSelect(node.id)}
        className={cn(
          "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors",
          isSelected
            ? "bg-[#004D80] text-white"
            : "hover:bg-slate-100 text-slate-700"
        )}
        style={{ paddingLeft: `${depth * 1.25 + 0.75}rem` }}
      >
        {hasChildren && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand(node.id);
            }}
            className="shrink-0"
          >
            {isExpanded ? (
              <IconChevronDown className="h-3.5 w-3.5" />
            ) : (
              <IconChevronRight className="h-3.5 w-3.5" />
            )}
          </button>
        )}
        {!hasChildren && <span className="w-3.5" />}
        <IconBuilding
          className={cn(
            "h-4 w-4 shrink-0",
            isSelected ? "text-white/70" : "text-slate-400"
          )}
        />
        <span className="truncate font-medium">{node.label}</span>
        {!node.visible && (
          <Badge tone="red" className="ml-auto text-[10px]">
            Masqué
          </Badge>
        )}
      </button>
      {hasChildren && isExpanded && (
        <div>
          {node.children
            .sort((a, b) => a.order - b.order)
            .map((child) => (
              <EditorNode
                key={child.id}
                node={child}
                depth={depth + 1}
                selectedId={selectedId}
                onSelect={onSelect}
                expandedIds={expandedIds}
                onToggleExpand={onToggleExpand}
              />
            ))}
        </div>
      )}
    </div>
  );
}

/* ─── Edit form ─── */
function EditForm({
  node,
  onUpdate,
  onDelete,
  onAddChild,
  onMove,
  onToggleVisible,
  canMoveUp,
  canMoveDown,
  canMoveLeft,
  depth,
}: {
  node: OrgNode;
  onUpdate: (id: string, patch: Partial<OrgNode>) => void;
  onDelete: (id: string) => void;
  onAddChild: (parentId: string) => void;
  onMove: (id: string, dir: "up" | "down" | "left") => void;
  onToggleVisible: (id: string) => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
  canMoveLeft: boolean;
  depth: number;
}) {
  const [label, setLabel] = useState(node.label);
  const [description, setDescription] = useState(node.description);
  const [missions, setMissions] = useState(node.missions.join("\n"));
  const [headFirstName, setHeadFirstName] = useState(node.head?.firstName ?? "");
  const [headLastName, setHeadLastName] = useState(node.head?.lastName ?? "");
  const [headName, setHeadName] = useState(node.head?.name ?? "");
  const [headTitle, setHeadTitle] = useState(node.head?.title ?? "");
  const [headService, setHeadService] = useState(node.head?.service ?? "");
  const [headDepartment, setHeadDepartment] = useState(node.head?.department ?? "");
  const [headEmail, setHeadEmail] = useState(node.head?.email ?? "");
  const [headPhone, setHeadPhone] = useState(node.head?.phone ?? "");
  const [headPhoto, setHeadPhoto] = useState(node.head?.photo ?? "");
  const [headActive, setHeadActive] = useState(node.head?.active ?? true);
  const [slug, setSlug] = useState(node.slug);

  useEffect(() => {
    setLabel(node.label);
    setDescription(node.description);
    setMissions(node.missions.join("\n"));
    setHeadFirstName(node.head?.firstName ?? "");
    setHeadLastName(node.head?.lastName ?? "");
    setHeadName(node.head?.name ?? "");
    setHeadTitle(node.head?.title ?? "");
    setHeadService(node.head?.service ?? "");
    setHeadDepartment(node.head?.department ?? "");
    setHeadEmail(node.head?.email ?? "");
    setHeadPhone(node.head?.phone ?? "");
    setHeadPhoto(node.head?.photo ?? "");
    setHeadActive(node.head?.active ?? true);
    setSlug(node.slug);
  }, [node.id, node.label, node.description, node.missions, node.head, node.slug]);

  const handleSave = () => {
    const firstName = headFirstName.trim();
    const lastName = headLastName.trim();
    const fullName = [firstName, lastName].filter(Boolean).join(" ") || headName.trim();
    onUpdate(node.id, {
      label,
      description,
      slug: slug || slugify(label),
      missions: missions.split("\n").filter((l) => l.trim()),
      head: headTitle || fullName || headService || headPhoto
        ? {
            name: fullName,
            title: headTitle,
            firstName: firstName || undefined,
            lastName: lastName || undefined,
            photo: headPhoto || undefined,
            service: headService || undefined,
            department: headDepartment || undefined,
            email: headEmail || undefined,
            phone: headPhone || undefined,
            active: headActive,
          }
        : undefined,
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-900">Modifier le poste</h3>
        <Badge tone="gray">Niveau {depth}</Badge>
      </div>

      <div className="space-y-4">
        <Input
          label="Intitulé du poste"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
        <Input
          label="Slug (URL)"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          hint="Identifiant unique pour l'URL"
        />
        <Textarea
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
        <Textarea
          label="Missions (une par ligne)"
          value={missions}
          onChange={(e) => setMissions(e.target.value)}
          rows={5}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Prénom du responsable"
            value={headFirstName}
            onChange={(e) => setHeadFirstName(e.target.value)}
            placeholder="Prénom"
          />
          <Input
            label="Nom du responsable"
            value={headLastName}
            onChange={(e) => setHeadLastName(e.target.value)}
            placeholder="Nom"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Titre du poste"
            value={headTitle}
            onChange={(e) => setHeadTitle(e.target.value)}
            placeholder="Ex: Chef du service d'État civil"
          />
          <Select
            label="Service de rattachement"
            options={SERVICE_OPTIONS}
            placeholder="Sélectionner un service…"
            value={headService}
            onChange={(e) => setHeadService(e.target.value)}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Direction / Département"
            value={headDepartment}
            onChange={(e) => setHeadDepartment(e.target.value)}
            placeholder="Ex: Direction de l'État civil"
          />
          <div className="flex items-end pb-1">
            <Checkbox
              label="Responsable en activité"
              checked={headActive}
              onChange={(e) => setHeadActive(e.target.checked)}
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Email professionnel"
            type="email"
            value={headEmail}
            onChange={(e) => setHeadEmail(e.target.value)}
            placeholder="contact@malika.sn"
          />
          <Input
            label="Téléphone"
            type="tel"
            value={headPhone}
            onChange={(e) => setHeadPhone(e.target.value)}
            placeholder="+221 …"
          />
        </div>
        <PhotoUploader
          value={headPhoto}
          onUpload={(p) => setHeadPhoto(p)}
          onRemove={() => setHeadPhoto("")}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <Button onClick={handleSave} size="sm">
          <IconSave className="h-4 w-4" />
          Enregistrer
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onToggleVisible(node.id)}
        >
          {node.visible ? (
            <>
              <IconEyeOff className="h-4 w-4" />
              Masquer
            </>
          ) : (
            <>
              <IconEye className="h-4 w-4" />
              Afficher
            </>
          )}
        </Button>
        <Button variant="outline" size="sm" onClick={() => onAddChild(node.id)}>
          <IconPlus className="h-4 w-4" />
          Sous-poste
        </Button>
        {canMoveUp && (
          <Button variant="ghost" size="sm" onClick={() => onMove(node.id, "up")}>
            <IconChevronUp className="h-4 w-4" />
          </Button>
        )}
        {canMoveDown && (
          <Button variant="ghost" size="sm" onClick={() => onMove(node.id, "down")}>
            <IconChevronDown className="h-4 w-4" />
          </Button>
        )}
        {canMoveLeft && (
          <Button variant="ghost" size="sm" onClick={() => onMove(node.id, "left")}>
            <IconArrowRight className="h-4 w-4 rotate-180" />
          </Button>
        )}
        {depth > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
            onClick={() => {
              if (confirm("Supprimer ce poste et tous ses sous-postes ?")) {
                onDelete(node.id);
              }
            }}
          >
            <IconTrash className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

/* ─── Main admin page ─── */
export default function AdminOrganigrammePage() {
  const [tree, setTree] = useState<OrgNode | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(["maire", "secretariat-maire", "secretaire-general"])
  );
  const [saved, setSaved] = useState(false);
  const [publishState, setPublishState] = useState<"idle" | "saving" | "published" | "error">(
    "idle"
  );

  useEffect(() => {
    const local = readLocalTree();
    if (local) {
      setTree(local);
      return;
    }
    fetch("/api/organigramme")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.tree && data.tree.id && Array.isArray(data.tree.children)) {
          setTree(data.tree as OrgNode);
        } else {
          setTree(DEFAULT_ORG_TREE);
        }
      })
      .catch(() => setTree(DEFAULT_ORG_TREE));
  }, []);

  async function publishTree(newTree: OrgNode): Promise<boolean> {
    try {
      const res = await fetch("/api/organigramme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tree: newTree }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  const findAndUpdate = useCallback(
    (node: OrgNode, id: string, patch: Partial<OrgNode>): OrgNode => {
      if (node.id === id) return { ...node, ...patch };
      return {
        ...node,
        children: node.children.map((c) => findAndUpdate(c, id, patch)),
      };
    },
    []
  );

  const findAndDelete = useCallback(
    (node: OrgNode, id: string): OrgNode | null => {
      if (node.id === id) return null;
      return {
        ...node,
        children: node.children
          .map((c) => findAndDelete(c, id))
          .filter(Boolean) as OrgNode[],
      };
    },
    []
  );

  const findAndAddChild = useCallback(
    (node: OrgNode, parentId: string, newNode: OrgNode): OrgNode => {
      if (node.id === parentId) {
        return { ...node, children: [...node.children, newNode] };
      }
      return {
        ...node,
        children: node.children.map((c) => findAndAddChild(c, parentId, newNode)),
      };
    },
    []
  );

  const findSiblingIndex = useCallback(
    (node: OrgNode, id: string): { parent: OrgNode; index: number } | null => {
      for (let i = 0; i < node.children.length; i++) {
        if (node.children[i].id === id) return { parent: node, index: i };
        const found = findSiblingIndex(node.children[i], id);
        if (found) return found;
      }
      return null;
    },
    []
  );

  const findDepth = useCallback(
    (node: OrgNode, id: string, depth = 0): number => {
      if (node.id === id) return depth;
      for (const child of node.children) {
        const d = findDepth(child, id, depth + 1);
        if (d >= 0) return d;
      }
      return -1;
    },
    []
  );

  const findParent = useCallback(
    (node: OrgNode, id: string): OrgNode | null => {
      for (const child of node.children) {
        if (child.id === id) return node;
        const found = findParent(child, id);
        if (found) return found;
      }
      return null;
    },
    []
  );

  const handleUpdate = useCallback(
    (id: string, patch: Partial<OrgNode>) => {
      setTree((t) => (t ? findAndUpdate(t, id, patch) : t));
      setSaved(false);
    },
    [findAndUpdate]
  );

  const handleDelete = useCallback(
    (id: string) => {
      setTree((t) => (t ? (findAndDelete(t, id) ?? DEFAULT_ORG_TREE) : t));
      setSelectedId(null);
      setSaved(false);
    },
    [findAndDelete]
  );

  const handleAddChild = useCallback(
    (parentId: string) => {
      const newNode: OrgNode = {
        id: generateId(),
        label: "Nouveau poste",
        slug: "nouveau-poste",
        description: "Description du poste.",
        missions: [],
        children: [],
        visible: true,
        order: 0,
      };
      setTree((t) => (t ? findAndAddChild(t, parentId, newNode) : t));
      setExpandedIds((s) => new Set([...s, parentId]));
      setSelectedId(newNode.id);
      setSaved(false);
    },
    [findAndAddChild]
  );

  const handleMove = useCallback(
    (id: string, dir: "up" | "down" | "left") => {
      setTree((t) => {
        if (!t) return t;
        const clone = JSON.parse(JSON.stringify(t)) as OrgNode;
        const info = findSiblingIndex(clone, id);
        if (!info) return t;
        const { parent, index } = info;

        const renumber = (list: OrgNode[]) =>
          list.forEach((n, i) => {
            n.order = i;
          });

        if (dir === "up" && index > 0) {
          const siblings = [...parent.children];
          [siblings[index - 1], siblings[index]] = [siblings[index], siblings[index - 1]];
          parent.children = siblings;
          renumber(parent.children);
        } else if (dir === "down" && index < parent.children.length - 1) {
          const siblings = [...parent.children];
          [siblings[index], siblings[index + 1]] = [siblings[index + 1], siblings[index]];
          parent.children = siblings;
          renumber(parent.children);
        } else if (dir === "left") {
          const grandparent = findParent(clone, parent.id);
          if (grandparent) {
            const siblings = [...parent.children];
            const node = siblings.splice(index, 1)[0];
            parent.children = siblings;
            renumber(parent.children);
            const gpIdx = grandparent.children.indexOf(parent);
            grandparent.children.splice(gpIdx + 1, 0, node);
            renumber(grandparent.children);
          }
        }
        return clone;
      });
      setSaved(false);
    },
    [findSiblingIndex, findParent]
  );

  const handleToggleVisible = useCallback(
    (id: string) => {
      setTree((t) =>
        t
          ? findAndUpdate(t, id, { visible: !findNode(t, id)?.visible })
          : t
      );
      setSaved(false);
    },
    [findAndUpdate]
  );

  const handleSave = async () => {
    if (!tree) return;
    saveTree(tree);
    setPublishState("saving");
    const ok = await publishTree(tree);
    setPublishState(ok ? "published" : "error");
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = async () => {
    if (confirm("Réinitialiser l'organigramme aux valeurs par défaut ?")) {
      setTree(DEFAULT_ORG_TREE);
      saveTree(DEFAULT_ORG_TREE);
      setSelectedId(null);
      const ok = await publishTree(DEFAULT_ORG_TREE);
      setPublishState(ok ? "published" : "error");
    }
  };

  const selectedNode = selectedId && tree ? findNode(tree, selectedId) : null;
  const depth = tree && selectedId ? findDepth(tree, selectedId) : -1;

  if (!tree) {
    return (
      <div className="flex justify-center py-20 text-sm text-slate-400">
        Chargement de l&apos;organigramme…
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Organigramme</h1>
          <p className="mt-1 text-sm text-slate-500">
            Gérez l&apos;arborescence administrative de la commune.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {publishState === "published" && (
            <Badge tone="green">Publié sur le site ✓</Badge>
          )}
          {publishState === "saving" && <Badge tone="gray">Publication…</Badge>}
          {publishState === "error" && (
            <Badge tone="red">Erreur de publication</Badge>
          )}
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <IconRefresh className="h-4 w-4" />
            Réinitialiser
          </Button>
          <Button size="sm" onClick={handleSave}>
            <IconSave className="h-4 w-4" />
            {saved ? "Enregistré ✓" : "Enregistrer et publier"}
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[300px_1fr]">
        {/* Tree sidebar */}
        <div className="card overflow-auto p-3 max-h-[70vh]">
          <EditorNode
            node={tree}
            depth={0}
            selectedId={selectedId}
            onSelect={setSelectedId}
            expandedIds={expandedIds}
            onToggleExpand={(id) =>
              setExpandedIds((s) => {
                const next = new Set(s);
                if (next.has(id)) next.delete(id);
                else next.add(id);
                return next;
              })
            }
          />
        </div>

        {/* Edit panel */}
        <div className="card p-6">
          {selectedNode ? (
            <EditForm
              node={selectedNode}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
              onAddChild={handleAddChild}
              onMove={handleMove}
              onToggleVisible={handleToggleVisible}
              canMoveUp={(findSiblingIndex(tree, selectedNode.id)?.index ?? 0) > 0}
              canMoveDown={
                (findSiblingIndex(tree, selectedNode.id)?.index ?? 0) <
                (findParent(tree, selectedNode.id)?.children.length ?? 0) - 1
              }
              canMoveLeft={depth > 1}
              depth={depth}
            />
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center text-slate-400">
              <IconBuilding className="mb-3 h-10 w-10" />
              <p className="font-medium">Sélectionnez un poste dans l&apos;arborescence</p>
              <p className="mt-1 text-sm">
                Cliquez sur un élément à gauche pour le modifier.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900">
        <strong>Publication :</strong> les modifications sont enregistrées et publiées
        immédiatement sur le site public. Le rendu est visible sur l&apos;organigramme et
        sur les fiches de poste.
        <Link
          href="/institution/organigramme"
          className="ml-2 font-semibold underline hover:text-sky-950"
        >
          Voir le rendu public
        </Link>
      </div>
    </div>
  );
}
