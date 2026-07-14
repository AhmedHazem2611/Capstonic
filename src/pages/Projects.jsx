import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import { PageHeader, StatBadge, statusColor, EmptyState } from "@/components/common";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Plus, MagnifyingGlass, FolderOpen, Trash, PencilSimple, Archive } from "@phosphor-icons/react";
import { toast } from "sonner";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [teams, setTeams] = useState([]);
  const [filters, setFilters] = useState({ search: "", status: "all", grade: "all", class_name: "all", supervisor: "all" });
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", team_id: "", supervisor: "", class_name: "", deadline: "", tech_stack: "" });

  const load = () => api.get("/projects", { params: {
    search: filters.search || undefined, status: filters.status, grade: filters.grade,
    class_name: filters.class_name, supervisor: filters.supervisor
  }}).then(r => setProjects(r.data));

  useEffect(() => { load(); }, [filters]);
  useEffect(() => { api.get("/teams").then(r => setTeams(r.data)); }, []);

  const supervisors = [...new Set(teams.map(t => t.supervisor))];
  const classes = [...new Set(teams.map(t => t.class_name))];

  const create = async () => {
    if (!form.title || !form.team_id) return toast.error("Title and team required");
    await api.post("/projects", {
      ...form, tech_stack: form.tech_stack.split(",").map(s=>s.trim()).filter(Boolean),
      deadline: new Date(form.deadline || Date.now() + 30*86400000).toISOString()
    });
    toast.success("Project created");
    setOpen(false); setForm({ title: "", description: "", team_id: "", supervisor: "", class_name: "", deadline: "", tech_stack: "" });
    load();
  };

  const archive = async (id) => {
    await api.patch(`/projects/${id}`, { status: "archived" });
    toast.success("Project archived"); load();
  };
  const del = async (id) => {
    if (!window.confirm("Delete this project?")) return;
    await api.delete(`/projects/${id}`);
    toast.success("Project deleted"); load();
  };

  return (
    <div className="p-6 md:p-8">
      <PageHeader
        overline="PORTFOLIO"
        title="Projects"
        description="Create, edit, archive, and monitor every capstone project."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button data-testid="new-project-btn" className="bg-primary hover:bg-primary/90 text-white">
                <Plus size={16} className="mr-1.5"/>New Project
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader><DialogTitle className="font-display">Create Project</DialogTitle></DialogHeader>
              <div className="space-y-3">
                <Input placeholder="Title" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} data-testid="new-project-title"/>
                <Textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form, description: e.target.value})}/>
                <Select value={form.team_id} onValueChange={v=>{
                  const team = teams.find(t=>t.id===v);
                  setForm({...form, team_id: v, supervisor: team?.supervisor || "", class_name: team?.class_name || ""});
                }}>
                  <SelectTrigger data-testid="new-project-team"><SelectValue placeholder="Assign to team"/></SelectTrigger>
                  <SelectContent>{teams.map(t=><SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}</SelectContent>
                </Select>
                <Input type="date" value={form.deadline} onChange={e=>setForm({...form, deadline: e.target.value})}/>
                <Input placeholder="Tech stack (comma separated)" value={form.tech_stack} onChange={e=>setForm({...form, tech_stack: e.target.value})}/>
              </div>
              <DialogFooter>
                <Button onClick={create} data-testid="new-project-submit" className="bg-primary hover:bg-primary/90 text-white">Create</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <Card className="p-4 mb-6 bg-card border-border">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          <div className="col-span-2 md:col-span-2 relative">
            <MagnifyingGlass size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/>
            <Input placeholder="Search projects…" value={filters.search} onChange={e=>setFilters({...filters, search: e.target.value})} className="pl-9" data-testid="projects-search"/>
          </div>
          <Select value={filters.status} onValueChange={v=>setFilters({...filters, status: v})}>
            <SelectTrigger data-testid="projects-status-filter"><SelectValue/></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="planning">Planning</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="review">Review</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filters.grade} onValueChange={v=>setFilters({...filters, grade: v})}>
            <SelectTrigger><SelectValue placeholder="Grade"/></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All grades</SelectItem>
              {["A+","A","A-","B+","B","C"].map(g=><SelectItem key={g} value={g}>{g}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={filters.class_name} onValueChange={v=>setFilters({...filters, class_name: v})}>
            <SelectTrigger><SelectValue placeholder="Class"/></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All classes</SelectItem>
              {classes.map(c=><SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={filters.supervisor} onValueChange={v=>setFilters({...filters, supervisor: v})}>
            <SelectTrigger><SelectValue placeholder="Supervisor"/></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All supervisors</SelectItem>
              {supervisors.map(s=><SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </Card>

      {projects.length === 0 ? (
        <EmptyState icon={FolderOpen} title="No projects" message="Adjust filters or create a new project."/>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {projects.map(p => (
            <Card key={p.id} data-testid={`project-card-${p.id}`}
                  className="p-6 bg-card border-border card-hover hover:border-primary/50 transition-colors">
              <Link to={`/projects/${p.id}`} className="block">
                <div className="flex items-start justify-between mb-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <StatBadge color={statusColor(p.status)}>{p.status}</StatBadge>
                      <StatBadge color={statusColor(p.health)}>{p.health}</StatBadge>
                    </div>
                    <h3 className="font-display font-bold text-lg truncate">{p.title}</h3>
                    <div className="text-xs text-muted-foreground mt-0.5">{p.class_name} · {p.supervisor}</div>
                  </div>
                  {p.grade && <div className="font-mono font-bold text-2xl text-primary">{p.grade}</div>}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{p.description}</p>
                <div className="mb-4">
                  <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                    <span>Progress</span><span>{p.progress}%</span>
                  </div>
                  <Progress value={p.progress} className="h-1.5"/>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tech_stack.map(t => <span key={t} className="font-mono text-[10px] px-2 py-0.5 border border-border rounded-full">{t}</span>)}
                </div>
              </Link>
              <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-4">
                <span className="font-mono">Due {new Date(p.deadline).toLocaleDateString()}</span>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7" data-testid={`project-edit-${p.id}`}><PencilSimple size={14}/></Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={()=>archive(p.id)} data-testid={`project-archive-${p.id}`}><Archive size={14}/></Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-primary" onClick={()=>del(p.id)} data-testid={`project-delete-${p.id}`}><Trash size={14}/></Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
