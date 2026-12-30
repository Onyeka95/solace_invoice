"use client";
import Image from "next/image";
import { useState } from "react";
import type { Business } from "@/lib/types";

const logos = ["bolt", "drop", "scissors", "pot", "printer", "bag", "wrench", "house", "star", "leaf"];

// Shrinks a photo so it fits in the phone's storage
async function shrink(file: File) {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, 400 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/png");
}

export function BrandingFields({ value, onChange }: { value: Business; onChange: (b: Business) => void }) {
  const [error, setError] = useState("");

  async function upload(file?: File) {
    if (!file) return;
    setError("");
    try {
      onChange({ ...value, logo: await shrink(file) });
    } catch {
      setError("That image could not be read. Choose a PNG or JPG file.");
    }
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-slate-700">
        Upload your logo
        <input type="file" accept="image/png,image/jpeg" className="mt-1 block w-full" onChange={(e) => upload(e.target.files?.[0])} />
      </label>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <p className="text-sm font-medium text-slate-700">Or pick one</p>
      <div className="grid grid-cols-5 gap-2">
        {logos.map((name) => {
          const src = `/logos/${name}.png`;
          return (
            <button key={name} type="button" aria-label={`${name} logo`} aria-pressed={value.logo === src}
              className={`rounded-md p-1 ${value.logo === src ? "ring-2 ring-[#195682]" : ""}`}
              onClick={() => onChange({ ...value, logo: src })}>
              <Image src={src} alt="" width={64} height={64} className="h-auto w-full" />
            </button>
          );
        })}
      </div>
      <button type="button" className="py-1 text-sm text-[#195682] underline" onClick={() => onChange({ ...value, logo: "" })}>No logo</button>
      <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
        Background colour
        <input type="color" className="h-10 w-16" value={value.color} onChange={(e) => onChange({ ...value, color: e.target.value })} />
      </label>
      <button type="button" className="py-1 text-sm text-[#195682] underline" onClick={() => onChange({ ...value, color: "#ffffff" })}>Reset to white</button>
    </div>
  );
}
