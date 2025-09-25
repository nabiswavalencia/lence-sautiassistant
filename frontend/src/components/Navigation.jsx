import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageCircle, Home, Building, Heart, Users } from 'lucide-react';

const Navigation = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Nyumbani', icon: Home, color: 'from-blue-500 to-cyan-500' },
    { path: '/banking', label: 'Benki', icon: Building, color: 'from-green-500 to-emerald-500' },
    { path: '/healthcare', label: 'Afya', icon: Heart, color: 'from-red-500 to-pink-500' },
    { path: '/government', label: 'Serikali', icon: Users, color: 'from-purple-500 to-indigo-500' },
    { path: '/chat', label: 'Mazungumzo', icon: MessageCircle, color: 'from-orange-500 to-yellow-500' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Sauti Assistant
            </span>
          </Link>
          
          <div className="flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 group ${
                    isActive 
                      ? 'text-white' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {isActive && (
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-lg`} />
                  )}
                  <div className="relative flex items-center space-x-1">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;