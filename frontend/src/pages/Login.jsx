import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(username, password);
            navigate('/dashboard');
        } catch (err) {
            setError('Invalid username or password');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-100 via-white to-surface-100 px-4 py-20 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary-100/50 blur-3xl animate-float"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] rounded-full bg-secondary-100/40 blur-3xl animate-float" style={{ animationDelay: '-3s' }}></div>

            <div className="w-full max-w-md relative z-10">
                <div className="glass-card rounded-[2.5rem] p-10 backdrop-blur-2xl border-white/60">
                    <div className="mb-10 text-center">
                        <div className="mx-auto mb-6 h-28 w-28 rounded-3xl bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white shadow-2xl shadow-primary/20 rotate-6 transform hover:rotate-0 transition-all duration-500">
                            <span className="text-4xl font-black italic tracking-tighter">GT</span>
                        </div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">Welcome Back</h1>
                        <p className="text-slate-500">Sign in to continue your adventure</p>
                    </div>

                    {error && (
                        <div className="mb-6 rounded-2xl bg-red-50/50 border border-red-100 p-4 text-sm text-red-600 animate-in fade-in slide-in-from-top-4 duration-300">
                            <div className="flex items-center">
                                <span className="mr-2 font-bold">!</span> {error}
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 ml-1">Username</label>
                            <input
                                type="text"
                                placeholder="Enter your username"
                                className="input-field"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center px-1">
                                <label className="text-sm font-semibold text-slate-700">Password</label>
                                <button type="button" className="text-xs font-semibold text-primary-600 hover:text-primary-700">Forgot?</button>
                            </div>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="input-field"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn-primary w-full py-4 text-lg mt-4 shadow-xl shadow-primary/30"
                        >
                            Log In
                        </button>
                    </form>

                    <div className="mt-10 text-center">
                        <p className="text-slate-500 text-sm">
                            Don't have an account? <Link to="/register" className="font-bold text-primary-600 hover:text-primary-700 transition-colors">Create one now</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
