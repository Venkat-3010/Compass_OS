import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { api } from '../lib/api';
import { Review } from '../types';
import { Plus, Trash2, RotateCcw } from 'lucide-react';

export default function ReviewsPage() {
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ weekStart: '', summary: '', focusScore: 50 });
  const [createError, setCreateError] = useState('');

  const { data: reviews = [], isLoading } = useQuery<Review[]>({
    queryKey: ['reviews'],
    queryFn: () => api.get('/reviews').then((r) => r.data),
  });

  const createMutation = useMutation({
    mutationFn: (data: typeof form) =>
      api.post('/reviews', {
        reviewDate: data.weekStart,
        wins: data.summary,
        lessonsLearned: `Focus score: ${data.focusScore}`,
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['reviews'] });
      setShowForm(false);
      setForm({ weekStart: '', summary: '', focusScore: 50 });
      setCreateError('');
    },
    onError: (err: unknown) => {
      const apiErr = err as { response?: { data?: { message?: string } } };
      setCreateError(apiErr.response?.data?.message || 'Could not save review.');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/reviews/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['reviews'] }),
  });

  const getFocusColor = (score: number) => {
    if (score >= 75) return 'text-success';
    if (score >= 50) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Weekly Reviews</h1>
          <p className="text-sm text-text-secondary mt-1">Reflect and calibrate your direction</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center gap-1.5"
        >
          <Plus size={14} /> New Review
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h3 className="text-sm font-semibold text-text-primary mb-4">New Weekly Review</h3>
          {createError && <p className="text-xs text-error mb-3">{createError}</p>}
          <div className="mb-3">
            <label className="block text-xs font-medium text-text-secondary mb-1.5">
              Week Start Date
            </label>
            <input
              type="date"
              className="input"
              value={form.weekStart}
              onChange={(e) => setForm((f) => ({ ...f, weekStart: e.target.value }))}
            />
          </div>
          <div className="mb-3">
            <label className="block text-xs font-medium text-text-secondary mb-1.5">
              Focus Score: <span className="text-text-primary font-semibold">{form.focusScore}</span>
            </label>
            <input
              type="range"
              min={0}
              max={100}
              className="w-full accent-accent"
              value={form.focusScore}
              onChange={(e) => setForm((f) => ({ ...f, focusScore: Number(e.target.value) }))}
            />
            <div className="flex justify-between text-xs text-text-muted mt-1">
              <span>0</span>
              <span>50</span>
              <span>100</span>
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-xs font-medium text-text-secondary mb-1.5">Summary</label>
            <textarea
              className="input resize-none"
              rows={4}
              placeholder="What went well? What slowed you down? What will you change?"
              value={form.summary}
              onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
            />
          </div>
          <div className="flex gap-2 justify-end">
            <button onClick={() => setShowForm(false)} className="btn-ghost">
              Cancel
            </button>
            <button
              onClick={() => createMutation.mutate(form)}
              disabled={!form.weekStart || createMutation.isPending}
              className="btn-primary disabled:opacity-50"
            >
              {createMutation.isPending ? 'Saving...' : 'Save Review'}
            </button>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-12 text-text-muted text-sm">Loading...</div>
      ) : reviews.length === 0 ? (
        <div className="text-center py-12">
          <RotateCcw size={32} className="text-text-muted mx-auto mb-3" />
          <p className="text-text-muted text-sm">No reviews yet.</p>
          <p className="text-text-muted text-xs mt-1">
            Start your first weekly review to track your progress.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="card group flex items-start gap-6">
              <div className="flex-shrink-0 text-center">
                <div
                  className={`text-3xl font-bold ${getFocusColor(review.focusScore ?? 0)}`}
                >
                  {review.focusScore ?? 0}
                </div>
                <p className="text-xs text-text-muted">focus</p>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary mb-1">
                  Week of {new Date(review.weekStart).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
                {review.summary && (
                  <p className="text-xs text-text-secondary leading-relaxed line-clamp-3">
                    {review.summary}
                  </p>
                )}
                {review.aiSynthesis && (
                  <div className="mt-3 bg-accent-muted/30 border border-accent/20 rounded-md px-3 py-2">
                    <p className="text-xs text-text-muted mb-1">AI Synthesis</p>
                    <p className="text-xs text-text-secondary">{review.aiSynthesis}</p>
                  </div>
                )}
                <p className="text-xs text-text-muted mt-2">
                  {new Date(review.createdAt).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => deleteMutation.mutate(review.id)}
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
