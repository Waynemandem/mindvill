"use client";

import { useState } from "react";
import { uploadToSignedUrl } from "@/lib/upload";
import { removeCoverAction, requestUploadAction, setCoverAction } from "../actions";
import { Alert } from "@/components/ui/alert";

const TYPES = ["image/jpeg", "image/png", "image/webp"];

export function CoverUploader({ productId, coverUrl }: { productId: string; coverUrl: string | null }) {
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function upload(file: File) {
    setError(null);
    if (!TYPES.includes(file.type)) return setError("Use a JPG, PNG or WebP image.");
    if (file.size > 5 * 1024 * 1024) return setError("Cover images can be up to 5 MB.");
    setProgress(0);
    const ticket = await requestUploadAction(productId, { kind: "cover", fileName: file.name, sizeBytes: file.size, mimeType: file.type });
    if (!ticket.ok) {
      setProgress(null);
      return setError(ticket.error);
    }
    try {
      await uploadToSignedUrl(ticket.upload.signedUrl, file, setProgress);
      const saved = await setCoverAction(productId, ticket.upload.path);
      if (!saved.ok) setError(saved.error);
    } catch (e) {
      setError((e as Error).message);
    }
    setProgress(null);
  }

  async function remove() {
    setError(null);
    const res = await removeCoverAction(productId);
    if (!res.ok) setError(res.error);
  }

  return (
    <div className="space-y-3">
      {error && <Alert>{error}</Alert>}
      <div className="flex items-center gap-4">
        <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100">
          {coverUrl ? (
            // Supabase public URLs; next/image would need the project's host configured
            // eslint-disable-next-line @next/next/no-img-element
            <img src={coverUrl} alt="Product cover" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full items-center justify-center text-xs text-neutral-400">No cover</span>
          )}
          {progress !== null && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80 text-sm font-semibold text-brand">
              {Math.round(progress * 100)}%
            </div>
          )}
        </div>
        <div className="space-y-2">
          <label className="inline-flex cursor-pointer rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-800 hover:bg-neutral-50">
            {coverUrl ? "Change image" : "Upload image"}
            <input
              type="file"
              accept={TYPES.join(",")}
              className="sr-only"
              aria-label="Upload cover image"
              disabled={progress !== null}
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) upload(file);
              }}
            />
          </label>
          {coverUrl && progress === null && (
            <button type="button" onClick={remove} className="block text-xs font-medium text-red-600 hover:underline">
              Remove
            </button>
          )}
          <p className="text-xs text-neutral-500">Square works best. JPG, PNG or WebP, up to 5 MB.</p>
        </div>
      </div>
    </div>
  );
}
