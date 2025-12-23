import { useState } from "react";
import { useNavigate } from "react-router";
import { AuditTrail } from "@/components/audit/AuditTrail";
import { EncounterForm } from "@/components/encounters/EncounterForm";
import { PatientRegistration } from "@/components/patients/PatientRegistration";
import {
  NoPermissionMessage,
  PermissionGuard,
} from "@/components/permissions/PermissionGuard";
import { PrescriptionForm } from "@/components/prescriptions/PrescriptionForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { usePermission } from "@/hooks/usePermission";
import { useCurrentUser, useLogout } from "@/lib/queries";

function DashboardContent() {
  const navigate = useNavigate();
  const { data: user, isLoading, error } = useCurrentUser();
  const logoutMutation = useLogout();
  const { user: authUser } = useAuth();
  const { hasPermission, getUserPermissions } = usePermission();
  const [activeTab, setActiveTab] = useState<
    "overview" | "patients" | "encounters" | "prescriptions" | "audit"
  >("overview");

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        navigate("/login");
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

 
  const permissions = getUserPermissions();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">EHR System</h1>
              <p className="text-sm text-gray-500">Electronic Health Records</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="font-medium">{authUser?.name}</div>
                <Badge variant="outline" className="text-xs">
                  {authUser?.role?.toUpperCase()}
                </Badge>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                disabled={logoutMutation.isPending}
              >
                {logoutMutation.isPending ? "Logging out..." : "Logout"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <Button
            variant={activeTab === "overview" ? "default" : "outline"}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </Button>
          <PermissionGuard permission="patients:create">
            <Button
              variant={activeTab === "patients" ? "default" : "outline"}
              onClick={() => setActiveTab("patients")}
            >
              Register Patient
            </Button>
          </PermissionGuard>
          <PermissionGuard permission="encounters:create">
            <Button
              variant={activeTab === "encounters" ? "default" : "outline"}
              onClick={() => setActiveTab("encounters")}
            >
              Clinical Encounter
            </Button>
          </PermissionGuard>
          <PermissionGuard
            permission={["prescription:create", "prescription:view"]}
          >
            <Button
              variant={activeTab === "prescriptions" ? "default" : "outline"}
              onClick={() => setActiveTab("prescriptions")}
            >
              Prescriptions
            </Button>
          </PermissionGuard>
          <Button
            variant={activeTab === "audit" ? "default" : "outline"}
            onClick={() => setActiveTab("audit")}
          >
            Audit Trail
          </Button>
        </div>

        {/* Content Area */}
        <div className="space-y-6">
          {activeTab === "overview" && (
            <>
              {/* Role & Permissions Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Your Role & Permissions</CardTitle>
                  <CardDescription>
                    Features available based on your role
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm font-medium mb-2">
                        Current Role:
                      </div>
                      <Badge className="text-base px-3 py-1">
                        {authUser?.role?.toUpperCase()}
                      </Badge>
                    </div>

                    <Separator />

                    <div>
                      <div className="text-sm font-medium mb-2">
                        Your Permissions:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {permissions.map((permission) => (
                          <Badge
                            key={permission}
                            variant="outline"
                            className="bg-green-50"
                          >
                            {permission}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Card
                        className={
                          hasPermission("patients:create")
                            ? "border-green-200 bg-green-50"
                            : "border-gray-200 bg-gray-50"
                        }
                      >
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm">
                            Patient Registration
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          {hasPermission("patients:create") ? (
                            <div className="flex items-center text-green-600">
                              <svg
                                className="w-5 h-5 mr-2"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span className="text-sm font-medium">
                                Allowed
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center text-gray-400">
                              <svg
                                className="w-5 h-5 mr-2"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span className="text-sm font-medium">
                                Restricted
                              </span>
                            </div>
                          )}
                        </CardContent>
                      </Card>

                      <Card
                        className={
                          hasPermission("prescription:create")
                            ? "border-green-200 bg-green-50"
                            : "border-gray-200 bg-gray-50"
                        }
                      >
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm">
                            Create Prescriptions
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          {hasPermission("prescription:create") ? (
                            <div className="flex items-center text-green-600">
                              <svg
                                className="w-5 h-5 mr-2"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span className="text-sm font-medium">
                                Allowed
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center text-gray-400">
                              <svg
                                className="w-5 h-5 mr-2"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span className="text-sm font-medium">
                                Restricted
                              </span>
                            </div>
                          )}
                        </CardContent>
                      </Card>

                      <Card
                        className={
                          hasPermission("prescription:view")
                            ? "border-green-200 bg-green-50"
                            : "border-gray-200 bg-gray-50"
                        }
                      >
                        <CardHeader className="pb-3">
                          <CardTitle className="text-sm">
                            View Prescriptions
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          {hasPermission("prescription:view") ? (
                            <div className="flex items-center text-green-600">
                              <svg
                                className="w-5 h-5 mr-2"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span className="text-sm font-medium">
                                Allowed
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center text-gray-400">
                              <svg
                                className="w-5 h-5 mr-2"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span className="text-sm font-medium">
                                Restricted
                              </span>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>
                    Common tasks you can perform
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <PermissionGuard
                      permission="patients:create"
                      fallback={
                        <Button disabled className="w-full" variant="outline">
                          <span className="mr-2">🔒</span>
                          Register Patient
                        </Button>
                      }
                    >
                      <Button
                        className="w-full"
                        onClick={() => setActiveTab("patients")}
                      >
                        <span className="mr-2">👤</span>
                        Register Patient
                      </Button>
                    </PermissionGuard>

                    <PermissionGuard
                      permission="encounters:create"
                      fallback={
                        <Button disabled className="w-full" variant="outline">
                          <span className="mr-2">🔒</span>
                          New Encounter
                        </Button>
                      }
                    >
                      <Button
                        className="w-full"
                        onClick={() => setActiveTab("encounters")}
                      >
                        <span className="mr-2">📋</span>
                        New Encounter
                      </Button>
                    </PermissionGuard>

                    <PermissionGuard
                      permission="prescription:create"
                      fallback={
                        <Button disabled className="w-full" variant="outline">
                          <span className="mr-2">🔒</span>
                          New Prescription
                        </Button>
                      }
                    >
                      <Button
                        className="w-full"
                        onClick={() => setActiveTab("prescriptions")}
                      >
                        <span className="mr-2">💊</span>
                        New Prescription
                      </Button>
                    </PermissionGuard>

                    <Button
                      className="w-full"
                      variant="outline"
                      onClick={() => setActiveTab("audit")}
                    >
                      <span className="mr-2">📊</span>
                      View Audit Log
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Role Switcher Demo */}
              <Card>
                <CardHeader>
                  <CardTitle>Demo: Switch Role</CardTitle>
                  <CardDescription>
                    Test different permission levels (demo only)
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        const { login } = useAuth();
                        login({
                          id: "1",
                          name: "Dr. Smith",
                          email: "smith@hospital.com",
                          role: "doctor",
                        });
                        window.location.reload();
                      }}
                    >
                      Switch to Doctor
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        const { login } = useAuth();
                        login({
                          id: "2",
                          name: "Nurse Johnson",
                          email: "nurse@hospital.com",
                          role: "nurse",
                        });
                        window.location.reload();
                      }}
                    >
                      Switch to Nurse
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        const { login } = useAuth();
                        login({
                          id: "3",
                          name: "Admin User",
                          email: "admin@hospital.com",
                          role: "admin",
                        });
                        window.location.reload();
                      }}
                    >
                      Switch to Admin
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {activeTab === "patients" && <PatientRegistration />}
          {activeTab === "encounters" && <EncounterForm />}
          {activeTab === "prescriptions" && <PrescriptionForm />}
          {activeTab === "audit" && <AuditTrail />}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <AuthProvider>
      <DashboardContent />
    </AuthProvider>
  );
}
