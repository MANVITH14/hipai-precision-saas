import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-teal-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <span className="font-semibold text-slate-800">HipAI</span>
            </Link>
            <p className="text-slate-600 text-sm max-w-md">
              AI-Assisted Hip Positioning for Precision in X-ray Diagnostics. 
              Improving diagnostic accuracy through intelligent image analysis.
            </p>
          </div>
          <div>
            <h4 className="font-medium text-slate-800 mb-3">Product</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-slate-600 hover:text-teal-600 text-sm">Features</Link></li>
              <li><Link to="/" className="text-slate-600 hover:text-teal-600 text-sm">Solutions</Link></li>
              <li><Link to="/dashboard" className="text-slate-600 hover:text-teal-600 text-sm">Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-slate-800 mb-3">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-600 hover:text-teal-600 text-sm">About</a></li>
              <li><a href="#" className="text-slate-600 hover:text-teal-600 text-sm">Contact</a></li>
              <li><a href="#" className="text-slate-600 hover:text-teal-600 text-sm">Privacy</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-200">
          <p className="text-slate-500 text-sm text-center">
            © {new Date().getFullYear()} HipAI. All rights reserved. For clinical use only.
          </p>
        </div>
      </div>
    </footer>
  );
}
