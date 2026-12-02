import { useEffect, useRef, useState } from 'react';
import type { DragEvent } from 'react';
import { CheckCircle2, Image as ImageIcon, Loader2, Upload, X } from 'lucide-react';

type UploadStatus = 'idle' | 'uploading' | 'done';

const MAX_SIZE = 5 * 1024 * 1024;

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ImageUploadDemo() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<UploadStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  useEffect(() => {
    if (status !== 'uploading') return;
    if (progress >= 100) {
      setStatus('done');
      return;
    }
    const id = window.setTimeout(() => {
      setProgress((value) => Math.min(100, value + 10));
    }, 110);
    return () => window.clearTimeout(id);
  }, [status, progress]);

  const acceptFile = (nextFile: File | undefined) => {
    if (!nextFile) return;
    if (!nextFile.type.startsWith('image/')) {
      setError('Please choose an image file (PNG, JPG, WebP, or GIF).');
      return;
    }
    if (nextFile.size > MAX_SIZE) {
      setError('That image is larger than the 5 MB demo limit.');
      return;
    }
    setError(null);
    setStatus('idle');
    setProgress(0);
    setFile(nextFile);
    setPreview(URL.createObjectURL(nextFile));
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    acceptFile(event.dataTransfer.files?.[0]);
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setProgress(0);
    setStatus('idle');
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-2xl border border-white/10 bg-[#0f0f14] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <ImageIcon size={16} className="text-orange-400" /> Image upload
          </div>
          <span className="rounded-full border border-white/10 bg-black/30 px-2.5 py-1 text-[10px] text-slate-400">
            Demo only
          </span>
        </div>

        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`mt-4 flex min-h-[210px] flex-col items-center justify-center rounded-xl border border-dashed p-5 text-center transition ${
            dragging ? 'border-orange-400/70 bg-orange-400/5' : 'border-white/20 bg-black/20'
          }`}
        >
          {preview ? (
            <div className="w-full">
              <img
                src={preview}
                alt="Selected upload preview"
                className="mx-auto max-h-40 rounded-lg border border-white/10 object-contain"
              />
              <p className="mt-3 truncate text-xs text-slate-300">{file?.name}</p>
              <p className="mt-0.5 text-[11px] text-slate-500">{file ? formatSize(file.size) : ''}</p>
            </div>
          ) : (
            <>
              <span className="rounded-full border border-orange-400/30 bg-orange-400/10 p-3 text-orange-300">
                <Upload size={20} />
              </span>
              <p className="mt-3 text-sm font-medium text-white">Drop an image here</p>
              <p className="mt-1 text-xs text-slate-400">PNG, JPG, WebP, or GIF · up to 5 MB</p>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="mt-3 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-slate-200 transition hover:border-orange-400/60 hover:text-orange-300"
              >
                Choose file
              </button>
            </>
          )}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => acceptFile(event.target.files?.[0])}
          />
        </div>

        {error && <p className="mt-2 text-xs text-rose-300">{error}</p>}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (!file || status === 'uploading') return;
              setProgress(0);
              setStatus('uploading');
            }}
            disabled={!file || status === 'uploading'}
            className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-semibold text-[#0b0b0f] transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === 'uploading' ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
            {status === 'uploading' ? 'Uploading' : status === 'done' ? 'Upload again' : 'Simulate upload'}
          </button>
          {file && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-300 transition hover:border-rose-400/50 hover:text-rose-300"
            >
              <X size={13} /> Remove
            </button>
          )}
        </div>

        {status !== 'idle' && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>{status === 'done' ? 'Upload complete' : 'Transferring file'}</span>
              <span>{progress}%</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-orange-400 transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            {status === 'done' && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-emerald-300">
                <CheckCircle2 size={13} /> Simulated successfully — no file left this browser.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121218] p-5 sm:p-6">
        <p className="text-xs tracking-[0.25em] text-orange-400">HOW THE REAL ENDPOINT WORKS</p>
        <ol className="mt-3 space-y-3 text-sm text-slate-300">
          <li>1. The admin dashboard selects an image and sends multipart form data.</li>
          <li>2. Express routes the request through JWT middleware before Multer runs.</li>
          <li>3. Multer writes the file to <code className="rounded bg-black/40 px-1 py-0.5 text-orange-300">backend/uploads</code>.</li>
          <li>4. The returned URL is saved on a profile or project record.</li>
        </ol>

        <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-black/40">
          <div className="border-b border-white/10 px-3 py-2 text-[10px] tracking-wider text-slate-500">
            ENDPOINT
          </div>
          <pre className="overflow-x-auto p-3 text-[10px] leading-relaxed text-slate-300">
            <code>{`POST /api/upload
Authorization: admin cookie
Content-Type: multipart/form-data

file: <selected image>`}</code>
          </pre>
        </div>

        <p className="mt-4 rounded-lg border border-white/10 bg-black/30 p-3 text-[11px] leading-relaxed text-slate-400">
          This preview is local only. Real uploads require an authenticated admin session, the same one used by the
          dashboard at /admin.
        </p>
      </div>
    </div>
  );
}

export default ImageUploadDemo;
