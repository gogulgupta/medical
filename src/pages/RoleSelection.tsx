import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  UserCheck, 
  Stethoscope, 
  UserCog, 
  Activity,
  Shield,
  Clock,
  Users,
  HeartPulse
} from "lucide-react";

const RoleSelection = () => {
  const navigate = useNavigate();

  const roles = [
    {
      id: 'patient',
      title: 'Patient Check-in',
      subtitle: 'Register and provide symptoms',
      description: 'Start your hospital visit by providing your information and symptoms for triage assessment.',
      icon: UserCheck,
      path: '/patient/checkin',
      color: 'bg-blue-50 border-blue-200 hover:bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      id: 'nurse',
      title: 'Triage Station',
      subtitle: 'Record vitals and assess patients',
      description: 'Conduct patient intake, record vitals, and perform initial triage assessments.',
      icon: Stethoscope,
      path: '/triage',
      color: 'bg-green-50 border-green-200 hover:bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      id: 'doctor',
      title: 'Doctor Dashboard',
      subtitle: 'View prioritized patient queue',
      description: 'Access your department\'s patient queue sorted by medical priority and manage patient flow.',
      icon: Activity,
      path: '/doctor',
      color: 'bg-purple-50 border-purple-200 hover:bg-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      id: 'admin',
      title: 'Admin Console',
      subtitle: 'System configuration and analytics',
      description: 'Configure triage rules, manage departments, and view hospital analytics.',
      icon: UserCog,
      path: '/admin',
      color: 'bg-orange-50 border-orange-200 hover:bg-orange-100',
      iconColor: 'text-orange-600'
    }
  ];

  const stats = [
    { icon: Clock, label: 'Avg Wait Time', value: '23 min', color: 'text-blue-600' },
    { icon: Users, label: 'Patients in Queue', value: '12', color: 'text-green-600' },
    { icon: HeartPulse, label: 'Critical Cases', value: '2', color: 'text-red-600' },
    { icon: Shield, label: 'System Status', value: 'Online', color: 'text-green-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary">RapidTriage</h1>
              <p className="text-muted-foreground">Intelligent Hospital Triage & Queue Management</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="text-green-700 border-green-300">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                CityCare Hospital Delhi
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="flex items-center gap-3">
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="font-semibold">{stat.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-semibold mb-4">Select Your Role</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose your access level to begin using RapidTriage. Each interface is optimized for specific hospital roles and workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Card 
                key={role.id} 
                className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${role.color}`}
                onClick={() => navigate(role.path)}
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-3 rounded-full bg-white shadow-sm">
                    <Icon className={`h-8 w-8 ${role.iconColor}`} />
                  </div>
                  <CardTitle className="text-lg">{role.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{role.subtitle}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {role.description}
                  </p>
                  <Button className="w-full" variant="outline">
                    Access {role.title}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Emergency Notice */}
        <Card className="bg-red-50 border-red-200">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-red-100 rounded-full">
                <HeartPulse className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-red-800 mb-2">Medical Emergency</h3>
                <p className="text-red-700 mb-4">
                  If you are experiencing a life-threatening emergency, call 102 (India) or your local emergency number immediately. 
                  Do not use this system for critical emergencies requiring immediate medical attention.
                </p>
                <Button variant="destructive" size="sm">
                  Emergency Protocol
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default RoleSelection;