import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { api } from '../lib/api';
import { Decision } from '../types';
import { Plus, Trash2 } from 'lucide-react';

const statusColors: Record<string, string> = {
  pending: 'badge-yellow',
  made: 'badge-indigo',
  reviewed: 'badge-green',
  archived: 'badge-gray',
};

export default function DecisionsPage() {
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '' });

  const { data: decisions = [], isLoading } = useQuery<Decision[]>({
    queryKey: ['decisions'],
    queryFn: () => api.get('/decisions').then((r) => r.data),
  });

  const createMutation = useMutation({
    mutationFn: (data: typeof form) =>
      api.post('/decisions', {
        title: data.title.trim(),
        context: data.description,
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['decisions'] });
      setShowForm(false);
      setForm({ title: '', description: '' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/decisions/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['decisions'] }),
  });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Decisions</h1>
          <p className="text-sm text-text-secondary mt-1">Track and review your decisions</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center gap-1.5"
        >
          <Plus size={14} /> New Decision
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h3 className="text-sm font-semibold text-text-primary mb-4">New Decision</h3>
          <input
            className="input mb-3"
            placeholder="Decision title"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            autoFocus
          />
          <textarea
            className="input resize-none mb-4"
            rows={3}
            placeholder="Description (optional)"
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          />
          <div className="flex gap-2 justify-end">
            <button onClick={() => setShowForm(false)} className="btn-ghost">
              Cancel
            </button>
            <button
              onClick={() => createMutation.mutate(form)}
              disabled={!form.title.trim() || createMutation.isPending}
              className="btn-primary disabled:opacity-50"
            >
              {createMutation.isPending ? 'Saving...' : 'Create'}
            </button>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-12 text-text-muted text-sm">Loading...</div>
      ) : decisions.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-text-muted text-sm">No active decisions yet.</p>
          <p className="text-text-muted text-xs mt-1">Turn a thought into a decision.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {decisions.map((d) => (
            <div key={d.id} className="card group flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-text-primary">{d.title}</p>
                  <span className={`badge ${statusColors[d.status] || 'badge-gray'}`}>
                    {d.status}
                  </span>
                </div>
                {d.description && (
                  <p className="text-xs text-text-secondary line-clamp-2">{d.description}</p>
                )}
                {d.confidence !== undefined && d.confidence !== null && (
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-text-muted">Confidence:</span>
                    <div className="flex-1 max-w-24 h-1.5 bg-bg-elevated rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full"
                        style={{ width: `${d.confidence}%` }}
                      />
                    </div>
                    <span className="text-xs text-text-secondary">{d.confidence}%</span>
                  </div>
                )}
                <p className="text-xs text-text-muted mt-2">
                  {new Date(d.createdAt).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => deleteMutation.mutate(d.id)}
                className="btn-ghost p-1.5 hover:text-error opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
