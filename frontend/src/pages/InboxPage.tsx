import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { api } from '../lib/api';
import { Thought } from '../types';
import { Trash2, Bot, GitBranch, Plus } from 'lucide-react';

export default function InboxPage() {
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', content: '' });
  const [createError, setCreateError] = useState('');

  const { data: thoughts = [], isLoading } = useQuery<Thought[]>({
    queryKey: ['thoughts'],
    queryFn: () => api.get('/thoughts').then((r) => r.data),
  });

  const createMutation = useMutation({
    mutationFn: (data: { title: string; content: string }) =>
      api.post('/thoughts', {
        title: data.title.trim(),
        description: data.content.trim() || data.title.trim(),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['thoughts'] });
      setShowForm(false);
      setForm({ title: '', content: '' });
      setCreateError('');
    },
    onError: (err: unknown) => {
      const apiErr = err as { response?: { data?: { message?: string } } };
      setCreateError(apiErr.response?.data?.message || 'Could not capture thought.');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/thoughts/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['thoughts'] }),
  });

  const categorizeMutation = useMutation({
    mutationFn: (thoughtId: number) => api.post('/ai/categorize', { thoughtId }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['thoughts'] }),
  });

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Inbox</h1>
          <p className="text-sm text-text-secondary mt-1">Capture and process your thoughts</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center gap-1.5"
        >
          <Plus size={14} /> New Thought
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h3 className="text-sm font-semibold text-text-primary mb-4">New Thought</h3>
          {createError && <p className="text-xs text-error mb-3">{createError}</p>}
          <input
            className="input mb-3"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            autoFocus
          />
          <textarea
            className="input resize-none mb-4"
            rows={3}
            placeholder="Content (optional)"
            value={form.content}
            onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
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
              {createMutation.isPending ? 'Saving...' : 'Capture'}
            </button>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-12 text-text-muted text-sm">Loading...</div>
      ) : thoughts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-text-muted text-sm">No thoughts yet.</p>
          <p className="text-text-muted text-xs mt-1">Capture your first one to get started.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {thoughts.map((thought) => (
            <div key={thought.id} className="card flex items-start gap-4 group">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary">{thought.title}</p>
                {thought.content && (
                  <p className="text-xs text-text-secondary mt-1 line-clamp-2">
                    {thought.content}
                  </p>
                )}
                <div className="flex items-center gap-2 mt-2">
                  {thought.aiCategory ? (
                    <span className="badge badge-indigo">{thought.aiCategory}</span>
                  ) : (
                    <span className="badge badge-gray">Uncategorized</span>
                  )}
                  <span className="text-xs text-text-muted">
                    {new Date(thought.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => categorizeMutation.mutate(thought.id)}
                  className="btn-ghost p-1.5"
                  title="Categorize with AI"
                >
                  <Bot size={13} />
                </button>
                <button className="btn-ghost p-1.5" title="Convert to Decision">
                  <GitBranch size={13} />
                </button>
                <button
                  onClick={() => deleteMutation.mutate(thought.id)}
                  className="btn-ghost p-1.5 hover:text-error"
                  title="Delete"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
