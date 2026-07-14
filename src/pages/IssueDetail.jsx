import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { PageHeader, StatBadge, statusColor } from "@/components/common";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, ChatCircle, Tag as TagIcon } from "@phosphor-icons/react";
import { toast } from "sonner";

export default function IssueDetail() {
  const { id } = useParams();
  const [issue, setIssue] = useState(null);
  const [comment, setComment] = useState("");

  const load = () => api.get(`/issues`).then(r => setIssue(r.data.find(i => i.id === id) || null));
  useEffect(() => { load(); }, [id]);

  const changeStatus = async (status) => {
    await api.patch(`/issues/${id}`, { status });
    toast.success("Status updated"); load();
  };

  const addComment = async () => {
    if (!comment.trim()) return;
    await api.post(`/issues/${id}/comments`, { body: comment });
    setComment(""); toast.success("Comment posted"); load();
  };

  if (!issue) return <div className="p-8 text-muted-foreground">Loading…</div>;

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <Link to="/issues" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft size={14}/> Back to Issues
      </Link>
      <PageHeader
        overline={`#CAP-${issue.number}`}
        title={issue.title}
        actions={
          <div className="flex gap-2">
            <StatBadge color={statusColor(issue.status)}>{issue.status}</StatBadge>
            <StatBadge color={statusColor(issue.priority + "_p") || "info"}>{issue.priority}</StatBadge>
          </div>
        }
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 p-6 bg-card border-border">
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-2">Description</div>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{issue.body || "No description provided for this issue. This task was automatically generated during sprint planning."}</p>
          <div className="mt-6 border-t border-border pt-4">
            <div className="flex items-center gap-2 mb-3">
              <ChatCircle size={16}/><span className="font-display font-bold">Comments ({issue.comments?.length || 0})</span>
            </div>
            <div className="space-y-3 mb-4">
              {issue.comments?.map(c => (
                <div key={c.id} className="border border-border rounded-md p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center font-mono text-[10px] text-primary">
                      {c.author.split(" ").map(n=>n[0]).slice(0,2).join("")}
                    </div>
                    <span className="text-sm font-medium">{c.author}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">{new Date(c.created_at).toLocaleString()}</span>
                  </div>
                  <p className="text-sm">{c.body}</p>
                </div>
              ))}
            </div>
            <Textarea placeholder="Add a comment…" value={comment} onChange={e=>setComment(e.target.value)} data-testid="issue-comment-input"/>
            <div className="mt-2 flex justify-end">
              <Button className="bg-primary hover:bg-primary/90 text-white" onClick={addComment} data-testid="issue-comment-submit">Comment</Button>
            </div>
          </div>
        </Card>
        <Card className="p-6 bg-card border-border h-fit">
          <div className="space-y-4">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-2">Status</div>
              <Select value={issue.status} onValueChange={changeStatus}>
                <SelectTrigger data-testid="issue-status-select"><SelectValue/></SelectTrigger>
                <SelectContent>
                  {["open","in-progress","submitted","reopened","closed"].map(s=><SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-2">Assignee</div>
              <div className="text-sm">{issue.assignee_name || "Unassigned"}</div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-2">Due Date</div>
              <div className="text-sm font-mono">{issue.due_date ? new Date(issue.due_date).toLocaleDateString() : "—"}</div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-2">Labels</div>
              <div className="flex flex-wrap gap-1">
                {issue.labels?.map(l => (
                  <span key={l} className="inline-flex items-center gap-1 font-mono text-[9px] px-1.5 py-0.5 rounded-full border border-border uppercase tracking-wider">
                    <TagIcon size={9}/>{l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
