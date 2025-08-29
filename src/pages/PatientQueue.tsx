import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  ArrowLeft, 
  Clock, 
  Users, 
  AlertCircle,
  CheckCircle,
  RefreshCw,
  Bell,
  MapPin,
  Phone
} from "lucide-react";

const PatientQueue = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queueData = location.state || {
    queueNumber: 25,
    estimatedWait: 45,
    triageLevel: 3
  };

  const [currentTime, setCurrentTime] = useState(new Date());
  const [queuePosition, setQueuePosition] = useState(queueData.queueNumber);
  const [estimatedWait, setEstimatedWait] = useState(queueData.estimatedWait);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Simulate queue updates
  useEffect(() => {
    const queueTimer = setInterval(() => {
      if (queuePosition > 1 && Math.random() > 0.7) {
        setQueuePosition(prev => prev - 1);
        setEstimatedWait(prev => Math.max(5, prev - Math.floor(Math.random() * 8) + 2));
      }
    }, 30000); // Update every 30 seconds

    return () => clearInterval(queueTimer);
  }, [queuePosition]);

  const getTriageBadge = (level: number) => {
    const badges = {
      1: { label: 'Critical', className: 'triage-critical', color: 'bg-red-100 text-red-800' },
      2: { label: 'Urgent', className: 'triage-urgent', color: 'bg-orange-100 text-orange-800' },
      3: { label: 'Semi-Urgent', className: 'triage-semi-urgent', color: 'bg-yellow-100 text-yellow-800' },
      4: { label: 'Standard', className: 'triage-standard', color: 'bg-green-100 text-green-800' },
      5: { label: 'Non-Urgent', className: 'triage-non-urgent', color: 'bg-blue-100 text-blue-800' }
    };
    
    return badges[level as keyof typeof badges] || badges[5];
  };

  const triageBadge = getTriageBadge(queueData.triageLevel);
  const estimatedCallTime = new Date(currentTime.getTime() + estimatedWait * 60000);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Exit Queue
            </Button>
            <div>
              <h1 className="text-xl font-semibold">Your Queue Status</h1>
              <p className="text-sm text-muted-foreground">
                CityCare Hospital Delhi - Emergency Department
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid gap-6">
          {/* Queue Status Card */}
          <Card className="relative overflow-hidden">
            {queueData.triageLevel <= 2 && (
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>
            )}
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Queue Position
                </span>
                <Badge className={triageBadge.color}>
                  {triageBadge.label}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">#{queuePosition}</div>
                  <p className="text-muted-foreground">Your Position</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">{estimatedWait}</div>
                  <p className="text-muted-foreground">Minutes Remaining</p>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-purple-600 mb-2">
                    {estimatedCallTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <p className="text-muted-foreground">Estimated Call Time</p>
                </div>
              </div>

              {queueData.triageLevel <= 2 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2 text-red-800">
                    <AlertCircle className="h-5 w-5" />
                    <span className="font-semibold">Priority Patient</span>
                  </div>
                  <p className="text-red-700 mt-1">
                    Your symptoms indicate urgent medical attention is needed. You will be seen as soon as possible.
                  </p>
                </div>
              )}

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Bell className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-800">What to Expect</h4>
                    <ul className="text-blue-700 mt-2 space-y-1 text-sm">
                      <li>• You will be called when it's your turn</li>
                      <li>• Please stay in the waiting area or notify staff if you need to step away</li>
                      <li>• Bring your ID and insurance information when called</li>
                      <li>• Times are estimates and may change based on medical priorities</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Current Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Current Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-2xl font-mono font-semibold mb-1">
                    {currentTime.toLocaleTimeString()}
                  </div>
                  <p className="text-muted-foreground">
                    {currentTime.toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RefreshCw className="h-5 w-5" />
                  Queue Updates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Triage assessment completed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Added to department queue</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-orange-500" />
                    <span>Waiting for available physician</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Hospital Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Hospital Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Location & Amenities</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Cafeteria: Level 1, open 24/7</li>
                    <li>• Restrooms: Near main entrance</li>
                    <li>• Pharmacy: Level 1, open until 10 PM</li>
                    <li>• ATM: Main lobby</li>
                    <li>• Parking: Available with validation</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Emergency Contacts</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>Reception: +91 11 2345-6789</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>Emergency: 102</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>Patient Relations: +91 11 2345-6790</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button variant="outline" className="flex-1">
              Update Contact Info
            </Button>
            <Button variant="outline" className="flex-1">
              View Medical History
            </Button>
            <Button variant="destructive" className="flex-1" onClick={() => navigate('/')}>
              Leave Queue
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PatientQueue;