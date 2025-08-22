import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Folder, CheckSquare, Users, TrendingUp, ArrowUp, ArrowDown } from "lucide-react";

interface DashboardStats {
  totalProjects: number;
  activeTasks: number;
  teamMembers: number;
  completionRate: number;
}

const statsConfig = [
  {
    key: "totalProjects" as keyof DashboardStats,
    title: "Total Projects",
    icon: Folder,
    color: "bg-blue-100 text-brand-blue",
    trend: { value: "12%", positive: true, period: "from last month" },
    testId: "stat-card-projects"
  },
  {
    key: "activeTasks" as keyof DashboardStats,
    title: "Active Tasks", 
    icon: CheckSquare,
    color: "bg-emerald-100 text-brand-emerald",
    trend: { value: "3%", positive: false, period: "from last week" },
    testId: "stat-card-tasks"
  },
  {
    key: "teamMembers" as keyof DashboardStats,
    title: "Team Members",
    icon: Users,
    color: "bg-amber-100 text-brand-amber",
    trend: { value: "2 new", positive: true, period: "this month" },
    testId: "stat-card-team"
  },
  {
    key: "completionRate" as keyof DashboardStats,
    title: "Completion Rate",
    icon: TrendingUp,
    color: "bg-purple-100 text-purple-600",
    trend: { value: "5%", positive: true, period: "from last month" },
    testId: "stat-card-completion",
    suffix: "%"
  }
];

export default function DashboardStats() {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="h-20 bg-gray-200 rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="col-span-full text-center py-8 text-gray-500">
          Failed to load dashboard statistics
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsConfig.map((config) => {
        const Icon = config.icon;
        const value = stats[config.key];
        const TrendIcon = config.trend.positive ? ArrowUp : ArrowDown;
        
        return (
          <Card key={config.key} className="shadow-sm border border-gray-100" data-testid={config.testId}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{config.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {value}{config.suffix || ""}
                  </p>
                  <p className={`text-sm mt-1 ${config.trend.positive ? 'text-green-600' : 'text-red-600'}`}>
                    <TrendIcon className="inline h-4 w-4 mr-1" />
                    <span>{config.trend.value} {config.trend.period}</span>
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${config.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
