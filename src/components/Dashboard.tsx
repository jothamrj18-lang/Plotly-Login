import { Search, Bell, Menu, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface DashboardProps {
  email: string;
  onSignOut: () => void;
}

export function Dashboard({ email, onSignOut }: DashboardProps) {
  const mockItems = [
    { id: 1, title: 'LITTLE CURRENT', subtitle: 'Plot 1 1 plot (A)' },
    { id: 2, title: 'INDIAN POINT', subtitle: 'Plot 2 2 plot (B)' },
    { id: 3, title: 'MARANATHA PRAYER', subtitle: '123 456' },
    { id: 4, title: 'AREA', subtitle: '456 789' },
    { id: 5, title: 'AREA', subtitle: 'Plot 1 (C)' },
    { id: 6, title: 'CUMBERLAND', subtitle: 'Plot 1 (D)' },
  ];

  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-6 pb-20">
        <div className="flex items-center justify-between mb-4">
          <Menu className="w-6 h-6 text-white" />
          <h1 className="text-white text-2xl">Plotly</h1>
          <Bell className="w-6 h-6 text-white" />
        </div>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="search for books..."
            className="w-full pl-10 pr-10 bg-white rounded-full"
          />
          <Button size="icon" variant="ghost" className="absolute right-1 top-1/2 -translate-y-1/2">
            <Search className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 -mt-12">
        {/* Grid of items */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {mockItems.map((item) => (
            <div
              key={item.id}
              className="bg-gray-100 rounded-2xl p-4 flex flex-col items-center justify-center min-h-[120px] hover:bg-gray-200 transition-colors"
            >
              <div className="w-12 h-12 bg-gray-300 rounded-lg mb-3"></div>
              <p className="text-xs text-center">{item.title}</p>
              <p className="text-xs text-gray-500 text-center">{item.subtitle}</p>
            </div>
          ))}
        </div>

        {/* Footer navigation */}
        <div className="flex justify-around items-center border-t pt-4">
          <button className="flex flex-col items-center text-gray-600 hover:text-indigo-600">
            <User className="w-6 h-6 mb-1" />
            <span className="text-xs">Profile</span>
          </button>
          <Button
            onClick={onSignOut}
            variant="ghost"
            className="text-gray-600 hover:text-indigo-600"
          >
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
