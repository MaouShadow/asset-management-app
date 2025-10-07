"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface Asset {
  id: string;
  name: string;
  description?: string;
  status: string;
  location?: string;
}

interface Allocation {
  id: string;
  user: { name: string };
  asset: { name: string };
  allocatedAt: string;
  returnedAt?: string;
}

interface Repair {
  id: string;
  asset: { name: string };
  description: string;
  status: string;
  assignedUser?: { name: string };
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [allocations, setAllocations] = useState<Allocation[]>([]);
  const [repairs, setRepairs] = useState<Repair[]>([]);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetchUsers();
      fetchAssets();
      fetchAllocations();
      fetchRepairs();
    }
  }, [session]);

  const fetchUsers = async () => {
    const res = await fetch("/api/users");
    if (res.ok) {
      const data = await res.json();
      setUsers(data);
    }
  };

  const fetchAssets = async () => {
    const res = await fetch("/api/assets");
    if (res.ok) {
      const data = await res.json();
      setAssets(data);
    }
  };

  const fetchAllocations = async () => {
    const res = await fetch("/api/allocations");
    if (res.ok) {
      const data = await res.json();
      setAllocations(data);
    }
  };

  const fetchRepairs = async () => {
    const res = await fetch("/api/repairs");
    if (res.ok) {
      const data = await res.json();
      setRepairs(data);
    }
  };

  if (status === "loading") {
    return <div>Loading...</div>;
  }

  if (!session) {
    return null;
  }

  const isAdmin = session.user.role === "ADMIN";

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-gray-900">
                Asset Management Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Welcome, {session.user.name}</span>
              <button
                onClick={() => signOut()}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-6">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab("overview")}
                className={`pb-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "overview"
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("assets")}
                className={`pb-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "assets"
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Assets
              </button>
              <button
                onClick={() => setActiveTab("allocations")}
                className={`pb-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "allocations"
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Allocations
              </button>
              <button
                onClick={() => setActiveTab("repairs")}
                className={`pb-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "repairs"
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Repairs
              </button>
              {isAdmin && (
                <button
                  onClick={() => setActiveTab("admin")}
                  className={`pb-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === "admin"
                      ? "border-indigo-500 text-indigo-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Admin
                </button>
              )}
            </nav>
          </div>

          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <svg className="h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">Total Assets</dt>
                        <dd className="text-lg font-medium text-gray-900">{assets.length}</dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <svg className="h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">Active Allocations</dt>
                        <dd className="text-lg font-medium text-gray-900">{allocations.filter(a => !a.returnedAt).length}</dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <svg className="h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">Pending Repairs</dt>
                        <dd className="text-lg font-medium text-gray-900">{repairs.filter(r => r.status !== "COMPLETED").length}</dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "assets" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Assets</h2>
              <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                  {assets.map((asset) => (
                    <li key={asset.id}>
                      <div className="px-4 py-4 sm:px-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                                <span className="text-sm font-medium text-gray-700">{asset.name[0]}</span>
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{asset.name}</div>
                              <div className="text-sm text-gray-500">{asset.description}</div>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              asset.status === "AVAILABLE" ? "bg-green-100 text-green-800" :
                              asset.status === "ALLOCATED" ? "bg-blue-100 text-blue-800" :
                              asset.status === "UNDER_REPAIR" ? "bg-yellow-100 text-yellow-800" :
                              "bg-red-100 text-red-800"
                            }`}>
                              {asset.status}
                            </span>
                            {isAdmin && (
                              <button
                                onClick={async () => {
                                  if (confirm("Are you sure you want to delete this asset?")) {
                                    const res = await fetch(`/api/assets/${asset.id}`, {
                                      method: "DELETE",
                                    });
                                    if (res.ok) {
                                      fetchAssets();
                                    }
                                  }
                                }}
                                className="ml-4 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-xs"
                              >
                                Delete
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "allocations" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Allocations</h2>
              {isAdmin && (
                <div className="bg-white p-6 rounded-lg shadow mb-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Allocate Asset</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    const formData = new FormData(e.target as HTMLFormElement);
                    const userId = formData.get("userId") as string;
                    const assetId = formData.get("assetId") as string;

                    const res = await fetch("/api/allocations", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ userId, assetId }),
                    });

                    if (res.ok) {
                      fetchAllocations();
                      fetchAssets();
                      (e.target as HTMLFormElement).reset();
                    }
                  }}>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">User</label>
                      <select name="userId" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-black">
                        <option value="">Select User</option>
                        {users.map((user) => (
                          <option key={user.id} value={user.id}>{user.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">Asset</label>
                      <select name="assetId" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-black">
                        <option value="">Select Asset</option>
                        {assets.filter(a => a.status === "AVAILABLE").map((asset) => (
                          <option key={asset.id} value={asset.id}>{asset.name}</option>
                        ))}
                      </select>
                    </div>
                    <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md">Allocate Asset</button>
                  </form>
                </div>
              )}
              <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                  {allocations.map((allocation) => (
                    <li key={allocation.id}>
                      <div className="px-4 py-4 sm:px-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{allocation.asset.name}</div>
                            <div className="text-sm text-gray-500">Allocated to: {allocation.user.name}</div>
                            <div className="text-sm text-gray-500">Allocated: {new Date(allocation.allocatedAt).toLocaleDateString()}</div>
                            {allocation.returnedAt && (
                              <div className="text-sm text-gray-500">Returned: {new Date(allocation.returnedAt).toLocaleDateString()}</div>
                            )}
                          </div>
                          <div className="flex items-center">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              allocation.returnedAt ? "bg-gray-100 text-gray-800" : "bg-blue-100 text-blue-800"
                            }`}>
                              {allocation.returnedAt ? "Returned" : "Active"}
                            </span>
                            {!allocation.returnedAt && (
                              <button
                                onClick={async () => {
                                  const res = await fetch(`/api/allocations/${allocation.id}`, {
                                    method: "PUT",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({ returnedAt: new Date().toISOString() }),
                                  });
                                  if (res.ok) {
                                    fetchAllocations();
                                    fetchAssets();
                                  }
                                }}
                                className="ml-4 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-xs"
                              >
                                Return
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "repairs" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Repairs</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Report Repair</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    const formData = new FormData(e.target as HTMLFormElement);
                    const assetId = formData.get("assetId") as string;
                    const description = formData.get("description") as string;

                    const res = await fetch("/api/repairs", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ assetId, description }),
                    });

                    if (res.ok) {
                      fetchRepairs();
                      fetchAssets();
                      (e.target as HTMLFormElement).reset();
                    }
                  }}>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">Asset</label>
                      <select name="assetId" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-black">
                        <option value="">Select Asset</option>
                        {assets.map((asset) => (
                          <option key={asset.id} value={asset.id}>{asset.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">Description</label>
                      <textarea name="description" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-black"></textarea>
                    </div>
                    <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md">Report Repair</button>
                  </form>
                </div>
                {isAdmin && (
                  <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Assign Repair</h3>
                    <form onSubmit={async (e) => {
                      e.preventDefault();
                      const formData = new FormData(e.target as HTMLFormElement);
                      const repairId = formData.get("repairId") as string;
                      const assignedTo = formData.get("assignedTo") as string;

                      const res = await fetch(`/api/repairs/${repairId}`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ assignedTo: assignedTo || null, status: "IN_PROGRESS" }),
                      });

                      if (res.ok) {
                        fetchRepairs();
                        (e.target as HTMLFormElement).reset();
                      }
                    }}>
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Repair</label>
                        <select name="repairId" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-black">
                          <option value="">Select Repair</option>
                          {repairs.filter(r => r.status !== "COMPLETED").map((repair) => (
                            <option key={repair.id} value={repair.id}>{repair.asset.name} - {repair.description}</option>
                          ))}
                        </select>
                      </div>
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">Assign to User</label>
                        <select name="assignedTo" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-black">
                          <option value="">Unassign</option>
                          {users.map((user) => (
                            <option key={user.id} value={user.id}>{user.name}</option>
                          ))}
                        </select>
                      </div>
                      <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md">Assign Repair</button>
                    </form>
                  </div>
                )}
              </div>
              <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                  {repairs.map((repair) => (
                    <li key={repair.id}>
                      <div className="px-4 py-4 sm:px-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{repair.asset.name}</div>
                            <div className="text-sm text-gray-500">{repair.description}</div>
                            {repair.assignedUser && (
                              <div className="text-sm text-gray-500">Assigned to: {repair.assignedUser.name}</div>
                            )}
                          </div>
                          <div className="flex items-center">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              repair.status === "PENDING" ? "bg-yellow-100 text-yellow-800" :
                              repair.status === "IN_PROGRESS" ? "bg-blue-100 text-blue-800" :
                              "bg-green-100 text-green-800"
                            }`}>
                              {repair.status}
                            </span>
                            {isAdmin && repair.status !== "COMPLETED" && (
                              <button
                                onClick={async () => {
                                  const res = await fetch(`/api/repairs/${repair.id}`, {
                                    method: "PUT",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({ status: "COMPLETED" }),
                                  });
                                  if (res.ok) {
                                    fetchRepairs();
                                    fetchAssets();
                                  }
                                }}
                                className="ml-4 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-xs"
                              >
                                Complete
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "admin" && isAdmin && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Admin Panel</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Asset</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    const formData = new FormData(e.target as HTMLFormElement);
                    const name = formData.get("name") as string;
                    const description = formData.get("description") as string;
                    const location = formData.get("location") as string;

                    const res = await fetch("/api/assets", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ name, description, location }),
                    });

                    if (res.ok) {
                      fetchAssets();
                      (e.target as HTMLFormElement).reset();
                    }
                  }}>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">Name</label>
                      <input type="text" name="name" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-black" />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">Description</label>
                      <textarea name="description" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-black"></textarea>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">Location</label>
                      <input type="text" name="location" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-black" />
                    </div>
                    <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md">Add Asset</button>
                  </form>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Add New User</h3>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    const formData = new FormData(e.target as HTMLFormElement);
                    const email = formData.get("email") as string;
                    const name = formData.get("name") as string;
                    const password = formData.get("password") as string;
                    const role = formData.get("role") as string;

                    const res = await fetch("/api/users", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ email, name, password, role }),
                    });

                    if (res.ok) {
                      alert("User added successfully");
                      (e.target as HTMLFormElement).reset();
                    }
                  }}>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">Email</label>
                      <input type="email" name="email" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-black" />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">Name</label>
                      <input type="text" name="name" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-black" />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">Password</label>
                      <input type="password" name="password" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-black" />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700">Role</label>
                      <select name="role" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-black">
                        <option value="USER">User</option>
                        <option value="ADMIN">Admin</option>
                      </select>
                    </div>
                    <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md">Add User</button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
