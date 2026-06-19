import React, { useState } from "react";
import { PackageItem } from "../data";

interface PackagePageProps {
  pkg: PackageItem;
  onBack: () => void;
}

export function PackagePage({ pkg, onBack }: PackagePageProps) {
  const getPackageWhatsAppURL = (p: PackageItem) => {
    const phone = "6281234567890";
    const text = `Hello Baturraden Paradise, I am very interested in booking the Tour Package:\n\n*Package:* ${p.title}\n*Category:* ${p.category}\n*Price:* ${p.price} ${p.priceUnit}\n\nIs it still available for this month? Please help check availability. Thank you!`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  // Custom client form state for booking inquiry
  const [bookingName, setBookingName] = useState<string>("");
  const [bookingDate, setBookingDate] = useState<string>("");
  const [participantsCount, setParticipantsCount] = useState<number>(5);
  const [specialRequest, setSpecialRequest] = useState<string>("");

  const handleCustomBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = "6281234567890";
    const text = `Hello Baturraden Paradise, I would like to book/inquire about the Tour Package:\n\n*Package:* ${pkg.title}\n*Category:* ${pkg.category}\n*Price:* ${pkg.price} ${pkg.priceUnit}\n\n*Inquirer Details:*\n- Contact Name: ${bookingName || "-"}\n- Estimated Date: ${bookingDate || "Not decided yet"}\n- Number of Participants: ${participantsCount} People\n- Additional Notes: ${specialRequest || "-"}\n\nPlease provide feedback on slot availability and official pricing. Thank you!`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="w-full bg-surface min-h-[80vh]">
      <main className="pt-32 pb-20 px-4 md:px-margin-desktop max-w-max-width mx-auto">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-river-blue hover:text-forest-deep font-bold transition-colors text-sm bg-white shadow-sm border border-outline-variant/10 px-4 py-2.5 rounded-full cursor-pointer focus:outline-none"
        >
          <span className="material-symbols-outlined text-[16px] font-bold">arrow_back</span>
          Back to Home
        </button>

        {/* Hero Section */}
        <section className="mb-12 text-left relative rounded-3xl overflow-hidden h-[400px] md:h-[480px]">
          <img
            alt={pkg.title}
            className="w-full h-full object-cover"
            src={pkg.image}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10"></div>
          
          <div className="absolute bottom-8 left-6 md:left-12 max-w-2xl text-left">
            <span className={`${pkg.badgeColor} text-mist-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest block w-fit mb-4`}>
              {pkg.category}
            </span>
            <h1 className="font-display-lg text-3xl md:text-5xl text-white font-bold mb-4 leading-tight">
              {pkg.title}
            </h1>
            <p className="text-gray-200 text-sm md:text-base leading-relaxed font-normal">
              The best adventure specifically designed for your comfort and extraordinary experience in Baturraden.
            </p>
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 text-left">
          
          {/* Detailed Specifications Left Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Overview Card */}
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-outline-variant/15 shadow-sm">
              <h3 className="font-headline-md text-xl text-forest-deep font-bold border-b border-gray-100 pb-3 flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-river-blue text-2xl">description</span>
                Package Description
              </h3>
              <p className="text-mountain-gray text-sm sm:text-base leading-relaxed">
                {pkg.longDescription}
              </p>
            </div>

            {/* Inclusions and Outlines */}
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-outline-variant/15 shadow-sm">
              <h3 className="font-headline-md text-xl text-forest-deep font-bold border-b border-gray-100 pb-3 flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-moss-accent text-2xl">verified</span>
                Included Facilities &amp; Services
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.includes.map((incl, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 p-3.5 bg-gray-50 rounded-xl border border-gray-100/30">
                    <span className="material-symbols-outlined text-moss-accent text-lg mt-0.5 font-bold">check_circle</span>
                    <span className="text-xs sm:text-sm text-mountain-gray font-medium">{incl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Itinerary Timeline */}
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-outline-variant/15 shadow-sm">
              <h3 className="font-headline-md text-xl text-forest-deep font-bold border-b border-gray-100 pb-3 flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-river-blue text-2xl">calendar_month</span>
                Itinerary Rundown
              </h3>
              
              <div className="relative border-l-2 border-river-blue/20 ml-3.5 pl-6 space-y-6">
                {pkg.itinerary.map((it, idx) => {
                  const [time, ...descParts] = it.split(" - ");
                  const desc = descParts.join(" - ");
                  return (
                    <div key={idx} className="relative">
                      {/* Timeline Dot */}
                      <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-white bg-river-blue shadow"></span>
                      
                      <div className="text-xs font-bold text-river-blue uppercase tracking-wider mb-1">
                        {time}
                      </div>
                      <p className="text-sm text-forest-deep font-semibold leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Unique features tags */}
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-outline-variant/15 shadow-sm">
              <h3 className="font-headline-md text-sm uppercase font-bold text-mountain-gray tracking-wider mb-4">
                Package Advantages &amp; Uniqueness
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {pkg.features.map((feat, idx) => (
                  <span key={idx} className="bg-river-blue/5 text-river-blue border border-river-blue/10 px-4 py-2 rounded-xl text-xs font-semibold">
                    #{feat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Checkout/Order Form Panel Right Column */}
          <div className="lg:col-span-5">
            <div className="space-y-6 sticky top-28">
              
              {/* Pricing Callout */}
              <div className="bg-white p-6 md:p-8 rounded-2xl border border-outline-variant/15 shadow-sm space-y-4">
                <span className="text-[10px] uppercase font-bold text-mountain-gray tracking-wider">Price</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-river-blue">{pkg.price}</span>
                  {pkg.priceUnit && <span className="text-xs text-mountain-gray font-medium">{pkg.priceUnit}</span>}
                </div>
                <div className="text-[11px] text-mountain-gray leading-relaxed font-medium">
                  *No booking fee. Get special discounts for groups of more than 20 people. Contact us for custom agenda adjustments.
                </div>
              </div>

              {/* Order/Inquiry form */}
              <div className="bg-white p-6 md:p-8 rounded-2xl border border-outline-variant/15 shadow-md space-y-5">
                <h3 className="text-lg font-bold text-forest-deep border-b border-gray-100 pb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-river-blue">edit_document</span>
                  Booking Form
                </h3>

                <form onSubmit={handleCustomBookingSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-mountain-gray uppercase tracking-wider mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Example: Jane Doe"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm placeholder-gray-400 outline-none focus:border-river-blue focus:ring-1 focus:ring-river-blue"
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-mountain-gray uppercase tracking-wider mb-1.5">Planned Travel Date</label>
                    <input
                      type="date"
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-river-blue focus:ring-1 focus:ring-river-blue cursor-pointer"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-[10px] font-bold text-mountain-gray uppercase tracking-wider">Number of Group Members</label>
                      <span className="bg-river-blue/10 text-river-blue text-xs font-bold px-2 py-0.5 rounded-full">{participantsCount} Pax</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="100"
                      step="1"
                      className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-river-blue"
                      value={participantsCount}
                      onChange={(e) => setParticipantsCount(parseInt(e.target.value))}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-mountain-gray uppercase tracking-wider mb-1.5">Special Requests (Optional)</label>
                    <textarea
                      rows={3}
                      placeholder="Example: Request airport/station pickup in Purwokerto, vegetarian-friendly meals, etc."
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm placeholder-gray-400 outline-none focus:border-river-blue focus:ring-1 focus:ring-river-blue"
                      value={specialRequest}
                      onChange={(e) => setSpecialRequest(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-forest-deep hover:bg-moss-accent text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-[background-color,transform,box-shadow] duration-200 shadow cursor-pointer text-sm"
                  >
                    <span className="material-symbols-outlined text-[18px]">chat</span>
                    Submit Booking via WhatsApp
                  </button>
                </form>

                <div className="text-center pt-2 border-t border-gray-100">
                  <a
                    href={getPackageWhatsAppURL(pkg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-river-blue hover:text-forest-deep font-bold inline-flex items-center gap-1"
                  >
                    Ask CS Directly via WhatsApp
                    <span className="material-symbols-outlined text-sm font-bold">arrow_outward</span>
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
