import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getTasks, updateTask, deleteTask } from '../services/api';
import StatsCard from '../components/StatsCard';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import TaskCard from '../components/TaskCard';
import TaskTable from '../components/TaskTable';
import Pagination from '../components/Pagination';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import {
  ListTodo,
  CircleAlert,
  Loader2,
  CheckCircle,
  Plus,
  LayoutGrid,
  TableProperties,
  ArrowUpDown,
  AlertCircle
} from 'lucide-react';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filtering & Pagination State
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState('desc'); // 'desc' (newest) or 'asc' (oldest)
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // Stats State
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0
  });

  // View state (grid vs table)
  const [viewMode, setViewMode] = useState('grid');

  // Debounced/delayed search state
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Reset to page 1 on search change
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Fetch Stats and Tasks
  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      
      // 1. Fetch ALL user tasks to calculate accurate global stats (regardless of filter/page)
      const allData = await getTasks({ limit: 100000 });
      const computedStats = {
        total: allData.tasks.length,
        pending: allData.tasks.filter(t => t.status === 'Pending').length,
        inProgress: allData.tasks.filter(t => t.status === 'In Progress').length,
        completed: allData.tasks.filter(t => t.status === 'Completed').length
      };
      setStats(computedStats);

      // 2. Fetch active filtered and paginated tasks
      const activeData = await getTasks({
        status,
        search: debouncedSearch,
        sort,
        page,
        limit: 6
      });

      setTasks(activeData.tasks);
      setTotalPages(activeData.totalPages || 1);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [status, debouncedSearch, sort, page]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Handle Mark task as completed
  const handleComplete = async (id) => {
    try {
      await updateTask(id, { status: 'Completed' });
      fetchDashboardData();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update task.');
    }
  };

  // Handle task status transition (e.g. to In Progress)
  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateTask(id, { status: newStatus });
      fetchDashboardData();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update task.');
    }
  };

  // Handle Delete task
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(id);
        fetchDashboardData();
      } catch (err) {
        alert(err.response?.data?.error || 'Failed to delete task.');
      }
    }
  };

  // Handle sort toggle
  const toggleSort = () => {
    setSort(prev => (prev === 'desc' ? 'asc' : 'desc'));
    setPage(1);
  };

  // Handle Filter Change
  const handleStatusFilterChange = (newStatus) => {
    setStatus(newStatus);
    setPage(1);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Dashboard
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Overview of your project tasks and milestones.
          </p>
        </div>
        <Link
          to="/add-task"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl transition-all shadow-sm hover:shadow"
        >
          <Plus className="h-5 w-5" />
          Add Task
        </Link>
      </div>

      {/* Global Error Banner */}
      {error && (
        <div className="flex items-center gap-2.5 p-4 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/30 rounded-2xl">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span className="text-sm font-semibold">{error}</span>
        </div>
      )}

      {/* Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Total Tasks" count={stats.total} icon={ListTodo} color="indigo" />
        <StatsCard label="Pending" count={stats.pending} icon={CircleAlert} color="yellow" />
        <StatsCard label="In Progress" count={stats.inProgress} icon={Loader2} color="blue" />
        <StatsCard label="Completed" count={stats.completed} icon={CheckCircle} color="green" />
      </div>

      {/* Filters & Actions bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        {/* Left: Filter and Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 flex-grow">
          <SearchBar value={search} onChange={setSearch} />
          <FilterBar selectedStatus={status} onStatusChange={handleStatusFilterChange} />
        </div>

        {/* Right: Layout Toggle and Date Sorting */}
        <div className="flex items-center justify-between sm:justify-start gap-4">
          {/* Sorting */}
          <button
            onClick={toggleSort}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all"
            title={`Sort: ${sort === 'desc' ? 'Newest first' : 'Oldest first'}`}
          >
            <ArrowUpDown className="h-4 w-4 text-slate-400" />
            <span className="text-slate-700 dark:text-slate-300">
              {sort === 'desc' ? 'Newest' : 'Oldest'}
            </span>
          </button>

          {/* View Toggles */}
          <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50/55 dark:bg-slate-950/40 p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-400 hover:text-slate-650 dark:hover:text-slate-200'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'table'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-400 hover:text-slate-650 dark:hover:text-slate-200'
              }`}
              title="Table View"
            >
              <TableProperties className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Listing Content */}
      {loading ? (
        <Loader />
      ) : tasks.length === 0 ? (
        <EmptyState
          message="No tasks match your parameters."
          description={
            status !== 'All' || debouncedSearch
              ? 'Try adjusting your search keywords or choosing a different status filter.'
              : 'Add your first project task by clicking the Add Task button above.'
          }
        />
      ) : viewMode === 'grid' ? (
        /* Grid Layout */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={handleComplete}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      ) : (
        /* Table Layout */
        <TaskTable
          tasks={tasks}
          onComplete={handleComplete}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* Pagination */}
      {!loading && tasks.length > 0 && (
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  );
};

export default Dashboard;
