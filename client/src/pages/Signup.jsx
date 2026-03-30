// client/src/pages/Signup.jsx
import React, { useState } from 'react';
import { User, Upload, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();

  const [isUS, setIsUS] = useState(true);
  const [accountType, setAccountType] = useState('savings');
  const [profilePreview, setProfilePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    ssn: '',
    passport: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
    employment: '',
    nextOfKinName: '',
    nextOfKinRelationship: '',
    nextOfKinPhone: '',
    password: '',
    confirmPassword: '',
  });

  const countries = [
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria",
    "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan",
    "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia",
    "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica",
    "Croatia", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt",
    "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon",
    "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana",
    "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel",
    "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos",
    "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi",
    "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova",
    "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands",
    "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau",
    "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania",
    "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal",
    "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea",
    "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan",
    "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
    "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela",
    "Vietnam", "Yemen", "Zambia", "Zimbabwe"
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleProfileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfilePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          accountType,
          isUSResident: isUS,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Signup failed');
      }

      // Success → navigate to verification page with email and userId
      navigate('/account-verification', { 
        state: { 
          email: formData.email,
          userId: data.userId 
        } 
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light py-12">
      <div className="max-w-4xl mx-auto px-4">
        <a href="/" className="inline-flex items-center gap-2 text-dark/70 hover:text-primary mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to homepage
        </a>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="px-8 pt-8 pb-6 border-b">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-white">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-dark">Open your account</h1>
                <p className="text-dark/70">Takes less than 5 minutes • FDIC insured</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* US / International Toggle */}
            <div className="flex bg-gray-100 rounded-3xl p-1 mb-10 max-w-xs mx-auto">
              <button
                onClick={() => setIsUS(true)}
                className={`flex-1 py-3 rounded-3xl font-medium transition-all ${
                  isUS ? 'bg-white shadow text-primary' : 'text-dark/70 hover:text-dark'
                }`}
              >
                🇺🇸 I’m in the US
              </button>
              <button
                onClick={() => setIsUS(false)}
                className={`flex-1 py-3 rounded-3xl font-medium transition-all ${
                  !isUS ? 'bg-white shadow text-primary' : 'text-dark/70 hover:text-dark'
                }`}
              >
                🌍 International
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {error && <p className="text-red-500 text-center font-medium">{error}</p>}

              {/* Profile Picture */}
              <div className="flex flex-col items-center">
                <div className="relative">
                  <div className="w-28 h-28 rounded-3xl border-4 border-white shadow-md overflow-hidden bg-gray-100">
                    {profilePreview ? (
                      <img src={profilePreview} alt="Profile preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-dark/30">
                        <User className="w-12 h-12" />
                      </div>
                    )}
                  </div>
                  <label className="absolute bottom-0 right-0 bg-primary text-white rounded-2xl p-2 shadow cursor-pointer hover:bg-primary/90 transition">
                    <Upload className="w-5 h-5" />
                    <input type="file" accept="image/*" onChange={handleProfileUpload} className="hidden" />
                  </label>
                </div>
                <p className="text-xs text-dark/50 mt-3">Upload profile photo (optional but recommended)</p>
              </div>

              {/* Personal Information */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="label">Full Legal Name</label>
                  <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required className="input" placeholder="John Michael Doe" />
                </div>
                <div>
                  <label className="label">Date of Birth</label>
                  <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} required className="input" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="label">Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required className="input" placeholder="you@email.com" />
                </div>
                <div>
                  <label className="label">Phone Number</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="input" placeholder="+1 (555) 123-4567" />
                </div>
              </div>

              {/* Password Fields */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="label">Password</label>
                  <input type="password" name="password" value={formData.password} onChange={handleChange} required className="input" />
                </div>
                <div>
                  <label className="label">Confirm Password</label>
                  <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required className="input" />
                </div>
              </div>

              {/* US vs International Fields */}
              {isUS ? (
                <>
                  <div>
                    <label className="label">Social Security Number (SSN)</label>
                    <input type="text" name="ssn" value={formData.ssn} onChange={handleChange} required className="input" placeholder="XXX-XX-XXXX" />
                  </div>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                      <label className="label">Street Address</label>
                      <input type="text" name="address" value={formData.address} onChange={handleChange} required className="input" />
                    </div>
                    <div>
                      <label className="label">ZIP Code</label>
                      <input type="text" name="zip" value={formData.zip} onChange={handleChange} required className="input" />
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-semibold text-dark mb-4">Next of Kin (Emergency Contact)</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="label">Full Name</label>
                        <input type="text" name="nextOfKinName" value={formData.nextOfKinName} onChange={handleChange} required className="input" />
                      </div>
                      <div>
                        <label className="label">Relationship</label>
                        <select name="nextOfKinRelationship" value={formData.nextOfKinRelationship} onChange={handleChange} className="input" required>
                          <option value="">Select relationship</option>
                          <option value="Spouse">Spouse</option>
                          <option value="Parent">Parent</option>
                          <option value="Child">Child</option>
                          <option value="Sibling">Sibling</option>
                          <option value="Friend">Friend</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="mt-6">
                      <label className="label">Phone Number</label>
                      <input type="tel" name="nextOfKinPhone" value={formData.nextOfKinPhone} onChange={handleChange} required className="input" />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="label">Passport Number / National ID</label>
                    <input type="text" name="passport" value={formData.passport} onChange={handleChange} required className="input" />
                  </div>
                  <div>
                    <label className="label">Country of Residence</label>
                    <select name="country" value={formData.country} onChange={handleChange} className="input" required>
                      {countries.map((country) => (
                        <option key={country} value={country}>{country}</option>
                      ))}
                    </select>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-semibold text-dark mb-4">Next of Kin (Emergency Contact)</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="label">Full Name</label>
                        <input type="text" name="nextOfKinName" value={formData.nextOfKinName} onChange={handleChange} required className="input" />
                      </div>
                      <div>
                        <label className="label">Relationship</label>
                        <select name="nextOfKinRelationship" value={formData.nextOfKinRelationship} onChange={handleChange} className="input" required>
                          <option value="">Select relationship</option>
                          <option value="Spouse">Spouse</option>
                          <option value="Parent">Parent</option>
                          <option value="Child">Child</option>
                          <option value="Sibling">Sibling</option>
                          <option value="Friend">Friend</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="mt-6">
                      <label className="label">Phone Number</label>
                      <input type="tel" name="nextOfKinPhone" value={formData.nextOfKinPhone} onChange={handleChange} required className="input" />
                    </div>
                  </div>
                </>
              )}

              {/* Account Type */}
              <div>
                <label className="label">Primary Account Type</label>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: 'savings', label: 'Savings' },
                    { value: 'current', label: 'Current / Checking' },
                    { value: 'fixed', label: 'Fixed Deposit' },
                  ].map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setAccountType(type.value)}
                      className={`py-4 rounded-2xl border text-center font-medium transition-all ${
                        accountType === type.value
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Government ID Upload */}
              <div>
                <label className="label">Upload Government ID (Driver’s License / Passport)</label>
                <div className="border-2 border-dashed border-gray-300 rounded-3xl p-8 text-center hover:border-primary transition">
                  <Upload className="w-8 h-8 mx-auto text-dark/40" />
                  <p className="text-sm text-dark/60 mt-2">Drag & drop or click to upload</p>
                  <input type="file" accept="image/*,.pdf" className="hidden" id="id-upload" />
                  <label htmlFor="id-upload" className="cursor-pointer text-primary text-sm font-medium mt-3 block">
                    Choose file
                  </label>
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-3">
                <input type="checkbox" required className="mt-1 w-5 h-5 accent-primary" />
                <p className="text-sm text-dark/70">
                  I agree to the <span className="text-primary underline">Terms of Service</span> and{' '}
                  <span className="text-primary underline">Privacy Policy</span>. I understand my account will be subject to identity verification.
                </p>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="btn-primary w-full py-4 text-lg font-semibold flex items-center justify-center gap-2"
              >
                {loading ? "Creating Account..." : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    Create My Account
                  </>
                )}
              </button>

              <p className="text-center text-xs text-dark/50">
                Already have an account? <a href="/login" className="text-primary font-medium hover:underline">Log in</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}