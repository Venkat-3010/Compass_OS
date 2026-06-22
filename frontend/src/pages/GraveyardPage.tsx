import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { Thought, Decision } from '../types';
import { Skull, GitBranch, Inbox } from 'lucide-react';

export default function GraveyardPage() {
  const { data: thoughts = [], isLoading: thoughtsLoading } = useQuery<Thought[]>({
    queryKey: ['thoughts'],
    queryFn: () => api.get('/thoughts').then((r) => r.data),
  });

  const { data: decisions = [], isLoading: decisionsLoading } = useQuery<Decision[]>({
    queryKey: ['decisions'],
    queryFn: () => api.get('/decisions').then((r) => r.data),
  });

  const archivedThoughts = thoughts.filter((t) => t.status === 'archived');
  const archivedDecisions = decisions.filter((d) => d.status === 'archived');
  const isLoading = thoughtsLoading || decisionsLoading;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Skull size={20} className="text-text-secondary" />
          <h1 className="text-2xl font-semibold text-text-primary">Graveyard</h1>
        </div>
        <p className="text-sm text-text-secondary mt-1">
          Archived thoughts and decisions — laid to rest, but not forgotten
        </p>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-text-muted text-sm">Loading...</div>
      ) : archivedThoughts.length === 0 && archivedDecisions.length === 0 ? (
        <div className="text-center py-16">
          <Skull size={40} className="text-text-muted mx-auto mb-4 opacity-40" />
          <p className="text-text-muted text-sm">The graveyard is empty.</p>
          <p className="text-text-muted text-xs mt-1">
            Archived thoughts and decisions will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {archivedThoughts.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-3">
                <Inbox size={14} className="text-text-muted" />
                <h2 className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Archived Thoughts ({archivedThoughts.length})
                </h2>
              </div>
              <div className="space-y-2">
                {archivedThoughts.map((thought) => (
                  <div
                    key={thought.id}
                    className="card opacity-60 hover:opacity-80 transition-opacity"
                  >
                    <p className="text-sm font-medium text-text-primary line-through decoration-text-muted">
                      {thought.title}
                    </p>
                    {thought.content && (
                      <p className="text-xs text-text-muted mt-1 line-clamp-2">{thought.content}</p>
                    )}
                    <p className="text-xs text-text-muted mt-2">
                      Archived {new Date(thought.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {archivedDecisions.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-3">
                <GitBranch size={14} className="text-text-muted" />
                <h2 className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Archived Decisions ({archivedDecisions.length})
                </h2>
              </div>
              <div className="space-y-2">
                {archivedDecisions.map((decision) => (
                  <div
                    key={decision.id}
                    className="card opacity-60 hover:opacity-80 transition-opacity"
                  >
                    <p className="text-sm font-medium text-text-primary line-through decoration-text-muted">
                      {decision.title}
                    </p>
                    {decision.description && (
                      <p className="text-xs text-text-muted mt-1 line-clamp-2">
                        {decision.description}
                      </p>
                    )}
                    {decision.outcome && (
                      <div className="mt-2 bg-bg-elevated rounded-md px-3 py-1.5">
                        <p className="text-xs text-text-muted">Outcome: {decision.outcome}</p>
                      </div>
                    )}
                    <p className="text-xs text-text-muted mt-2">
                      Archived {new Date(decision.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
