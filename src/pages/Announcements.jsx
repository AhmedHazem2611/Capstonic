import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageHeader } from "@/components/common";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Megaphone, PaperPlaneRight } from "@phosphor-icons/react";
import { toast } from "sonner";

export default function Announcements() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", message: "", audience: "All Teams" });

  const load = () => api.get("/announcements").then(r => setItems(r.data));
  useEffect(() => { load(); }, []);

  const send = async () => {
    if (!form.title || !form.message) return toast.error("Title and message required");
    await api.post("/announcements", form);
    toast.success("Announcement sent"); setForm({ title: "", message: "", audience: "All Teams" }); load();
  };

  return (
    <div className="p-6 md:p-8">
      <PageHeader
        overline="BROADCAST"
        title="Announcements"
        description="Send program-wide messages to teams, supervisors, and engineers."
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-1 p-6 bg-card border-border h-fit">
          <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-3">Compose</div>
          <div className="space-y-3">
            <Input placeholder="Title" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} data-testid="ann-title"/>
            <Textarea rows={6} placeholder="Your message…" value={form.message} onChange={e=>setForm({...form, message: e.target.value})} data-testid="ann-message"/>
            <Input placeholder="Audience" value={form.audience} onChange={e=>setForm({...form, audience: e.target.value})}/>
            <Button onClick={send} className="w-full bg-primary hover:bg-primary/90 text-white" data-testid="ann-send">
              <PaperPlaneRight size={16} className="mr-1.5"/>Broadcast
            </Button>
          </div>
        </Card>
        <div className="lg:col-span-2 space-y-3">
          {items.map(a => (
            <Card key={a.id} className="p-5 bg-card border-border card-hover">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-md bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                  <Megaphone size={18} className="text-primary" weight="duotone"/>
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold">{a.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{a.message}</p>
                  <div className="flex items-center gap-3 mt-2 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    <span>To: {a.audience}</span>
                    <span>{new Date(a.created_at).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
