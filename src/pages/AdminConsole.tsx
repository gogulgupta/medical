import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Settings,
  Users,
  BarChart3,
  Shield,
  Clock,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Database,
  Bell,
  Globe,
  Sliders,
  UserCog,
  Building,
  Activity
} from "lucide-react";

const AdminConsole = () => {
  const navigate = useNavigate();
  const [triageWeights, setTriageWeights] = useState({
    spo2: 0.25,
    respRate: 0.2,
    hr: 0.15,
    sbp: 0.15,
    temperature: 0.05,
    gcs: 0.2,
    chestPain: 0.15,
    strokeSigns: 0.25,
    activeBleed: 0.3,
    severePain: 0.1
  });

  // Mock hospital data
  const hospitalStats = {
    totalPatients: 147,
    waitingPatients: 23,
    criticalCases: 4,
    averageWaitTime: 28,
    todayDischarges: 95,
    bedOccupancy: 78
  };

  const departments = [
    { name: 'Emergency', patients: 8, avgWait: 15, status: 'normal' },
    { name: 'Cardiology', patients: 3, avgWait: 45, status: 'normal' },
    { name: 'Pediatrics', patients: 5, avgWait: 22, status: 'busy' },
    { name: 'Orthopedics', patients: 2, avgWait: 35, status: 'normal' },
    { name: 'ICU', patients: 12, avgWait: 0, status: 'critical' }
  ];

  const recentAlerts = [
    { time: '2 min ago', message: 'Critical patient in ED - Level 1 triage', type: 'critical' },
    { time: '15 min ago', message: 'Pediatrics department exceeding target wait times', type: 'warning' },
    { time: '1 hour ago', message: 'Triage configuration updated successfully', type: 'info' },
    { time: '2 hours ago', message: 'New nurse Sarah J. added to Emergency department', type: 'info' }
  ];

  const handleWeightUpdate = (key: string, value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue >= 0 && numValue <= 1) {
      setTriageWeights(prev => ({
        ...prev,
        [key]: numValue
      }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => navigate('/')}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
              <div>
                <h1 className="text-xl font-semibold flex items-center gap-2">
                  <Settings className="h-5 w-5 text-orange-600" />
                  Admin Console
                </h1>
                <p className="text-sm text-muted-foreground">
                  Hospital Administrator - CityCare Hospital Delhi
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="text-orange-700 border-orange-300">
                <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
                Administrator
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="triage">Triage Config</TabsTrigger>
            <TabsTrigger value="departments">Departments</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid gap-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <Users className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                    <div className="text-2xl font-bold">{hospitalStats.totalPatients}</div>
                    <p className="text-xs text-muted-foreground">Total Patients</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Clock className="h-6 w-6 mx-auto mb-2 text-orange-600" />
                    <div className="text-2xl font-bold">{hospitalStats.waitingPatients}</div>
                    <p className="text-xs text-muted-foreground">Waiting</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <AlertTriangle className="h-6 w-6 mx-auto mb-2 text-red-600" />
                    <div className="text-2xl font-bold">{hospitalStats.criticalCases}</div>
                    <p className="text-xs text-muted-foreground">Critical</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Activity className="h-6 w-6 mx-auto mb-2 text-green-600" />
                    <div className="text-2xl font-bold">{hospitalStats.averageWaitTime}m</div>
                    <p className="text-xs text-muted-foreground">Avg Wait</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                    <div className="text-2xl font-bold">{hospitalStats.todayDischarges}</div>
                    <p className="text-xs text-muted-foreground">Discharged</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Building className="h-6 w-6 mx-auto mb-2 text-indigo-600" />
                    <div className="text-2xl font-bold">{hospitalStats.bedOccupancy}%</div>
                    <p className="text-xs text-muted-foreground">Occupancy</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Department Status */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Building className="h-5 w-5" />
                      Department Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {departments.map((dept) => (
                        <div key={dept.name} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div>
                            <h4 className="font-semibold">{dept.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {dept.patients} patients • {dept.avgWait}m avg wait
                            </p>
                          </div>
                          <Badge 
                            variant={
                              dept.status === 'critical' ? 'destructive' :
                              dept.status === 'busy' ? 'secondary' : 'outline'
                            }
                          >
                            {dept.status.toUpperCase()}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Alerts */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Recent Alerts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentAlerts.map((alert, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                          <div className={`w-2 h-2 rounded-full mt-2 ${
                            alert.type === 'critical' ? 'bg-red-500' :
                            alert.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'
                          }`} />
                          <div className="flex-1">
                            <p className="text-sm">{alert.message}</p>
                            <p className="text-xs text-muted-foreground">{alert.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="triage" className="mt-6">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sliders className="h-5 w-5" />
                    Triage Scoring Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-4">Vital Signs Weights</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="spo2">SpO2 Weight</Label>
                          <Input
                            id="spo2"
                            type="number"
                            step="0.01"
                            min="0"
                            max="1"
                            value={triageWeights.spo2}
                            onChange={(e) => handleWeightUpdate('spo2', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="respRate">Respiratory Rate Weight</Label>
                          <Input
                            id="respRate"
                            type="number"
                            step="0.01"
                            min="0"
                            max="1"
                            value={triageWeights.respRate}
                            onChange={(e) => handleWeightUpdate('respRate', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="hr">Heart Rate Weight</Label>
                          <Input
                            id="hr"
                            type="number"
                            step="0.01"
                            min="0"
                            max="1"
                            value={triageWeights.hr}
                            onChange={(e) => handleWeightUpdate('hr', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="sbp">Blood Pressure Weight</Label>
                          <Input
                            id="sbp"
                            type="number"
                            step="0.01"
                            min="0"
                            max="1"
                            value={triageWeights.sbp}
                            onChange={(e) => handleWeightUpdate('sbp', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="temperature">Temperature Weight</Label>
                          <Input
                            id="temperature"
                            type="number"
                            step="0.01"
                            min="0"
                            max="1"
                            value={triageWeights.temperature}
                            onChange={(e) => handleWeightUpdate('temperature', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="gcs">GCS Weight</Label>
                          <Input
                            id="gcs"
                            type="number"
                            step="0.01"
                            min="0"
                            max="1"
                            value={triageWeights.gcs}
                            onChange={(e) => handleWeightUpdate('gcs', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-4">Red Flag Symptoms Weights</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="chestPain">Chest Pain Weight</Label>
                          <Input
                            id="chestPain"
                            type="number"
                            step="0.01"
                            min="0"
                            max="1"
                            value={triageWeights.chestPain}
                            onChange={(e) => handleWeightUpdate('chestPain', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="strokeSigns">Stroke Signs Weight</Label>
                          <Input
                            id="strokeSigns"
                            type="number"
                            step="0.01"
                            min="0"
                            max="1"
                            value={triageWeights.strokeSigns}
                            onChange={(e) => handleWeightUpdate('strokeSigns', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="activeBleed">Active Bleeding Weight</Label>
                          <Input
                            id="activeBleed"
                            type="number"
                            step="0.01"
                            min="0"
                            max="1"
                            value={triageWeights.activeBleed}
                            onChange={(e) => handleWeightUpdate('activeBleed', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="severePain">Severe Pain Weight</Label>
                          <Input
                            id="severePain"
                            type="number"
                            step="0.01"
                            min="0"
                            max="1"
                            value={triageWeights.severePain}
                            onChange={(e) => handleWeightUpdate('severePain', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button>Save Configuration</Button>
                      <Button variant="outline">Reset to Defaults</Button>
                      <Button variant="outline">Import Configuration</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="departments" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Department Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Manage hospital departments, service hours, and capacity settings.
                </p>
                <Button>Add New Department</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCog className="h-5 w-5" />
                  User Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Manage hospital staff accounts, roles, and permissions.
                </p>
                <Button>Add New User</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Hospital Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  View detailed analytics on patient flow, wait times, and department performance.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Patient Flow Report
                  </Button>
                  <Button variant="outline">
                    <Clock className="h-4 w-4 mr-2" />
                    Wait Time Analysis
                  </Button>
                  <Button variant="outline">
                    <Database className="h-4 w-4 mr-2" />
                    Export Data
                  </Button>
                  <Button variant="outline">
                    <Shield className="h-4 w-4 mr-2" />
                    Audit Logs
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminConsole;