import React, { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';

export interface ImageUploaderProps {
  label?: string;
  value?: string;
  currentImage?: string; // backwards compatibility
  onChange?: (newValue: string) => void;
  onImageChange?: (newValue: string) => void; // backwards compatibility
  accept?: string;
  placeholder?: string;
  helpText?: string;
  aspectRatio?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  label = "Upload Image",
  value,
  currentImage,
  onChange,
  onImageChange,
  accept = "image/*",
  placeholder = "Paste direct image URL or upload...",
  helpText = "Upload PNG, JPG, WebP, SVG or paste direct image link."
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const effectiveValue = value ?? currentImage ?? '';
  const triggerChange = (newVal: string) => {
    if (onChange) onChange(newVal);
    if (onImageChange) onImageChange(newVal);
  };

  const processFile = (file: File) => {
    if (!file) return;
    setIsProcessing(true);

    // For images up to 8MB, preserve 100% original lossless file data without any re-encoding or compression
    if (file.size < 8 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setIsProcessing(false);
        if (typeof reader.result === 'string') {
          triggerChange(reader.result);
        }
      };
      reader.onerror = () => setIsProcessing(false);
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Support Ultra HD / 4K resolution up to 3840px
        const MAX_SIZE = 3840;
        let width = img.width;
        let height = img.height;

        // If image is already within high-res limit and file is PNG under 2MB, keep original data URL for 100% lossless fidelity
        if (file.type === 'image/png' && file.size < 2.5 * 1024 * 1024 && width <= MAX_SIZE && height <= MAX_SIZE) {
          triggerChange(event.target?.result as string);
          setIsProcessing(false);
          return;
        }

        if (width > MAX_SIZE || height > MAX_SIZE) {
          if (width > height) {
            height = Math.round((height * MAX_SIZE) / width);
            width = MAX_SIZE;
          } else {
            width = Math.round((width * MAX_SIZE) / height);
            height = MAX_SIZE;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, width, height);

          // Use high quality output (0.94+) for razor-sharp typography & UI elements
          try {
            const highDefWebp = canvas.toDataURL('image/webp', 0.95);
            if (highDefWebp.startsWith('data:image/webp')) {
              triggerChange(highDefWebp);
            } else {
              const highDefJpeg = canvas.toDataURL('image/jpeg', 0.94);
              triggerChange(highDefJpeg);
            }
          } catch {
            const highDefJpeg = canvas.toDataURL('image/jpeg', 0.94);
            triggerChange(highDefJpeg);
          }
        } else {
          triggerChange(event.target?.result as string);
        }
        setIsProcessing(false);
      };
      img.onerror = () => {
        triggerChange(event.target?.result as string);
        setIsProcessing(false);
      };
      img.src = event.target?.result as string;
    };
    reader.onerror = () => setIsProcessing(false);
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      processFile(file);
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-xs font-mono font-bold uppercase text-slate-300">
          {label}
        </label>
      )}

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`space-y-2 rounded-2xl p-2.5 transition-colors ${
          isDragging ? 'bg-[#E06D91]/15 border-2 border-dashed border-[#E06D91]' : 'bg-transparent'
        }`}
      >
        {/* Direct URL input + Upload trigger button */}
        <div className="flex gap-2">
          <input
            type="text"
            value={effectiveValue}
            onChange={(e) => triggerChange(e.target.value)}
            placeholder={placeholder}
            className="flex-1 px-3 py-2 rounded-xl bg-[#18261d] border border-slate-700 text-slate-100 text-xs font-mono focus:border-[#E06D91] focus:outline-none"
          />
          <button
            type="button"
            disabled={isProcessing}
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-2 rounded-xl bg-[#E06D91] hover:bg-[#c54e74] active:scale-95 text-white text-xs font-bold font-syne flex items-center gap-1.5 cursor-pointer shrink-0 transition-all disabled:opacity-50"
          >
            {isProcessing ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
            <span>{isProcessing ? "Processing..." : "Upload File"}</span>
          </button>
          {effectiveValue && (
            <button
              type="button"
              onClick={() => triggerChange('')}
              className="px-2.5 py-2 rounded-xl bg-rose-950/60 text-rose-400 hover:bg-rose-900/80 border border-rose-800/40 text-xs font-mono cursor-pointer transition-colors"
              title="Clear image"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Thumbnail Preview */}
        {effectiveValue ? (
          <div className="relative inline-flex items-center gap-3 rounded-xl overflow-hidden border border-slate-700 bg-[#121814] p-1.5 pr-3 shadow-inner max-w-full">
            <img
              src={effectiveValue}
              alt="Preview"
              className="h-16 w-24 rounded-lg object-cover border border-slate-800 shrink-0 bg-black/40"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="text-[11px] font-mono text-slate-300 space-y-0.5 min-w-0 flex-1">
              <div className="flex items-center gap-1 font-bold text-[#E06D91]">
                <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Image Ready</span>
              </div>
              <p className="text-[10px] text-slate-400 truncate">
                {effectiveValue.startsWith('data:') ? 'Local file attached' : effectiveValue}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-[11px] text-slate-400 font-mono italic">{helpText}</p>
        )}
      </div>
    </div>
  );
};
