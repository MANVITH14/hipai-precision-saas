import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { setUser } from '../services/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  const handleSuccess = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    setUser({
      name: decoded.name,
      email: decoded.email,
      picture: decoded.picture,
    });
    navigate('/dashboard');
  };

  const handleError = () => {
    console.error('Google Login failed');
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-16 px-4 bg-slate-50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-xl bg-teal-500 flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">H</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Sign In to HipAI</h1>
            <p className="text-slate-600 mt-2 text-sm">
              Use your Google account to continue
            </p>
          </div>
          <div className="flex flex-col items-center">
            {!clientId ? (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm text-center">
                <p className="font-medium mb-1">Google OAuth not configured</p>
                <p>Add VITE_GOOGLE_CLIENT_ID to your .env file. See README for setup.</p>
              </div>
            ) : (
            <GoogleLogin
              onSuccess={handleSuccess}
              onError={handleError}
              useOneTap={false}
              theme="filled_blue"
              size="large"
              text="continue_with"
              shape="rectangular"
            />
            )}
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            <Link to="/" className="text-teal-600 hover:underline">
              ← Back to Home
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
