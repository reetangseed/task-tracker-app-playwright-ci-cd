import { cn } from "@/lib/utils";
import { 
  BarChart3, 
  Folder, 
  CheckSquare, 
  Users, 
  FileText, 
  TrendingUp,
  Settings,
  ProjectorIcon as ProjectDiagram
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "#", icon: BarChart3, current: true, badge: null },
  { name: "Projects", href: "#", icon: Folder, current: false, badge: "12" },
  { name: "Tasks", href: "#", icon: CheckSquare, current: false, badge: "5" },
  { name: "Team", href: "#", icon: Users, current: false, badge: null },
  { name: "Files", href: "#", icon: FileText, current: false, badge: null },
  { name: "Analytics", href: "#", icon: TrendingUp, current: false, badge: null },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-white border-r border-gray-200 flex flex-col" data-testid="sidebar">
      {/* Sidebar Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center">
            <ProjectDiagram className="text-white h-4 w-4" />
          </div>
          <h1 className="text-xl font-semibold text-gray-900">ProjectHub</h1>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center px-3 py-2 text-sm font-medium rounded-lg",
                item.current
                  ? "text-white bg-brand-blue"
                  : "text-gray-700 hover:bg-gray-100"
              )}
              data-testid={`nav-${item.name.toLowerCase()}`}
            >
              <Icon className="w-5 h-5 mr-3" />
              {item.name}
              {item.badge && (
                <span className={cn(
                  "ml-auto text-xs px-2 py-1 rounded-full font-medium",
                  item.badge === "5" 
                    ? "bg-red-100 text-red-700"
                    : "bg-gray-200 text-gray-700"
                )}>
                  {item.badge}
                </span>
              )}
            </a>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center space-x-3">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&face&facepad=2"
            alt="User avatar"
            className="w-10 h-10 rounded-full object-cover"
            data-testid="user-avatar"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">Alex Johnson</p>
            <p className="text-xs text-gray-500 truncate">Project Manager</p>
          </div>
          <button className="text-gray-400 hover:text-gray-600" data-testid="user-menu">
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
