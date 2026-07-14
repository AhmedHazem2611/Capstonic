import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageHeader, StatBadge } from "@/components/common";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, CheckCircle } from "@phosphor-icons/react";
import { toast } from "sonner";

const typeColor = { info: "info", success: "success", warning: "warning", error: "danger" };

export default function Notifications() {
  const [items, setItems] = useState([]);
  const load = () => api.get("/notifications").then(r => setItems(r.data));
  useEffect(() => { load(); }, []);

  const markRead = async (id) => { await api.patch(`/notifications/${id}/read`); load(); };
  const markAll = async () => { await api.post("/notifications/mark-all-read"); toast.success("All read"); load(); };

  return (
    <div className="p-6 md:p-8">
      <PageHeader
        overline="INBOX"
        title="Notifications"
        actions={<Button variant="outline" onClick={markAll} data-testid="mark-all-read"><CheckCircle size={16} className="mr-1.5"/>Mark all read</Button>}
      />
      <div className="space-y-2">
        {items.map(n => (
          <Card key={n.id} data-testid={`notif-${n.id}`}
                className={`p-4 flex items-start gap-3 border-border ${n.read ? "bg-card opacity-70" : "bg-card"}`}>
            <div className="mt-1">
              <Bell size={16} className="text-primary" weight={n.read ? "regular" : "fill"}/>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium">{n.title}</span>
                <StatBadge color={typeColor[n.type] || "info"}>{n.type}</StatBadge>
                {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-primary"/>}
              </div>
              <p className="text-sm text-muted-foreground">{n.message}</p>
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mt-1">{new Date(n.created_at).toLocaleString()}</div>
            </div>
            {!n.read && <Button variant="ghost" size="sm" onClick={()=>markRead(n.id)}>Mark read</Button>}
          </Card>
        ))}
      </div>
    </div>
  );
}
