import React, { useState } from "react";
import { gsap } from "gsap";

interface ContactLeadFormProps {
  contactRef: React.RefObject<HTMLElement | null>;
}

export function ContactLeadForm({ contactRef }: ContactLeadFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    service: "Tour Packages",
    message: ""
  });
  const [formErrors, setFormErrors] = useState<{ name?: string; whatsapp?: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { name?: string; whatsapp?: string } = {};

    if (!formData.name.trim()) {
      errors.name = "Full Name is required";
    } else if (formData.name.trim().length < 3) {
      errors.name = "Full Name must be at least 3 characters";
    }

    if (!formData.whatsapp.trim()) {
      errors.whatsapp = "WhatsApp Number is required";
    } else if (!/^[0-9+]{8,15}$/.test(formData.whatsapp.trim().replace(/\s/g, ""))) {
      errors.whatsapp = "Invalid WhatsApp number format (example: 081234567890)";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      const formEl = document.getElementById("contact-form-card");
      if (formEl) {
        gsap.to(formEl, {
          x: -10,
          duration: 0.1,
          repeat: 3,
          yoyo: true,
          ease: "power1.inOut",
          onComplete: () => gsap.set(formEl, { x: 0 })
        });
      }
      return;
    }

    setIsSubmitted(true);
  };

  const getWhatsAppURL = (isCustomInquiry: boolean = false) => {
    const phone = "+6281234567890";
    const baseText = "Hello Baturraden Paradise, ";

    if (isCustomInquiry) {
      const text = `${baseText}I would like to inquire about custom tour package services to Baturraden.`;
      return `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(text)}`;
    }

    const { name, whatsapp, service, message } = formData;
    const detailPesan = message.trim() ? `\n*Special Request:* ${message}` : "";
    const text = `${baseText}I am interested in booking the following service:\n\n*Name:* ${name}\n*WhatsApp:* ${whatsapp}\n*Selected Service:* ${service}${detailPesan}\n\nPlease provide information regarding schedule availability and official offer. Thank you!`;
    return `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section ref={contactRef} id="lead-sec" className="py-24 bg-forest-deep relative overflow-hidden">
      {/* Background SVG Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <svg className="w-full h-full fill-mist-white" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <path d="M150,50 Q200,0 250,50 L350,150 Q400,200 350,250 L250,350 Q200,400 150,350 L50,250 Q0,200 50,150 Z" />
        </svg>
      </div>

      <div className="px-4 md:px-margin-desktop max-w-max-width mx-auto relative z-10 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="text-mist-white text-left">
            <h2 className="font-display-lg text-3xl sm:text-4xl lg:text-5xl mb-6 font-bold leading-tight">
              Realize Your Dream Adventure
            </h2>
            <p className="font-body-lg text-mist-white/80 mb-8 max-w-lg text-sm sm:text-base leading-relaxed text-left">
              Discuss your tour, gathering, or adventure needs with our expert team. We will design the best itinerary customized for you.
            </p>

            <div className="space-y-6 text-left">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-moss-accent/20 flex items-center justify-center text-moss-accent shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[24px]">verified_user</span>
                </div>
                <div>
                  <h4 className="font-bold text-base">Professional &amp; Trusted</h4>
                  <p className="text-sm text-mist-white/70 mt-0.5">Experienced in serving thousands of tourists with 5-star reviews.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-river-blue/20 flex items-center justify-center text-river-blue shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[24px]">explore</span>
                </div>
                <div>
                  <h4 className="font-bold text-base">Local Experts (Native Banyumasan)</h4>
                  <p className="text-sm text-mist-white/70 mt-0.5">Knowledgeable of all hidden spots, customs, and local history.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[24px]">support_agent</span>
                </div>
                <div>
                  <h4 className="font-bold text-base">Premium 24/7 Service</h4>
                  <p className="text-sm text-mist-white/70 mt-0.5">Quick responsive assistance via WhatsApp for easy coordination.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="glass-card p-6 md:p-10 rounded-3xl shadow-2xl relative text-left" id="contact-form-card">
            {!isSubmitted ? (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  <div className="relative group text-left">
                    <label className="block text-sm font-semibold text-forest-deep mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full bg-white/50 border ${
                        formErrors.name ? "border-error ring-1 ring-error" : "border-mountain-gray/20"
                      } rounded-xl px-4 py-3 pb-3 focus:bg-white focus:border-river-blue focus:ring-2 focus:ring-river-blue/20 transition-[border-color,box-shadow,background-color] duration-200 outline-none text-forest-deep font-medium`}
                      placeholder="Enter your name"
                    />
                    {formErrors.name && (
                      <p className="text-error text-xs mt-1.5 flex items-center gap-1 font-semibold text-left">
                        <span className="material-symbols-outlined text-[14px]">warning</span>
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="relative group text-left">
                    <label className="block text-sm font-semibold text-forest-deep mb-2">WhatsApp Number</label>
                    <input
                      type="tel"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      className={`w-full bg-white/50 border ${
                        formErrors.whatsapp ? "border-error ring-1 ring-error" : "border-mountain-gray/20"
                      } rounded-xl px-4 py-3 pb-3 focus:bg-white focus:border-river-blue focus:ring-2 focus:ring-river-blue/20 transition-[border-color,box-shadow,background-color] duration-200 outline-none text-forest-deep font-medium`}
                      placeholder="example: 081234567890"
                    />
                    {formErrors.whatsapp && (
                      <p className="text-error text-xs mt-1.5 flex items-center gap-1 font-semibold text-left">
                        <span className="material-symbols-outlined text-[14px]">warning</span>
                        {formErrors.whatsapp}
                      </p>
                    )}
                  </div>
                </div>

                <div className="text-left">
                  <label className="block text-sm font-semibold text-forest-deep mb-2 text-left">Select Service</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full bg-white/50 border border-mountain-gray/20 focus:bg-white rounded-xl px-4 py-3.5 focus:border-river-blue focus:ring-2 focus:ring-river-blue/20 transition-[border-color,box-shadow,background-color] duration-200 outline-none text-forest-deep font-medium text-left"
                  >
                    <option value="Tour Packages">Tour Packages (Curug Jenggala, etc.)</option>
                    <option value="Jeep Adventure">Jeep Adventure 4x4 Offroad</option>
                    <option value="Corporate Gathering">Corporate Gathering / Outbound</option>
                    <option value="Fun Game / Outbound">Fun Game &amp; Team Building</option>
                    <option value="Sewa Penginapan / Villa">Lodging &amp; Villa Rental</option>
                    <option value="Dokumentasi Profesional">Professional Photo &amp; Drone Doc</option>
                    <option value="Paket Wisata Custom">Custom Tour Package (Others)</option>
                  </select>
                </div>

                <div className="text-left">
                  <label className="block text-sm font-semibold text-forest-deep mb-2 text-left">Special Messages or Requests</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full bg-white/50 border border-mountain-gray/20 focus:bg-white rounded-xl px-4 py-3 focus:border-river-blue focus:ring-2 focus:ring-river-blue/20 transition-[border-color,box-shadow,background-color] duration-200 outline-none text-forest-deep font-medium text-left"
                    placeholder="Tell us what kind of adventure you want (e.g. number of people, destination preferences, planned dates)..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-river-blue text-white font-bold py-4 rounded-xl hover:bg-forest-deep transition-[background-color,transform,box-shadow] duration-200 shadow-lg hover:shadow-river-blue/20 active:scale-98 flex items-center justify-center gap-2 cursor-pointer outline-none"
                >
                  <span className="material-symbols-outlined text-[20px]">send</span>
                  Send Tour Request
                </button>
              </form>
            ) : (
              <div className="py-12 px-2 text-center flex flex-col items-center justify-center animate-fade-in">
                <div className="w-20 h-20 rounded-full bg-moss-accent/20 text-moss-accent flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-5xl">task_alt</span>
                </div>
                <h3 className="text-2xl font-bold text-forest-deep mb-3">Request Sent!</h3>
                <p className="text-mountain-gray text-sm sm:text-base max-w-sm mb-8 leading-relaxed">
                  Hello <strong className="text-forest-deep">{formData.name}</strong>, your holiday plan form has been successfully saved. Let's continue brief coordination via WhatsApp.
                </p>

                <div className="flex flex-col gap-3 w-full max-w-xs">
                  <a
                    href={getWhatsAppURL(false)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-moss-accent text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 hover:bg-forest-deep transition-[background-color,transform,box-shadow] duration-200 shadow-lg active:scale-95 cursor-pointer"
                  >
                    <span className="material-symbols-outlined">chat</span>
                    Contact CS on WhatsApp
                  </a>

                  <button
                    onClick={() => {
                      setFormData({ name: "", whatsapp: "", service: "Tour Packages", message: "" });
                      setIsSubmitted(false);
                    }}
                    className="text-mountain-gray hover:text-river-blue font-semibold text-xs mt-3 bg-gray-50 hover:bg-gray-100 py-2.5 rounded-lg border border-gray-200 cursor-pointer"
                  >
                    Send New Form
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
