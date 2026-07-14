import React, { useState } from "react";
import { API, downloadFile } from "@/lib/api";
import { PageHeader } from "@/components/common";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FilePdf, FileXls, Download, ChartBar } from "@phosphor-icons/react";
import { toast } from "sonner";

const KINDS = [
  { key: "projects", title: "Projects Report", desc: "All projects with progress, health, grades, and deadlines." },
  { key: "teams", title: "Teams Report", desc: "Every team with class, supervisor, members and ranking." },
  { key: "issues", title: "Issues Report", desc: "Full issue log — IDs, status, priority, assignees and due dates." },
];

export default function Reports() {
  const [busy, setBusy] = useState(null);

  const download = async (kind, format) => {
    setBusy(`${kind}-${format}`);
    try {
      const ext = format === "excel" ? "xlsx" : "pdf";
      await downloadFile(`${API}/reports/export?format=${format}&kind=${kind}`, `capstonic_${kind}.${ext}`);
      toast.success(`${kind}.${ext} downloaded`);
    } catch (e) {
      toast.error("Export failed");
    } finally { setBusy(null); }
  };

  return (
    <div className="p-6 md:p-8">
      <PageHeader
        overline="EXPORT CENTER"
        title="Reports"
        description="Generate branded PDF or Excel exports of any dataset."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {KINDS.map(k => (
          <Card key={k.key} className="p-6 bg-card border-border card-hover">
            <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/25 flex items-center justify-center mb-4">
              <ChartBar size={20} className="text-primary" weight="duotone"/>
            </div>
            <h3 className="font-display font-bold text-lg mb-1">{k.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{k.desc}</p>
            <div className="flex gap-2">
              <Button variant="outline" onClick={()=>download(k.key, "pdf")} disabled={busy === `${k.key}-pdf`}
                      data-testid={`export-pdf-${k.key}`} className="flex-1">
                <FilePdf size={16} className="mr-1.5"/>PDF
              </Button>
              <Button onClick={()=>download(k.key, "excel")} disabled={busy === `${k.key}-excel`}
                      data-testid={`export-excel-${k.key}`}
                      className="flex-1 bg-primary hover:bg-primary/90 text-white">
                <FileXls size={16} className="mr-1.5"/>Excel
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
