import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { PageHeader, StatBadge, statusColor } from "@/components/common";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Tag as TagIcon, Target, Users } from "@phosphor-icons/react";
import { Progress } from "@/components/ui/progress";

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    api.get(`/projects`).then(r => setProject(r.data.find(p => p.id === id) || null));
  }, [id]);

  if (!project) return <div className="p-8 text-muted-foreground">Loading…</div>;

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft size={14}/> Back to Projects
      </Link>
      <PageHeader
        overline={project.class_name}
        title={project.title}
        actions={
          <div className="flex gap-2">
            <StatBadge color={statusColor(project.status)}>{project.status}</StatBadge>
            <StatBadge color={statusColor(project.health)}>{project.health}</StatBadge>
          </div>
        }
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 p-6 bg-card border-border">
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-4">Description</div>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{project.description}</p>
          
          <div className="mt-8 pt-6 border-t border-border">
            <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-4">Tech Stack</div>
            <div className="flex flex-wrap gap-2">
              {project.tech_stack.map(t => (
                <span key={t} className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-1 rounded-full border border-border uppercase tracking-wider text-muted-foreground">
                  <TagIcon size={10}/>{t}
                </span>
              ))}
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-6 bg-card border-border">
            <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-2">Completion</div>
            <div className="mb-4">
              <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                <span>Progress</span><span>{project.progress}%</span>
              </div>
              <Progress value={project.progress} className="h-1.5"/>
            </div>
            {project.grade && (
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <div className="text-xs text-muted-foreground">Final Grade</div>
                <div className="font-mono font-bold text-lg text-primary">{project.grade}</div>
              </div>
            )}
          </Card>

          <Card className="p-6 bg-card border-border space-y-4">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-1">Supervisor</div>
              <div className="text-sm font-medium">{project.supervisor}</div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-1">Deadline</div>
              <div className="flex items-center gap-1.5 text-sm font-mono text-muted-foreground">
                <Target size={14}/> {new Date(project.deadline).toLocaleDateString()}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
