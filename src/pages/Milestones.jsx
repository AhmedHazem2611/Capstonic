import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageHeader, StatBadge, statusColor } from "@/components/common";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, Target, CheckCircle, CalendarBlank } from "@phosphor-icons/react";
import { toast } from "sonner";

export default function Milestones() {
  const [milestones, setMilestones] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", sprint_goal: "", start_date: "", due_date: "" });

  const load = () => api.get("/milestones").then(r => setMilestones(r.data));
  useEffect(() => { load(); }, []);

  const create = async () => {
    if (!form.title || !form.due_date) return toast.error("Title and due date required");
    await api.post("/milestones", {
      ...form, 
      start_date: form.start_date ? new Date(form.start_date).toISOString() : new Date().toISOString(),
      due_date: new Date(form.due_date).toISOString(),
      status: "upcoming",
      progress: 0,
      completed_issues: 0,
      total_issues: 0,
      deliverables: []
    });
    toast.success("Sprint created successfully"); setOpen(false);
    setForm({ title: "", description: "", sprint_goal: "", start_date: "", due_date: "" }); load();
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <PageHeader
        overline="ROADMAP"
        title="Agile Sprints"
        description="Program-wide milestones and sprint goals."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button data-testid="new-milestone-btn" className="bg-primary hover:bg-primary/90 text-white">
                <Plus size={16} className="mr-1.5"/>New Sprint
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle className="font-display">Create Sprint</DialogTitle></DialogHeader>
              <div className="space-y-3">
                <Input placeholder="Sprint Title (e.g. Week 1)" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} data-testid="new-milestone-title"/>
                <Textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form, description: e.target.value})}/>
                <Textarea placeholder="Sprint Goal (What is the primary objective?)" value={form.sprint_goal} onChange={e=>setForm({...form, sprint_goal: e.target.value})}/>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Start Date</label>
                    <Input type="date" value={form.start_date} onChange={e=>setForm({...form, start_date: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Due Date</label>
                    <Input type="date" value={form.due_date} onChange={e=>setForm({...form, due_date: e.target.value})} data-testid="new-milestone-date"/>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={create} data-testid="new-milestone-submit" className="bg-primary hover:bg-primary/90 text-white">Create Sprint</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />
      
      <div className="space-y-6 mt-6">
        {milestones.map(m => {
          return (
            <Card key={m.id} className="p-6 bg-card border-border card-hover flex flex-col gap-5 relative overflow-hidden" data-testid={`milestone-${m.id}`}>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-display font-bold text-xl">{m.title}</h3>
                    <StatBadge color={statusColor(m.status)}>{m.status}</StatBadge>
                  </div>
                  <p className="text-sm text-muted-foreground">{m.description}</p>
                </div>
                
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <div className="flex items-center text-xs font-mono text-muted-foreground gap-1.5">
                    <CalendarBlank size={14}/>
                    {new Date(m.start_date).toLocaleDateString()} — {new Date(m.due_date).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div>
                <div className="bg-primary/5 border border-primary/20 rounded-md p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-1">
                    <Target size={14} weight="bold"/> Sprint Goal
                  </div>
                  <div className="text-sm font-medium">{m.sprint_goal}</div>
                </div>
              </div>

              {m.deliverables && m.deliverables.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                    <CheckCircle size={14}/> Expected Deliverables
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {m.deliverables.map((del, i) => (
                      <Badge key={i} variant="secondary" className="bg-secondary/50 text-secondary-foreground border-border/50 text-xs py-1 px-2.5 font-medium">
                        {del}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-border mt-1">
                <div className="flex justify-between items-center mb-2">
                  <div className="text-xs font-medium text-muted-foreground">Sprint Progress</div>
                  <div className="text-xs font-mono font-medium">
                    <span className="text-primary">{m.progress}%</span> <span className="text-muted-foreground ml-1">({m.completed_issues}/{m.total_issues} issues)</span>
                  </div>
                </div>
                <Progress value={m.progress} className="h-2.5 bg-muted"/>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
