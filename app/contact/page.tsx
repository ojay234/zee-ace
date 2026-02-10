"use client";
import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <div className="pt-20 min-h-screen bg-white font-sans">
      {/* Header Section */}
      <section className="bg-slate-50 py-20 border-b">
        <div className="max-w-7xl mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-brand-indigo mb-6 font-serif">
            Connect With Us
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg font-light">
            Our team of experts is ready to discuss your real estate journey.
            Reach out today.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Contact Info Sidebar */}
            <div className="lg:col-span-1 space-y-12">
              <div>
                <h3 className="text-brand-amber font-bold uppercase tracking-[0.2em] text-sm mb-6">
                  Office Address
                </h3>
                <div className="flex items-start group">
                  <div className="bg-indigo-50 p-3 rounded-xl text-brand-indigo mr-5 transition-colors group-hover:bg-brand-amber group-hover:text-white">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-indigo mb-1">
                      Abuja Headquarters
                    </h4>
                    <p className="text-slate-500 text-sm leading-relaxed font-light">
                      Plot 1234, Garki II District,
                      <br />
                      Central Business Area, Abuja, Nigeria.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-brand-amber font-bold uppercase tracking-[0.2em] text-sm mb-6">
                  Contact Details
                </h3>
                <div className="space-y-8">
                  <div className="flex items-center group">
                    <div className="bg-indigo-50 p-3 rounded-xl text-brand-indigo mr-5 transition-colors group-hover:bg-brand-amber group-hover:text-white">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-indigo mb-1">
                        Phone Number
                      </h4>
                      <p className="text-slate-500 text-sm font-light">
                        +234 801 234 5678
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center group">
                    <div className="bg-indigo-50 p-3 rounded-xl text-brand-indigo mr-5 transition-colors group-hover:bg-brand-amber group-hover:text-white">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-indigo mb-1">
                        Email Support
                      </h4>
                      <p className="text-slate-500 text-sm font-light">
                        info@zeeaceglobal.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="p-8 bg-brand-indigo rounded-3xl text-white shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 transition-transform group-hover:scale-110">
                  <Clock className="w-16 h-16" />
                </div>
                <h4 className="text-xl font-bold mb-6 font-serif italic">
                  Business Hours
                </h4>
                <div className="space-y-3 text-sm font-light">
                  <div className="flex justify-between items-center">
                    <span>Mon - Fri:</span>
                    <span className="text-brand-amber font-medium">
                      8:00 AM - 5:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Saturday:</span>
                    <span className="text-brand-amber font-medium">
                      10:00 AM - 2:00 PM
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-white/10">
                    <span>Sunday:</span>
                    <span className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                      Closed
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="lg:col-span-2">
              <div className="bg-slate-50 p-6 md:p-10 rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="text-2xl font-bold text-brand-indigo mb-8 font-serif">
                  Send Us a Message
                </h3>

                {submitted ? (
                  <div className="bg-white border border-green-100 p-12 rounded-2xl text-center animate-fade-in shadow-inner">
                    <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-slate-900 mb-2">
                      Message Sent Successfully!
                    </h4>
                    <p className="text-slate-500 font-light max-w-sm mx-auto">
                      Thank you for reaching out. One of our property
                      consultants will contact you within 24 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-8 bg-brand-indigo text-white px-10 py-3 rounded-full font-bold text-xs tracking-widest hover:bg-brand-amber transition-all shadow-lg"
                    >
                      SEND ANOTHER
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full px-5 py-4 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-amber transition-all placeholder:text-slate-300"
                          placeholder="Your Name"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full px-5 py-4 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-amber transition-all placeholder:text-slate-300"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full px-5 py-4 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-amber transition-all placeholder:text-slate-300"
                          placeholder="+234..."
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                          Subject
                        </label>
                        <select
                          value={formData.subject}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              subject: e.target.value,
                            })
                          }
                          className="w-full px-5 py-4 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-amber transition-all appearance-none cursor-pointer"
                        >
                          <option value="">Select a Subject</option>
                          <option value="Property Inquiry">
                            Property Inquiry
                          </option>
                          <option value="Investment Advisory">
                            Investment Advisory
                          </option>
                          <option value="Land Documentation">
                            Land Documentation
                          </option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                        Message
                      </label>
                      <textarea
                        rows={6}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full px-5 py-4 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-amber transition-all resize-none placeholder:text-slate-300"
                        placeholder="Tell us how we can help..."
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brand-indigo text-white py-5 rounded-xl font-bold text-sm tracking-widest hover:bg-brand-amber transition-all shadow-xl flex items-center justify-center disabled:bg-slate-300 disabled:cursor-not-allowed group"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="animate-spin mr-3 h-5 w-5" />
                          PROCESSING...
                        </>
                      ) : (
                        "SEND MESSAGE"
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] relative overflow-hidden group w-full">
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <div className="text-center px-4 bg-white/90 backdrop-blur-md p-10 rounded-[2.5rem] shadow-2xl border border-white/50 animate-fade-in">
            <div className="bg-brand-amber w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-brand-amber/30">
              <MapPin className="text-white w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-brand-indigo font-serif mb-2">
              Located in the heart of Abuja
            </h3>
            <p className="text-slate-600 font-light max-w-sm">
              Visit our flagship office for a physical tour of our project
              portfolio.
            </p>
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200"
          alt="Abuja Map Location"
          className="object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-1000"
        />
      </section>
    </div>
  );
};

export default ContactPage;
