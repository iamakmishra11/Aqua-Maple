// Enhanced ContactForm with futuristic design, animations, and no address details
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formTouched, setFormTouched] = useState<Record<string, boolean>>({});
  const { toast } = useToast();

  const validateForm = () => {
    let errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }
    if (!formData.subject) errors.subject = 'Please select a subject';
    if (!formData.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formTouched[name]) validateField(name, value);
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setFormTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, formData[name]);
  };

  const validateField = (name, value) => {
    let error = '';
    if (!value.trim() && ['name', 'email', 'message'].includes(name)) {
      error = `${name.charAt(0).toUpperCase() + name.slice(1)} is required`;
    } else if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      error = 'Email is invalid';
    }
    setFormErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    setFormErrors(errors);
    if (Object.keys(errors).length === 0) {
      setIsSubmitting(true);
      setTimeout(() => {
        toast({
          title: 'Message Sent Successfully!',
          description: 'Thank you for contacting us.',
        });
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        setFormTouched({});
        setIsSubmitting(false);
      }, 1500);
    } else {
      const touched = {};
      Object.keys(formData).forEach(key => (touched[key] = true));
      setFormTouched(touched);
    }
  };

  const subjectOptions = [
    'General Inquiry',
    'Membership Information',
    'Swimming Lessons',
    'Event Booking',
    'Feedback',
    'Other',
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,255,255,0.1),transparent_60%)]"></div>

      <div className="max-w-4xl mx-auto z-10 relative">
        <h2 className="text-4xl font-bold text-center mb-10 animate-fadeInUp">Contact Us</h2>

        <form onSubmit={handleSubmit} className="bg-white/10 p-10 rounded-3xl shadow-xl backdrop-blur-xl space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full p-3 rounded-xl bg-white/10 text-white placeholder-gray-300 border ${formErrors.name && formTouched.name ? 'border-red-500' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-cyan-400`}
                placeholder="John Doe"
              />
              {formErrors.name && formTouched.name && <p className="text-red-400 text-sm mt-1">{formErrors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block mb-2">Email Address *</label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full p-3 rounded-xl bg-white/10 text-white placeholder-gray-300 border ${formErrors.email && formTouched.email ? 'border-red-500' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-cyan-400`}
                placeholder="you@example.com"
              />
              {formErrors.email && formTouched.email && <p className="text-red-400 text-sm mt-1">{formErrors.email}</p>}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="phone" className="block mb-2">Phone Number</label>
              <input
                type="tel"
                name="phone"
                id="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 rounded-xl bg-white/10 text-white placeholder-gray-300 border border-transparent focus:outline-none focus:ring-2 focus:ring-cyan-400"
                placeholder="123-456-7890"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block mb-2">Subject *</label>
              <select
                name="subject"
                id="subject"
                value={formData.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full p-3 rounded-xl bg-white/10 text-white border ${formErrors.subject && formTouched.subject ? 'border-red-500' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-cyan-400`}
              >
                <option value="">Select a subject</option>
                {subjectOptions.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              {formErrors.subject && formTouched.subject && <p className="text-red-400 text-sm mt-1">{formErrors.subject}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block mb-2">Message *</label>
            <textarea
              name="message"
              id="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full p-3 rounded-xl bg-white/10 text-white placeholder-gray-300 border ${formErrors.message && formTouched.message ? 'border-red-500' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-cyan-400`}
              placeholder="Write your message here..."
            ></textarea>
            {formErrors.message && formTouched.message && <p className="text-red-400 text-sm mt-1">{formErrors.message}</p>}
          </div>

          <div className="text-center mt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-10 py-3 rounded-full bg-cyan-500 hover:bg-cyan-600 transition-all font-semibold text-white shadow-md hover:scale-105 active:scale-95 ${isSubmitting ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
