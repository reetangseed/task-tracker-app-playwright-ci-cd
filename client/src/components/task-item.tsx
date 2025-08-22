import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreVertical } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { Task } from "@shared/schema";

interface TaskItemProps {
  task: Task;
}

const priorityColors = {
  high: "bg-red-100 text-red-700",
  medium: "bg-yellow-100 text-yellow-700",
  low: "bg-green-100 text-green-700",
};

export default function TaskItem({ task }: TaskItemProps) {
  const [isCompleted, setIsCompleted] = useState(task.completed);
  const queryClient = useQueryClient();

  const updateTaskMutation = useMutation({
    mutationFn: async (completed: boolean) => {
      const response = await apiRequest("PATCH", `/api/tasks/${task.id}`, { completed });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/activities"] });
    },
  });

  const handleToggleComplete = (checked: boolean) => {
    setIsCompleted(checked);
    updateTaskMutation.mutate(checked);
  };

  const formatDate = (date: string | Date | null) => {
    if (!date) return "No due date";
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50" data-testid="task-item">
      <div className="flex items-center space-x-4">
        <Checkbox
          checked={isCompleted}
          onCheckedChange={handleToggleComplete}
          disabled={updateTaskMutation.isPending}
          data-testid="task-checkbox"
        />
        <div className="flex-1">
          <h4 className={`font-medium ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
            {task.title}
          </h4>
          <p className="text-sm text-gray-600">Project: {task.projectId || "Unassigned"}</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        {isCompleted ? (
          <Badge className="bg-green-100 text-green-700" variant="secondary">
            Completed
          </Badge>
        ) : (
          <Badge className={priorityColors[task.priority]} variant="secondary">
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </Badge>
        )}
        {task.assigneeId && (
          <img
            src={`https://images.unsplash.com/photo-494790108755?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&face&facepad=2`}
            alt="Assigned user"
            className="w-8 h-8 rounded-full object-cover"
            data-testid="task-assignee"
          />
        )}
        <span className="text-sm text-gray-500">
          {formatDate(task.dueDate)}
        </span>
        <Button variant="ghost" size="icon" data-testid="task-menu">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
