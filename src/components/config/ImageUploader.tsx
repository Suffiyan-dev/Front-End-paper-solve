import React, { useCallback, useEffect, useState } from 'react';
import { ImageUp, X, AlertCircle, Send } from 'lucide-react';
import { Button } from '../ui/Button';

type UploadState = 'IDLE' | 'PREVIEW' | 'PROCESSING' | 'ERROR';

interface ImageUploaderProps {
  onSolve: (image: File, instructions: string) => Promise<void>;
  onSwitchToText: () => void;
  /** Solving needs a subject and marks first; the button waits until they are set. */
  disabled?: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onSolve, onSwitchToText, disabled }) => {
  const [state, setState] = useState<UploadState>('IDLE');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [instructions, setInstructions] = useState('');
  const [dragging, setDragging] = useState(false);

  useEffect(() => () => { if (previewUrl) URL.revokeObjectURL(previewUrl); }, [previewUrl]);

  const handleFile = useCallback((selectedFile: File | null) => {
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setState('PREVIEW');
    } else if (selectedFile) {
      setState('ERROR');
    }
  }, []);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0] || null);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0] || null);
  };

  const handleRemove = () => {
    setFile(null);
    setPreviewUrl(null);
    setInstructions('');
    setState('IDLE');
  };

  const startSolving = async () => {
    if (!file) return;
    setState('PROCESSING');
    try {
      await onSolve(file, instructions);
    } catch {
      setState('ERROR');
    }
  };

  return (
    <div className="w-full">
      {state === 'IDLE' && (
        <label
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`flex min-h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-card border border-dashed p-6 text-center motion-calm focus-within:border-accent hover:border-muted ${dragging ? 'border-accent bg-accent-soft' : 'border-rule-2 bg-paper-3'}`}
        >
          <ImageUp aria-hidden="true" size={24} className="text-muted" />
          <span className="text-md font-medium text-ink">Take or choose a photo of the question</span>
          <span className="text-sm text-muted">PNG, JPG or a screenshot. Keep the whole question in the frame.</span>
          <input type="file" className="visually-hidden" accept="image/*" onChange={onFileChange} />
        </label>
      )}

      {state === 'PREVIEW' && (
        <div className="reveal flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-card border border-rule bg-paper-3">
            {previewUrl && (
              <img src={previewUrl} alt="Your question photo" width={640} height={360} decoding="async" className="aspect-video w-full object-contain" />
            )}
            <button
              type="button"
              onClick={handleRemove}
              aria-label="Remove the photo"
              className="absolute right-2 top-2 grid h-10 w-10 place-items-center rounded-pill border border-rule-2 bg-paper-2 text-ink motion-calm hover:border-muted"
            >
              <X aria-hidden="true" size={16} />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="photo-instructions" className="text-sm text-muted">Anything to add? Optional</label>
            <textarea
              id="photo-instructions"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="For example: only part (b), worth 3 marks"
              rows={2}
              className="w-full resize-none rounded-pill border border-rule-2 bg-paper-3 p-3 text-md text-ink placeholder:text-muted motion-calm focus-visible:border-accent"
            />
          </div>
          <Button size="lg" className="w-full" onClick={startSolving} disabled={disabled}>
            Solve from the photo <Send aria-hidden="true" size={18} />
          </Button>
        </div>
      )}

      {state === 'PROCESSING' && (
        <div role="status" className="flex min-h-40 items-center justify-center rounded-card border border-rule bg-paper-3 p-6 text-md text-ink-2">
          Opening the workspace…
        </div>
      )}

      {state === 'ERROR' && (
        <div role="alert" className="flex flex-col items-start gap-4 rounded-card border border-rule bg-paper-3 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle aria-hidden="true" size={20} className="mt-0.5 shrink-0 text-bad" />
            <div>
              <h3 className="text-md font-medium text-ink">That file couldn't be used</h3>
              <p className="mt-1 text-md text-ink-2">Choose a clear photo or screenshot of the question, in good light.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => setState('IDLE')}>Try another photo</Button>
            <Button variant="ghost" onClick={onSwitchToText}>Type the question instead</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
