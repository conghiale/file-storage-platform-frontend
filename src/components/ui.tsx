"use client";

import Link from "next/link";
import {
  AlertCircle,
  Archive,
  CheckCircle2,
  File,
  FileText,
  Folder,
  Globe2,
  Image as ImageIcon,
  LockKeyhole,
  RefreshCw,
  Share2,
  ShieldCheck,
  Sheet,
  TriangleAlert,
} from "lucide-react";
import type { PublicCoverTheme, ResourceType } from "@/lib/types";

export function TypeIcon({ type, size = 20 }: { type: ResourceType | string; size?: number }) {
  if (type === "folder") return <Folder size={size} className="text-blue-600" fill="#DBEAFE" />;
  if (type === "pdf") return <FileText size={size} className="text-red-500" />;
  if (type === "image") return <ImageIcon size={size} className="text-purple-500" />;
  if (type === "spreadsheet") return <Sheet size={size} className="text-green-600" />;
  if (type === "archive") return <Archive size={size} className="text-amber-600" />;
  if (type === "document") return <FileText size={size} className="text-blue-500" />;
  return <File size={size} />;
}

export function Modal({
  open,
  title,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="modal" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="icon-button" aria-label="Close dialog" onClick={onClose}>×</button>
        </div>
        {children}
      </section>
    </div>
  );
}

export function EmptyState({ title, text, action }: { title: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><Folder size={28} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
      {action}
    </div>
  );
}

export function ErrorState({ title, text, onRetry }: { title: string; text: string; onRetry: () => void }) {
  return (
    <div className="error-state" role="alert">
      <div className="error-icon"><AlertCircle size={25} /></div>
      <h2>{title}</h2>
      <p>{text}</p>
      <button className="button secondary" type="button" onClick={onRetry}><RefreshCw size={15} /> Try again</button>
    </div>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <span className={`skeleton ${className}`} aria-hidden="true" />;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="page-heading workspace-page-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {actions && <div className="heading-actions">{actions}</div>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  detail,
  href,
  icon,
  tone = "blue",
}: {
  label: string;
  value: string | number;
  detail: string;
  href: string;
  icon: React.ReactNode;
  tone?: "blue" | "green" | "orange" | "yellow" | "red" | "teal";
}) {
  return (
    <Link className={`stat-card stat-card-${tone}`} href={href}>
      <span className="stat-icon">{icon}</span>
      <span className="stat-copy">
        <span className="stat-label">{label}</span>
        <strong>{value}</strong>
        <span className="stat-detail">{detail}</span>
      </span>
    </Link>
  );
}

export function Sparkline({
  values,
  label,
  className = "",
}: {
  values: number[];
  label: string;
  className?: string;
}) {
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const points = values
    .map((value, index) => {
      const x = values.length < 2 ? 50 : (index / (values.length - 1)) * 100;
      const y = 28 - ((value - min) / range) * 22;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg className={`sparkline ${className}`} viewBox="0 0 100 32" role="img" aria-label={label} preserveAspectRatio="none">
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ResourcePreview({
  type,
  theme,
  name,
  compact = false,
}: {
  type: ResourceType;
  theme?: PublicCoverTheme;
  name: string;
  compact?: boolean;
}) {
  const label = type === "folder" ? "Folder" : type.toUpperCase();
  return (
    <div className={`resource-preview resource-preview-${type} ${compact ? "compact" : ""} ${theme ? `theme-${theme}` : ""}`} role="img" aria-label={`${label} preview for ${name}`}>
      <div className="resource-preview-orbit" aria-hidden="true" />
      <span className="resource-preview-icon"><TypeIcon type={type} size={compact ? 21 : 30} /></span>
      {!compact && <span className="resource-preview-label">{label} preview</span>}
    </div>
  );
}

type StatusVariant = "private" | "shared" | "public" | "protected" | "success" | "warning" | "danger" | "neutral";

const statusIcons = {
  private: LockKeyhole,
  shared: Share2,
  public: Globe2,
  protected: ShieldCheck,
  success: CheckCircle2,
  warning: TriangleAlert,
  danger: TriangleAlert,
  neutral: CheckCircle2,
};

export function StatusBadge({
  variant,
  children,
}: {
  variant: StatusVariant;
  children: React.ReactNode;
}) {
  const Icon = statusIcons[variant];
  return <span className={`status-badge status-badge-${variant}`}><Icon size={13} aria-hidden="true" />{children}</span>;
}
