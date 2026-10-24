import { useRef, useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';
import Cover, { WIDE } from './Cover';

const MAX_SIDE = 1600;

// Phone photos are several MB; shrink to a web-sized JPEG before upload.
async function toJpeg(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
  return { file: new File([blob], 'cover.jpg', { type: 'image/jpeg' }), width: bitmap.width, height: bitmap.height };
}

// value: { file, preview, width, height } | { remove: true } | undefined (unchanged). currentUrl is the saved cover, if any.
export default function CoverInput({ currentUrl, value, onChange, disabled }) {
  const input = useRef(null);
  const [error, setError] = useState('');
  const shown = value?.file ? value.preview : value?.remove ? null : currentUrl;
  const wide = value?.file ? value.width / value.height >= WIDE : null;

  const pick = async (file) => {
    if (!file) return;
    setError('');
    try {
      const { file: jpeg, width, height } = await toJpeg(file);
      onChange({ file: jpeg, preview: URL.createObjectURL(jpeg), width, height });
    } catch {
      setError('That image could not be read. Try a JPG or PNG.');
    }
  };

  return (
    <div className="flex flex-wrap items-start gap-4">
      <div className="w-full max-w-[280px] shrink-0 sm:w-64">
        {shown ? (
          // The preview is the real list card picture, so what the admin sees is what readers get.
          <Cover key={shown} note={{ cover_url: shown }} className="aspect-video rounded-xl shadow-1" />
        ) : (
          <div className="well flex aspect-video items-center justify-center text-ink3">
            <ImagePlus size={22} />
          </div>
        )}
        {shown && (
          <p className="mt-1.5 text-xs text-ink3">
            {value?.file ? `${value.width} × ${value.height} · ` : ''}
            {wide === false ? 'shown whole on a soft backdrop' : wide ? 'fills the card' : 'as it appears in the list'}
          </p>
        )}
      </div>

      <div className="min-w-0 flex-1 basis-56">
        <p className="text-sm leading-relaxed text-ink2">
          {shown
            ? 'Shown on the notes list instead of the YouTube thumbnail.'
            : 'Optional. Without one, the YouTube thumbnail is used.'}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-ink3">
          Best as a wide picture, 1600 × 900 pixels (16:9) or larger, which fills the card edge to edge.
          Square posters are shown whole with a blurred backdrop on each side.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" disabled={disabled} className="btn-soft !py-2" onClick={() => input.current.click()}>
            <ImagePlus size={16} /> {shown ? 'Replace image' : 'Choose image'}
          </button>
          {shown && (
            <button
              type="button"
              disabled={disabled}
              className="btn-ghost !py-2 hover:!bg-danger-soft hover:!text-danger"
              onClick={() => onChange(currentUrl ? { remove: true } : undefined)}
            >
              <Trash2 size={16} /> Remove
            </button>
          )}
        </div>
        {error && <p className="mt-2 text-xs font-medium text-danger">{error}</p>}
      </div>

      <input
        ref={input}
        type="file"
        hidden
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => {
          pick(e.target.files[0]);
          e.target.value = '';
        }}
      />
    </div>
  );
}
