import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getUser, removeUser } from '../services/auth';

const navItems = [
  { path: '/dashboard', label: 'Analysis', icon: '📊' },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    removeUser();
    navigate('/');
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-100 shadow-lg flex flex-col">
      <Link to="/" className="p-6 flex items-center gap-2 border-b border-slate-100">
        <div className="w-10 h-10 rounded-lg bg-teal-500 flex items-center justify-center">
          <span className="text-white font-bold text-xl">H</span>
        </div>
        <span className="font-semibold text-slate-800 text-lg">HipAI</span>
      </Link>
      <nav className="flex-1 p-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                isActive
                  ? 'bg-teal-50 text-teal-700 font-medium'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-100 space-y-2">
        {user && (
          <div className="flex items-center gap-2 px-4 py-2">
            <img
              src={user.picture}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-sm font-medium text-slate-700 truncate flex-1">{user.name}</span>
          </div>
        )}
        <Link
          to="/"
          className="flex items-center gap-2 text-slate-500 hover:text-teal-600 text-sm px-4 py-2"
        >
          ← Back to Home
        </Link>
        {user && (
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 text-sm text-slate-500 hover:text-red-600"
          >
            Logout
          </button>
        )}
      </div>
    </aside>
  );
}
