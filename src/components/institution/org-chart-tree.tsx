"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { type OrgNode } from "@/lib/data/organigramme";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { IconChevronDown, IconSearch, IconPrinter, IconBuilding, IconNetwork } from "@/components/icons";

function getAllIds(node: OrgNode): string[] {
  return [node.id, ...node.children.flatMap(getAllIds)];
}

const LINE_CSS = `
  @media print {
    .org-chart-toolbar { display: none !important; }
    body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .org-tree { overflow: visible !important; }
  }
  .org-tree { overflow-x: auto; padding-bottom: 0.5rem; }
  .org-tree ul { position: relative; display: flex; padding-top: 1.75rem; }
  .org-tree-root { padding-top: 0 !important; }
  /* segment parent → bar */
  .org-children::before {
    content: ''; position: absolute; top: 0; left: 50%;
    width: 2px; height: 1.75rem; background: var(--org-line, theme('colors.primary.300'));
    transform: translateX(-50%);
  }
  /* horizontal bar (many children) */
  .org-children::after {
    content: ''; position: absolute; top: 1.75rem; left: 14%; right: 14%;
    height: 2px; background: var(--org-line, theme('colors.primary.300'));
  }
  /* single child: straight vertical, no bar */
  .org-children-single::after { display: none; }
  /* segment bar → child card */
  .org-item { position: relative; }
  .org-item::before {
    content: ''; position: absolute; top: -1.75rem; left: 50%;
    width: 2px; height: 1.75rem; background: var(--org-line, theme('colors.primary.300'));
    transform: translateX(-50%);
  }
  /* nothing above the root */
  .org-tree-root > .org-item::before { display: none; }
`;

/* ─── Single node card (renders a <li>) ─── */
function OrgTreeNode({
  node,
  depth,
  expandedSet,
  searchQuery,
  onToggleNode,
}: {
  node: OrgNode;
  depth: number;
  expandedSet: Set<string>;
  searchQuery: string;
  onToggleNode: (id: string) => void;
}) {
  const hasChildren = node.children.length > 0;
  const isExpanded = expandedSet.has(node.id);
  const isRoot = depth === 0;
  const isHighlight =
    searchQuery && node.label.toLowerCase().includes(searchQuery.toLowerCase());

  const cardWidth = isRoot
    ? "w-56"
    : depth === 1
      ? "w-44"
      : depth === 2
        ? "w-40"
        : "w-36";

  return (
    <li
      className="org-item flex flex-col items-center"
      data-id={node.id}
    >
      <div className="org-connector flex flex-col items-center">
        <Link
          href={`/institution/organigramme/fiche-de-poste/${node.slug}`}
          className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <div
            className={cn(
              "group relative flex flex-col items-center gap-0.5 rounded-xl border-2 px-3 py-3 text-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
              cardWidth,
              isRoot
                ? "border-primary bg-gradient-to-br from-primary via-primary-700 to-primary-900 text-white shadow-lg shadow-primary/20"
                : "border-slate-200 bg-surface hover:border-primary/40",
              isHighlight && "ring-2 ring-amber-400 ring-offset-2",
              !node.visible && "opacity-40"
            )}
          >
            {node.head?.photo ? (
              <div
                className={cn(
                  "relative mb-0.5 overflow-hidden rounded-full ring-2",
                  isRoot ? "h-14 w-14 ring-white/40" : depth === 1 ? "h-10 w-10 ring-primary/20" : "h-8 w-8 ring-primary/15"
                )}
              >
                <Image
                  src={node.head.photo}
                  alt={node.label}
                  fill
                  sizes="56px"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            ) : isRoot ? (
              <IconBuilding className="mb-0.5 h-7 w-7 text-white/80" />
            ) : (
              <span
                className={cn(
                  "mb-0.5 flex items-center justify-center rounded-lg text-[10px] font-bold",
                  depth === 1 ? "h-8 w-8 bg-primary/10 text-primary-600" : "h-6 w-6 bg-slate-100 text-slate-400"
                )}
              >
                N{depth}
              </span>
            )}
            <span className={cn("text-sm font-bold leading-snug", isRoot && "text-base")}>
              {node.label}
            </span>
            {node.head?.title && (
              <span className={cn("text-[11px] leading-tight", isRoot ? "text-white/70" : "text-slate-400")}>
                {node.head.title}
              </span>
            )}
            {!node.visible && (
              <Badge tone="gray" className="mt-1 text-[10px]">
                Masqué
              </Badge>
            )}
          </div>
        </Link>

        {hasChildren && (
          <button
            type="button"
            onClick={() => onToggleNode(node.id)}
            className={cn(
              "mt-2 flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors print:hidden",
              isExpanded
                ? "border-primary/30 bg-primary/5 text-primary-600"
                : "border-slate-200 bg-slate-50 text-slate-500 hover:border-slate-300"
            )}
            aria-label={isExpanded ? "Réduire" : "Développer"}
            aria-expanded={isExpanded}
          >
            <IconChevronDown className={cn("h-3 w-3 transition-transform", !isExpanded && "-rotate-90")} />
            {node.children.length}
          </button>
        )}
      </div>

      {hasChildren && isExpanded && (
        <ul
          className={cn(
            "org-children flex justify-center gap-4 lg:gap-6",
            node.children.length === 1 && "org-children-single"
          )}
        >
          {node.children
            .sort((a, b) => a.order - b.order)
            .map((child) => (
              <OrgTreeNode
                key={child.id}
                node={child}
                depth={depth + 1}
                expandedSet={expandedSet}
                searchQuery={searchQuery}
                onToggleNode={onToggleNode}
              />
            ))}
        </ul>
      )}
    </li>
  );
}

/* ─── Main tree component ─── */
export function OrgChartTree({ initialTree }: { initialTree: OrgNode }) {
  const [tree] = useState<OrgNode>(() => initialTree);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(getAllIds(tree))
  );

  const toggleNode = useCallback((id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const expandAll = useCallback(() => setExpandedIds(new Set(getAllIds(tree))), [tree]);
  const collapseAll = useCallback(() => setExpandedIds(new Set([tree.id])), [tree]);
  const handlePrint = useCallback(() => window.print(), []);

  const filteredTree = useMemo<OrgNode>(() => {
    if (!searchQuery.trim()) return tree;
    const q = searchQuery.toLowerCase();
    const prune = (node: OrgNode): OrgNode | null => {
      const matchSelf =
        node.label.toLowerCase().includes(q) ||
        node.description.toLowerCase().includes(q) ||
        node.missions.some((m) => m.toLowerCase().includes(q));
      const children = node.children
        .map(prune)
        .filter((c): c is OrgNode => c !== null);
      if (matchSelf || children.length > 0) return { ...node, children };
      return null;
    };
    return prune(tree) ?? tree;
  }, [tree, searchQuery]);

  useEffect(() => {
    if (searchQuery.trim()) {
      setExpandedIds(new Set(getAllIds(filteredTree)));
    }
  }, [searchQuery, filteredTree]);

  const totalCount = useMemo(() => {
    const count = (n: OrgNode): number =>
      1 + n.children.reduce((s, c) => s + count(c), 0);
    return count(tree);
  }, [tree]);

  return (
    <div className="org-chart-wrapper">
      <style>{LINE_CSS}</style>

      {/* Toolbar */}
      <div className="org-chart-toolbar mb-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[200px] max-w-md flex-1">
          <IconSearch className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher un service, une mission…"
            aria-label="Rechercher un poste dans l'organigramme"
            className="w-full rounded-xl border border-slate-200 bg-surface py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-400 transition-all focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
          />
        </div>
        <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-slate-400">
          <IconNetwork className="h-3.5 w-3.5" />
          {totalCount} postes
        </span>
        {searchQuery.trim() && (
          <span className="shrink-0 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
            {getAllIds(filteredTree).length} résultat(s) pour « {searchQuery} »
          </span>
        )}
        <div className="ml-auto flex flex-wrap items-center gap-2 print:hidden">
          <Button variant="outline" size="sm" onClick={expandAll}>
            Tout développer
          </Button>
          <Button variant="outline" size="sm" onClick={collapseAll}>
            Tout réduire
          </Button>
          <Button variant="secondary" size="sm" onClick={handlePrint}>
            <IconPrinter className="h-4 w-4" />
            <span className="hidden sm:inline">Imprimer / PDF</span>
          </Button>
        </div>
      </div>

      {/* Tree */}
      <div className="org-tree rounded-2xl border border-slate-100 bg-gradient-to-b from-slate-50/60 to-surface p-4 sm:p-6 lg:p-10">
        <ul className="org-children org-tree-root flex justify-center">
          <OrgTreeNode
            node={filteredTree}
            depth={0}
            expandedSet={expandedIds}
            searchQuery={searchQuery}
            onToggleNode={toggleNode}
          />
        </ul>
      </div>
    </div>
  );
}