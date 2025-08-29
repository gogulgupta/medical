import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Activity,
  Clock,
  Users,
  AlertTriangle,
  UserCheck,
  Bell,
  Calendar,
  FileText,
  Heart,
  Thermometer,
  Gauge,
  TrendingUp,
  RefreshCw
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedDepartment, setSelectedDepartment] = useState("emergency");
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

  // Mock data for demonstration
  const departments = [
    { id: 'emergency', name: 'Emergency Department', count: 8 },
    { id: 'cardiology', name: 'Cardiology', count: 3 },
    { id: 'pediatrics', name: 'Pediatrics', count: 5 },
    { id: 'orthopedics', name: 'Orthopedics', count: 2 }
  ];

  const queuePatients = [
    {
      id: '1',
      name: 'Rajesh Kumar',
      age: 45,
      mrn: 'MRN001234',
      triageLevel: 1,
      triageScore: 92,
      waitTime: 5,
      etaMinutes: 0,
      department: 'emergency',
      chiefComplaint: 'Acute chest pain with diaphoresis',
      vitals: { hr: 110, bp: '85/60', spo2: 94, temp: 37.2, pain: 9 },
      redFlags: ['chest-pain', 'low-blood-pressure'],
      assignedRoom: 'ER-1',
      status: 'waiting'
    },
    {
      id: '2',
      name: 'Priya Sharma',
      age: 32,
      mrn: 'MRN001235',
      triageLevel: 2,
      triageScore: 78,
      waitTime: 25,
      etaMinutes: 10,
      department: 'emergency',
      chiefComplaint: 'Severe headache with visual disturbances',
      vitals: { hr: 95, bp: '160/95', spo2: 98, temp: 37.8, pain: 8 },
      redFlags: ['severe-headache', 'hypertension'],
      assignedRoom: null,
      status: 'waiting'
    },
    {
      id: '3',
      name: 'Amit Singh',
      age: 28,
      mrn: 'MRN001236',
      triageLevel: 3,
      triageScore: 55,
      waitTime: 45,
      etaMinutes: 25,
      department: 'emergency',
      chiefComplaint: 'Lower back pain after injury',
      vitals: { hr: 82, bp: '125/80', spo2: 99, temp: 36.8, pain: 6 },
      redFlags: [],
      assignedRoom: null,
      status: 'waiting'
    },
    {
      id: '4',
      name: 'Sunita Devi',
      age: 67,
      mrn: 'MRN001237',
      triageLevel: 2,
      triageScore: 72,
      waitTime: 35,
      etaMinutes: 15,
      department: 'emergency',
      chiefComplaint: 'Difficulty breathing and chest congestion',
      vitals: { hr: 105, bp: '140/85', spo2: 91, temp: 38.5, pain: 4 },
      redFlags: ['difficulty-breathing', 'low-spo2'],
      assignedRoom: null,
      status: 'waiting'
    }
  ];

  const getTriageBadge = (level: number) => {
    const badges = {
      1: { label: 'Critical', className: 'bg-red-100 text-red-800 border-red-300' },
      2: { label: 'Urgent', className: 'bg-orange-100 text-orange-800 border-orange-300' },
      3: { label: 'Semi-Urgent', className: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
      4: { label: 'Standard', className: 'bg-green-100 text-green-800 border-green-300' },
      5: { label: 'Non-Urgent', className: 'bg-blue-100 text-blue-800 border-blue-300' }
    };
    return badges[level as keyof typeof badges] || badges[5];
  };

  const handleCallNext = () => {
    const nextPatient = queuePatients
      .filter(p => p.department === selectedDepartment && p.status === 'waiting')
      .sort((a, b) => {
        if (a.triageLevel !== b.triageLevel) return a.triageLevel - b.triageLevel;
        if (a.triageScore !== b.triageScore) return b.triageScore - a.triageScore;
        return a.waitTime - b.waitTime;
      })[0];

    if (nextPatient) {
      toast({
        title: "Patient Called",
        description: `${nextPatient.name} has been called to ${nextPatient.assignedRoom || 'consultation room'}`,
      });
    }
  };

  const handleUpdateStatus = (patientId: string, newStatus: string) => {
    toast({
      title: "Status Updated",
      description: `Patient status updated to ${newStatus}`,
    });
  };

  const filteredPatients = queuePatients.filter(p => p.department === selectedDepartment);
  const criticalCount = filteredPatients.filter(p => p.triageLevel === 1).length;
  const urgentCount = filteredPatients.filter(p => p.triageLevel === 2).length;
  const avgWaitTime = filteredPatients.length > 0 
    ? Math.round(filteredPatients.reduce((sum, p) => sum + p.waitTime, 0) / filteredPatients.length)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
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
                  <Activity className="h-5 w-5 text-purple-600" />
                  Doctor Dashboard
                </h1>
                <p className="text-sm text-muted-foreground">
                  Dr. Arun Patel - Emergency Medicine
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Badge variant="outline" className="text-purple-700 border-purple-300">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                On Call
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid gap-6">
          {/* Department Selection & Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Department</CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map(dept => (
                      <SelectItem key={dept.id} value={dept.id}>
                        {dept.name} ({dept.count})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  Critical Cases
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{criticalCount}</div>
                <p className="text-xs text-muted-foreground">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Clock className="h-4 w-4 text-orange-600" />
                  Avg Wait Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{avgWaitTime}m</div>
                <p className="text-xs text-muted-foreground">Current department average</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4 text-blue-600" />
                  Total Queue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{filteredPatients.length}</div>
                <p className="text-xs text-muted-foreground">Patients waiting</p>
              </CardContent>
            </Card>
          </div>

          {/* Queue Management */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Patient Queue */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Patient Queue - {departments.find(d => d.id === selectedDepartment)?.name}
                    </CardTitle>
                    <Button onClick={handleCallNext}>
                      <UserCheck className="h-4 w-4 mr-2" />
                      Call Next
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {filteredPatients
                      .sort((a, b) => {
                        if (a.triageLevel !== b.triageLevel) return a.triageLevel - b.triageLevel;
                        if (a.triageScore !== b.triageScore) return b.triageScore - a.triageScore;
                        return a.waitTime - b.waitTime;
                      })
                      .map((patient, index) => {
                        const triageBadge = getTriageBadge(patient.triageLevel);
                        return (
                          <div 
                            key={patient.id}
                            className={`p-4 rounded-lg border transition-all cursor-pointer ${
                              selectedPatient === patient.id 
                                ? 'border-primary bg-primary/5' 
                                : 'border-gray-200 hover:border-gray-300'
                            } ${patient.triageLevel === 1 ? 'ring-2 ring-red-200' : ''}`}
                            onClick={() => setSelectedPatient(patient.id)}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-semibold">#{index + 1}</span>
                                  <h4 className="font-semibold">{patient.name}</h4>
                                  {patient.triageLevel <= 2 && (
                                    <Bell className="h-4 w-4 text-red-500 animate-pulse" />
                                  )}
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  {patient.age} years • {patient.mrn}
                                </p>
                              </div>
                              <div className="flex flex-col items-end gap-1">
                                <Badge className={triageBadge.className}>
                                  Level {patient.triageLevel}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  Score: {patient.triageScore}
                                </Badge>
                              </div>
                            </div>

                            <p className="text-sm mb-3">{patient.chiefComplaint}</p>

                            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
                              <div className="flex items-center gap-1">
                                <Heart className="h-3 w-3 text-red-500" />
                                <span>{patient.vitals.hr} BPM</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Gauge className="h-3 w-3 text-blue-500" />
                                <span>{patient.vitals.bp}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Activity className="h-3 w-3 text-green-500" />
                                <span>{patient.vitals.spo2}%</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Thermometer className="h-3 w-3 text-orange-500" />
                                <span>{patient.vitals.temp}°C</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3 text-purple-500" />
                                <span>Wait: {patient.waitTime}m</span>
                              </div>
                            </div>

                            {patient.redFlags.length > 0 && (
                              <div className="mt-2 flex flex-wrap gap-1">
                                {patient.redFlags.map(flag => (
                                  <Badge key={flag} variant="destructive" className="text-xs">
                                    {flag.replace('-', ' ')}
                                  </Badge>
                                ))}
                              </div>
                            )}

                            <div className="flex gap-2 mt-3">
                              <Button 
                                size="sm" 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleUpdateStatus(patient.id, 'called');
                                }}
                              >
                                Call Patient
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleUpdateStatus(patient.id, 'in-room');
                                }}
                              >
                                In Room
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleUpdateStatus(patient.id, 'treated');
                                }}
                              >
                                Complete
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Patient Details & Actions */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button className="w-full" variant="outline">
                      <Calendar className="h-4 w-4 mr-2" />
                      View Schedule
                    </Button>
                    <Button className="w-full" variant="outline">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Department Analytics
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Bell className="h-4 w-4 mr-2" />
                      Alerts & Notifications
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Users className="h-4 w-4 mr-2" />
                      Staff Directory
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {selectedPatient && (
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="text-sm">Patient Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const patient = filteredPatients.find(p => p.id === selectedPatient);
                      if (!patient) return null;
                      
                      return (
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="font-medium">Name:</span> {patient.name}
                          </div>
                          <div>
                            <span className="font-medium">MRN:</span> {patient.mrn}
                          </div>
                          <div>
                            <span className="font-medium">Chief Complaint:</span>
                            <p className="mt-1">{patient.chiefComplaint}</p>
                          </div>
                          <div>
                            <span className="font-medium">Triage Level:</span> {patient.triageLevel} (Score: {patient.triageScore})
                          </div>
                          <div>
                            <span className="font-medium">Wait Time:</span> {patient.waitTime} minutes
                          </div>
                          {patient.assignedRoom && (
                            <div>
                              <span className="font-medium">Room:</span> {patient.assignedRoom}
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DoctorDashboard;