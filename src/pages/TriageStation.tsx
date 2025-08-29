import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  User, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Stethoscope,
  ThermometerSun,
  Heart,
  Gauge,
  Brain,
  Save,
  Send,
  Users
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { calculateTriageScore } from "@/utils/triageScoring";

const TriageStation = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [vitalsData, setVitalsData] = useState({
    heartRate: '',
    respiratoryRate: '',
    systolicBP: '',
    diastolicBP: '',
    spo2: '',
    temperatureC: '',
    gcsTotal: '15',
    painScore: '0'
  });
  const [assessment, setAssessment] = useState({
    observations: '',
    additionalSymptoms: '',
    overrideReason: '',
    manualOverride: false
  });

  // Mock waiting patients for demo
  const waitingPatients = [
    {
      id: '1',
      name: 'Rajesh Kumar',
      age: 45,
      mrn: 'MRN001234',
      arrivalTime: new Date(Date.now() - 30 * 60 * 1000),
      chiefComplaint: 'Chest pain with shortness of breath',
      symptoms: ['chest-pain', 'difficulty-breathing'],
      status: 'intake',
      priority: 'high'
    },
    {
      id: '2',
      name: 'Priya Sharma',
      age: 32,
      mrn: 'MRN001235',
      arrivalTime: new Date(Date.now() - 45 * 60 * 1000),
      chiefComplaint: 'Severe headache and nausea',
      symptoms: ['severe-headache', 'nausea'],
      status: 'intake',
      priority: 'medium'
    },
    {
      id: '3',
      name: 'Amit Singh',
      age: 28,
      mrn: 'MRN001236',
      arrivalTime: new Date(Date.now() - 15 * 60 * 1000),
      chiefComplaint: 'Back pain after lifting heavy object',
      symptoms: ['back-pain'],
      status: 'intake',
      priority: 'low'
    }
  ];

  const handleVitalsChange = (field: string, value: string) => {
    setVitalsData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateTriage = () => {
    const patient = waitingPatients.find(p => p.id === selectedPatient);
    if (!patient) return;

    const vitals = {
      id: 'temp-vitals',
      encounterId: selectedPatient!,
      timestamp: new Date().toISOString(),
      heartRate: vitalsData.heartRate ? parseInt(vitalsData.heartRate) : undefined,
      respiratoryRate: vitalsData.respiratoryRate ? parseInt(vitalsData.respiratoryRate) : undefined,
      systolicBP: vitalsData.systolicBP ? parseInt(vitalsData.systolicBP) : undefined,
      diastolicBP: vitalsData.diastolicBP ? parseInt(vitalsData.diastolicBP) : undefined,
      spo2: vitalsData.spo2 ? parseInt(vitalsData.spo2) : undefined,
      temperatureC: vitalsData.temperatureC ? parseFloat(vitalsData.temperatureC) : undefined,
      gcsTotal: vitalsData.gcsTotal ? parseInt(vitalsData.gcsTotal) : undefined,
      painScore: vitalsData.painScore ? parseInt(vitalsData.painScore) : undefined
    };

    const triageInput = {
      vitals,
      symptoms: patient.symptoms,
      arrivalMode: 'walk-in' as const,
      painScore: parseInt(vitalsData.painScore) || 0,
      age: patient.age,
      waitingMinutes: Math.floor((Date.now() - patient.arrivalTime.getTime()) / 60000)
    };

    return calculateTriageScore(triageInput);
  };

  const handleCompleteAssessment = () => {
    const patient = waitingPatients.find(p => p.id === selectedPatient);
    if (!patient) return;

    const triageResult = calculateTriage();
    if (!triageResult) return;

    toast({
      title: "Triage Assessment Complete",
      description: `Patient ${patient.name} assigned triage level ${triageResult.level} (Score: ${triageResult.score})`,
      variant: triageResult.level <= 2 ? "destructive" : "default"
    });

    // Reset form
    setSelectedPatient(null);
    setVitalsData({
      heartRate: '',
      respiratoryRate: '',
      systolicBP: '',
      diastolicBP: '',
      spo2: '',
      temperatureC: '',
      gcsTotal: '15',
      painScore: '0'
    });
    setAssessment({
      observations: '',
      additionalSymptoms: '',
      overrideReason: '',
      manualOverride: false
    });
  };

  const selectedPatientData = waitingPatients.find(p => p.id === selectedPatient);
  const triageResult = selectedPatient ? calculateTriage() : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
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
                  <Stethoscope className="h-5 w-5 text-green-600" />
                  Triage Station
                </h1>
                <p className="text-sm text-muted-foreground">
                  Nurse: Sarah Johnson - Emergency Department
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="text-green-700 border-green-300">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                On Duty
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Patient Queue */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Waiting for Triage ({waitingPatients.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {waitingPatients.map((patient) => (
                    <div 
                      key={patient.id}
                      className={`p-4 rounded-lg border cursor-pointer transition-all ${
                        selectedPatient === patient.id 
                          ? 'border-primary bg-primary/5' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedPatient(patient.id)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-semibold">{patient.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {patient.age} years • {patient.mrn}
                          </p>
                        </div>
                        <Badge 
                          variant={
                            patient.priority === 'high' ? 'destructive' :
                            patient.priority === 'medium' ? 'secondary' : 'outline'
                          }
                        >
                          {patient.priority.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-sm mb-2">{patient.chiefComplaint}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        Waiting {Math.floor((Date.now() - patient.arrivalTime.getTime()) / 60000)} min
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Assessment Area */}
          <div className="lg:col-span-2">
            {selectedPatientData ? (
              <div className="space-y-6">
                {/* Patient Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      {selectedPatientData.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <Label className="text-sm font-medium">Age</Label>
                        <p>{selectedPatientData.age} years</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">MRN</Label>
                        <p>{selectedPatientData.mrn}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Arrival</Label>
                        <p>{selectedPatientData.arrivalTime.toLocaleTimeString()}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Wait Time</Label>
                        <p>{Math.floor((Date.now() - selectedPatientData.arrivalTime.getTime()) / 60000)} min</p>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Chief Complaint</Label>
                      <p className="mt-1">{selectedPatientData.chiefComplaint}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Triage Assessment */}
                <Tabs defaultValue="vitals" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="vitals">Vital Signs</TabsTrigger>
                    <TabsTrigger value="assessment">Assessment</TabsTrigger>
                    <TabsTrigger value="results">Results</TabsTrigger>
                  </TabsList>

                  <TabsContent value="vitals">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Activity className="h-5 w-5" />
                          Record Vital Signs
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          <div>
                            <Label htmlFor="heartRate">Heart Rate (BPM)</Label>
                            <div className="flex items-center gap-2">
                              <Heart className="h-4 w-4 text-red-500" />
                              <Input
                                id="heartRate"
                                type="number"
                                value={vitalsData.heartRate}
                                onChange={(e) => handleVitalsChange('heartRate', e.target.value)}
                                placeholder="80"
                              />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="respiratoryRate">Respiratory Rate</Label>
                            <Input
                              id="respiratoryRate"
                              type="number"
                              value={vitalsData.respiratoryRate}
                              onChange={(e) => handleVitalsChange('respiratoryRate', e.target.value)}
                              placeholder="16"
                            />
                          </div>
                          <div>
                            <Label htmlFor="spo2">SpO2 (%)</Label>
                            <Input
                              id="spo2"
                              type="number"
                              value={vitalsData.spo2}
                              onChange={(e) => handleVitalsChange('spo2', e.target.value)}
                              placeholder="98"
                            />
                          </div>
                          <div>
                            <Label htmlFor="systolicBP">Systolic BP</Label>
                            <Input
                              id="systolicBP"
                              type="number"
                              value={vitalsData.systolicBP}
                              onChange={(e) => handleVitalsChange('systolicBP', e.target.value)}
                              placeholder="120"
                            />
                          </div>
                          <div>
                            <Label htmlFor="diastolicBP">Diastolic BP</Label>
                            <Input
                              id="diastolicBP"
                              type="number"
                              value={vitalsData.diastolicBP}
                              onChange={(e) => handleVitalsChange('diastolicBP', e.target.value)}
                              placeholder="80"
                            />
                          </div>
                          <div>
                            <Label htmlFor="temperatureC">Temperature (°C)</Label>
                            <div className="flex items-center gap-2">
                              <ThermometerSun className="h-4 w-4 text-orange-500" />
                              <Input
                                id="temperatureC"
                                type="number"
                                step="0.1"
                                value={vitalsData.temperatureC}
                                onChange={(e) => handleVitalsChange('temperatureC', e.target.value)}
                                placeholder="37.0"
                              />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="gcsTotal">Glasgow Coma Scale</Label>
                            <div className="flex items-center gap-2">
                              <Brain className="h-4 w-4 text-purple-500" />
                              <Input
                                id="gcsTotal"
                                type="number"
                                min="3"
                                max="15"
                                value={vitalsData.gcsTotal}
                                onChange={(e) => handleVitalsChange('gcsTotal', e.target.value)}
                              />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="painScore">Pain Scale (0-10)</Label>
                            <div className="flex items-center gap-2">
                              <Gauge className="h-4 w-4 text-yellow-500" />
                              <Input
                                id="painScore"
                                type="number"
                                min="0"
                                max="10"
                                value={vitalsData.painScore}
                                onChange={(e) => handleVitalsChange('painScore', e.target.value)}
                              />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="assessment">
                    <Card>
                      <CardHeader>
                        <CardTitle>Clinical Assessment</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label htmlFor="observations">Clinical Observations</Label>
                          <Textarea
                            id="observations"
                            value={assessment.observations}
                            onChange={(e) => setAssessment(prev => ({...prev, observations: e.target.value}))}
                            placeholder="Document your clinical observations, physical examination findings..."
                            rows={3}
                          />
                        </div>
                        <div>
                          <Label htmlFor="additionalSymptoms">Additional Symptoms</Label>
                          <Textarea
                            id="additionalSymptoms"
                            value={assessment.additionalSymptoms}
                            onChange={(e) => setAssessment(prev => ({...prev, additionalSymptoms: e.target.value}))}
                            placeholder="Any additional symptoms not captured in initial intake..."
                            rows={2}
                          />
                        </div>
                        <div>
                          <Label htmlFor="overrideReason">Manual Override Reason (if applicable)</Label>
                          <Textarea
                            id="overrideReason"
                            value={assessment.overrideReason}
                            onChange={(e) => setAssessment(prev => ({...prev, overrideReason: e.target.value}))}
                            placeholder="Explain why clinical judgment overrides AI triage recommendation..."
                            rows={2}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="results">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5" />
                          Triage Results
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        {triageResult ? (
                          <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <Card className="p-4">
                                <div className="text-center">
                                  <div className={`text-3xl font-bold mb-2 ${
                                    triageResult.level === 1 ? 'text-red-600' :
                                    triageResult.level === 2 ? 'text-orange-600' :
                                    triageResult.level === 3 ? 'text-yellow-600' :
                                    triageResult.level === 4 ? 'text-green-600' : 'text-blue-600'
                                  }`}>
                                    Level {triageResult.level}
                                  </div>
                                  <p className="text-sm text-muted-foreground">Triage Level</p>
                                </div>
                              </Card>
                              <Card className="p-4">
                                <div className="text-center">
                                  <div className="text-3xl font-bold mb-2">{triageResult.score}</div>
                                  <p className="text-sm text-muted-foreground">Priority Score</p>
                                </div>
                              </Card>
                              <Card className="p-4">
                                <div className="text-center">
                                  <div className={`text-lg font-semibold mb-2 ${
                                    triageResult.requiresImmediate ? 'text-red-600' : 'text-green-600'
                                  }`}>
                                    {triageResult.requiresImmediate ? 'IMMEDIATE' : 'ROUTINE'}
                                  </div>
                                  <p className="text-sm text-muted-foreground">Priority</p>
                                </div>
                              </Card>
                            </div>

                            <div>
                              <Label className="text-sm font-medium">AI Reasoning</Label>
                              <p className="mt-1 p-3 bg-muted rounded-lg text-sm">
                                {triageResult.reasoning}
                              </p>
                            </div>

                            {triageResult.redFlags.length > 0 && (
                              <div>
                                <Label className="text-sm font-medium flex items-center gap-2 text-red-700">
                                  <AlertTriangle className="h-4 w-4" />
                                  Red Flag Symptoms
                                </Label>
                                <div className="mt-2 flex flex-wrap gap-2">
                                  {triageResult.redFlags.map((flag) => (
                                    <Badge key={flag} variant="destructive">
                                      {flag.replace('-', ' ').toUpperCase()}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="flex gap-4 pt-4">
                              <Button onClick={handleCompleteAssessment} className="flex-1">
                                <Send className="h-4 w-4 mr-2" />
                                Complete Assessment
                              </Button>
                              <Button variant="outline" className="flex-1">
                                <Save className="h-4 w-4 mr-2" />
                                Save Draft
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-center text-muted-foreground py-8">
                            Enter vital signs to see triage calculation
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <Stethoscope className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Select a Patient</h3>
                  <p className="text-muted-foreground">
                    Choose a patient from the waiting list to begin triage assessment
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TriageStation;