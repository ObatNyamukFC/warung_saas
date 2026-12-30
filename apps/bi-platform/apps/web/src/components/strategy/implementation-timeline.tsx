/**
 * Implementation Timeline Builder Component
 * Gantt-style timeline for business launch planning
 */

'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Calendar,
  Plus,
  Trash2,
  Edit,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TimelineTask {
  id: string;
  title: string;
  description: string;
  phase: 'pre-launch' | 'launch' | 'post-launch';
  startWeek: number;
  duration: number;
  status: 'pending' | 'in-progress' | 'completed';
  dependencies: string[];
  assignee?: string;
}

export interface Timeline {
  tasks: TimelineTask[];
  totalWeeks: number;
}

interface ImplementationTimelineProps {
  timeline: Timeline;
  onUpdateTimeline: (timeline: Timeline) => void;
}

const phases = [
  { key: 'pre-launch', label: 'Pre-Launch', color: 'bg-blue-100 text-blue-800' },
  { key: 'launch', label: 'Launch', color: 'bg-green-100 text-green-800' },
  { key: 'post-launch', label: 'Post-Launch', color: 'bg-purple-100 text-purple-800' },
];

const statusColors = {
  pending: 'bg-gray-100 text-gray-800',
  'in-progress': 'bg-yellow-100 text-yellow-800',
  completed: 'bg-green-100 text-green-800',
};

const statusIcons = {
  pending: Clock,
  'in-progress': AlertCircle,
  completed: CheckCircle,
};

export function ImplementationTimeline({
  timeline,
  onUpdateTimeline,
}: ImplementationTimelineProps) {
  const [editingTask, setEditingTask] = React.useState<string | null>(null);
  const [selectedPhase, setSelectedPhase] = React.useState<string>('all');

  const handleAddTask = () => {
    const newTask: TimelineTask = {
      id: Date.now().toString(),
      title: 'New Task',
      description: '',
      phase: 'pre-launch',
      startWeek: 1,
      duration: 1,
      status: 'pending',
      dependencies: [],
    };

    onUpdateTimeline({
      ...timeline,
      tasks: [...timeline.tasks, newTask],
    });
    setEditingTask(newTask.id);
  };

  const handleUpdateTask = (id: string, updates: Partial<TimelineTask>) => {
    const updatedTasks = timeline.tasks.map((task) =>
      task.id === id ? { ...task, ...updates } : task
    );

    onUpdateTimeline({
      ...timeline,
      tasks: updatedTasks,
    });
  };

  const handleRemoveTask = (id: string) => {
    onUpdateTimeline({
      ...timeline,
      tasks: timeline.tasks.filter((task) => task.id !== id),
    });
  };

  const getFilteredTasks = () => {
    if (selectedPhase === 'all') return timeline.tasks;
    return timeline.tasks.filter((task) => task.phase === selectedPhase);
  };

  const getTasksByPhase = (phase: string) => {
    return timeline.tasks.filter((task) => task.phase === phase);
  };

  const getPhaseProgress = (phase: string) => {
    const phaseTasks = getTasksByPhase(phase);
    if (phaseTasks.length === 0) return 0;
    const completed = phaseTasks.filter((task) => task.status === 'completed').length;
    return Math.round((completed / phaseTasks.length) * 100);
  };

  const renderTimelineBar = (task: TimelineTask) => {
    const startPosition = ((task.startWeek - 1) / timeline.totalWeeks) * 100;
    const width = (task.duration / timeline.totalWeeks) * 100;

    return (
      <div
        className={cn(
          'absolute h-8 rounded-md',
          task.status === 'completed' && 'bg-green-500',
          task.status === 'in-progress' && 'bg-yellow-500',
          task.status === 'pending' && 'bg-gray-300'
        )}
        style={{
          left: `${startPosition}%`,
          width: `${width}%`,
        }}
      >
        <div className="flex h-full items-center justify-center px-2 text-xs font-medium text-white">
          {task.duration}w
        </div>
      </div>
    );
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Implementation Timeline</h2>
          <p className="mt-2 text-muted-foreground">
            Plan your business launch with a week-by-week timeline
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={handleAddTask}>
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </div>
      </div>

      {/* Phase Progress */}
      <div className="grid gap-4 sm:grid-cols-3">
        {phases.map((phase) => {
          const tasks = getTasksByPhase(phase.key);
          const progress = getPhaseProgress(phase.key);

          return (
            <Card key={phase.key}>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Badge className={phase.color}>{phase.label}</Badge>
                    <span className="text-sm font-medium">{tasks.length} tasks</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{progress}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Phase Filter */}
      <div className="flex gap-2">
        <Button
          variant={selectedPhase === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSelectedPhase('all')}
        >
          All Tasks ({timeline.tasks.length})
        </Button>
        {phases.map((phase) => (
          <Button
            key={phase.key}
            variant={selectedPhase === phase.key ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedPhase(phase.key)}
          >
            {phase.label} ({getTasksByPhase(phase.key).length})
          </Button>
        ))}
      </div>

      {/* Timeline View */}
      <Card>
        <CardHeader>
          <CardTitle>Timeline View ({timeline.totalWeeks} weeks)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Week Headers */}
            <div className="flex border-b pb-2">
              {Array.from({ length: timeline.totalWeeks }, (_, i) => (
                <div
                  key={i}
                  className="flex-1 text-center text-xs text-muted-foreground"
                >
                  W{i + 1}
                </div>
              ))}
            </div>

            {/* Tasks */}
            {filteredTasks.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                No tasks yet. Click "Add Task" to get started.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredTasks.map((task) => {
                  const StatusIcon = statusIcons[task.status];
                  const isEditing = editingTask === task.id;

                  return (
                    <div key={task.id} className="space-y-2">
                      <div className="flex items-center gap-2">
                        <StatusIcon className="h-4 w-4 flex-shrink-0" />
                        {isEditing ? (
                          <input
                            type="text"
                            value={task.title}
                            onChange={(e) =>
                              handleUpdateTask(task.id, { title: e.target.value })
                            }
                            className="flex-1 rounded-md border bg-background px-2 py-1 text-sm"
                          />
                        ) : (
                          <span className="flex-1 text-sm font-medium">{task.title}</span>
                        )}
                        <Badge className={statusColors[task.status]}>
                          {task.status.replace('-', ' ')}
                        </Badge>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() =>
                              setEditingTask(isEditing ? null : task.id)
                            }
                          >
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => handleRemoveTask(task.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      {isEditing && (
                        <div className="ml-6 grid gap-2 sm:grid-cols-2">
                          <div>
                            <label className="text-xs text-muted-foreground">Phase</label>
                            <select
                              value={task.phase}
                              onChange={(e) =>
                                handleUpdateTask(task.id, {
                                  phase: e.target.value as any,
                                })
                              }
                              className="w-full rounded-md border bg-background px-2 py-1 text-sm"
                            >
                              {phases.map((phase) => (
                                <option key={phase.key} value={phase.key}>
                                  {phase.label}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="text-xs text-muted-foreground">Status</label>
                            <select
                              value={task.status}
                              onChange={(e) =>
                                handleUpdateTask(task.id, {
                                  status: e.target.value as any,
                                })
                              }
                              className="w-full rounded-md border bg-background px-2 py-1 text-sm"
                            >
                              <option value="pending">Pending</option>
                              <option value="in-progress">In Progress</option>
                              <option value="completed">Completed</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-xs text-muted-foreground">Start Week</label>
                            <input
                              type="number"
                              min="1"
                              max={timeline.totalWeeks}
                              value={task.startWeek}
                              onChange={(e) =>
                                handleUpdateTask(task.id, {
                                  startWeek: parseInt(e.target.value) || 1,
                                })
                              }
                              className="w-full rounded-md border bg-background px-2 py-1 text-sm"
                            />
                          </div>
                          <div>
                            <label className="text-xs text-muted-foreground">Duration (weeks)</label>
                            <input
                              type="number"
                              min="1"
                              value={task.duration}
                              onChange={(e) =>
                                handleUpdateTask(task.id, {
                                  duration: parseInt(e.target.value) || 1,
                                })
                              }
                              className="w-full rounded-md border bg-background px-2 py-1 text-sm"
                            />
                          </div>
                        </div>
                      )}

                      <div className="relative ml-6 h-8">
                        {renderTimelineBar(task)}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Timeline Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <p className="text-sm text-muted-foreground">Total Tasks</p>
              <p className="text-2xl font-bold">{timeline.tasks.length}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold">
                {timeline.tasks.filter((t) => t.status === 'completed').length}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">In Progress</p>
              <p className="text-2xl font-bold">
                {timeline.tasks.filter((t) => t.status === 'in-progress').length}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Overall Progress</p>
              <p className="text-2xl font-bold">
                {timeline.tasks.length > 0
                  ? Math.round(
                      (timeline.tasks.filter((t) => t.status === 'completed').length /
                        timeline.tasks.length) *
                        100
                    )
                  : 0}
                %
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Made with Bob
