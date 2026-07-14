import React from "react";
import { PageHeader } from "@/components/common";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme";
import { LOGO_URL } from "@/lib/api";
import { toast } from "sonner";

export default function Settings() {
  const { theme, toggle } = useTheme();
  return (
    <div className="p-6 md:p-8">
      <PageHeader overline="CONFIGURATION" title="Settings" description="Program preferences and account details."/>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="p-6 bg-card border-border">
          <h3 className="font-display font-bold text-lg mb-4">Profile</h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-md bg-white ring-1 ring-border overflow-hidden">
              <img src={LOGO_URL} alt="" className="w-full h-full object-cover"/>
            </div>
            <div>
              <div className="font-medium">Capstone Lead</div>
              <div className="text-xs text-muted-foreground font-mono">admin@capstonic.io</div>
            </div>
          </div>
          <div className="space-y-3">
            <Input defaultValue="Capstone Lead" placeholder="Display name"/>
            <Input defaultValue="admin@capstonic.io" placeholder="Email"/>
            <Button onClick={()=>toast.success("Profile saved")} className="bg-primary hover:bg-primary/90 text-white">Save</Button>
          </div>
        </Card>
        <Card className="p-6 bg-card border-border">
          <h3 className="font-display font-bold text-lg mb-4">Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">Dark mode</div>
                <div className="text-xs text-muted-foreground">Toggle between light and dark themes.</div>
              </div>
              <Switch checked={theme === "dark"} onCheckedChange={toggle} data-testid="settings-theme-toggle"/>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">Email digest</div>
                <div className="text-xs text-muted-foreground">Daily summary of overdue items.</div>
              </div>
              <Switch defaultChecked/>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">Push notifications</div>
                <div className="text-xs text-muted-foreground">Real-time alerts in-browser.</div>
              </div>
              <Switch defaultChecked/>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
