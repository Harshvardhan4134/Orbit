import { Lead } from "@shared/schema";
import { format } from "date-fns";
import { MoreHorizontal, Mail, Linkedin, Twitter, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useDeleteLead } from "@/hooks/use-leads";

const PlatformIcon = ({ platform }: { platform: string }) => {
  switch (platform) {
    case 'linkedin': return <Linkedin className="w-4 h-4 text-blue-600" />;
    case 'twitter': return <Twitter className="w-4 h-4 text-sky-500" />;
    case 'instagram': return <Instagram className="w-4 h-4 text-pink-600" />;
    default: return <Mail className="w-4 h-4 text-gray-500" />;
  }
};

const StatusBadge = ({ status }: { status: string }) => {
  const styles = {
    new: "bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200",
    contacted: "bg-orange-100 text-orange-700 hover:bg-orange-200 border-orange-200",
    replied: "bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-200",
    interested: "bg-green-100 text-green-700 hover:bg-green-200 border-green-200",
    closed: "bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-200",
    not_fit: "bg-red-50 text-red-700 hover:bg-red-100 border-red-200",
  };
  
  return (
    <Badge variant="outline" className={`${styles[status as keyof typeof styles] || styles.new} capitalize rounded-md px-2 py-0.5`}>
      {status.replace('_', ' ')}
    </Badge>
  );
};

export function LeadCard({ lead }: { lead: Lead }) {
  const deleteLead = useDeleteLead();

  return (
    <div className="bg-white rounded-xl border border-border p-4 shadow-sm hover:shadow-md transition-all duration-200 group">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-600 font-bold border border-white shadow-sm">
            {lead.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-sm leading-tight">{lead.name}</h3>
            <p className="text-xs text-muted-foreground">{lead.role || "No role"} {lead.company && `@ ${lead.company}`}</p>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Edit Details</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive" onClick={() => deleteLead.mutate(lead.id)}>
              Delete Lead
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <PlatformIcon platform={lead.platform || 'email'} />
            <span className="capitalize">{lead.platform}</span>
          </div>
          <span>Added {format(new Date(lead.createdAt || new Date()), 'MMM d')}</span>
        </div>

        <div className="flex items-center justify-between">
          <StatusBadge status={lead.status || 'new'} />
          <Button size="sm" variant="ghost" className="h-7 text-xs text-primary hover:text-primary hover:bg-orange-50">
            View
          </Button>
        </div>
      </div>
    </div>
  );
}
