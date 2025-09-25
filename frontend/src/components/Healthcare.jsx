import React, { useState } from 'react';
import { ArrowLeft, Heart, Shield, Hospital, FileText, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockHealthcareServices } from '../mock/data';

const Healthcare = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      ...mockHealthcareServices[0],
      icon: Shield,
      color: 'from-red-500 to-pink-600',
      bgColor: 'bg-red-50'
    },
    {
      ...mockHealthcareServices[1],
      icon: Hospital,
      color: 'from-blue-500 to-cyan-600',
      bgColor: 'bg-blue-50'
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-red-50 to-pink-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <Link 
            to="/" 
            className="p-2 hover:bg-white/50 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </Link>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-600 rounded-2xl flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Huduma za Afya</h1>
              <p className="text-gray-600">Tafuta huduma za afya na hospitali karibu nawe</p>
            </div>
          </div>
        </div>

        {!selectedService ? (
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={index}
                  onClick={() => setSelectedService(service)}
                  className={`${service.bgColor} p-8 rounded-3xl cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                >
                  <div className={`w-20 h-20 bg-gradient-to-r ${service.color} rounded-3xl flex items-center justify-center mb-6`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <FileText className="w-4 h-4 mr-2" />
                    <span>{service.steps.length} hatua</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">{selectedService.title}</h2>
              <button 
                onClick={() => setSelectedService(null)}
                className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Rudi Nyuma
              </button>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Steps */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-2" />
                  Hatua za Kufuata
                </h3>
                <div className="space-y-4">
                  {selectedService.steps.map((step, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 leading-relaxed">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Requirements */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <FileText className="w-6 h-6 text-blue-500 mr-2" />
                  Vitu Unavyohitaji
                </h3>
                <div className="space-y-3">
                  {selectedService.requirements.map((requirement, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <p className="text-gray-800">{requirement}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-blue-50 rounded-2xl border border-blue-200">
                  <h4 className="font-bold text-blue-800 mb-2">Muhimu:</h4>
                  <p className="text-blue-700 text-sm">
                    Kwa huduma za dharura, piga simu 999 au 911. Kwa masuala ya kawaida, 
                    fuata hatua hizi ili upate huduma bora ya afya.
                  </p>
                </div>

                <Link 
                  to="/chat"
                  className="block mt-6 bg-gradient-to-r from-red-500 to-pink-600 text-white text-center py-4 rounded-2xl font-semibold hover:shadow-lg transition-all"
                >
                  Una maswali zaidi? Zungumza nasi
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Emergency Contact Section */}
        <div className="mt-12 bg-red-100 rounded-3xl p-8 border-2 border-red-200">
          <h3 className="text-2xl font-bold text-red-800 mb-4 flex items-center">
            <Heart className="w-8 h-8 mr-3" />
            Nambari za Dharura
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">999</div>
              <p className="text-red-700 font-medium">Ambulance</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">911</div>
              <p className="text-red-700 font-medium">Polisi</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">116</div>
              <p className="text-red-700 font-medium">Msaada wa Haraka</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Healthcare;