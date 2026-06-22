import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { api } from '../lib/api';
import { Lesson } from '../types';
import { Plus, Trash2, BookOpen } from 'lucide-react';

export default function LessonsPage() {
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', content: '' });
  const [createError, setCreateError] = useState('');

  const { data: lessons = [], isLoading } = useQuery<Lesson[]>({
    queryKey: ['lessons'],
    queryFn: () => api.get('/lessons').then((r) => r.data),
  });

  const createMutation = useMutation({
    mutationFn: (data: typeof form) =>
      api.post('/lessons', {
        title: data.title.trim(),
        lesson: data.content.trim() || data.title.trim(),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['lessons'] });
      setShowForm(false);
      setForm({ title: '', content: '' });
      setCreateError('');
    },
    onError: (err: unknown) => {
      const apiErr = err as { response?: { data?: { message?: string } } };
      setCreateError(apiErr.response?.data?.message || 'Could not save lesson.');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/lessons/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['lessons'] }),
  });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Lessons</h1>
          <p className="text-sm text-text-secondary mt-1">
            Distilled insights from your experiments
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center gap-1.5"
        >
          <Plus size={14} /> New Lesson
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h3 className="text-sm font-semibold text-text-primary mb-4">New Lesson</h3>
          {createError && <p className="text-xs text-error mb-3">{createError}</p>}
          <input
            className="input mb-3"
            placeholder="Lesson title"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            autoFocus
          />
          <textarea
            className="input resize-none mb-4"
            rows={4}
            placeholder="What did you learn? What would you do differently?"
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
              {createMutation.isPending ? 'Saving...' : 'Save Lesson'}
            </button>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-12 text-text-muted text-sm">Loading...</div>
      ) : lessons.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen size={32} className="text-text-muted mx-auto mb-3" />
          <p className="text-text-muted text-sm">No lessons recorded yet.</p>
          <p className="text-text-muted text-xs mt-1">
            Complete an experiment to generate your first lesson.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {lessons.map((lesson) => (
            <div key={lesson.id} className="card group flex items-start gap-4">
              <div className="w-8 h-8 bg-accent-muted rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <BookOpen size={14} className="text-accent-hover" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary mb-1">{lesson.title}</p>
                {lesson.content && (
                  <p className="text-xs text-text-secondary leading-relaxed">{lesson.content}</p>
                )}
                <p className="text-xs text-text-muted mt-2">
                  {new Date(lesson.createdAt).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => deleteMutation.mutate(lesson.id)}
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
