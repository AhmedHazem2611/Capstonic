import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageHeader } from "@/components/common";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FilePdf, FileZip, FileDoc, FileImage, Upload, Eye } from "@phosphor-icons/react";
import { toast } from "sonner";

const iconFor = (kind) => ({
  pdf: FilePdf, docx: FileDoc, zip: FileZip, image: FileImage,
}[kind] || FilePdf);

export default function Documents() {
  const [docs, setDocs] = useState([]);
  const [name, setName] = useState("");

  const load = () => api.get("/documents").then(r => setDocs(r.data));
  useEffect(() => { load(); }, []);

  const upload = async () => {
    if (!name) return toast.error("Enter a filename");
    const ext = name.split(".").pop() || "pdf";
    const kind = ext.match(/pdf/i) ? "pdf" : ext.match(/docx?/i) ? "docx" : ext.match(/zip/i) ? "zip" : "image";
    await api.post("/documents", { name, kind, size_kb: Math.floor(Math.random()*5000)+200 });
    toast.success("Document uploaded"); setName(""); load();
  };

  return (
    <div className="p-6 md:p-8">
      <PageHeader
        overline="LIBRARY"
        title="Documents"
        description="All project deliverables, design docs, source archives, and mockups."
      />
      <Card className="p-4 mb-6 bg-card border-border">
        <div className="flex gap-2">
          <Input placeholder="File name (e.g. Final_Report.pdf)" value={name} onChange={e=>setName(e.target.value)} data-testid="doc-name-input"/>
          <Button onClick={upload} className="bg-primary hover:bg-primary/90 text-white" data-testid="doc-upload">
            <Upload size={16} className="mr-1.5"/>Upload
          </Button>
        </div>
      </Card>
      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-auto max-h-[600px]">
          <Table>
            <TableHeader className="sticky-th">
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Kind</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Uploaded</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {docs.map(d => {
                const Icon = iconFor(d.kind);
                return (
                  <TableRow key={d.id} data-testid={`doc-${d.id}`}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Icon size={16} className="text-primary" weight="duotone"/>
                        <span className="font-medium">{d.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs uppercase">{d.kind}</TableCell>
                    <TableCell className="font-mono text-xs">{(d.size_kb/1024).toFixed(2)} MB</TableCell>
                    <TableCell className="font-mono text-xs">{new Date(d.created_at).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm"><Eye size={14}/></Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
