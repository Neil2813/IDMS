import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Phone,
  Building2,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Check
} from 'lucide-react';
import { authApi } from '@/services/api';
import { AnimatedBackground } from '@/components/login/AnimatedBackground';

const Register = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    username: '',
    password: '',
    confirmPassword: '',
    organizationName: '',
    organizationId: '',
    role: '',
    registrationCode: '',
    agreeTerms: false,
    agreePrivacy: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const getPasswordStrength = (password: string) => {
    if (!password) return { strength: 0, label: '' };
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
    const colors = ['', 'bg-destructive', 'bg-warning', 'bg-secondary', 'bg-success'];

    return { strength, label: labels[strength], color: colors[strength] };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.length < 2 || formData.fullName.length > 50) {
      newErrors.fullName = 'Name must be 2-50 characters';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-()]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
      newErrors.username = 'Username can only contain letters, numbers, and underscores';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (passwordStrength.strength < 3) {
      newErrors.password = 'Password is too weak';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.organizationName.trim()) {
      newErrors.organizationName = 'Organization name is required';
    }

    if (!formData.organizationId.trim()) {
      newErrors.organizationId = 'Organization ID is required';
    }

    if (!formData.role) {
      newErrors.role = 'Please select a role';
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms';
    }

    if (!formData.agreePrivacy) {
      newErrors.agreePrivacy = 'You must agree to the privacy policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateStep3()) return;

    setIsLoading(true);
    try {
      await authApi.register(formData);
      // Maybe show a success toast here if available, currently just navigating
      navigate('/login');
    } catch (err: any) {
      console.error("Registration failed:", err);
      const errorMsg = err.response?.data?.detail || 'Registration failed.';
      // Map backend errors to steps if possible, or just show a general error
      // Since we are at step 3, we can show it there or backtrack if it's an email/step 1 issue.
      // For simplicity, we'll assume most errors are global or related to duplicates.
      setErrors(prev => ({ ...prev, organizationName: errorMsg })); // Using org name field to show global error for now or add a global error display
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <AnimatedBackground />

        <div className="relative z-10 flex flex-col justify-center px-16 xl:px-24">
          <div className="animate-slide-up">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                <span className="text-primary-foreground font-bold text-xl">DCA</span>
              </div>
              <span className="font-display text-2xl font-bold text-foreground">DCA Manager</span>
            </div>

            <h1 className="font-display text-4xl xl:text-5xl font-bold text-foreground leading-tight mb-6">
              Join Our{' '}
              <span className="gradient-text">Partner Network</span>
            </h1>

            <p className="text-lg text-foreground-secondary font-body leading-relaxed max-w-lg mb-8">
              Register your agency to access our enterprise debt collection management platform
              and start recovering faster.
            </p>

            {/* Progress Steps */}
            <div className="flex items-center gap-4">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-semibold transition-all ${s < step
                      ? 'bg-success text-success-foreground'
                      : s === step
                        ? 'gradient-primary text-primary-foreground shadow-glow'
                        : 'bg-muted text-muted-foreground'
                      }`}
                  >
                    {s < step ? <Check className="w-5 h-5" /> : s}
                  </div>
                  {s < 3 && (
                    <div className={`w-12 h-0.5 ml-2 transition-colors ${s < step ? 'bg-success' : 'bg-muted'}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 mt-3">
              <span className={`text-sm font-body ${step === 1 ? 'text-foreground' : 'text-foreground-muted'}`}>Personal</span>
              <span className={`text-sm font-body ml-8 ${step === 2 ? 'text-foreground' : 'text-foreground-muted'}`}>Account</span>
              <span className={`text-sm font-body ml-7 ${step === 3 ? 'text-foreground' : 'text-foreground-muted'}`}>Organization</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background overflow-y-auto">
        <div className="w-full max-w-md animate-scale-in">
          {/* Mobile Logo */}
          <div className="flex items-center gap-3 mb-6 lg:hidden">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold">DCA</span>
            </div>
            <span className="font-display text-xl font-bold text-foreground">DCA Manager</span>
          </div>

          <div className="glass-card p-8">
            <div className="mb-6">
              <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                {step === 1 && 'Personal Information'}
                {step === 2 && 'Create Account'}
                {step === 3 && 'Organization Details'}
              </h2>
              <p className="text-foreground-secondary font-body">Step {step} of 3</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Step 1: Personal Information */}
              {step === 1 && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2 font-body">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className={`input-glass pl-12 ${errors.fullName ? 'border-destructive' : ''}`}
                        placeholder="John Doe"
                      />
                    </div>
                    {errors.fullName && <p className="text-destructive text-sm mt-1.5 font-body">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2 font-body">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`input-glass pl-12 ${errors.email ? 'border-destructive' : ''}`}
                        placeholder="john.doe@company.com"
                      />
                    </div>
                    {errors.email && <p className="text-destructive text-sm mt-1.5 font-body">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2 font-body">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`input-glass pl-12 ${errors.phone ? 'border-destructive' : ''}`}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    {errors.phone && <p className="text-destructive text-sm mt-1.5 font-body">{errors.phone}</p>}
                  </div>
                </>
              )}

              {/* Step 2: Account Information */}
              {step === 2 && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2 font-body">Username</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                      <input
                        type="text"
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        className={`input-glass pl-12 ${errors.username ? 'border-destructive' : ''}`}
                        placeholder="johndoe_dca"
                      />
                    </div>
                    {errors.username && <p className="text-destructive text-sm mt-1.5 font-body">{errors.username}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2 font-body">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className={`input-glass pl-12 pr-12 ${errors.password ? 'border-destructive' : ''}`}
                        placeholder="Create a strong password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground-muted hover:text-foreground transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {formData.password && (
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all ${passwordStrength.color}`}
                            style={{ width: `${passwordStrength.strength * 25}%` }}
                          />
                        </div>
                        <span className="text-xs text-foreground-muted font-body">{passwordStrength.label}</span>
                      </div>
                    )}
                    {errors.password && <p className="text-destructive text-sm mt-1.5 font-body">{errors.password}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2 font-body">Confirm Password</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        className={`input-glass pl-12 pr-12 ${errors.confirmPassword ? 'border-destructive' : ''}`}
                        placeholder="Re-enter your password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground-muted hover:text-foreground transition-colors"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {errors.confirmPassword && <p className="text-destructive text-sm mt-1.5 font-body">{errors.confirmPassword}</p>}
                  </div>
                </>
              )}

              {/* Step 3: Organization Information */}
              {step === 3 && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2 font-body">Organization Name</label>
                    <div className="relative">
                      <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground-muted" />
                      <input
                        type="text"
                        value={formData.organizationName}
                        onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                        className={`input-glass pl-12 ${errors.organizationName ? 'border-destructive' : ''}`}
                        placeholder="ABC Debt Collection Agency"
                      />
                    </div>
                    {errors.organizationName && <p className="text-destructive text-sm mt-1.5 font-body">{errors.organizationName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2 font-body">Organization ID/License</label>
                    <input
                      type="text"
                      value={formData.organizationId}
                      onChange={(e) => setFormData({ ...formData, organizationId: e.target.value })}
                      className={`input-glass ${errors.organizationId ? 'border-destructive' : ''}`}
                      placeholder="DCA-2024-12345"
                    />
                    {errors.organizationId && <p className="text-destructive text-sm mt-1.5 font-body">{errors.organizationId}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2 font-body">Role/Designation</label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className={`input-glass ${errors.role ? 'border-destructive' : ''}`}
                    >
                      <option value="">Select your role</option>
                      <option value="account_manager">Account Manager</option>
                      <option value="collection_agent">Collection Agent</option>
                      <option value="supervisor">Supervisor</option>
                      <option value="admin">Admin</option>
                    </select>
                    {errors.role && <p className="text-destructive text-sm mt-1.5 font-body">{errors.role}</p>}
                  </div>

                  <div className="space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.agreeTerms}
                        onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                        className="w-4 h-4 mt-0.5 rounded border-border bg-input text-primary focus:ring-primary/20"
                      />
                      <span className="text-sm text-foreground-secondary font-body">
                        I agree to the <Link to="/terms" className="text-primary hover:underline">Terms & Conditions</Link>
                      </span>
                    </label>
                    {errors.agreeTerms && <p className="text-destructive text-sm font-body">{errors.agreeTerms}</p>}

                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.agreePrivacy}
                        onChange={(e) => setFormData({ ...formData, agreePrivacy: e.target.checked })}
                        className="w-4 h-4 mt-0.5 rounded border-border bg-input text-primary focus:ring-primary/20"
                      />
                      <span className="text-sm text-foreground-secondary font-body">
                        I agree to the <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                      </span>
                    </label>
                    {errors.agreePrivacy && <p className="text-destructive text-sm font-body">{errors.agreePrivacy}</p>}
                  </div>
                </>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center gap-3 pt-2">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="btn-ghost flex-1 flex items-center justify-center gap-2"
                  >
                    <ArrowLeft className="w-5 h-5" />
                    <span className="font-body">Back</span>
                  </button>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    <span className="font-body">Continue</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span className="font-body">Creating account...</span>
                      </>
                    ) : (
                      <>
                        <span className="font-body">Create Account</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>

            {/* Login Link */}
            <div className="mt-6 text-center">
              <p className="text-foreground-secondary font-body">
                Already have an account?{' '}
                <Link to="/login" className="text-primary hover:text-primary-glow transition-colors font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
