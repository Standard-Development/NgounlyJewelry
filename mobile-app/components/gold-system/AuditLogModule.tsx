"use client";

import { AuditLogEntry, UserRole } from "@/lib/types";
import { formatUsd } from "@/lib/gold-calculations";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, User } from "lucide-react";

interface AuditLogModuleProps {
  userRole: UserRole;
  auditLogs: AuditLogEntry[];
}

export function AuditLogModule({ userRole, auditLogs }: AuditLogModuleProps) {
  return (
    <div className="space-y-4 pb-12">
      {/* Mobile Header Banner */}
      <Card className="bg-card border-border shadow-sm p-3.5 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-foreground">កំណត់ត្រាសន្តិសុខ</h2>
        </div>
        <Badge variant="outline" className="border-border text-muted-foreground text-[10px] font-semibold">
          {auditLogs.length} កំណត់ត្រា
        </Badge>
      </Card>

      {/* Activity Feed Cards */}
      <Card className="bg-card border-border shadow-sm p-3.5 space-y-3">
        <h3 className="text-xs font-bold text-foreground pb-1.5 border-b border-border">
          សកម្មភាពថ្មីៗ
        </h3>

        <div className="space-y-2">
          {auditLogs.map((log) => (
            <div
              key={log.id}
              className="bg-muted/50 border border-border p-3 rounded-xl space-y-1.5 text-xs"
            >
              <div className="flex items-center justify-between">
                <Badge
                  variant={log.actionType === "PRICE_OVERRIDE" ? "outline" : "secondary"}
                  className="text-[9px] font-bold"
                >
                  {log.actionType}
                </Badge>
                <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <Clock className="w-2.5 h-2.5" /> {log.timestamp}
                </span>
              </div>

              <p className="font-semibold text-foreground">{log.detailsKhmer}</p>

              <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-1.5 border-t border-border/50">
                <span className="flex items-center gap-1 font-medium">
                  <User className="w-2.5 h-2.5" /> {log.actorName}
                </span>
                {log.impactUsd && (
                  <span className="font-bold text-amber-600 dark:text-amber-400">
                    -{formatUsd(log.impactUsd)}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
