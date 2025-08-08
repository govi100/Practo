import { 
  Stethoscope, 
  Video, 
  FileText, 
  TestTube, 
  BookOpen, 
  Users 
} from 'lucide-react';

export default function ServiceCards() {
  const services = [
    {
      icon: <Stethoscope className="w-8 h-8 text-practo-blue" />,
      title: "Consult with a doctor",
      description: "Book appointments with doctors"
    },
    {
      icon: <Video className="w-8 h-8 text-practo-blue" />,
      title: "Order Medicines",
      description: "Get medicines delivered"
    },
    {
      icon: <FileText className="w-8 h-8 text-practo-blue" />,
      title: "View medical records",
      description: "Access your health records"
    },
    {
      icon: <TestTube className="w-8 h-8 text-practo-blue" />,
      title: "Book test",
      description: "Schedule lab tests",
      badge: "NEW"
    },
    {
      icon: <BookOpen className="w-8 h-8 text-practo-blue" />,
      title: "Read articles",
      description: "Health tips and articles"
    },
    {
      icon: <Users className="w-8 h-8 text-practo-blue" />,
      title: "For healthcare providers",
      description: "Join our platform"
    }
  ];

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="mb-4 flex justify-center">
                {service.icon}
              </div>
              
              <div className="relative">
                <h3 className="font-medium text-gray-800 mb-2 group-hover:text-practo-blue transition-colors">
                  {service.title}
                </h3>
                {service.badge && (
                  <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    {service.badge}
                  </span>
                )}
              </div>
              
              <p className="text-sm text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}