import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  User, 
  Phone, 
  Calendar,
  MapPin,
  AlertTriangle,
  Clock,
  CheckCircle,
  Heart,
  Thermometer,
  Activity
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const PatientCheckin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    phone: '',
    email: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    chiefComplaint: '',
    symptoms: [] as string[],
    painLevel: 0,
    allergies: '',
    medications: '',
    consentSigned: false
  });

  const commonSymptoms = [
    { id: 'chest-pain', label: 'Chest Pain', critical: true },
    { id: 'difficulty-breathing', label: 'Difficulty Breathing', critical: true },
    { id: 'severe-headache', label: 'Severe Headache', critical: false },
    { id: 'fever', label: 'Fever', critical: false },
    { id: 'nausea', label: 'Nausea/Vomiting', critical: false },
    { id: 'abdominal-pain', label: 'Abdominal Pain', critical: false },
    { id: 'dizziness', label: 'Dizziness', critical: false },
    { id: 'back-pain', label: 'Back Pain', critical: false },
    { id: 'severe-bleeding', label: 'Severe Bleeding', critical: true },
    { id: 'unconscious', label: 'Loss of Consciousness', critical: true }
  ];

  const handleSymptomToggle = (symptomId: string) => {
    setFormData(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptomId)
        ? prev.symptoms.filter(s => s !== symptomId)
        : [...prev.symptoms, symptomId]
    }));
  };

  const hasCriticalSymptoms = formData.symptoms.some(symptom => 
    commonSymptoms.find(s => s.id === symptom)?.critical
  );

  const handleSubmit = () => {
    if (!formData.consentSigned) {
      toast({
        title: "Consent Required",
        description: "Please read and accept the consent form to continue.",
        variant: "destructive"
      });
      return;
    }

    // Simulate submission
    toast({
      title: "Registration Complete",
      description: hasCriticalSymptoms 
        ? "Critical symptoms detected. Please alert staff immediately!"
        : "You have been added to the queue. Please wait for triage.",
      variant: hasCriticalSymptoms ? "destructive" : "default"
    });

    setTimeout(() => {
      navigate('/patient/queue', { 
        state: { 
          queueNumber: Math.floor(Math.random() * 50) + 1,
          estimatedWait: hasCriticalSymptoms ? 5 : Math.floor(Math.random() * 60) + 15,
          triageLevel: hasCriticalSymptoms ? 1 : Math.floor(Math.random() * 4) + 2
        }
      });
    }, 2000);
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="firstName">First Name *</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) => setFormData({...formData, firstName: e.target.value})}
            placeholder="Enter your first name"
            required
          />
        </div>
        <div>
          <Label htmlFor="lastName">Last Name *</Label>
          <Input
            id="lastName"
            value={formData.lastName}
            onChange={(e) => setFormData({...formData, lastName: e.target.value})}
            placeholder="Enter your last name"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="dateOfBirth">Date of Birth *</Label>
          <Input
            id="dateOfBirth"
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
            required
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            placeholder="+91 98765 43210"
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="email">Email (Optional)</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          placeholder="your.email@example.com"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="emergencyContactName">Emergency Contact Name *</Label>
          <Input
            id="emergencyContactName"
            value={formData.emergencyContactName}
            onChange={(e) => setFormData({...formData, emergencyContactName: e.target.value})}
            placeholder="Contact person name"
            required
          />
        </div>
        <div>
          <Label htmlFor="emergencyContactPhone">Emergency Contact Phone *</Label>
          <Input
            id="emergencyContactPhone"
            type="tel"
            value={formData.emergencyContactPhone}
            onChange={(e) => setFormData({...formData, emergencyContactPhone: e.target.value})}
            placeholder="+91 98765 43210"
            required
          />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <Label htmlFor="chiefComplaint">What brings you to the hospital today? *</Label>
        <Textarea
          id="chiefComplaint"
          value={formData.chiefComplaint}
          onChange={(e) => setFormData({...formData, chiefComplaint: e.target.value})}
          placeholder="Describe your main concern or reason for visit..."
          rows={3}
          required
        />
      </div>

      <div>
        <Label>Select your symptoms (check all that apply):</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
          {commonSymptoms.map((symptom) => (
            <div key={symptom.id} className="flex items-center space-x-2">
              <Checkbox
                id={symptom.id}
                checked={formData.symptoms.includes(symptom.id)}
                onCheckedChange={() => handleSymptomToggle(symptom.id)}
              />
              <Label 
                htmlFor={symptom.id}
                className={`flex-1 ${symptom.critical ? 'text-red-700 font-medium' : ''}`}
              >
                {symptom.label}
                {symptom.critical && (
                  <AlertTriangle className="inline h-4 w-4 ml-1 text-red-600" />
                )}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label htmlFor="painLevel">Pain Level (0 = No pain, 10 = Worst pain imaginable)</Label>
        <div className="flex items-center gap-4 mt-2">
          <input
            type="range"
            id="painLevel"
            min="0"
            max="10"
            value={formData.painLevel}
            onChange={(e) => setFormData({...formData, painLevel: parseInt(e.target.value)})}
            className="flex-1"
          />
          <Badge variant={formData.painLevel >= 7 ? "destructive" : "secondary"}>
            {formData.painLevel}/10
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="allergies">Known Allergies</Label>
          <Textarea
            id="allergies"
            value={formData.allergies}
            onChange={(e) => setFormData({...formData, allergies: e.target.value})}
            placeholder="List any known allergies..."
            rows={2}
          />
        </div>
        <div>
          <Label htmlFor="medications">Current Medications</Label>
          <Textarea
            id="medications"
            value={formData.medications}
            onChange={(e) => setFormData({...formData, medications: e.target.value})}
            placeholder="List current medications..."
            rows={2}
          />
        </div>
      </div>

      {hasCriticalSymptoms && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-red-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-red-800">Critical Symptoms Detected</h4>
                <p className="text-red-700 mt-1">
                  Based on your symptoms, you may need immediate medical attention. 
                  Please notify hospital staff immediately after completing this form.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            Consent & Privacy Agreement
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted p-4 rounded-lg text-sm">
            <h4 className="font-semibold mb-2">Data Collection & Usage</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Your medical information will be used for triage and treatment purposes only</li>
              <li>• Data is protected according to hospital privacy policies and HIPAA guidelines</li>
              <li>• Information may be shared with authorized medical staff involved in your care</li>
              <li>• You have the right to access and request correction of your information</li>
              <li>• Emergency contacts will only be notified if medically necessary</li>
            </ul>
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox
              id="consent"
              checked={formData.consentSigned}
              onCheckedChange={(checked) => setFormData({...formData, consentSigned: !!checked})}
            />
            <Label htmlFor="consent" className="text-sm leading-relaxed">
              I have read and understood the privacy policy. I consent to the collection, 
              use, and disclosure of my personal health information as described above for 
              the purpose of medical triage and treatment.
            </Label>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => step > 1 ? setStep(step - 1) : navigate('/')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              {step > 1 ? 'Previous' : 'Back to Home'}
            </Button>
            <div>
              <h1 className="text-xl font-semibold">Patient Check-in</h1>
              <p className="text-sm text-muted-foreground">
                Step {step} of 3 - {step === 1 ? 'Personal Information' : step === 2 ? 'Medical Information' : 'Consent & Agreement'}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {[1, 2, 3].map((stepNumber) => (
              <div 
                key={stepNumber}
                className={`flex items-center ${stepNumber < 3 ? 'flex-1' : ''}`}
              >
                <div className={`
                  flex items-center justify-center w-8 h-8 rounded-full border-2 
                  ${step >= stepNumber 
                    ? 'bg-primary text-primary-foreground border-primary' 
                    : 'border-gray-300 text-gray-500'
                  }
                `}>
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div className={`
                    flex-1 h-0.5 mx-2 
                    ${step > stepNumber ? 'bg-primary' : 'bg-gray-300'}
                  `} />
                )}
              </div>
            ))}
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {step === 1 && <User className="h-5 w-5" />}
              {step === 2 && <Heart className="h-5 w-5" />}
              {step === 3 && <CheckCircle className="h-5 w-5" />}
              {step === 1 && 'Personal Information'}
              {step === 2 && 'Medical Information'}
              {step === 3 && 'Consent & Agreement'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}

            <div className="flex justify-between mt-8 pt-6 border-t">
              <Button 
                variant="outline" 
                onClick={() => step > 1 ? setStep(step - 1) : navigate('/')}
              >
                {step > 1 ? 'Previous Step' : 'Cancel'}
              </Button>
              
              {step < 3 ? (
                <Button 
                  onClick={() => setStep(step + 1)}
                  disabled={
                    (step === 1 && (!formData.firstName || !formData.lastName || !formData.phone)) ||
                    (step === 2 && !formData.chiefComplaint)
                  }
                >
                  Next Step
                </Button>
              ) : (
                <Button 
                  onClick={handleSubmit}
                  disabled={!formData.consentSigned}
                  className={hasCriticalSymptoms ? 'bg-red-600 hover:bg-red-700' : ''}
                >
                  {hasCriticalSymptoms ? 'Submit - Alert Staff' : 'Complete Check-in'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default PatientCheckin;