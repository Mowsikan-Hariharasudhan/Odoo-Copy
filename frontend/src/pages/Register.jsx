import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        city: '',
        country: '',
        additional_info: ''
    });
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(formData);
            navigate('/login');
        } catch (err) {
            setError('Registration failed. Please check your details.');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary-100 via-white to-surface-100 py-12 px-4 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-[-5%] left-[-5%] w-[35%] h-[35%] rounded-full bg-primary-100/40 blur-3xl animate-float"></div>
            <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-secondary-100/30 blur-3xl animate-float" style={{ animationDelay: '-2s' }}></div>

            <div className="w-full max-w-2xl relative z-10">
                <div className="glass-card rounded-[2.5rem] p-10 backdrop-blur-2xl border-white/60">
                    <div className="mb-10 text-center">
                        <div className="mx-auto mb-6 h-28 w-28 rounded-3xl bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white shadow-2xl shadow-primary/20 -rotate-3 transform hover:rotate-0 transition-all duration-500 overflow-hidden">
                            <span className="text-4xl font-black italic tracking-tighter">GT</span>
                        </div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">Create Account</h1>
                        <p className="text-slate-500">Join GlobeTrotter today</p>
                    </div>

                    {error && (
                        <div className="mb-8 rounded-2xl bg-red-50/50 border border-red-100 p-4 text-sm text-red-600 animate-in fade-in slide-in-from-top-4 duration-300 text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">First Name</label>
                                <input
                                    name="first_name"
                                    placeholder="John"
                                    className="input-field"
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Last Name</label>
                                <input
                                    name="last_name"
                                    placeholder="Doe"
                                    className="input-field"
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>
                                <input
                                    name="email"
                                    type="email"
                                    placeholder="john@example.com"
                                    className="input-field"
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Phone Number</label>
                                <input
                                    name="phone"
                                    placeholder="+1 234 567 890"
                                    className="input-field"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Username</label>
                                <input
                                    name="username"
                                    placeholder="johndoe"
                                    className="input-field"
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Password</label>
                                <input
                                    name="password"
                                    type="password"
                                    placeholder="••••••••"
                                    className="input-field"
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">City</label>
                                <input
                                    name="city"
                                    placeholder="New York"
                                    className="input-field"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Country</label>
                                <input
                                    name="country"
                                    placeholder="USA"
                                    className="input-field"
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Additional Information</label>
                            <textarea
                                name="additional_info"
                                placeholder="Tell us more about your travel style..."
                                rows="3"
                                className="input-field resize-none"
                                onChange={handleChange}
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="btn-primary w-full py-4 text-lg mt-4 shadow-xl shadow-primary/30"
                        >
                            Create Account
                        </button>

                        <div className="text-center mt-6">
                            <p className="text-slate-500 text-sm">
                                Already have an account? <Link to="/login" className="font-bold text-primary-600 hover:text-primary-700 transition-colors">Log In</Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
