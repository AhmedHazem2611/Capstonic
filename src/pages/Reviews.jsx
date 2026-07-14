import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageHeader, StatBadge, statusColor, EmptyState } from "@/components/common";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { ClipboardText, CheckCircle, XCircle } from "@phosphor-icons/react";
import { toast } from "sonner";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [decision, setDecision] = useState(null);
  const [grade, setGrade] = useState("");
  const [feedback, setFeedback] = useState("");

  const load = () => api.get("/reviews").then(r => setReviews(r.data));
  useEffect(() => { load(); }, []);

  const submitDecision = async () => {
    await api.patch(`/reviews/${decision.review.id}`, {
      status: decision.status, grade: grade || null, feedback: feedback || null,
    });
    toast.success(`Submission ${decision.status}`);
    setDecision(null); setGrade(""); setFeedback(""); load();
  };

  return (
    <div className="p-6 md:p-8">
      <PageHeader
        overline="APPROVAL QUEUE"
        title="Reviews"
        description="Approve or reject team deliverables and leave feedback."
      />
      {reviews.length === 0 ? (
        <EmptyState icon={ClipboardText} title="No reviews yet" message="Submissions from teams will appear here."/>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {reviews.map(r => (
            <Card key={r.id} data-testid={`review-card-${r.id}`}
                  className="p-6 bg-card border-border card-hover">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">{r.team_name}</div>
                  <h3 className="font-display font-bold text-lg mt-1">{r.project_title}</h3>
                  <div className="text-xs text-muted-foreground mt-1">Deliverable: <span className="text-foreground font-medium">{r.deliverable_name}</span></div>
                </div>
                <StatBadge color={statusColor(r.status)}>{r.status}</StatBadge>
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-4">
                Submitted {new Date(r.submitted_at).toLocaleString()}
              </div>
              {r.status === "pending" ? (
                <div className="flex gap-2">
                  <Button data-testid={`review-approve-${r.id}`} onClick={()=>setDecision({review: r, status: "approved"})}
                          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white">
                    <CheckCircle size={16} className="mr-1.5"/>Approve
                  </Button>
                  <Button data-testid={`review-reject-${r.id}`} onClick={()=>setDecision({review: r, status: "rejected"})}
                          variant="outline" className="flex-1 border-primary text-primary hover:bg-primary/10">
                    <XCircle size={16} className="mr-1.5"/>Reject
                  </Button>
                </div>
              ) : (
                <div className="p-3 border border-border rounded-md">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">Feedback</div>
                  <p className="text-sm">{r.feedback || "No feedback provided."}</p>
                  {r.grade && <div className="mt-2 text-xs">Grade: <span className="font-mono font-bold text-primary">{r.grade}</span></div>}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      <Dialog open={!!decision} onOpenChange={(o)=>!o && setDecision(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle className="font-display">{decision?.status === "approved" ? "Approve" : "Reject"} Submission</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <Input placeholder="Grade (optional, e.g. A, B+)" value={grade} onChange={e=>setGrade(e.target.value)}/>
            <Textarea placeholder="Feedback for the team…" value={feedback} onChange={e=>setFeedback(e.target.value)} data-testid="review-feedback"/>
          </div>
          <DialogFooter>
            <Button onClick={submitDecision} data-testid="review-submit"
                    className={decision?.status === "approved" ? "bg-emerald-600 hover:bg-emerald-700 text-white" : "bg-primary hover:bg-primary/90 text-white"}>
              Confirm {decision?.status}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
