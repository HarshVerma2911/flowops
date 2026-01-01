import { useEffect, useState } from "react";
import api from "../services/api";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const STATUS_COLORS = {
  Submitted: "#6366F1",
  "In Review": "#F59E0B",
  Approved: "#22C55E",
  Rejected: "#EF4444"
};

const Dashboard = () => {
  const [stats, setStats] = useState({
    contributors: 0,
    submissions: 0
  });

  const [statusData, setStatusData] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      const [contributorsRes, submissionsRes] = await Promise.all([
        api.get("/contributors"),
        api.get("/submissions")
      ]);

      const submissions = submissionsRes.data || [];

      setStats({
        contributors: contributorsRes.data.length,
        submissions: submissions.length
      });

      setStatusData(
        ["Submitted", "In Review", "Approved", "Rejected"].map((status) => ({
          name: status,
          value: submissions.filter((s) => s.status === status).length
        }))
      );
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <GradientCard
          title="Contributors"
          value={stats.contributors}
          icon="👥"
          gradient="from-indigo-500 to-indigo-700"
        />
        <GradientCard
          title="Submissions"
          value={stats.submissions}
          icon="📄"
          gradient="from-purple-500 to-purple-700"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie chart */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">
            Submission Status Distribution
          </h3>

          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={90}
                  paddingAngle={4}
                >
                  {statusData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={STATUS_COLORS[entry.name]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar chart */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">
            Platform Summary
          </h3>

          <div className="h-64">
            <ResponsiveContainer>
              <BarChart
                data={[
                  { name: "Contributors", value: stats.contributors },
                  { name: "Submissions", value: stats.submissions }
                ]}
              >
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="value"
                  fill="#6366F1"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ----------- UI-only helper cards ----------- */

const GradientCard = ({ title, value, icon, gradient }) => (
  <div
    className={`rounded-xl p-6 text-white shadow bg-gradient-to-r ${gradient}`}
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm opacity-90">{title}</p>
        <p className="text-4xl font-bold mt-1">{value}</p>
      </div>
      <div className="text-4xl opacity-80">{icon}</div>
    </div>
  </div>
);

export default Dashboard;
