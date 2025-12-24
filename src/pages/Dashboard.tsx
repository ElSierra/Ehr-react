import {
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Lock,
  Pill,
  User,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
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
import type { Role } from "@/lib/permissions";
import { useCurrentUser, useLogout } from "@/lib/queries";

function DashboardContent() {
  const navigate = useNavigate();
  const { data, isLoading, error } = useCurrentUser();
  console.log("🚀 ~ DashboardContent ~ data:", data?.data.email);

  const logoutMutation = useLogout();
  const { user: authUser, login } = useAuth();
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

  useEffect(() => {
    if (data?.data && (!authUser || authUser.id !== data.data.id)) {
      login({
        id: data.data.id,
        name: data?.data?.email.split("@")[0],
        email: data.data.email,
        role: data.data.role as Role,
      });
    }
  }, [data, login, authUser]);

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

      <div className="bg-white border-b sticky w-full top-0 z-10 shadow-sm">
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


        <div className="space-y-6">
          {activeTab === "overview" && (
            <>
         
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
                              <CheckCircle2 className="w-5 h-5 mr-2" />
                              <span className="text-sm font-medium">
                                Allowed
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center text-gray-400">
                              <XCircle className="w-5 h-5 mr-2" />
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
                              <CheckCircle2 className="w-5 h-5 mr-2" />
                              <span className="text-sm font-medium">
                                Allowed
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center text-gray-400">
                              <XCircle className="w-5 h-5 mr-2" />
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
                              <CheckCircle2 className="w-5 h-5 mr-2" />
                              <span className="text-sm font-medium">
                                Allowed
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center text-gray-400">
                              <XCircle className="w-5 h-5 mr-2" />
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
                          <Lock className="w-4 h-4 mr-2" />
                          Register Patient
                        </Button>
                      }
                    >
                      <Button
                        className="w-full"
                        onClick={() => setActiveTab("patients")}
                      >
                        <User className="w-4 h-4 mr-2" />
                        Register Patient
                      </Button>
                    </PermissionGuard>

                    <PermissionGuard
                      permission="encounters:create"
                      fallback={
                        <Button disabled className="w-full" variant="outline">
                          <Lock className="w-4 h-4 mr-2" />
                          New Encounter
                        </Button>
                      }
                    >
                      <Button
                        className="w-full"
                        onClick={() => setActiveTab("encounters")}
                      >
                        <ClipboardList className="w-4 h-4 mr-2" />
                        New Encounter
                      </Button>
                    </PermissionGuard>

                    <PermissionGuard
                      permission="prescription:create"
                      fallback={
                        <Button disabled className="w-full" variant="outline">
                          <Lock className="w-4 h-4 mr-2" />
                          New Prescription
                        </Button>
                      }
                    >
                      <Button
                        className="w-full"
                        onClick={() => setActiveTab("prescriptions")}
                      >
                        <Pill className="w-4 h-4 mr-2" />
                        New Prescription
                      </Button>
                    </PermissionGuard>

                    <Button
                      className="w-full"
                      variant="outline"
                      onClick={() => setActiveTab("audit")}
                    >
                      <BarChart3 className="w-4 h-4 mr-2" />
                      View Audit Log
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
