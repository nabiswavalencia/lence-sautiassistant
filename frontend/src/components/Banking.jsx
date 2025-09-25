import React, { useState } from 'react';
import { ArrowLeft, Building, CreditCard, DollarSign, FileText, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockBankingServices } from '../mock/data';

const Banking = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      ...mockBankingServices[0],
      icon: CreditCard,
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50'
    },
    {
      ...mockBankingServices[1],
      icon: DollarSign,
      color: 'from-blue-500 to-cyan-600',
      bgColor: 'bg-blue-50'
    }
  ];

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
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
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center">
              <Building className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Huduma za Benki</h1>
              <p className="text-gray-600">Pata msaada wa haraka katika masuala ya benki</p>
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
                      <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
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

                <div className="mt-8 p-6 bg-yellow-50 rounded-2xl border border-yellow-200">
                  <h4 className="font-bold text-yellow-800 mb-2">Kumbuka:</h4>
                  <p className="text-yellow-700 text-sm">
                    Hakikisha una vitu vyote vilivyoorodheshwa hapo juu kabla ya kwenda benki. 
                    Hii itakusaidia kuokoa muda na kuhakikisha mchakato unaenda vizuri.
                  </p>
                </div>

                <Link 
                  to="/chat"
                  className="block mt-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-center py-4 rounded-2xl font-semibold hover:shadow-lg transition-all"
                >
                  Una maswali zaidi? Zungumza nasi
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Banking;