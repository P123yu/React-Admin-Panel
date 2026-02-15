import { Activity, DollarSign, ShoppingCart, Users } from "lucide-react";
import { Card } from "../components/ui/Card";

const stats = [
  {
    label: "Total Revenue",
    value: "$45,231.89",
    icon: DollarSign,
    color: "bg-green-500",
  },
  {
    label: "Subscriptions",
    value: "+2350",
    icon: Users,
    color: "bg-blue-500",
  },
  {
    label: "Sales",
    value: "+12,234",
    icon: ShoppingCart,
    color: "bg-orange-500",
  },
  {
    label: "Active Now",
    value: "+573",
    icon: Activity,
    color: "bg-purple-500",
  },
];

export const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          Dashboard Overview
        </h1>
        <p className="text-gray-500 dark:text-gray-400">Welcome back, Admin</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card
            key={index}
            className="flex items-center justify-between" // Layout specific classes
          >
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {stat.label}
              </p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
                {stat.value}
              </p>
            </div>
            <div
              className={`${stat.color} p-3 rounded-lg text-white shadow-lg shadow-${stat.color}/30`}
            >
              <stat.icon size={24} />
            </div>
          </Card>
        ))}
      </div>

      {/* Content Area Placeholder */}
      <Card className="h-96 flex items-center justify-center text-gray-400">
        Chart or Table Content Goes Here
      </Card>
    </div>
  );
};
