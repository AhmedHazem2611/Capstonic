import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Link } from "react-router-dom";
import { PageHeader, StatBadge, statusColor, EmptyState } from "@/components/common";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Plus, GitPullRequest, ChatCircle, Tag as TagIcon, MapPin } from "@phosphor-icons/react";
import { toast } from "sonner";

const COLS = [
  { key: "open", label: "Open" },
  { key: "in-progress", label: "In Progress" },
  { key: "submitted", label: "Submitted" },
  { key: "reopened", label: "Reopened" },
  { key: "closed", label: "Closed" },
];

const priorityColor = (p) => ({ low: "muted", medium: "info", high: "warning", critical: "danger" }[p]);

export default function Issues() {
  const [issues, setIssues] = useState([]);
  const [teams, setTeams] = useState([]);
  const [engineers, setEngineers] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("all");
  const [milestoneId, setMilestoneId] = useState("all");
  const [projectId, setProjectId] = useState("all");
  const [className, setClassName] = useState("all");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", body: "", priority: "medium", labels: "", team_id: "", assignee_id: "", due_date: "", milestone_id: "none" });

  const load = () => api.get("/issues", { params: { search: search || undefined, priority, milestone_id: milestoneId, project_id: projectId, class_name: className } })
    .then(r => setIssues(r.data));
  useEffect(() => { load(); }, [search, priority, milestoneId, projectId, className]);
  useEffect(() => {
    api.get("/teams").then(r => setTeams(r.data));
    api.get("/engineers").then(r => setEngineers(r.data));
    api.get("/milestones").then(r => setMilestones(r.data));
    api.get("/projects").then(r => setProjects(r.data));
  }, []);

  const create = async () => {
    if (!form.title) return toast.error("Title required");
    const eng = engineers.find(e => e.id === form.assignee_id);
    const team = teams.find(t => t.id === form.team_id);
    const ms = milestones.find(m => m.id === form.milestone_id);
    await api.post("/issues", {
      title: form.title, body: form.body, priority: form.priority,
      labels: form.labels.split(",").map(s=>s.trim()).filter(Boolean),
      team_id: form.team_id || null, project_id: team?.project_id || null,
      assignee_id: form.assignee_id || null, assignee_name: eng?.name || null,
      milestone_id: ms ? ms.id : null, milestone_title: ms ? ms.title : null,
      due_date: form.due_date ? new Date(form.due_date).toISOString() : null,
      status: "open"
    });
    toast.success("Issue created");
    setOpen(false);
    setForm({ title: "", body: "", priority: "medium", labels: "", team_id: "", assignee_id: "", due_date: "", milestone_id: "none" });
    load();
  };

  const changeStatus = async (id, status) => {
    await api.patch(`/issues/${id}`, { status });
    load();
  };

  return (
    <div className="p-6 md:p-8">
      <PageHeader
        overline="TRACKING BOARD"
        title={<>Issues<span className="text-primary">.</span></>}
        description="GitHub-style Kanban of every ticket, blocker, and deliverable request."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button data-testid="new-issue-btn" className="bg-primary hover:bg-primary/90 text-white">
                <Plus size={16} className="mr-1.5"/>New Issue
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader><DialogTitle className="font-display">Create Issue</DialogTitle></DialogHeader>
              <div className="space-y-3">
                <Input placeholder="Issue title" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} data-testid="new-issue-title"/>
                <Textarea placeholder="Describe the issue…" value={form.body} onChange={e=>setForm({...form, body: e.target.value})}/>
                <div className="grid grid-cols-2 gap-2">
                  <Select value={form.priority} onValueChange={v=>setForm({...form, priority: v})}>
                    <SelectTrigger data-testid="new-issue-priority"><SelectValue/></SelectTrigger>
                    <SelectContent>
                      {["low","medium","high","critical"].map(p=><SelectItem key={p} value={p}>{p}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <Select value={form.milestone_id} onValueChange={v=>setForm({...form, milestone_id: v})}>
                    <SelectTrigger><SelectValue placeholder="Sprint/Milestone"/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No Milestone</SelectItem>
                      {milestones.map(m=><SelectItem key={m.id} value={m.id}>{m.title}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Select value={form.team_id} onValueChange={v=>setForm({...form, team_id: v})}>
                    <SelectTrigger data-testid="new-issue-team"><SelectValue placeholder="Assign to team"/></SelectTrigger>
                    <SelectContent>{teams.map(t=><SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}</SelectContent>
                  </Select>
                  <Select value={form.assignee_id} onValueChange={v=>setForm({...form, assignee_id: v})}>
                    <SelectTrigger data-testid="new-issue-assignee"><SelectValue placeholder="Assign engineer"/></SelectTrigger>
                    <SelectContent>{engineers.map(e=><SelectItem key={e.id} value={e.id}>{e.name}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <Input placeholder="Labels (comma separated)" value={form.labels} onChange={e=>setForm({...form, labels: e.target.value})}/>
                <Input type="date" value={form.due_date} onChange={e=>setForm({...form, due_date: e.target.value})}/>
              </div>
              <DialogFooter>
                <Button className="bg-primary hover:bg-primary/90 text-white" onClick={create} data-testid="new-issue-submit">Create Issue</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <Card className="p-3 mb-6 bg-card border-border flex flex-col md:flex-row flex-wrap gap-3">
        <Input placeholder="Search issues…" value={search} onChange={e=>setSearch(e.target.value)}
               className="w-full md:max-w-xs" data-testid="issues-search"/>
        <Select value={priority} onValueChange={setPriority}>
          <SelectTrigger className="w-full md:w-[150px]" data-testid="issues-priority-filter"><SelectValue placeholder="Priority"/></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All priorities</SelectItem>
            {["low","medium","high","critical"].map(p=><SelectItem key={p} value={p}>{p}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={milestoneId} onValueChange={setMilestoneId}>
          <SelectTrigger className="w-full md:w-[150px]"><SelectValue placeholder="Milestone"/></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All milestones</SelectItem>
            {milestones.map(m=><SelectItem key={m.id} value={m.id}>{m.title}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={projectId} onValueChange={setProjectId}>
          <SelectTrigger className="w-full md:w-[150px]"><SelectValue placeholder="Project"/></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All projects</SelectItem>
            {projects.map(p=><SelectItem key={p.id} value={p.id}>{p.title}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={className} onValueChange={setClassName}>
          <SelectTrigger className="w-full md:w-[150px]"><SelectValue placeholder="Class"/></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All classes</SelectItem>
            <SelectItem value="Junior 1">Junior 1</SelectItem>
            <SelectItem value="Wheeler 2">Wheeler 2</SelectItem>
            <SelectItem value="Senior 4">Senior 4</SelectItem>
          </SelectContent>
        </Select>
      </Card>

      {issues.length === 0 ? (
        <EmptyState icon={GitPullRequest} title="No issues" message="Create one to get started."/>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {COLS.map(col => {
            const items = issues.filter(i => i.status === col.key);
            return (
              <div key={col.key} className="min-w-[300px] flex-1 max-w-sm">
                <div className="flex items-center justify-between mb-3 px-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary"/>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-semibold">{col.label}</span>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{items.length}</span>
                </div>
                <div className="kanban-col rounded-lg p-2 space-y-2 min-h-[200px] border border-border">
                  {items.map(i => (
                    <Card key={i.id} data-testid={`issue-card-${i.id}`}
                          className="p-3 bg-background border-border card-hover">
                      <Link to={`/issues/${i.id}`} className="block">
                        <div className="flex items-start justify-between mb-2">
                          <span className="font-mono text-[10px] text-muted-foreground">#CAP-{i.number}</span>
                          <StatBadge color={priorityColor(i.priority)}>{i.priority}</StatBadge>
                        </div>
                        <div className="text-sm font-medium leading-snug mb-2">{i.title}</div>
                        {i.milestone_title && (
                          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground mb-2">
                            <MapPin size={12}/>
                            <span className="truncate">{i.milestone_title}</span>
                          </div>
                        )}
                        {i.labels && i.labels.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-2 mt-1">
                            {i.labels.slice(0,3).map(l => (
                              <span key={l} className="inline-flex items-center gap-1 font-mono text-[9px] px-1.5 py-0.5 rounded-full border border-border text-muted-foreground uppercase tracking-wider">
                                <TagIcon size={9}/>{l}
                              </span>
                            ))}
                          </div>
                        )}
                        <div className="flex items-center justify-between text-[10px] text-muted-foreground mt-3">
                          <span className="font-mono">{i.assignee_name || "Unassigned"}</span>
                          <span className="flex items-center gap-1"><ChatCircle size={11}/>{i.comments?.length || 0}</span>
                        </div>
                      </Link>
                      <div className="mt-2">
                        <Select value={i.status} onValueChange={(v)=>changeStatus(i.id, v)}>
                          <SelectTrigger className="h-7 text-[10px]" data-testid={`issue-status-${i.id}`}><SelectValue/></SelectTrigger>
                          <SelectContent>{COLS.map(c=><SelectItem key={c.key} value={c.key}>{c.label}</SelectItem>)}</SelectContent>
                        </Select>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
