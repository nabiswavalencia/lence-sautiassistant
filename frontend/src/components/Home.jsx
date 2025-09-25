import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mic, Globe, Users, Building, Heart, UserCheck } from 'lucide-react';

const Home = () => {
  const services = [
    {
      title: 'Huduma za Benki',
      description: 'Pata msaada wa haraka katika masuala ya benki na fedha',
      icon: Building,
      path: '/banking',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Huduma za Afya',
      description: 'Tafuta hospitali, daktari na huduma za afya karibu nawe',
      icon: Heart,
      path: '/healthcare',
      color: 'from-red-500 to-pink-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Huduma za Serikali',
      description: 'Pata taarifa kuhusu huduma za serikali na jinsi ya kuzipata',
      icon: UserCheck,
      path: '/government',
      color: 'from-purple-500 to-indigo-600',
      bgColor: 'bg-purple-50'
    }
  ];

  const features = [
    {
      icon: Globe,
      title: 'Lugha Nyingi',
      description: 'Tunasaidia Kikuyu, Luo, Kiswahili na Kiingereza',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: 'Rahisi Kutumia',
      description: 'Imejengwa kwa wazee na wale hawajui teknolojia vizuri',
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: Mic,
      title: 'Mazungumzo ya Kibinafsi',
      description: 'Zungumza nasi kwa lugha yako na utapata jibu kwa lugha hiyo',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center">
        <div className="max-w-6xl mx-auto px-4 py-20">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
                <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Sauti
                </span>
                {' '}Assistant
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Msaidizi wako wa kielektroniki kwa huduma muhimu. 
                Zungumza kwa Kikuyu, Luo, Kiswahili au Kiingereza - tutakuelewa.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                to="/chat"
                className="group bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
              >
                <Mic className="w-6 h-6 group-hover:animate-pulse" />
                <span>Anza Mazungumzo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="pt-12 text-center">
              <p className="text-gray-500 text-sm mb-6">Chagua huduma unayohitaji:</p>
              <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <Link 
                      key={index}
                      to={service.path}
                      className={`group ${service.bgColor} p-6 rounded-3xl hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                    >
                      <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ni nini kinachofanya Sauti Assistant kuwa tofauti?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tumejengwa maalum kwa wazee wa Kenya wanaohitaji msaada katika huduma muhimu
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center group">
                  <div className={`w-20 h-20 bg-gradient-to-r ${feature.color} rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Uko tayari kuanza?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Jiunge nasi leo na upate msaada wa haraka katika huduma unazohitaji
          </p>
          <Link 
            to="/chat"
            className="inline-flex items-center bg-white text-purple-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-colors duration-300 group"
          >
            <span>Anza Mazungumzo</span>
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;