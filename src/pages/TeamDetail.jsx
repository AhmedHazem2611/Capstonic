import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { PageHeader, StatBadge, statusColor } from "@/components/common";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Star, EnvelopeSimple, FolderOpen } from "@phosphor-icons/react";
import { Progress } from "@/components/ui/progress";

export default function TeamDetail() {
  const { id } = useParams();
  const [team, setTeam] = useState(null);

  useEffect(() => {
    api.get(`/teams`).then(r => setTeam(r.data.find(t => t.id === id) || null));
  }, [id]);

  if (!team) return <div className="p-8 text-muted-foreground">Loading…</div>;

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <Link to="/teams" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft size={14}/> Back to Teams
      </Link>
      <PageHeader
        overline={team.class_name}
        title={team.name}
        actions={
          <div className="flex gap-2">
            <StatBadge color={statusColor(team.status)}>{team.status}</StatBadge>
          </div>
        }
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 p-6 bg-card border-border">
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-4">Team Roster</div>
          <div className="space-y-4">
            {team.members.map((m, i) => (
              <div key={i} className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-mono text-xs text-primary">
                    {m.split(" ").map(n=>n[0]).slice(0,2).join("")}
                  </div>
                  <div className="font-medium text-sm">{m}</div>
                </div>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <EnvelopeSimple size={14}/> Student
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-6 bg-card border-border">
            <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-2">Oversight</div>
            <div className="space-y-4">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Supervisor</div>
                <div className="text-sm font-medium">{team.supervisor}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Class Code</div>
                <div className="font-mono text-sm">{team.class_name}</div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card border-border">
            <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-2">Performance</div>
            <div className="mb-4">
              <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                <span>Score</span><span>{team.score}/100</span>
              </div>
              <Progress value={team.score} className="h-1.5"/>
            </div>
            {team.grade && (
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                <div className="text-xs text-muted-foreground">Current Grade:</div>
                <div className="flex items-center gap-1">
                  <Star size={16} weight="fill" className="text-primary"/>
                  <span className="font-mono font-bold text-lg">{team.grade}</span>
                </div>
              </div>
            )}
          </Card>

          {team.project_id && (
            <Link to={`/projects/${team.project_id}`} className="block">
              <Card className="p-4 bg-primary/10 border-primary/20 flex items-center justify-between card-hover cursor-pointer group">
                <div className="flex items-center gap-3">
                  <FolderOpen size={20} className="text-primary"/>
                  <div>
                    <div className="text-sm font-medium text-primary">View Project</div>
                    <div className="text-xs text-primary/70">Navigate to project details</div>
                  </div>
                </div>
              </Card>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
