import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageHeader } from "@/components/common";
import { Card } from "@/components/ui/card";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, RadialBarChart, RadialBar
} from "recharts";

const COLORS = ["hsl(var(--chart-1))","hsl(var(--chart-2))","hsl(var(--chart-3))","hsl(var(--chart-4))","hsl(var(--chart-5))"];

export default function Analytics() {
  const [data, setData] = useState(null);
  const [workload, setWorkload] = useState([]);

  useEffect(() => {
    api.get("/analytics/summary").then(r => setData(r.data));
    api.get("/dashboard/workload").then(r => setWorkload(r.data));
  }, []);

  if (!data) return <div className="p-8 text-muted-foreground">Loading…</div>;

  const workloadPct = workload.map(w => ({
    name: w.name, pct: Math.round((w.assigned / w.capacity) * 100),
    fill: (w.assigned/w.capacity) > 1 ? "hsl(var(--primary))" : "hsl(var(--chart-2))"
  }));

  return (
    <div className="p-6 md:p-8">
      <PageHeader
        overline="INSIGHTS"
        title={<>Analytics<span className="text-primary">.</span></>}
        description="Program-wide performance breakdowns and health indicators."
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <Card className="p-6 bg-card border-border">
          <h3 className="font-display font-bold text-lg mb-4">Projects by Status</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={data.projects_by_status} dataKey="value" nameKey="name" outerRadius={90} label>
                {data.projects_by_status.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]}/>)}
              </Pie>
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", fontSize: 12 }}/>
              <Legend wrapperStyle={{ fontSize: 11 }}/>
            </PieChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6 bg-card border-border">
          <h3 className="font-display font-bold text-lg mb-4">Issues by Priority</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.issues_by_priority}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false}/>
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11}/>
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11}/>
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", fontSize: 12 }}/>
              <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-6 bg-card border-border">
          <h3 className="font-display font-bold text-lg mb-4">Project Health</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={data.projects_by_health} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} label>
                {data.projects_by_health.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]}/>)}
              </Pie>
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", fontSize: 12 }}/>
              <Legend wrapperStyle={{ fontSize: 11 }}/>
            </PieChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6 bg-card border-border">
          <h3 className="font-display font-bold text-lg mb-4">Engineer Workload %</h3>
          <ResponsiveContainer width="100%" height={250}>
            <RadialBarChart innerRadius="20%" outerRadius="90%" data={workloadPct} startAngle={90} endAngle={-270}>
              <RadialBar dataKey="pct" cornerRadius={4} background={{ fill: "hsl(var(--muted))" }}/>
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", fontSize: 12 }}/>
              <Legend iconSize={8} wrapperStyle={{ fontSize: 10 }}/>
            </RadialBarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
