import UserTable from "../../components/UserTable";

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">User Management</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Manage system users, view their subscription plans, and update account statuses.
        </p>
      </div>
      <UserTable />
    </div>
  );
}