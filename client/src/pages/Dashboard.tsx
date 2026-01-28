import { Layout } from "@/components/Layout";
import { useLeads } from "@/hooks/use-leads";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Users, MessageSquare, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const { data: leads } = useLeads();

  const stats = [
    { 
      title: "Total Leads", 
      value: leads?.length || 0, 
      icon: Users,
      trend: "+12% from last week",
      color: "bg-blue-100 text-blue-600"
    },
    { 
      title: "Contacted", 
      value: leads?.filter(l => l.status === 'contacted').length || 0, 
      icon: MessageSquare,
      trend: "+5% from last week",
      color: "bg-orange-100 text-orange-600"
    },
    { 
      title: "Response Rate", 
      value: "24%", 
      icon: TrendingUp,
      trend: "+2% from last week",
      color: "bg-green-100 text-green-600"
    },
    { 
      title: "Generated", 
      value: "15", 
      icon: BarChart,
      trend: "This week",
      color: "bg-purple-100 text-purple-600"
    },
  ];

  return (
    <Layout>
       <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your growth performance.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.title} className="border-border shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.trend}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-start gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                      OR
                    </div>
                    <div>
                      <p className="text-sm font-medium">Orbit generated outreach for Acme Corp</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-border shadow-sm bg-gradient-to-br from-gray-900 to-gray-800 text-white">
            <CardHeader>
              <CardTitle className="text-white">Goal Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Leads Contacted</span>
                    <span className="font-bold">12/50</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500 w-[24%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Meetings Booked</span>
                    <span className="font-bold">3/10</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-[30%]" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
