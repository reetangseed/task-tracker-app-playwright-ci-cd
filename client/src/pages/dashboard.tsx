import { useQuery } from "@tanstack/react-query";
import Sidebar from "@/components/sidebar";
import DashboardStats from "@/components/dashboard-stats";
import ProgressChart from "@/components/progress-chart";
import ActivityFeed from "@/components/activity-feed";
import ProjectCard from "@/components/project-card";
import TaskItem from "@/components/task-item";
import FileUpload from "@/components/file-upload";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Bell, Plus } from "lucide-react";
import type { Project, Task } from "@shared/schema";

export default function Dashboard() {
  const { data: projects = [] } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const { data: tasks = [] } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const recentTasks = tasks.slice(0, 5);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Dashboard</h2>
              <p className="text-sm text-gray-600 mt-1">Welcome back, manage your projects efficiently</p>
            </div>
            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search projects, tasks, members..."
                  className="w-80 pl-10 pr-4 py-2"
                  data-testid="search-input"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              </div>
              
              {/* Notifications */}
              <Button variant="ghost" size="icon" className="relative" data-testid="notifications">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </Button>

              {/* Create New Button */}
              <Button className="bg-brand-blue hover:bg-brand-blue/90" data-testid="create-new">
                <Plus className="h-4 w-4 mr-2" />
                Create New
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 space-y-6">
          {/* Stats Cards */}
          <DashboardStats />

          {/* Charts and Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Project Progress Chart */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Project Progress Overview</h3>
                <Select defaultValue="7days" data-testid="chart-timeframe">
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7days">Last 7 days</SelectItem>
                    <SelectItem value="30days">Last 30 days</SelectItem>
                    <SelectItem value="3months">Last 3 months</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="h-80">
                <ProgressChart />
              </div>
            </div>

            {/* Recent Activity */}
            <ActivityFeed />
          </div>

          {/* Active Projects */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Active Projects</h3>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Sort by:</span>
                  <Select defaultValue="dueDate" data-testid="project-sort">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dueDate">Due date</SelectItem>
                      <SelectItem value="priority">Priority</SelectItem>
                      <SelectItem value="progress">Progress</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button variant="link" className="text-brand-blue" data-testid="view-all-projects">
                  View all projects
                </Button>
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="projects-grid">
              {projects.length === 0 ? (
                <div className="col-span-full text-center py-8 text-gray-500">
                  No projects found. Create your first project to get started.
                </div>
              ) : (
                projects.slice(0, 6).map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))
              )}
            </div>
          </div>

          {/* Task Management Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Recent Tasks</h3>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <Button variant="default" size="sm" data-testid="filter-all">All</Button>
                  <Button variant="ghost" size="sm" data-testid="filter-pending">Pending</Button>
                  <Button variant="ghost" size="sm" data-testid="filter-completed">Completed</Button>
                </div>
                <Button className="bg-brand-blue hover:bg-brand-blue/90" size="sm" data-testid="create-task">
                  <Plus className="h-4 w-4 mr-2" />
                  New Task
                </Button>
              </div>
            </div>

            {/* Tasks List */}
            <div className="space-y-3" data-testid="tasks-list">
              {recentTasks.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  No tasks found. Create your first task to get started.
                </div>
              ) : (
                recentTasks.map((task) => (
                  <TaskItem key={task.id} task={task} />
                ))
              )}
            </div>

            {/* File Upload Section */}
            <div className="mt-8 border-t border-gray-100 pt-6">
              <h4 className="text-md font-semibold text-gray-900 mb-4">Quick File Upload</h4>
              <FileUpload />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
