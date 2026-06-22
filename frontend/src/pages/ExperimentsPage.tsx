import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { api } from '../lib/api';
import { Experiment } from '../types';
import { Plus, Trash2, FlaskConical } from 'lucide-react';

const statusColors: Record<string, string> = {
  active: 'badge-green',
  completed: 'badge-indigo',
  cancelled: 'badge-gray',
};

export default function ExperimentsPage() {
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', hypothesis: '', metric: '' });

  const { data: experiments = [], isLoading } = useQuery<Experiment[]>({
    queryKey: ['experiments'],
    queryFn: () => api.get('/experiments').then((r) => r.data),
  });

  const createMutation = useMutation({
    mutationFn: (data: typeof form) =>
      api.post('/experiments', {
        title: data.title.trim(),
        hypothesis: data.hypothesis,
        metricName: data.metric,
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['experiments'] });
      setShowForm(false);
      setForm({ title: '', hypothesis: '', metric: '' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/experiments/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['experiments'] }),
  });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Experiments</h1>
          <p className="text-sm text-text-secondary mt-1">
            Test your hypotheses and track results
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center gap-1.5"
        >
          <Plus size={14} /> New Experiment
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h3 className="text-sm font-semibold text-text-primary mb-4">New Experiment</h3>
          <input
            className="input mb-3"
            placeholder="Experiment title"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            autoFocus
          />
          <textarea
            className="input resize-none mb-3"
            rows={2}
            placeholder="Hypothesis (optional) — What do you expect to happen?"
            value={form.hypothesis}
            onChange={(e) => setForm((f) => ({ ...f, hypothesis: e.target.value }))}
          />
          <input
            className="input mb-4"
            placeholder="Success metric (optional) — How will you measure success?"
            value={form.metric}
            onChange={(e) => setForm((f) => ({ ...f, metric: e.target.value }))}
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
      ) : experiments.length === 0 ? (
        <div className="text-center py-12">
          <FlaskConical size={32} className="text-text-muted mx-auto mb-3" />
          <p className="text-text-muted text-sm">No experiments yet.</p>
          <p className="text-text-muted text-xs mt-1">
            Run an experiment to validate your decisions.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {experiments.map((exp) => (
            <div key={exp.id} className="card group flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-text-primary">{exp.title}</p>
                  <span className={`badge ${statusColors[exp.status] || 'badge-gray'}`}>
                    {exp.status}
                  </span>
                </div>
                {exp.hypothesis && (
                  <div className="mt-2">
                    <p className="text-xs text-text-muted mb-0.5">Hypothesis</p>
                    <p className="text-xs text-text-secondary line-clamp-2">{exp.hypothesis}</p>
                  </div>
                )}
                {exp.metric && (
                  <div className="mt-2">
                    <p className="text-xs text-text-muted mb-0.5">Metric</p>
                    <p className="text-xs text-text-secondary">{exp.metric}</p>
                  </div>
                )}
                {exp.result && (
                  <div className="mt-2 bg-bg-elevated rounded-md px-3 py-2">
                    <p className="text-xs text-text-muted mb-0.5">Result</p>
                    <p className="text-xs text-text-primary">{exp.result}</p>
                  </div>
                )}
                <p className="text-xs text-text-muted mt-2">
                  {new Date(exp.createdAt).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => deleteMutation.mutate(exp.id)}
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
