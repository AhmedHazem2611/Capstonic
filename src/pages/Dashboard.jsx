import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageHeader, StatBadge } from "@/components/common";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Users, FolderOpen, GitPullRequest, CheckCircle, TrendUp, TrendDown,
  ArrowRight, Warning, Clock, Fire, ChartBar
} from "@phosphor-icons/react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip,
  BarChart, Bar
} from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [workload, setWorkload] = useState([]);
  const [trend, setTrend] = useState([]);
  const [activities, setActivities] = useState([]);
  const [teams, setTeams] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    (async () => {
      const [s, w, tr, a, t, m, i] = await Promise.all([
        api.get("/dashboard/stats"), api.get("/dashboard/workload"),
        api.get("/dashboard/progress-trend"), api.get("/activities?limit=10"),
        api.get("/teams"), api.get("/milestones"), api.get("/issues"),
      ]);
      setStats(s.data); setWorkload(w.data); setTrend(tr.data);
      setActivities(a.data); setTeams(t.data); setMilestones(m.data);
      setIssues(i.data);
    })();
  }, []);

  const kpis = [
    { label: "Teams", value: stats?.teams ?? "—", icon: Users, delta: "+2 this week", up: true, testid: "kpi-teams" },
    { label: "Projects", value: stats?.projects ?? "—", icon: FolderOpen, delta: `${stats?.at_risk_projects || 0} at risk`, up: false, testid: "kpi-projects" },
    { label: "Open Issues", value: stats?.open_issues ?? "—", icon: GitPullRequest, delta: "+5 today", up: true, testid: "kpi-issues" },
    { label: "Completed", value: stats?.completed_projects ?? "—", icon: CheckCircle, delta: "+1 this week", up: true, testid: "kpi-completed" },
  ];

  const upcoming = milestones.filter(m => m.status !== "completed").slice(0, 4);
  const overdue = milestones.filter(m => m.status === "overdue");
  const rankedTeams = [...teams].slice(0, 5);

  return (
    <div className="p-6 md:p-8 grid-pattern min-h-full">
      <PageHeader
        overline="COMMAND CENTER"
        title={<>Mission Control<span className="text-primary">.</span></>}
        description="Real-time oversight of every capstone team, project, and deliverable."
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((k) => (
          <Card key={k.label} data-testid={k.testid}
                className="p-5 bg-card border-border card-hover relative overflow-hidden">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">{k.label}</div>
                <div className="font-mono text-4xl font-bold mt-2">{k.value}</div>
              </div>
              <div className="w-9 h-9 rounded-md bg-primary/10 border border-primary/25 flex items-center justify-center">
                <k.icon size={18} className="text-primary" weight="duotone" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs">
              {k.up ? <TrendUp size={14} className="text-emerald-500"/> : <TrendDown size={14} className="text-amber-500"/>}
              <span className="text-muted-foreground">{k.delta}</span>
            </div>
            <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-primary/5 blur-2xl" />
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-4 mb-6">
        {/* Progress trend */}
        <Card className="col-span-12 lg:col-span-8 p-6 bg-card border-border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">Program Velocity</div>
              <h3 className="font-display font-bold text-xl mt-1">Progress & Issue Closure — 8 weeks</h3>
            </div>
            <StatBadge color="success">+18% MoM</StatBadge>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={trend} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false}/>
              <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" fontSize={11} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", fontSize: 12 }} />
              <Line type="monotone" dataKey="progress" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 3 }}/>
              <Line type="monotone" dataKey="issues_closed" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={{ r: 3 }}/>
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Deadlines */}
        <Card className="col-span-12 lg:col-span-4 p-6 bg-card border-border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">Upcoming</div>
              <h3 className="font-display font-bold text-xl mt-1">Deadlines</h3>
            </div>
            <Clock size={18} className="text-muted-foreground"/>
          </div>
          <div className="space-y-3">
            {upcoming.map(m => {
              const days = Math.ceil((new Date(m.due_date) - new Date()) / (1000*60*60*24));
              return (
                <div key={m.id} className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0">
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{m.title}</div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mt-0.5">
                      {new Date(m.due_date).toLocaleDateString()}
                    </div>
                  </div>
                  <StatBadge color={days < 0 ? "danger" : days < 7 ? "warning" : "info"}>
                    {days < 0 ? `${Math.abs(days)}d late` : `${days}d`}
                  </StatBadge>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-12 gap-4 mb-6">
        {/* Workload */}
        <Card className="col-span-12 lg:col-span-7 p-6 bg-card border-border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">Engineer Workload</div>
              <h3 className="font-display font-bold text-xl mt-1">Capacity Utilization</h3>
            </div>
            <ChartBar size={18} className="text-muted-foreground"/>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={workload} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={10} interval={0} angle={-20} textAnchor="end" height={60}/>
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11}/>
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", fontSize: 12 }}/>
              <Bar dataKey="capacity" fill="hsl(var(--muted))" radius={[4,4,0,0]} />
              <Bar dataKey="assigned" fill="hsl(var(--primary))" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Activity feed */}
        <Card className="col-span-12 lg:col-span-5 p-6 bg-card border-border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">Live Stream</div>
              <h3 className="font-display font-bold text-xl mt-1">Recent Activity</h3>
            </div>
          </div>
          <div className="space-y-3 max-h-[280px] overflow-y-auto">
            {activities.map(a => (
              <div key={a.id} className="flex gap-3 items-start">
                <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="font-mono text-[10px] text-primary">{a.actor.split(" ").map(n=>n[0]).slice(0,2).join("")}</span>
                </div>
                <div className="text-sm">
                  <span className="font-medium">{a.actor}</span>{" "}
                  <span className="text-muted-foreground">{a.action}</span>{" "}
                  <span className="font-medium">{a.target}</span>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mt-0.5">
                    {new Date(a.created_at).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Team ranking + Quick actions */}
      <div className="grid grid-cols-12 gap-4">
        <Card className="col-span-12 lg:col-span-7 p-6 bg-card border-border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">Leaderboard</div>
              <h3 className="font-display font-bold text-xl mt-1">Team Ranking</h3>
            </div>
            <Fire size={18} className="text-primary" weight="fill"/>
          </div>
          <div className="space-y-3">
            {rankedTeams.map((t, i) => (
              <div key={t.id} className="flex items-center gap-4 border-b border-border pb-3 last:border-0 last:pb-0">
                <div className={`font-mono text-lg font-bold w-8 text-center ${i===0?"text-primary":"text-muted-foreground"}`}>#{i+1}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{t.name}</div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{t.class_name} · {t.supervisor}</div>
                </div>
                <div className="w-40 hidden sm:block">
                  <Progress value={t.score} className="h-1.5" />
                </div>
                <div className="font-mono text-sm font-bold w-10 text-right">{t.score}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="col-span-12 lg:col-span-5 p-6 bg-card border-border">
          <div className="mb-4">
            <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">Fast Track</div>
            <h3 className="font-display font-bold text-xl mt-1">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/issues"><Button data-testid="qa-new-issue" variant="outline" className="w-full justify-between h-auto py-4"><span>New Issue</span><ArrowRight size={14}/></Button></Link>
            <Link to="/projects"><Button data-testid="qa-new-project" variant="outline" className="w-full justify-between h-auto py-4"><span>New Project</span><ArrowRight size={14}/></Button></Link>
            <Link to="/milestones"><Button data-testid="qa-milestone" variant="outline" className="w-full justify-between h-auto py-4"><span>Set Milestone</span><ArrowRight size={14}/></Button></Link>
            <Link to="/announcements"><Button data-testid="qa-announcement" variant="outline" className="w-full justify-between h-auto py-4"><span>Announce</span><ArrowRight size={14}/></Button></Link>
            <Link to="/reviews" className="col-span-2"><Button className="w-full bg-primary hover:bg-primary/90 h-auto py-4 text-white" data-testid="qa-reviews">
              <Warning size={16} className="mr-2"/> Review Pending Submissions ({issues.filter(i=>i.status==="submitted").length})
            </Button></Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
