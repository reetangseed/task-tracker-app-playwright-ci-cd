import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import { Smartphone, Globe, TrendingUp } from "lucide-react";
import type { Project, User } from "@shared/schema";

interface ProjectCardProps {
  project: Project;
}

const projectIcons = {
  mobile: Smartphone,
  web: Globe,
  analytics: TrendingUp,
};

const priorityColors = {
  high: "bg-red-100 text-red-700",
  medium: "bg-yellow-100 text-yellow-700", 
  low: "bg-green-100 text-green-700",
};

const progressColors = {
  high: "bg-brand-blue",
  medium: "bg-brand-emerald",
  low: "bg-purple-600",
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const { data: members = [] } = useQuery<User[]>({
    queryKey: ["/api/projects", project.id, "members"],
  });

  const Icon = projectIcons[project.name.toLowerCase().includes('mobile') ? 'mobile' :
                             project.name.toLowerCase().includes('web') || project.name.toLowerCase().includes('commerce') ? 'web' : 'analytics'];

  const formatDate = (date: string | Date | null) => {
    if (!date) return "No due date";
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow" data-testid="project-card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            project.priority === 'high' ? 'bg-blue-100' : 
            project.priority === 'medium' ? 'bg-emerald-100' : 'bg-purple-100'
          }`}>
            <Icon className={`h-5 w-5 ${
              project.priority === 'high' ? 'text-brand-blue' :
              project.priority === 'medium' ? 'text-brand-emerald' : 'text-purple-600'
            }`} />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{project.name}</h4>
            <p className="text-sm text-gray-600">{project.client || "Internal Project"}</p>
          </div>
        </div>
        <Badge className={priorityColors[project.priority]} variant="secondary">
          {project.priority.charAt(0).toUpperCase() + project.priority.slice(1)}
        </Badge>
      </div>
      
      <p className="text-sm text-gray-600 mb-4">{project.description || "No description available"}</p>
      
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-gray-600">Progress</span>
          <span className="font-medium">{project.progress}%</span>
        </div>
        <Progress 
          value={project.progress} 
          className="h-2"
        />
      </div>

      {/* Team avatars */}
      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {members.slice(0, 3).map((member, index) => (
            <img
              key={member.id}
              src={member.avatar || `https://images.unsplash.com/photo-${494790108755 + index}?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&face&facepad=2`}
              alt={member.name}
              className="w-8 h-8 rounded-full border-2 border-white object-cover"
            />
          ))}
          {members.length > 3 && (
            <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600">
              +{members.length - 3}
            </div>
          )}
          {members.length === 0 && (
            <div className="text-sm text-gray-500">No team members</div>
          )}
        </div>
        <span className="text-sm text-gray-500">
          Due: {formatDate(project.dueDate)}
        </span>
      </div>
    </div>
  );
}
