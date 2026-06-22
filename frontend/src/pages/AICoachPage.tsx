import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { Thought } from '../types';
import { Bot, Sparkles, Lightbulb, Brain } from 'lucide-react';

export default function AICoachPage() {
  const [selectedThought, setSelectedThought] = useState<number | ''>('');
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { data: thoughts = [] } = useQuery<Thought[]>({
    queryKey: ['thoughts'],
    queryFn: () => api.get('/thoughts').then((r) => r.data),
  });

  const categorize = async (thoughtId: number) => {
    setLoading(true);
    setError('');
    setAnalysis('');
    try {
      const { data } = await api.post('/ai/categorize', { thoughtId });
      setAnalysis(`Category: ${data.aiCategory}`);
    } catch (err: unknown) {
      const apiErr = err as { response?: { data?: { message?: string } } };
      setError(apiErr.response?.data?.message || 'AI analysis failed. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Bot size={18} className="text-accent" />
          <h1 className="text-2xl font-semibold text-text-primary">AI Coach</h1>
        </div>
        <p className="text-sm text-text-secondary">
          Intelligent categorization and insights for your decisions
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="card text-center">
          <div className="w-8 h-8 bg-accent-muted rounded-lg flex items-center justify-center mx-auto mb-3">
            <Sparkles size={14} className="text-accent-hover" />
          </div>
          <p className="text-xs font-medium text-text-primary mb-1">Auto-Categorize</p>
          <p className="text-xs text-text-muted">
            Let AI classify your thoughts as decisions, experiments, or observations
          </p>
        </div>
        <div className="card text-center">
          <div className="w-8 h-8 bg-accent-muted rounded-lg flex items-center justify-center mx-auto mb-3">
            <Brain size={14} className="text-accent-hover" />
          </div>
          <p className="text-xs font-medium text-text-primary mb-1">Pattern Detection</p>
          <p className="text-xs text-text-muted">
            Identify recurring themes across your decision history
          </p>
        </div>
        <div className="card text-center">
          <div className="w-8 h-8 bg-accent-muted rounded-lg flex items-center justify-center mx-auto mb-3">
            <Lightbulb size={14} className="text-accent-hover" />
          </div>
          <p className="text-xs font-medium text-text-primary mb-1">Weekly Synthesis</p>
          <p className="text-xs text-text-muted">
            Get AI-powered summaries of your weekly reviews
          </p>
        </div>
      </div>

      {/* Categorize Section */}
      <div className="card mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={14} className="text-accent" />
          <h2 className="text-sm font-semibold text-text-primary">Categorize a Thought</h2>
        </div>
        <p className="text-xs text-text-secondary mb-4">
          Select a thought and let AI categorize it as a Decision, Experiment, or Observation.
        </p>
        <select
          className="input mb-4"
          value={selectedThought}
          onChange={(e) => setSelectedThought(e.target.value === '' ? '' : Number(e.target.value))}
        >
          <option value="">Select a thought...</option>
          {thoughts.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
        <button
          onClick={() => selectedThought !== '' && categorize(selectedThought as number)}
          disabled={selectedThought === '' || loading}
          className="btn-primary flex items-center gap-2 disabled:opacity-50"
        >
          <Bot size={13} /> {loading ? 'Analyzing...' : 'Analyze with AI'}
        </button>

        {error && (
          <div className="mt-4 bg-red-900/20 border border-red-900/30 rounded-md px-4 py-3">
            <p className="text-xs text-error">{error}</p>
          </div>
        )}

        {analysis && (
          <div className="mt-4 bg-accent-muted/20 border border-accent/20 rounded-md px-4 py-3">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles size={12} className="text-accent" />
              <p className="text-xs text-text-secondary">AI Result</p>
            </div>
            <p className="text-sm text-text-primary">{analysis}</p>
          </div>
        )}
      </div>

      {/* Uncategorized thoughts list */}
      {thoughts.filter((t) => !t.aiCategory).length > 0 && (
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <Bot size={14} className="text-text-muted" />
            <h2 className="text-sm font-semibold text-text-primary">Uncategorized Thoughts</h2>
            <span className="badge badge-yellow ml-auto">
              {thoughts.filter((t) => !t.aiCategory).length} pending
            </span>
          </div>
          <div className="space-y-2">
            {thoughts
              .filter((t) => !t.aiCategory)
              .slice(0, 8)
              .map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <span className="text-sm text-text-secondary truncate">{t.title}</span>
                  <button
                    onClick={() => {
                      setSelectedThought(t.id);
                      categorize(t.id);
                    }}
                    disabled={loading}
                    className="btn-ghost py-1 px-2 text-xs flex items-center gap-1 ml-2 flex-shrink-0 disabled:opacity-50"
                  >
                    <Bot size={11} /> Categorize
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
