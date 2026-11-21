import { 
  FolderKanban, 
  Users, 
  ListChecks, 
  CalendarCheck2, 
  CheckCircle2, 
  Sparkles,
  ArrowUpRight,
  Clock3
} from "lucide-react";

export default function HeroIllustration() {
  return (
    <div className="illustration relative z-10 hidden lg:block w-[520px] h-[480px] shrink-0">

      {/* CERCLES - rotation lente */}
      <div className="absolute top-1/2 left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line animate-spin-slow"></div>
      <div className="absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/50"></div>

      {/* CARTE CENTRALE - flotte doucement */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[210px] rounded-2xl border border-line bg-surface p-5 shadow-[0_0_60px_var(--color-primary)]/20 animate-float">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-on-primary">
          <FolderKanban className="h-6 w-6" />
        </div>
        <p className="pt-4 text-base font-semibold text-on-background">Website Redesign</p>
        <p className="text-xs text-muted">8 members • 24 tasks</p>
        
        {/* BARRE QUI SE REMPLIT AU CHARGEMENT */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-muted">
            <span>Progress</span>
            <span className="text-primary">78%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-lowest">
            <div className="h-full rounded-full bg-primary animate-progress"></div>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-lg bg-primary-container px-3 py-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-xs font-medium text-primary">78% completed</span>
        </div>
      </div>

      {/* CARTE ÉQUIPE - flotte avec délai, donc pas en même temps que la centrale */}
      <div className="absolute top-0 right-0 flex w-[200px] items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-xl animate-float-delayed">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
          <Users className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-on-background">Team Active</p>
          <p className="flex items-center gap-1 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse"></span>
            3 online now
          </p>
        </div>
        <ArrowUpRight className="ml-auto h-4 w-4 text-muted" />
      </div>

      {/* CARTE TÂCHE - flotte lentement */}
      <div className="absolute bottom-4 left-0 flex w-[230px] items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-xl animate-float-slow">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-success-container text-success">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-on-background">Task Done</p>
          <p className="text-xs text-muted">Design homepage</p>
        </div>
        <ListChecks className="ml-auto h-4 w-4 text-muted" />
      </div>

      {/* CARTE DEADLINE - flotte avec délai */}
      <div className="absolute bottom-16 right-4 flex w-[190px] items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-xl animate-float-delayed">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-warning-container text-warning">
          <CalendarCheck2 className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-on-background">Deadline</p>
          <p className="flex items-center gap-1 text-xs text-muted">
            <Clock3 className="h-3 w-3" />
            In 2 days
          </p>
        </div>
      </div>

      {/* BADGE LIVE - pulse */}
      <div className="absolute top-10 left-6 flex items-center gap-2 rounded-full border border-line bg-surface-lowest px-3 py-1.5 shadow-lg animate-float">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
        </span>
        <span className="text-xs font-medium text-on-background">Live Collaboration</span>
      </div>

    </div>
  );
}