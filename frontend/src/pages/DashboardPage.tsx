import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { Thought, Decision, Experiment, Lesson, Review } from '../types';
import { GitBranch, FlaskConical, Inbox, BookOpen, TrendingUp } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: number | string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  accent?: string;
}

function StatCard({ label, value, icon: Icon, accent }: StatCardProps) {
  return (
    <div className="card flex items-center gap-4">
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center ${accent || 'bg-accent-muted'}`}
      >
        <Icon size={18} className="text-accent-hover" />
      </div>
      <div>
        <p className="text-2xl font-semibold text-text-primary">{value}</p>
        <p className="text-xs text-text-secondary mt-0.5">{label}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { data: thoughts = [] } = useQuery<Thought[]>({
    queryKey: ['thoughts'],
    queryFn: () => api.get('/thoughts').then((r) => r.data),
  });
  const { data: decisions = [] } = useQuery<Decision[]>({
    queryKey: ['decisions'],
    queryFn: () => api.get('/decisions').then((r) => r.data),
  });
  const { data: experiments = [] } = useQuery<Experiment[]>({
    queryKey: ['experiments'],
    queryFn: () => api.get('/experiments').then((r) => r.data),
  });
  const { data: lessons = [] } = useQuery<Lesson[]>({
    queryKey: ['lessons'],
    queryFn: () => api.get('/lessons').then((r) => r.data),
  });
  const { data: reviews = [] } = useQuery<Review[]>({
    queryKey: ['reviews'],
    queryFn: () => api.get('/reviews').then((r) => r.data),
  });

  const latestReview = reviews[0];
  const focusScore = latestReview?.focusScore ?? 0;
  const inboxCount = thoughts.filter((t) => t.status === 'inbox').length;
  const activeExperiments = experiments.filter((e) => e.status === 'active').length;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-text-primary">Dashboard</h1>
        <p className="text-sm text-text-secondary mt-1">Your decision environment at a glance</p>
      </div>

      {/* Focus Score Ring */}
      <div className="card mb-6 flex items-center gap-8">
        <div className="relative w-24 h-24 flex-shrink-0">
          <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#2a2a35" strokeWidth="8" />
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#6366f1"
              strokeWidth="8"
              strokeDasharray={`${focusScore * 2.51} 251`}
              strokeLinecap="round"
              style={{ transition: 'stroke-dasharray 0.8s ease' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-semibold text-text-primary">{focusScore}</span>
          </div>
        </div>
        <div>
          <p className="text-xs text-text-secondary uppercase tracking-wider font-medium mb-1">
            Focus Score
          </p>
          <p className="text-text-primary text-sm">Based on your latest weekly review</p>
          {latestReview && (
            <p className="text-xs text-text-muted mt-1">
              Week of {new Date(latestReview.weekStart).toLocaleDateString()}
            </p>
          )}
        </div>
        <div className="ml-auto">
          <div className="flex items-center gap-1.5 text-success text-sm">
            <TrendingUp size={14} />
            <span>On track</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Inbox" value={inboxCount} icon={Inbox} />
        <StatCard label="Decisions" value={decisions.length} icon={GitBranch} />
        <StatCard label="Active Experiments" value={activeExperiments} icon={FlaskConical} />
        <StatCard label="Lessons Learned" value={lessons.length} icon={BookOpen} />
      </div>

      {/* Latest Lesson */}
      {lessons.length > 0 && (
        <div className="card mb-6">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen size={14} className="text-accent" />
            <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">
              Latest Lesson
            </p>
          </div>
          <p className="text-sm font-medium text-text-primary">{lessons[0].title}</p>
          {lessons[0].content && (
            <p className="text-sm text-text-secondary mt-1 line-clamp-2">{lessons[0].content}</p>
          )}
          <p className="text-xs text-text-muted mt-2">
            {new Date(lessons[0].createdAt).toLocaleDateString()}
          </p>
        </div>
      )}

      {/* Recent Thoughts */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Inbox size={14} className="text-accent" />
            <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">
              Recent Inbox
            </p>
          </div>
          {inboxCount > 0 && (
            <span className="badge badge-indigo">{inboxCount} unprocessed</span>
          )}
        </div>
        {thoughts.slice(0, 5).length === 0 ? (
          <p className="text-sm text-text-muted text-center py-4">
            No thoughts yet. Capture your first one.
          </p>
        ) : (
          <div className="space-y-2">
            {thoughts.slice(0, 5).map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <span className="text-sm text-text-primary">{t.title}</span>
                {t.aiCategory && <span className="badge badge-indigo">{t.aiCategory}</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
