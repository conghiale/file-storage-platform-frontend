"use client";

import { AlertCircle, Folder, FileText, Image as ImageIcon, RefreshCw, Sheet, Archive, File } from "lucide-react";
import type { ResourceType } from "@/lib/types";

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
