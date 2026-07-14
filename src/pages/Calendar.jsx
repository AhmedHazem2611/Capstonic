import React, { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageHeader, StatBadge, statusColor } from "@/components/common";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";

export default function CalendarPage() {
  const [events, setEvents] = useState([]);
  const [cursor, setCursor] = useState(new Date());

  useEffect(() => {
    Promise.all([api.get("/milestones"), api.get("/issues")]).then(([mRes, iRes]) => {
      const msEvents = mRes.data.filter(m => m.due_date).map(m => ({ id: m.id, type: "milestone", title: m.title, date: m.due_date }));
      const isEvents = iRes.data.filter(i => i.due_date).map(i => ({ id: i.id, type: "issue", title: i.title, date: i.due_date }));
      setEvents([...msEvents, ...isEvents]);
    });
  }, []);

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  const eventsFor = (date) => events.filter(e => {
    const ed = new Date(e.date);
    return ed.getFullYear() === date.getFullYear() && ed.getMonth() === date.getMonth() && ed.getDate() === date.getDate();
  });

  const monthName = cursor.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="p-6 md:p-8">
      <PageHeader
        overline="SCHEDULE"
        title={<>Calendar<span className="text-primary">.</span></>}
        description="Milestones, deadlines, and issue due dates in one view."
        actions={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={()=>setCursor(new Date(year, month-1, 1))} data-testid="cal-prev"><CaretLeft/></Button>
            <div className="font-display font-bold text-lg w-40 text-center">{monthName}</div>
            <Button variant="outline" size="icon" onClick={()=>setCursor(new Date(year, month+1, 1))} data-testid="cal-next"><CaretRight/></Button>
          </div>
        }
      />
      <Card className="p-4 bg-card border-border">
        <div className="grid grid-cols-7 text-[10px] font-mono uppercase tracking-wider text-muted-foreground border-b border-border pb-2 mb-2">
          {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => <div key={d} className="px-2">{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((c, i) => (
            <div key={i} className={`min-h-[100px] p-2 border border-border rounded-md ${!c ? "bg-transparent border-transparent" : "bg-background card-hover"}`}>
              {c && (
                <>
                  <div className="font-mono text-xs mb-1">{c.getDate()}</div>
                  <div className="space-y-1">
                    {eventsFor(c).slice(0, 3).map(e => (
                      <div key={e.id} className={`text-[10px] px-1.5 py-0.5 rounded truncate border ${e.type === "milestone" ? "border-primary/40 bg-primary/10 text-primary" : "border-sky-500/40 bg-sky-500/10 text-sky-600 dark:text-sky-400"}`}>
                        {e.title}
                      </div>
                    ))}
                    {eventsFor(c).length > 3 && (
                      <div className="text-[9px] font-mono text-muted-foreground">+{eventsFor(c).length - 3} more</div>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
