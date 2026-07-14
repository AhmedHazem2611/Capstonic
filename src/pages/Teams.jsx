import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import { PageHeader, StatBadge, EmptyState, statusColor } from "@/components/common";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Users, MagnifyingGlass, Star } from "@phosphor-icons/react";

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [className, setClassName] = useState("all");

  useEffect(() => {
    api.get("/teams", { params: { search: search || undefined, status, class_name: className } })
      .then(r => setTeams(r.data));
  }, [search, status, className]);

  return (
    <div className="p-6 md:p-8">
      <PageHeader
        overline="ROSTER"
        title="Teams"
        description="All capstone teams under active oversight — grouped by class and supervisor."
      />
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <MagnifyingGlass size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/>
          <Input data-testid="teams-search" placeholder="Search teams…" value={search}
                 onChange={e=>setSearch(e.target.value)} className="pl-9"/>
        </div>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-[180px]" data-testid="teams-status-filter"><SelectValue/></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="on-hold">On Hold</SelectItem>
            <SelectItem value="at-risk">At Risk</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
        <Select value={className} onValueChange={setClassName}>
          <SelectTrigger className="w-[180px]" data-testid="teams-class-filter"><SelectValue placeholder="Class"/></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All classes</SelectItem>
            <SelectItem value="Junior 1">Junior 1</SelectItem>
            <SelectItem value="Wheeler 2">Wheeler 2</SelectItem>
            <SelectItem value="Senior 4">Senior 4</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {teams.length === 0 ? (
        <EmptyState icon={Users} title="No teams found" message="Try adjusting your filters." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {teams.map(t => (
            <Card key={t.id} data-testid={`team-card-${t.id}`}
                  className="p-6 bg-card border-border card-hover">
              <Link to={`/teams/${t.id}`} className="block">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">{t.class_name}</div>
                  <h3 className="font-display font-bold text-lg mt-1">{t.name}</h3>
                </div>
                <StatBadge color={statusColor(t.status)}>{t.status}</StatBadge>
              </div>
              <div className="text-xs text-muted-foreground mb-4">Supervisor: <span className="text-foreground font-medium">{t.supervisor}</span></div>
              <div className="mb-4">
                <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                  <span>Score</span><span>{t.score}/100</span>
                </div>
                <Progress value={t.score} className="h-1.5"/>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {t.members.slice(0, 4).map((m, i) => (
                    <div key={i} className="w-7 h-7 rounded-full bg-muted border-2 border-card flex items-center justify-center font-mono text-[10px]">
                      {m.split(" ").map(n=>n[0]).slice(0,2).join("")}
                    </div>
                  ))}
                  {t.members.length > 4 && <div className="w-7 h-7 rounded-full bg-muted border-2 border-card flex items-center justify-center font-mono text-[10px]">+{t.members.length-4}</div>}
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  {t.grade && <><Star size={14} weight="fill" className="text-primary"/><span className="font-mono font-bold text-foreground">{t.grade}</span></>}
                </div>
              </div>
              </Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
