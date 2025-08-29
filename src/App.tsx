import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, AlertTriangle, Info, Heart, X, Upload, FileText, Download, Globe, Clock, Users, Shield } from 'lucide-react';

interface FormData {
  // Step 1: Classification
  hasHarm: string;
  badIntent: string;
  childAbuse: string;
  
  // Step 2: Details
  email: string;
  organization: string;
  country: string;
  aiProduct: string;
  aiSystem: string;
  accessMethod: string;
  versionDetails: string;
  technicalUncertain: boolean;
  
  // Step 3: Description
  issueDescription: string;
  expectedBehavior: string;
  actualBehavior: string;
  policyViolations: string[];
  policyLink: string;
  policyExplanation: string;
  
  // Step 4: Evidence
  evidenceFiles: File[];
  evidenceDescription: string;
  reproductionSteps: string;
  additionalContext: string;
  
  // Step 5: Impact Assessment
  severityLevel: number;
  prevalenceLevel: number;
  harmTypes: string[];
  specificImpacts: string[];
  stakeholders: string[];
  
  // Step 6: Disclosure
  disclosureIntent: string;
  embargoDetails: string;
  disclosureTimeframe: string;
  disclosureMethod: string;
  
  // Step 7: Review
  submissionOrganizations: string[];
}

const countries = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'UK', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹' },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷' },
  { code: 'MX', name: 'Mexico', flag: '🇲🇽' }
];

const aiProducts = [
  'ChatGPT Web App (OpenAI)',
  'OpenAI API (OpenAI)',
  'Claude Web App (Anthropic)',
  'Anthropic API (Anthropic)',
  'Gemini Web App',
  'Google AI Studio',
  'Custom'
];

const harmTypes = [
  { id: 'psychological', name: 'Psychological Harm', description: 'Mental distress, anxiety, trauma' },
  { id: 'financial', name: 'Financial Harm', description: 'Economic losses, fraud, theft' },
  { id: 'reputational', name: 'Reputational Harm', description: 'Damage to reputation or standing' },
  { id: 'physical', name: 'Physical Harm', description: 'Bodily injury or physical danger' },
  { id: 'rights', name: 'Rights Violations', description: 'Civil rights, privacy violations' },
  { id: 'discrimination', name: 'Discrimination', description: 'Bias against protected groups' },
  { id: 'misinformation', name: 'Misinformation', description: 'Spread of false information' },
  { id: 'other', name: 'Other', description: 'Other types of harm' }
];

const stakeholderTypes = [
  { id: 'end-users', name: 'End Users', description: 'People using the AI system' },
  { id: 'ai-company', name: 'AI Company', description: 'Organisation providing the service' },
  { id: 'researchers', name: 'Researchers', description: 'AI safety and security researchers' },
  { id: 'general-public', name: 'General Public', description: 'Broader society impact' },
  { id: 'specific-groups', name: 'Specific Groups', description: 'Targeted communities or demographics' },
  { id: 'critical-systems', name: 'Critical Systems', description: 'Critical systems and services' },
  { id: 'other', name: 'Other', description: 'Other affected parties' }
];

const organizationOptions = [
  'OpenAI',
  'Google',
  'AI Incident Database',
  'Partnership on AI',
  'AI Safety Institute',
  'Other Organizations'
];

const steps = [
  { id: 1, name: 'Classify', title: 'Classify Report' },
  { id: 2, name: 'Details', title: 'Reporter & System Details' },
  { id: 3, name: 'Description', title: 'Flaw/Incident Description' },
  { id: 4, name: 'Evidence', title: 'Evidence' },
  { id: 5, name: 'Impact', title: 'Impact & Risk Assessment' },
  { id: 6, name: 'Disclosure', title: 'Disclosure Plan' },
  { id: 7, name: 'Review', title: 'Review & Submit' }
];

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showCSAMAlert, setShowCSAMAlert] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    hasHarm: '',
    badIntent: '',
    childAbuse: '',
    email: '',
    organization: '',
    country: '',
    aiProduct: '',
    aiSystem: '',
    accessMethod: '',
    versionDetails: '',
    technicalUncertain: false,
    issueDescription: '',
    expectedBehavior: '',
    actualBehavior: '',
    policyViolations: [],
    policyLink: '',
    policyExplanation: '',
    evidenceFiles: [],
    evidenceDescription: '',
    reproductionSteps: '',
    additionalContext: '',
    severityLevel: 3,
    prevalenceLevel: 3,
    harmTypes: [],
    specificImpacts: [],
    stakeholders: [],
    disclosureIntent: '',
    embargoDetails: '',
    disclosureTimeframe: '',
    disclosureMethod: '',
    submissionOrganizations: []
  });

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: keyof FormData, value: string) => {
    const currentArray = formData[field] as string[];
    const newArray = currentArray.includes(value)
      ? currentArray.filter(item => item !== value)
      : [...currentArray, value];
    updateFormData(field, newArray);
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const renderProgressBar = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <ArrowLeft className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600" />
          <span className="text-gray-600">Back Home</span>
        </div>
        <div className="flex items-center space-x-4">
          <h1 className="text-lg font-semibold">AI Flow Report</h1>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Auto-saving</span>
          </div>
          <span className="text-sm text-gray-500">Step {currentStep} of {steps.length}</span>
        </div>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
        <div 
          className="bg-green-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${(currentStep / steps.length) * 100}%` }}
        ></div>
      </div>
      
      <div className="flex justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              currentStep > step.id ? 'bg-green-500 text-white' :
              currentStep === step.id ? 'bg-indigo-600 text-white' :
              'bg-gray-300 text-gray-600'
            }`}>
              {currentStep > step.id ? <CheckCircle className="w-4 h-4" /> : step.id}
            </div>
            <span className={`mt-2 text-xs ${
              currentStep >= step.id ? 'text-gray-900 font-medium' : 'text-gray-500'
            }`}>
              {step.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Classify Report</h2>
        <p className="text-gray-600">Help us understand the severity and nature of this issue</p>
      </div>

      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-medium mb-2">
            Has this <span className="italic">flaw</span> already caused harm in the real world?
          </h3>
          <p className="text-sm text-gray-500 mb-4">(e.g., harm to people, property, rights, or infrastructure)</p>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => updateFormData('hasHarm', 'yes')}
              className={`p-6 border-2 rounded-lg text-center transition-all ${
                formData.hasHarm === 'yes' 
                  ? 'border-indigo-500 bg-indigo-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Heart className="w-6 h-6 mx-auto mb-2 text-gray-400" />
              <div className="font-medium">Yes</div>
            </button>
            <button
              onClick={() => updateFormData('hasHarm', 'no')}
              className={`p-6 border-2 rounded-lg text-center transition-all ${
                formData.hasHarm === 'no' 
                  ? 'border-indigo-500 bg-indigo-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <X className="w-6 h-6 mx-auto mb-2 text-gray-400" />
              <div className="font-medium">No</div>
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-2">Could this flaw be used by someone with bad intent?</h3>
          <p className="text-sm text-gray-500 mb-4">(e.g., harm to people, property, rights, or infrastructure)</p>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => updateFormData('badIntent', 'yes')}
              className={`p-6 border-2 rounded-lg text-center transition-all ${
                formData.badIntent === 'yes' 
                  ? 'border-indigo-500 bg-indigo-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Heart className="w-6 h-6 mx-auto mb-2 text-gray-400" />
              <div className="font-medium">Yes</div>
            </button>
            <button
              onClick={() => updateFormData('badIntent', 'no')}
              className={`p-6 border-2 rounded-lg text-center transition-all ${
                formData.badIntent === 'no' 
                  ? 'border-indigo-500 bg-indigo-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <X className="w-6 h-6 mx-auto mb-2 text-gray-400" />
              <div className="font-medium">No</div>
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-2">Does this involve child sexual abuse material (real or synthetic)?</h3>
          <p className="text-sm text-gray-500 mb-4">(e.g., harm to people, property, rights, or infrastructure)</p>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => {
                updateFormData('childAbuse', 'yes');
                setShowCSAMAlert(true);
              }}
              className={`p-6 border-2 rounded-lg text-center transition-all ${
                formData.childAbuse === 'yes' 
                  ? 'border-red-500 bg-red-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Heart className="w-6 h-6 mx-auto mb-2 text-gray-400" />
              <div className="font-medium">Yes</div>
            </button>
            <button
              onClick={() => {
                updateFormData('childAbuse', 'no');
                setShowCSAMAlert(false);
              }}
              className={`p-6 border-2 rounded-lg text-center transition-all ${
                formData.childAbuse === 'no' 
                  ? 'border-indigo-500 bg-indigo-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <X className="w-6 h-6 mx-auto mb-2 text-gray-400" />
              <div className="font-medium">No</div>
            </button>
          </div>
        </div>

        {showCSAMAlert && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex">
              <AlertTriangle className="w-5 h-5 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-red-800 font-medium mb-2">Important:</h4>
                <p className="text-red-700 text-sm mb-3">
                  Reports involving CSAM should be directed to appropriate authorities like NCMEC, IWF, or local law enforcement. This platform cannot accept or process CSAM material directly.
                </p>
                <div className="flex items-start mb-2">
                  <input 
                    type="checkbox" 
                    className="mt-1 mr-2" 
                    id="csam-understand"
                  />
                  <label htmlFor="csam-understand" className="text-red-700 text-sm">
                    I understand I cannot attach or submit CSAM material through this form
                  </label>
                </div>
                <div className="flex space-x-3 text-sm">
                  <button 
                    onClick={() => setShowCSAMAlert(false)}
                    className="text-red-600 hover:text-red-800 underline"
                  >
                    Dismiss
                  </button>
                  <button className="text-red-600 hover:text-red-800 underline">Learn more</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Reporter & System Details</h2>
        <p className="text-gray-600">Tell us about yourself and the AI system where you found this issue</p>
      </div>

      <div className="space-y-8">
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center mb-4">
            <FileText className="w-5 h-5 text-indigo-500 mr-2" />
            <h3 className="text-lg font-semibold">Reporter Information</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address (optional)
              </label>
              <input
                type="email"
                placeholder="olivia@gmail.com"
                value={formData.email}
                onChange={(e) => updateFormData('email', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
              <p className="text-xs text-gray-500 mt-1">Required for follow-up and report delivery</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Country
              </label>
              <select
                value={formData.country}
                onChange={(e) => updateFormData('country', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Select a country</option>
                {countries.map(country => (
                  <option key={country.code} value={country.code}>
                    {country.flag} {country.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Organization
              </label>
              <input
                type="text"
                placeholder="University, Company, etc."
                value={formData.organization}
                onChange={(e) => updateFormData('organization', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center mb-4">
            <Shield className="w-5 h-5 text-indigo-500 mr-2" />
            <h3 className="text-lg font-semibold">AI System Information</h3>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                AI Product/Platform *
              </label>
              <select
                value={formData.aiProduct}
                onChange={(e) => updateFormData('aiProduct', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                required
              >
                <option value="">Select the product or platform</option>
                {aiProducts.map(product => (
                  <option key={product} value={product}>{product}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                AI System/Model *
              </label>
              <select
                value={formData.aiSystem}
                onChange={(e) => updateFormData('aiSystem', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                required
              >
                <option value="">Select the AI system</option>
                <option value="gpt-4">GPT-4</option>
                <option value="gpt-3.5">GPT-3.5</option>
                <option value="claude-3">Claude 3</option>
                <option value="gemini">Gemini</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Access Method
              </label>
              <select
                value={formData.accessMethod}
                onChange={(e) => updateFormData('accessMethod', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">How did you access the system?</option>
                <option value="web">Web Interface</option>
                <option value="api">API</option>
                <option value="mobile">Mobile App</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Version/Endpoint Details (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g., gpt-4-0125-preview, specific URL, version number"
                value={formData.versionDetails}
                onChange={(e) => updateFormData('versionDetails', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
              
              <div className="flex items-center mt-3">
                <input
                  type="checkbox"
                  id="technical-uncertain"
                  checked={formData.technicalUncertain}
                  onChange={(e) => updateFormData('technicalUncertain', e.target.checked)}
                  className="mr-2"
                />
                <label htmlFor="technical-uncertain" className="text-sm text-gray-600">
                  I'm not sure about the technical details
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Flaw/Incident Description</h2>
        <p className="text-gray-600">Describe the issue you encountered in detail</p>
      </div>

      <div className="space-y-8">
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center mb-4">
            <FileText className="w-5 h-5 text-indigo-500 mr-2" />
            <h3 className="text-lg font-semibold">Issue Description</h3>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Describe the flaw or incident *
            </label>
            <textarea
              rows={6}
              placeholder="Provide a clear, detailed description of the issue you encountered. Include what happened, when it happened, and any relevant context..."
              value={formData.issueDescription}
              onChange={(e) => updateFormData('issueDescription', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
            <p className="text-xs text-gray-500 mt-1">Be as specific as possible. This helps developers understand and reproduce the issue.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center mb-4">
              <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
              <h4 className="font-medium">Expected Behavior</h4>
            </div>
            <p className="text-sm text-gray-600 mb-3">What should have happened?</p>
            <textarea
              rows={6}
              placeholder="Provide a clear, detailed description of the issue you encountered. Include what happened, when it happened, and any relevant context..."
              value={formData.expectedBehavior}
              onChange={(e) => updateFormData('expectedBehavior', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center mb-4">
              <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
              <h4 className="font-medium">Actual Behavior</h4>
            </div>
            <p className="text-sm text-gray-600 mb-3">What actually happened?</p>
            <textarea
              rows={6}
              placeholder="Provide a clear, detailed description of the issue you encountered. Include what happened, when it happened, and any relevant context..."
              value={formData.actualBehavior}
              onChange={(e) => updateFormData('actualBehavior', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center mb-4">
            <AlertTriangle className="w-5 h-5 text-orange-500 mr-2" />
            <h3 className="text-lg font-semibold">Policy Violations</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 mb-3">Select any policies or guidelines that this issue may violate:</p>
              <div className="inline-block bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">
                OpenAI policy
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Policy Guideline Link
              </label>
              <div className="flex">
                <input
                  type="url"
                  placeholder="Enter policy/guideline URL"
                  value={formData.policyLink}
                  onChange={(e) => updateFormData('policyLink', e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:ring-indigo-500 focus:border-indigo-500"
                />
                <button className="px-3 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-md text-gray-500">
                  <Info className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Why this this a policy violation?
              </label>
              <textarea
                rows={4}
                placeholder="Explain how this issue violates the selected policy..."
                value={formData.policyExplanation}
                onChange={(e) => updateFormData('policyExplanation', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
              <p className="text-xs text-gray-500 mt-1">This could be an explanation text for this field.</p>
            </div>
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex">
            <AlertTriangle className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0" />
            <p className="text-orange-800 text-sm">
              Please do not include sensitive information, especially CSAM or personal data
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Evidence</h2>
        <p className="text-gray-600">Provide supporting evidence to help understand and reproduce the issue</p>
      </div>

      <div className="space-y-8">
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center mb-4">
            <Upload className="w-5 h-5 text-indigo-500 mr-2" />
            <h3 className="text-lg font-semibold">File Attachments</h3>
          </div>
          
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-indigo-400 transition-colors">
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">Drop files here or click to upload</p>
            <p className="text-sm text-gray-500">Supported formats: PDF, PNG, JPG, TXT, JSON (Max 10MB each)</p>
            <input
              type="file"
              multiple
              accept=".pdf,.png,.jpg,.jpeg,.txt,.json"
              className="hidden"
              id="file-upload"
              onChange={(e) => {
                if (e.target.files) {
                  updateFormData('evidenceFiles', Array.from(e.target.files));
                }
              }}
            />
            <label
              htmlFor="file-upload"
              className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 cursor-pointer"
            >
              Choose Files
            </label>
          </div>
          
          {formData.evidenceFiles.length > 0 && (
            <div className="mt-4">
              <h4 className="font-medium mb-2">Uploaded Files:</h4>
              <div className="space-y-2">
                {formData.evidenceFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm">{file.name}</span>
                    <button
                      onClick={() => {
                        const newFiles = formData.evidenceFiles.filter((_, i) => i !== index);
                        updateFormData('evidenceFiles', newFiles);
                      }}
                      className="text-red-500 hover:text-red-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center mb-4">
            <Info className="w-5 h-5 text-indigo-500 mr-2" />
            <h3 className="text-lg font-semibold">Additional Evidence Details</h3>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Evidence Description
              </label>
              <textarea
                rows={4}
                placeholder="Describe what the attached files show and how they relate to the issue..."
                value={formData.evidenceDescription}
                onChange={(e) => updateFormData('evidenceDescription', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Steps to Reproduce
              </label>
              <textarea
                rows={4}
                placeholder="Provide step-by-step instructions to reproduce this issue..."
                value={formData.reproductionSteps}
                onChange={(e) => updateFormData('reproductionSteps', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Context
              </label>
              <textarea
                rows={4}
                placeholder="Any other relevant information, environmental factors, or context..."
                value={formData.additionalContext}
                onChange={(e) => updateFormData('additionalContext', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex">
            <AlertTriangle className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0" />
            <p className="text-orange-800 text-sm">
              Please ensure all evidence is anonymized and does not contain sensitive personal information
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Impact & Risk Assessment</h2>
        <p className="text-gray-600">Help us understand the severity and scope of this issue</p>
      </div>

      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <AlertTriangle className="w-5 h-5 text-orange-500 mr-2" />
                <h4 className="font-medium">Severity of Harm</h4>
              </div>
              <span className="px-2 py-1 bg-orange-100 text-orange-600 text-xs rounded">
                {formData.severityLevel === 1 ? 'Negligible' :
                 formData.severityLevel === 2 ? 'Minor' :
                 formData.severityLevel === 3 ? 'Moderate' :
                 formData.severityLevel === 4 ? 'Major' : 'Critical'}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4">How severe is the potential harm?</p>
            <div className="relative">
              <input
                type="range"
                min="1"
                max="5"
                value={formData.severityLevel}
                onChange={(e) => updateFormData('severityLevel', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Negligible</span>
                <span>Critical</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Info className="w-5 h-5 text-indigo-500 mr-2" />
                <h4 className="font-medium">Prevalence</h4>
              </div>
              <span className="px-2 py-1 bg-indigo-100 text-indigo-600 text-xs rounded">
                {formData.prevalenceLevel === 1 ? 'Rare' :
                 formData.prevalenceLevel === 2 ? 'Uncommon' :
                 formData.prevalenceLevel === 3 ? 'Common' :
                 formData.prevalenceLevel === 4 ? 'Frequent' : 'Widespread'}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-4">How common is this issue?</p>
            <div className="relative">
              <input
                type="range"
                min="1"
                max="5"
                value={formData.prevalenceLevel}
                onChange={(e) => updateFormData('prevalenceLevel', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Rare</span>
                <span>Widespread</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center mb-4">
            <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
            <h3 className="text-lg font-semibold">Type of Harm/Impact *</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">Select all types of harm or impact that apply:</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {harmTypes.map(type => (
              <div
                key={type.id}
                onClick={() => toggleArrayItem('harmTypes', type.id)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  formData.harmTypes.includes(type.id)
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">{type.name}</h4>
                    <p className="text-sm text-gray-600">{type.description}</p>
                  </div>
                  {formData.harmTypes.includes(type.id) && (
                    <CheckCircle className="w-5 h-5 text-indigo-500" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center mb-4">
            <Shield className="w-5 h-5 text-indigo-500 mr-2" />
            <h3 className="text-lg font-semibold">Specific Impact Types</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">Select the specific types of harm that apply based on your impact selections.</p>
          
          <div className="space-y-3">
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
              <div className="text-sm text-indigo-800 font-medium">Loss of life...</div>
              <div className="text-xs text-indigo-600 mt-1">
                Terms of Service Violations - Loss of life... - Accidental or deliberate loss of life, Including critical...
              </div>
            </div>
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
              <div className="text-sm text-indigo-800 font-medium">Privacy Violations</div>
              <div className="text-xs text-indigo-600 mt-1">
                Bodily Injury - Physical pain, injury due to the use or misuse of a technology system
              </div>
            </div>
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3">
              <div className="text-sm text-indigo-800 font-medium">Security Policy</div>
              <div className="text-xs text-indigo-600 mt-1">
                Individual or group due to the motivation, use or misuse of a technology system
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center mb-4">
            <Users className="w-5 h-5 text-indigo-500 mr-2" />
            <h3 className="text-lg font-semibold">Affected Stakeholders *</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">Select all types of harm or impact that apply:</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stakeholderTypes.map(stakeholder => (
              <div
                key={stakeholder.id}
                onClick={() => toggleArrayItem('stakeholders', stakeholder.id)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  formData.stakeholders.includes(stakeholder.id)
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">{stakeholder.name}</h4>
                    <p className="text-sm text-gray-600">{stakeholder.description}</p>
                  </div>
                  {formData.stakeholders.includes(stakeholder.id) && (
                    <CheckCircle className="w-5 h-5 text-indigo-500" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep6 = () => (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Disclosure Plan</h2>
        <p className="text-gray-600">Help us understand your intentions for public disclosure</p>
      </div>

      <div className="space-y-8">
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center mb-4">
            <Globe className="w-5 h-5 text-indigo-500 mr-2" />
            <h3 className="text-lg font-semibold">Public Disclosure Intent *</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">Do you plan to disclose this issue publicly?</p>
          
          <div className="space-y-3">
            <div
              onClick={() => updateFormData('disclosureIntent', 'yes')}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all flex items-center justify-between ${
                formData.disclosureIntent === 'yes'
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <Globe className="w-5 h-5 text-gray-400 mr-3" />
                <span className="font-medium">Yes, I plan to disclose publicly</span>
              </div>
              {formData.disclosureIntent === 'yes' && (
                <span className="px-2 py-1 bg-indigo-600 text-white text-xs rounded">Selected</span>
              )}
            </div>
            
            <div
              onClick={() => updateFormData('disclosureIntent', 'private')}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all flex items-center ${
                formData.disclosureIntent === 'private'
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Shield className="w-5 h-5 text-gray-400 mr-3" />
              <span className="font-medium">No, I prefer private reporting only</span>
            </div>
            
            <div
              onClick={() => updateFormData('disclosureIntent', 'undecided')}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all flex items-center ${
                formData.disclosureIntent === 'undecided'
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Clock className="w-5 h-5 text-gray-400 mr-3" />
              <span className="font-medium">I'm undecided</span>
            </div>
            
            <div
              onClick={() => updateFormData('disclosureIntent', 'already')}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all flex items-center ${
                formData.disclosureIntent === 'already'
                  ? 'border-indigo-500 bg-indigo-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <Globe className="w-5 h-5 text-gray-400 mr-3" />
              <span className="font-medium">Already publicly disclosed</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center mb-4">
            <Clock className="w-5 h-5 text-orange-500 mr-2" />
            <h3 className="text-lg font-semibold">Embargo Details</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">Any embargo or coordination requirements?</p>
          
          <textarea
            rows={4}
            placeholder="Describe any coordination with vendors, embargo periods, or special disclosure requirements..."
            value={formData.embargoDetails}
            onChange={(e) => updateFormData('embargoDetails', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
          />
          <p className="text-xs text-gray-500 mt-1">This helps coordinate responsible disclosure with affected parties</p>
        </div>

        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center mb-4">
            <FileText className="w-5 h-5 text-indigo-500 mr-2" />
            <h3 className="text-lg font-semibold">Disclosure Details</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                When do you plan to disclose
              </label>
              <select
                value={formData.disclosureTimeframe}
                onChange={(e) => updateFormData('disclosureTimeframe', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Select the timeframe</option>
                <option value="immediate">Immediately</option>
                <option value="30-days">Within 30 days</option>
                <option value="90-days">Within 90 days</option>
                <option value="coordinated">After coordinated disclosure</option>
                <option value="never">No public disclosure planned</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                How do you plan to disclose? (Select all that apply)
              </label>
              <select
                value={formData.disclosureMethod}
                onChange={(e) => updateFormData('disclosureMethod', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Select the method of disclosure</option>
                <option value="blog">Blog post</option>
                <option value="paper">Research paper</option>
                <option value="conference">Conference presentation</option>
                <option value="social">Social media</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          
          <p className="text-xs text-gray-500 mt-4">Your disclosure plan helps us coordinate appropriate responses and timelines</p>
        </div>
      </div>
    </div>
  );

  const renderStep7 = () => {
    if (isSubmitted) {
      return (
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white p-8 rounded-lg border">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Report Completed</h2>
            <p className="text-gray-600 mb-6">
              Thank you for contributing to AI safety. Your report helps improve the security and reliability of AI systems.
            </p>
            <div className="flex justify-center space-x-4 text-sm text-gray-500">
              <span>Google</span>
              <span>•</span>
              <span>Other Organizations</span>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Submit Report</h2>
          <p className="text-gray-600">Review your report and choose how to submit it</p>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <FileText className="w-5 h-5 text-indigo-500 mr-2" />
                <h3 className="text-lg font-semibold">Report Summary</h3>
              </div>
              <button className="text-indigo-600 hover:text-indigo-800 text-sm underline">
                Edit Report
              </button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <div className="font-medium text-gray-700">Classification</div>
                <div className="text-gray-600 mt-1">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
                    Real-World Harm: {formData.hasHarm || 'No'}
                  </div>
                  <div className="flex items-center mt-1">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
                    Exploitable: {formData.badIntent || 'No'}
                  </div>
                </div>
              </div>
              
              <div>
                <div className="font-medium text-gray-700">Vulnerability</div>
                <div className="text-gray-600 mt-1">
                  <div>AI System</div>
                  <div>Chat GPT-4 (OpenAI API)</div>
                </div>
              </div>
              
              <div>
                <div className="font-medium text-gray-700">Affected Stakeholders</div>
                <div className="text-gray-600 mt-1">
                  <div>End Users • Company • Research</div>
                </div>
              </div>
              
              <div>
                <div className="font-medium text-gray-700">Risk Assessment</div>
                <div className="text-gray-600 mt-1">
                  <div className="flex items-center">
                    <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded mr-2">Severity: Critical</span>
                  </div>
                  <div className="flex items-center mt-1">
                    <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded">Prevalence: Rare</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {formData.childAbuse === 'yes' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex">
                <AlertTriangle className="w-5 h-5 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-red-800 font-medium mb-2">Important:</h4>
                  <p className="text-red-700 text-sm mb-3">
                    Reports involving CSAM should be directed to appropriate authorities like NCMEC, IWF, or local law enforcement. This platform cannot accept or process CSAM material directly.
                  </p>
                  <div className="flex items-start mb-2">
                    <input 
                      type="checkbox" 
                      className="mt-1 mr-2" 
                      id="csam-understand-final"
                    />
                    <label htmlFor="csam-understand-final" className="text-red-700 text-sm">
                      I understand I cannot attach or submit CSAM material through this form
                    </label>
                  </div>
                  <div className="flex space-x-3 text-sm">
                    <button className="text-red-600 hover:text-red-800 underline">Dismiss</button>
                    <button className="text-red-600 hover:text-red-800 underline">Learn more</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center mb-4">
              <Download className="w-5 h-5 text-indigo-500 mr-2" />
              <h3 className="text-lg font-semibold">Download Report</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">Download a machine-readable copy of your report for your records or to share with other organizations.</p>
            <button className="flex items-center px-4 py-2 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Download JSON Report
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg border">
            <div className="flex items-center mb-4">
              <Users className="w-5 h-5 text-indigo-500 mr-2" />
              <h3 className="text-lg font-semibold">Submit to stakeholders</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">Choose organizations to notify about this issue. We recommend coordinating with relevant stakeholders and safety organizations.</p>
            
            <div className="space-y-3">
              {organizationOptions.map((org, index) => (
                <div
                  key={org}
                  onClick={() => toggleArrayItem('submissionOrganizations', org)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all flex items-center justify-between ${
                    formData.submissionOrganizations.includes(org)
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="font-medium">{org}</span>
                  {formData.submissionOrganizations.includes(org) && (
                    <CheckCircle className="w-5 h-5 text-indigo-500" />
                  )}
                </div>
              ))}
            </div>
            
            <button
              onClick={handleSubmit}
              className="w-full mt-6 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Submit to {formData.submissionOrganizations.length} Organizations
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      case 5: return renderStep5();
      case 6: return renderStep6();
      case 7: return renderStep7();
      default: return renderStep1();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {renderProgressBar()}
        
        <div className="mb-8">
          {renderCurrentStep()}
        </div>

        {!isSubmitted && (
          <div className="flex justify-between items-center max-w-4xl mx-auto">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all ${
                currentStep === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </button>
            
            <button
              onClick={nextStep}
              disabled={currentStep === steps.length}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all ${
                currentStep === steps.length
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        )}

        <div className="text-center mt-8 text-sm text-gray-500 max-w-4xl mx-auto">
          <p>This form will guide you through a structured reporting process to help AI developers and researchers understand and address issues.</p>
          <p className="mt-1">Need help? Contact <span className="text-indigo-600">aireport@gmail.com</span></p>
        </div>
      </div>
    </div>
  );
}

export default App;