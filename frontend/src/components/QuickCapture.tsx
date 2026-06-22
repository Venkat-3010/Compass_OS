import { useState } from 'react';
import { X } from 'lucide-react';
import { api } from '../lib/api';

interface Props { onClose: () => void; }

export default function QuickCapture({ onClose }: Props) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    if (!title.trim()) return;
    setSaving(true);
    setError('');
    try {
      await api.post('/thoughts', {
        title: title.trim(),
        description: content.trim() || title.trim(),
      });
      onClose();
    } catch (e: unknown) {
      const apiErr = e as { response?: { data?: { message?: string } } };
      setError(apiErr.response?.data?.message || 'Capture failed. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-start justify-center pt-24 z-50"
      onClick={onClose}
    >
      <div className="card w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-text-primary">Quick Capture</h2>
          <button onClick={onClose} className="btn-ghost p-1"><X size={14} /></button>
        </div>
        {error && <p className="text-xs text-error mb-3">{error}</p>}
        <input
          autoFocus
          className="input mb-3"
          placeholder="What's on your mind?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSave()}
        />
        <textarea
          className="input resize-none mb-4"
          rows={3}
          placeholder="Add more context... (optional)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="btn-ghost">Cancel</button>
          <button
            onClick={handleSave}
            disabled={saving || !title.trim()}
            className="btn-primary disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Capture'}
          </button>
        </div>
      </div>
    </div>
  );
}
