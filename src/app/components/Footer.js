// // "use client";

// // import Link from "next/link";

// // export default function Footer() {
// //   const practiceAreas = [
// //     "Corporate & Commercial Law",
// //     "Civil Litigation",
// //     "Criminal Defense & Prosecution",
// //     "Family & Divorce Law",
// //     "Property & Real Estate Law",
// //     "Legal Advisory & Regulatory Compliance",
// //     "NRI Legal Services",
// //     "Cheque Bounce & Negotiable Instruments Cases",
// //     "High Court & Supreme Court Practice",
// //     "Consumer Protection Law",
// //     "Mediation, Counselling & ADR",
// //     "International Private Law",
// //   ];

// //   const quickLinks = [
// //     { name: "Home", href: "/" },
// //     { name: "About Us", href: "/#about" },
// //     { name: "Our Team", href: "/#team" },
// //     { name: "Insights", href: "/#blog" },
// //     { name: "Contact", href: "/#consultation" },
// //   ];

// //   return (
// //     <footer className="bg-gradient-to-tr from-[#111111] to-[#1A1A1A] text-white">
// //       <div className="max-w-7xl mx-auto py-16 px-6 grid md:grid-cols-4 gap-8">

// //         {/* Firm Overview */}
// //         <div>
// //           <h3 className="text-xl font-semibold mb-4 text-[#C9A24D]">S Jain Attorneys</h3>
// //           <p className="text-gray-300 text-sm">
// //             Trusted legal counsel providing corporate, civil, and advisory services across India. Ethical, client-first approach with years of experience.
// //           </p>
// //         </div>

// //         {/* Practice Areas */}
// //         <div>
// //           <h3 className="text-xl font-semibold mb-4 text-[#C9A24D]">Practice Areas</h3>
// //           <ul className="space-y-2 text-gray-300 text-sm">
// //             {practiceAreas.slice(0, 6).map((area, i) => (
// //               <li key={i}>
// //                 <Link href="#" className="hover:text-[#C9A24D] transition-colors duration-300">{area}</Link>
// //               </li>
// //             ))}
// //           </ul>
// //         </div>

// //         {/* Quick Links */}
// //         <div>
// //           <h3 className="text-xl font-semibold mb-4 text-[#C9A24D]">Quick Links</h3>
// //           <ul className="space-y-2 text-gray-300 text-sm">
// //             {quickLinks.map((link, i) => (
// //               <li key={i}>
// //                 <Link href={link.href} className="hover:text-[#C9A24D] transition-colors duration-300">{link.name}</Link>
// //               </li>
// //             ))}
// //           </ul>
// //         </div>

// //         {/* Contact Info */}
// //         <div>
// //           <h3 className="text-xl font-semibold mb-4 text-[#C9A24D]">Contact Info</h3>
// //           <p className="text-gray-300 text-sm mb-2">123 Legal Lane, Mumbai, Maharashtra, India</p>
// //           <p className="text-gray-300 text-sm mb-2">Phone: +91 98765 43210</p>
// //           <p className="text-gray-300 text-sm mb-2">Email: info@sjainlaw.in</p>
// //         </div>
// //       </div>

// //       {/* Bottom Bar */}
// //       <div className="bg-[#111111] text-gray-400 text-sm py-4 px-6 flex flex-col md:flex-row justify-between items-center">
// //         <p>© S Jain Attorneys – All Rights Reserved</p>
// //         <div className="space-x-4 mt-2 md:mt-0">
// //           <Link href="#" className="hover:text-[#C9A24D] transition-colors duration-300">Privacy Policy</Link>
// //           <Link href="#" className="hover:text-[#C9A24D] transition-colors duration-300">Terms of Use</Link>
// //         </div>
// //       </div>
// //     </footer>
// //   );
// // }


// // "use client";

// // import Link from "next/link";
// // import laws5 from "../../../public/laws5.jpg"
// // import Image from "next/image";


// // export default function Footer() {
// //   const practiceAreas = [
// //     "Corporate & Commercial Law",
// //     "Civil Litigation",
// //     "Criminal Defense & Prosecution",
// //     "Family & Divorce Law",
// //     "Property & Real Estate Law",
// //     "Legal Advisory & Regulatory Compliance",
// //     "NRI Legal Services",
// //     "Cheque Bounce & Negotiable Instruments Cases",
// //     "High Court & Supreme Court Practice",
// //     "Consumer Protection Law",
// //     "Mediation, Counselling & ADR",
// //     "International Private Law",
// //   ];

// //   const quickLinks = [
// //     { name: "Home", href: "/" },
// //     { name: "About Us", href: "/#about" },
// //     { name: "Our Team", href: "/#team" },
// //     { name: "Insights", href: "/#blog" },
// //     { name: "Contact", href: "/#consultation" },
// //   ];

// //   return (
// //     <footer className="relative text-white">

// //       {/* Background Image */}
// //       {/* <div
// //         className="
// //           absolute inset-0
// //           bg-[url('/laws5.jpg')]
// //           bg-cover
// //           bg-center
// //           bg-no-repeat
// //         "
// //       /> */}

// //       <div className="absolute inset-0 -z-10">
// //         <Image
// //           src={laws5}
// //           alt="Law Firm Background"
// //           fill
// //           priority
// //           className="object-cover"
// //         />
// //       </div>

// //       {/* Dark Overlay */}
// //       <div className="absolute inset-0 " />

// //       {/* Content Wrapper */}
// //       <div className="relative z-10">

// //         <div className="max-w-7xl mx-auto py-16 px-6 grid md:grid-cols-4 gap-8">

// //           {/* Firm Overview */}
// //           <div>
// //             <h3 className="text-xl font-semibold mb-4 text-[#C9A24D]">
// //               S Jain Attorneys
// //             </h3>
// //             <p className="text-gray-200 text-sm">
// //               Trusted legal counsel providing corporate, civil, and advisory
// //               services across India. Ethical, client-first approach with years
// //               of experience.
// //             </p>
// //           </div>

// //           {/* Practice Areas */}
// //           <div>
// //             <h3 className="text-xl font-semibold mb-4 text-[#C9A24D]">
// //               Practice Areas
// //             </h3>
// //             <ul className="space-y-2 text-gray-200 text-sm">
// //               {practiceAreas.slice(0, 6).map((area, i) => (
// //                 <li key={i}>
// //                   <Link
// //                     href="#"
// //                     className="hover:text-[#C9A24D] transition-colors duration-300"
// //                   >
// //                     {area}
// //                   </Link>
// //                 </li>
// //               ))}
// //             </ul>
// //           </div>

// //           {/* Quick Links */}
// //           <div>
// //             <h3 className="text-xl font-semibold mb-4 text-[#C9A24D]">
// //               Quick Links
// //             </h3>
// //             <ul className="space-y-2 text-gray-200 text-sm">
// //               {quickLinks.map((link, i) => (
// //                 <li key={i}>
// //                   <Link
// //                     href={link.href}
// //                     className="hover:text-[#C9A24D] transition-colors duration-300"
// //                   >
// //                     {link.name}
// //                   </Link>
// //                 </li>
// //               ))}
// //             </ul>
// //           </div>

// //           {/* Contact Info */}
// //           <div>
// //             <h3 className="text-xl font-semibold mb-4 text-[#C9A24D]">
// //               Contact Info
// //             </h3>
// //             <p className="text-gray-300 text-sm mb-2">
// //               123 Legal Lane, Mumbai, Maharashtra, India
// //             </p>
// //             <p className="text-gray-200 text-sm mb-2">
// //               Phone: +91 98765 43210
// //             </p>
// //             <p className="text-gray-300 text-sm mb-2">
// //               Email: info@sjainlaw.in
// //             </p>
// //           </div>

// //         </div>

// //         {/* Bottom Bar */}
// //         <div className="border-t border-gray-700 text-gray-900 text-sm py-4 px-6 flex flex-col md:flex-row justify-between items-center">
// //           <p>© S Jain Attorneys – All Rights Reserved</p>
// //           <div className="space-x-4 mt-2 md:mt-0">
// //             <Link
// //               href="#"
// //               className="hover:text-[#C9A24D] transition-colors duration-300"
// //             >
// //               Privacy Policy
// //             </Link>
// //             <Link
// //               href="#"
// //               className="hover:text-[#C9A24D] transition-colors duration-300"
// //             >
// //               Terms of Use
// //             </Link>
// //           </div>
// //         </div>

// //       </div>
// //     </footer>
// //   );
// // }


// // "use client";

// // import Link from "next/link";

// // export default function Footer() {

// //   const practiceAreas = [
// //     "Corporate & Commercial Law",
// //     "Civil Litigation",
// //     "Criminal Defense & Prosecution",
// //     "Family & Divorce Law",
// //     "Property & Real Estate Law",
// //     "Legal Advisory & Regulatory Compliance",
// //   ];

// //   const quickLinks = [
// //     { name: "Home", href: "/" },
// //     { name: "About Us", href: "/about" },
// //     { name: "Our Team", href: "/team" },
// //     { name: "Insights", href: "/#blog" },
// //     { name: "Contact", href: "/contact" },
// //   ];

// //   return (
// //     <footer className="bg-[#0c0c0c] text-white">

// //       {/* Main Content */}
// //       <div className="max-w-7xl mx-auto py-16 px-6 grid md:grid-cols-4 gap-10">

// //         {/* Firm Overview */}
// //         <div>
// //           <h3 className="text-xl font-semibold mb-4 text-[#C9A24D]">
// //             S Jain Attorneys
// //           </h3>

// //           <p className="text-gray-300 text-sm leading-relaxed">
// //             Trusted legal counsel providing corporate, civil, and advisory
// //             services across India. We deliver ethical, strategic, and
// //             result-driven legal solutions tailored to client needs.
// //           </p>
// //         </div>


// //         {/* Practice Areas */}
// //         <div>
// //           <h3 className="text-xl font-semibold mb-4 text-[#C9A24D]">
// //             Practice Areas
// //           </h3>

// //           <ul className="space-y-2 text-sm">
// //             {practiceAreas.map((area, i) => (
// //               <li key={i}>
// //                 <Link
// //                   href="#"
// //                   className="text-gray-300 hover:text-[#C9A24D] transition duration-300"
// //                 >
// //                   {area}
// //                 </Link>
// //               </li>
// //             ))}
// //           </ul>
// //         </div>


// //         {/* Quick Links */}
// //         <div>
// //           <h3 className="text-xl font-semibold mb-4 text-[#C9A24D]">
// //             Quick Links
// //           </h3>

// //           <ul className="space-y-2 text-sm">
// //             {quickLinks.map((link, i) => (
// //               <li key={i}>
// //                 <Link
// //                   href={link.href}
// //                   className="text-gray-300 hover:text-[#C9A24D] transition duration-300"
// //                 >
// //                   {link.name}
// //                 </Link>
// //               </li>
// //             ))}
// //           </ul>
// //         </div>


// //         {/* Contact Info */}
// //         <div>
// //           <h3 className="text-xl font-semibold mb-4 text-[#C9A24D]">
// //             Contact Info
// //           </h3>

// //           <p className="text-gray-300 text-sm mb-2">
// //             Mumbai, Maharashtra, India
// //           </p>

// //           <p className="text-gray-300 text-sm mb-2">
// //             Phone: +91 98765 43210
// //           </p>

// //           <p className="text-gray-300 text-sm mb-2">
// //             Email: info@sjainlaw.in
// //           </p>

// //         </div>

// //       </div>


// //       {/* Bottom Bar */}
// //       <div className="border-t border-[#060606]">

// //         <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center">

// //           <p className="text-gray-400 text-sm">
// //             © 2026 S Jain Attorneys. All Rights Reserved.
// //           </p>

// //           <div className="flex gap-6 mt-3 md:mt-0">

// //             <Link
// //               href="#"
// //               className="text-gray-400 hover:text-[#C9A24D] text-sm transition"
// //             >
// //               Privacy Policy
// //             </Link>

// //             <Link
// //               href="#"
// //               className="text-gray-400 hover:text-[#C9A24D] text-sm transition"
// //             >
// //               Terms of Use
// //             </Link>

// //           </div>

// //         </div>

// //       </div>

// //     </footer>
// //   );
// // }

// // "use client";

// // import Link from "next/link";

// // export default function Footer() {

// //   const practiceAreas = [
// //     "Corporate & Commercial Law",
// //     "Civil Litigation",
// //     "Criminal Defense & Prosecution",
// //     "Family & Divorce Law",
// //     "Property & Real Estate Law",
// //     "Legal Advisory & Regulatory Compliance",
// //   ];

// //   const quickLinks = [
// //     { name: "Home", href: "/" },
// //     { name: "About Us", href: "/about" },
// //     { name: "Our Team", href: "/team" },
// //     { name: "Insights", href: "/#blog" },
// //     { name: "Contact", href: "/contact" },
// //   ];

// //   // SAME GLOBAL CONTAINER
// //   const container =
// //     "max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20";

// //   // SAME HEADING STYLE (scaled for footer)
// //   const footerHeading =
// //     "text-lg font-semibold text-[#C9A24D] mb-5";

// //   return (
// //     <footer className="bg-[#0c0c0c] text-white">

// //       {/* Main Content */}
// //       <div className={`${container} py-16 sm:py-20`}>

// //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

// //           {/* Firm Overview */}
// //           <div>

// //             <h3 className={footerHeading}>
// //               S Jain Attorneys
// //             </h3>

// //             <p className="text-gray-300 text-sm leading-relaxed">
// //               Trusted legal counsel providing corporate, civil, and advisory
// //               services across India. We deliver ethical, strategic, and
// //               result-driven legal solutions tailored to client needs.
// //             </p>

// //           </div>


// //           {/* Practice Areas */}
// //           <div>

// //             <h3 className={footerHeading}>
// //               Practice Areas
// //             </h3>

// //             <ul className="space-y-3 text-sm">

// //               {practiceAreas.map((area, i) => (
// //                 <li key={i}>
// //                   <Link
// //                     href="#"
// //                     className="text-gray-300 hover:text-[#C9A24D] transition duration-300"
// //                   >
// //                     {area}
// //                   </Link>
// //                 </li>
// //               ))}

// //             </ul>

// //           </div>


// //           {/* Quick Links */}
// //           <div>

// //             <h3 className={footerHeading}>
// //               Quick Links
// //             </h3>

// //             <ul className="space-y-3 text-sm">

// //               {quickLinks.map((link, i) => (
// //                 <li key={i}>
// //                   <Link
// //                     href={link.href}
// //                     className="text-gray-300 hover:text-[#C9A24D] transition duration-300"
// //                   >
// //                     {link.name}
// //                   </Link>
// //                 </li>
// //               ))}

// //             </ul>

// //           </div>


// //           {/* Contact Info */}
// //           {/* Contact Info */}
// //           <div>

// //             <h3 className={footerHeading}>
// //               Contact Info
// //             </h3>

// //             <div className="space-y-3 text-gray-300 text-sm">

// //               <p>
// //                 S Jain Attorneys<br />
// //                 #42, 3rd Floor, Prestige Meridian II<br />
// //                 MG Road, Bengaluru, Karnataka 560001<br />
// //                 India
// //               </p>

// //               <p>
// //                 Phone: +91 98765 43210
// //               </p>

// //               <p>
// //                 Email: info@sjainlaw.in
// //               </p>

// //             </div>

// //           </div>


// //         </div>

// //       </div>


// //       {/* Bottom Bar */}
// //       <div className="border-t border-[#1a1a1a]">

// //         <div className={`${container} py-6`}>

// //           <div className="flex flex-col md:flex-row justify-center items-center gap-4">

// //             <p className="text-gray-200 text-sm text-center">
// //               © 2026 S Jain Attorneys. All Rights Reserved.
// //             </p>
// // {/* 
// //             <div className="flex gap-6">

// //               <Link
// //                 href="#"
// //                 className="text-gray-400 hover:text-[#C9A24D] text-sm transition"
// //               >
// //                 Privacy Policy
// //               </Link>

// //               <Link
// //                 href="#"
// //                 className="text-gray-400 hover:text-[#C9A24D] text-sm transition"
// //               >
// //                 Terms of Use
// //               </Link>

// //             </div> */}

// //           </div>

// //         </div>

// //       </div>

// //     </footer>
// //   );
// // }





// // "use client";

// // import Link from "next/link";

// // export default function Footer() {

// //   const practiceAreas = [
// //     { name: "Corporate & Commercial Law", href: "/services/corporate-law" },
// //     { name: "Civil Litigation", href: "/services/civil-litigation" },
// //     { name: "Criminal Defense & Prosecution", href: "/services/criminal-defense" },
// //     { name: "Family & Divorce Law", href: "/services/family-divorce-law" },
// //     { name: "Property & Real Estate Law", href: "/services/property-real-estate-law" },
// //     { name: "Legal Advisory & Regulatory Compliance", href: "/services/legal-advisory-regulatory-compliance" },
// //   ];

// //   const quickLinks = [
// //     { name: "Home", href: "/" },
// //     { name: "About Us", href: "/about" },
// //     { name: "Our Team", href: "/team" },
// //     { name: "Insights", href: "/insights" },
// //     { name: "Contact", href: "/contact" },
// //   ];

// //   const container =
// //     "max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20";

// //   const footerHeading =
// //     "text-lg font-semibold text-[#C9A24D] mb-5";

// //   return (
// //     <footer className="bg-[#0c0c0c] text-white">

// //       {/* ================= MAIN FOOTER ================= */}

// //       <div className={`${container} py-16 sm:py-20`}>

// //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

// //           {/* Firm Overview */}
// //           <div>

// //             <h3 className={footerHeading}>
// //               S Jain Attorneys
// //             </h3>

// //             <p className="text-gray-300 text-sm leading-relaxed">
// //               Trusted legal counsel providing corporate, civil, criminal,
// //               and advisory legal services across India. We deliver ethical,
// //               strategic, and result-driven legal solutions tailored to client needs.
// //             </p>

// //           </div>


// //           {/* Practice Areas */}
// //           <div>

// //             <h3 className={footerHeading}>
// //               Practice Areas
// //             </h3>

// //             <ul className="space-y-3 text-sm">

// //               {practiceAreas.map((area, i) => (
// //                 <li key={i}>
// //                   <Link
// //                     href={area.href}
// //                     className="text-gray-300 hover:text-[#C9A24D] transition duration-300"
// //                   >
// //                     {area.name}
// //                   </Link>
// //                 </li>
// //               ))}

// //             </ul>

// //           </div>


// //           {/* Quick Links */}
// //           <div>

// //             <h3 className={footerHeading}>
// //               Quick Links
// //             </h3>

// //             <ul className="space-y-3 text-sm">

// //               {quickLinks.map((link, i) => (
// //                 <li key={i}>
// //                   <Link
// //                     href={link.href}
// //                     className="text-gray-300 hover:text-[#C9A24D] transition duration-300"
// //                   >
// //                     {link.name}
// //                   </Link>
// //                 </li>
// //               ))}

// //             </ul>

// //           </div>


// //           {/* Contact Info */}
// //           <div>

// //             <h3 className={footerHeading}>
// //               Contact Info
// //             </h3>

// //             <div className="space-y-3 text-gray-300 text-sm">

// //               <p>
// //                 S Jain Attorneys<br />
// //                 #42, Prestige Meridian II<br />
// //                 MG Road, Bengaluru – 560001<br />
// //                 Karnataka, India
// //               </p>

// //               <p>
// //                 Phone: +91 98765 43210
// //               </p>

// //               <p>
// //                 Email: info@sjainlaw.in
// //               </p>

// //             </div>

// //           </div>

// //         </div>

// //       </div>
      
// //       {/* ================= SEO FOOTER EXTENSION ================= */}

// //       <div className="bg-[#0b0b0b]">

// //         <div className={`${container} py-12 space-y-10 text-sm`}>

// //           {/* INDIA */}
// //           <div>

// //             <h4 className="text-[#C9A24D] font-semibold mb-3">
// //               IN INDIA:
// //             </h4>

// //             <p className="text-[#f8f7f5] leading-7">

// //               Bangalore | Mumbai | Delhi | Hyderabad | Chennai |
// //               Pune | Kolkata | Ahmedabad

// //             </p>

// //           </div>


// //           {/* BANGALORE */}
// //           <div>

// //             <h4 className="text-[#C9A24D] font-semibold mb-3">
// //               IN BANGALORE:
// //             </h4>

// //             <p className="text-gray-300 leading-7">

// //               HSR Layout | Indiranagar | Whitefield | Koramangala |
// //               Jayanagar | Rajajinagar | Electronic City |
// //               Marathahalli | Yelahanka | Hebbal

// //             </p>

// //           </div>


// //           {/* LEGAL SERVICES */}
// //           <div>

// //             <h4 className="text-[#C9A24D] font-semibold mb-3">
// //               LEGAL SERVICES:
// //             </h4>

// //             <p className="text-gray-300 leading-7">

// //               Corporate Lawyer in Bangalore |
// //               Civil Litigation Lawyer |
// //               Criminal Lawyer |
// //               Divorce Lawyer |
// //               Property Lawyer |
// //               Consumer Court Lawyer |
// //               Cheque Bounce Lawyer |
// //               High Court Lawyer |
// //               Supreme Court Lawyer |
// //               Arbitration Lawyer |
// //               Legal Notice Lawyer |
// //               NRI Legal Services

// //             </p>

// //           </div>


// //           {/* CONSULTATION */}
// //           <div>

// //             <h4 className="text-[#C9A24D] font-semibold mb-3">
// //               LEGAL CONSULTATION:
// //             </h4>

// //             <p className="text-gray-300 leading-7">

// //               Legal Advice in Bangalore |
// //               Online Legal Consultation |
// //               Corporate Legal Advisory |
// //               Property Legal Advice |
// //               Family Legal Consultation |
// //               Criminal Legal Consultation |
// //               Court Case Consultation |
// //               Civil Case Legal Advice

// //             </p>

// //           </div>

// //         </div>

// //       </div>



// //       {/* ================= COPYRIGHT BAR ================= */}

// //       <div className="border-t border-[#1a1a1a]">

// //         <div className={`${container} py-6 text-center`}>

// //           <p className="text-gray-400 text-sm">
// //             © 2026 S Jain Attorneys. All Rights Reserved.
// //           </p>

// //         </div>

// //       </div>



// //     </footer>
// //   );
// // }


// "use client";

// import Link from "next/link";

// export default function Footer() {

//   const practiceAreas = [
//     { name: "Corporate & Commercial Law", href: "/services/corporate-law" },
//     { name: "Civil Litigation", href: "/services/civil-litigation" },
//     { name: "Criminal Defense & Prosecution", href: "/services/criminal-defense" },
//     { name: "Family & Divorce Law", href: "/services/family-divorce-law" },
//     { name: "Property & Real Estate Law", href: "/services/property-real-estate-law" },
//     { name: "Legal Advisory & Regulatory Compliance", href: "/services/legal-advisory-regulatory-compliance" },
//   ];

//   const quickLinks = [
//     { name: "Home", href: "/" },
//     { name: "About Us", href: "/about" },
//     { name: "Our Team", href: "/team" },
//     { name: "Insights", href: "/insights" },
//     { name: "Contact", href: "/contact" },
//   ];

//   const legalLinks = [
//     { name: "Privacy Policy", href: "/privacy-policy" },
//     { name: "Terms of Use", href: "/terms-of-use" },
//     { name: "Disclaimer", href: "/disclaimer" },
//   ];

//   const container =
//     "max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20";

//   const footerHeading =
//     "text-lg font-semibold text-[#C9A24D] mb-5";


//   return (

//     <footer className="bg-[#0c0c0c] text-white">

//       {/* ================= MAIN FOOTER ================= */}

//       <div className={`${container} py-16`}>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

//           {/* ABOUT */}
//           <div>

//             <img
//               src="/logo2.jpg"
//               className="h-12 mb-4"
//               alt="S Jain Attorneys"
//             />

//             <p className="text-gray-300 text-sm leading-relaxed mb-4">

//               Trusted legal counsel providing corporate, civil, criminal,
//               and advisory legal services with integrity, confidentiality,
//               and proven results.

//             </p>

//             <p className="text-gray-400 text-sm">

//               Serving clients across Karnataka, India, and globally.

//             </p>

//           </div>


//           {/* PRACTICE AREAS */}
//           <div>

//             <h3 className={footerHeading}>
//               Practice Areas
//             </h3>

//             <ul className="space-y-3 text-sm">

//               {practiceAreas.map((area, i) => (
//                 <li key={i}>
//                   <Link
//                     href={area.href}
//                     className="text-gray-300 hover:text-[#C9A24D] transition"
//                   >
//                     {area.name}
//                   </Link>
//                 </li>
//               ))}

//             </ul>

//           </div>


//           {/* QUICK LINKS */}
//           <div>

//             <h3 className={footerHeading}>
//               Quick Links
//             </h3>

//             <ul className="space-y-3 text-sm">

//               {quickLinks.map((link, i) => (
//                 <li key={i}>
//                   <Link
//                     href={link.href}
//                     className="text-gray-300 hover:text-[#C9A24D] transition"
//                   >
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}

//             </ul>


//             {/* LEGAL LINKS */}
//             <h3 className={`${footerHeading} mt-8`}>
//               Legal
//             </h3>

//             <ul className="space-y-3 text-sm">

//               {legalLinks.map((link, i) => (
//                 <li key={i}>
//                   <Link
//                     href={link.href}
//                     className="text-gray-300 hover:text-[#C9A24D] transition"
//                   >
//                     {link.name}
//                   </Link>
//                 </li>
//               ))}

//             </ul>

//           </div>


//           {/* CONTACT + MAP */}
//           <div>

//             <h3 className={footerHeading}>
//               Office Address
//             </h3>

//             <p className="text-gray-300 text-sm mb-4 leading-relaxed">

//               S Jain Attorneys<br />
//               Prestige Meridian II<br />
//               MG Road, Bengaluru – 560001<br />
//               Karnataka, India

//             </p>

//             <p className="text-gray-300 text-sm mb-2">
//               Phone: +91 98765 43210
//             </p>

//             <p className="text-gray-300 text-sm mb-4">
//               Email: info@sjainlaw.in
//             </p>


//             {/* GOOGLE MAP */}
//             <div className="rounded-lg overflow-hidden border border-gray-800">

//               <iframe
//                 src="https://maps.google.com/maps?q=Prestige%20Meridian%20II%20Bangalore&t=&z=13&ie=UTF8&iwloc=&output=embed"
//                 width="100%"
//                 height="180"
//                 loading="lazy"
//               />

//             </div>

//           </div>

//         </div>

//       </div>



//       {/* COPYRIGHT */}

//       <div className="border-t border-[#1a1a1a]">

//         <div className={`${container} py-6 text-center`}>

//           <p className="text-gray-400 text-sm">

//             © 2026 S Jain Attorneys. All Rights Reserved.

//           </p>

//         </div>

//       </div>

//     </footer>

//   );

// }



// "use client";

// import Link from "next/link";

// export default function Footer() {

//   /* ================= PRACTICE AREAS (SEO OPTIMIZED) ================= */
//   const practiceAreas = [
//     { name: "Family & Divorce Lawyer in Bangalore", href: "/services/family-divorce-law" },
//     { name: "Property & Real Estate Lawyer in Bangalore", href: "/services/property-real-estate-law" },
//     { name: "Criminal Lawyer in Bangalore", href: "/services/criminal-defense" },
//     { name: "Civil Lawyer in Bangalore", href: "/services/civil-litigation" },
//     { name: "Corporate Lawyer in Bangalore", href: "/services/corporate-law" },
//     { name: "Cheque Bounce Lawyer in Bangalore", href: "/services/cheque-bounce-lawyer" },
//     { name: "High Court Lawyer in Bangalore", href: "/services/high-court-lawyer" },
//     { name: "Consumer Court Lawyer in Bangalore", href: "/services/consumer-court-lawyer" },
//     { name: "Mediation Lawyer in Bangalore", href: "/services/mediation-lawyer" },
//     { name: "NRI Lawyer in Bangalore", href: "/services/nri-legal-services" },
//     { name: "International Legal Services", href: "/services/international-legal-services" },
//     { name: "Employment & Labour Law", href: "/services/employment-labour-law" },
//   ];


//   /* ================= LEGAL SERVICES ================= */
//   const legalServices = [
//     { name: "Legal Consultation in Bangalore", href: "/services/legal-consultation" },
//     { name: "Corporate & Commercial Law", href: "/services/corporate-law" },
//     { name: "Civil Litigation Services", href: "/services/civil-litigation" },
//     { name: "Criminal Defense & Prosecution", href: "/services/criminal-defense" },
//     { name: "Regulatory Compliance & Legal Advisory", href: "/services/legal-advisory-regulatory-compliance" },
//     { name: "Alternative Dispute Resolution (ADR)", href: "/services/adr" },
//     { name: "Cross-Border Legal Services", href: "/services/cross-border-legal-services" },
//   ];


//   /* ================= QUICK LINKS ================= */
//   const quickLinks = [
//     { name: "About Us", href: "/about" },
//     { name: "Practice Areas", href: "/services" },
//     { name: "Our Team", href: "/team" },
//     { name: "Insights", href: "/insights" },
//     { name: "Contact", href: "/contact" },
//     { name: "Book Consultation", href: "/contact" },
//   ];


//   /* ================= LEGAL LINKS ================= */
//   const legalLinks = [
//     { name: "Privacy Policy", href: "/privacy-policy" },
//     { name: "Terms of Use", href: "/terms-of-use" },
//     { name: "Disclaimer", href: "/disclaimer" },
//   ];


//   const container =
//     "max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20";

//   const footerHeading =
//     "text-lg font-semibold text-[#C9A24D] mb-5";


//   return (

//     <footer className="bg-[#0c0c0c] text-white">

//       {/* ================= MAIN FOOTER ================= */}

//       <div className={`${container} py-16`}>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">


//           {/* ================= ABOUT ================= */}
//           <div>

//             <img
//               src="/logo2.jpg"
//               className="h-12 mb-4"
//               alt="S Jain & Attorneys Law Firm Bangalore"
//             />

//             <p className="text-gray-300 text-sm leading-relaxed mb-4">

//               <strong>S Jain & Attorneys</strong> is a leading law firm in Bangalore providing strategic legal solutions across corporate, civil, criminal, family, property, NRI, and dispute resolution matters.

//             </p>

//             <p className="text-gray-400 text-sm leading-relaxed mb-4">

//               Our experienced lawyers deliver practical, result-oriented representation with integrity, confidentiality, and professionalism.

//             </p>

//             <p className="text-gray-400 text-sm">

//               📍 Bangalore, Karnataka, India  
//               <br />
//               Serving clients across Karnataka, India, and NRI clients globally.

//             </p>

//           </div>


//           {/* ================= PRACTICE AREAS ================= */}
//           <div>

//             <h3 className={footerHeading}>
//               Practice Areas
//             </h3>

//             <ul className="space-y-3 text-sm max-h-64 overflow-y-auto pr-2">

//               {practiceAreas.map((area, i) => (
//                 <li key={i}>
//                   <Link
//                     href={area.href}
//                     className="text-gray-300 hover:text-[#C9A24D] transition"
//                   >
//                     {area.name}
//                   </Link>
//                 </li>
//               ))}

//             </ul>

//           </div>


//           {/* ================= LEGAL SERVICES ================= */}
//           <div>

//             <h3 className={footerHeading}>
//               Legal Services
//             </h3>

//             <ul className="space-y-3 text-sm">

//               {legalServices.map((service, i) => (
//                 <li key={i}>
//                   <Link
//                     href={service.href}
//                     className="text-gray-300 hover:text-[#C9A24D] transition"
//                   >
//                     {service.name}
//                   </Link>
//                 </li>
//               ))}

//             </ul>

//           </div>


//           {/* ================= CONTACT ================= */}
//           <div>

//             <h3 className={footerHeading}>
//               Office Address
//             </h3>

//             <p className="text-gray-300 text-sm mb-4 leading-relaxed">

//               S Jain & Attorneys<br />
//               Prestige Meridian II<br />
//               MG Road, Bengaluru – 560001<br />
//               Karnataka, India

//             </p>

//             <p className="text-gray-300 text-sm mb-2">
//               📞 +91 XXXXX XXXXX
//             </p>

//             <p className="text-gray-300 text-sm mb-4">
//               📧 abc@gmail.com
//             </p>


//             {/* MAP */}
//             <div className="rounded-lg overflow-hidden border border-gray-800">

//               <iframe
//                 src="https://maps.google.com/maps?q=Prestige%20Meridian%20II%20Bangalore&t=&z=13&ie=UTF8&iwloc=&output=embed"
//                 width="100%"
//                 height="180"
//                 loading="lazy"
//               />

//             </div>

//           </div>


//         </div>

//       </div>


//       {/* ================= FOOTER BOTTOM ================= */}

//       <div className="border-t border-[#1a1a1a]">

//         <div className={`${container} py-6 flex flex-col md:flex-row justify-between items-center gap-4`}>

//           <p className="text-gray-400 text-sm text-center md:text-left">

//             © 2026 S Jain & Attorneys | Law Firm in Bangalore | All Rights Reserved

//           </p>


//           {/* QUICK + LEGAL LINKS */}

//           <div className="flex flex-wrap gap-6 text-sm justify-center">

            

//             {legalLinks.map((link, i) => (
//               <Link
//                 key={i}
//                 href={link.href}
//                 className="text-gray-400 hover:text-[#C9A24D]"
//               >
//                 {link.name}
//               </Link>
//             ))}

//           </div>

//         </div>

//       </div>

//     </footer>

//   );

// }



// "use client";

// import Link from "next/link";

// export default function Footer() {

//   /* ================= PRACTICE AREAS ================= */
//   const practiceAreas = [
//     { name: "Corporate & Commercial Law", href: "/services/corporate-law" },
//     { name: "Civil Litigation Services", href: "/services/civil-litigation" },
//     { name: "Criminal Defense & Prosecution", href: "/services/criminal-defense" },
//     { name: "Family & Divorce Law", href: "/services/family-divorce-law" },
//     { name: "Property & Real Estate Law", href: "/services/property-real-estate-law" },
//     { name: "Employment & Labour Law", href: "/services/employment-labour-law" },
//     { name: "Cheque Bounce & NI Act Cases", href: "/services/cheque-bounce-lawyer" },
//     { name: "High Court & Supreme Court Practice", href: "/services/high-court-lawyer" },
//     { name: "Consumer Protection Law", href: "/services/consumer-court-lawyer" },
//     { name: "Mediation & ADR", href: "/services/adr" },
//     { name: "NRI Legal Services", href: "/services/nri-legal-services" },
//     { name: "International & Cross-Border Legal Services", href: "/services/international-legal-services" },
//   ];

//   /* ================= LEGAL SERVICES ================= */
//   const legalServices = [
//     { name: "Legal Consultation in Bangalore", href: "/services/legal-consultation" },
//     { name: "Corporate Legal Advisory & Compliance", href: "/services/corporate-law" },
//     { name: "Civil & Commercial Dispute Resolution", href: "/services/civil-litigation" },
//     { name: "Criminal Trial & Appellate Representation", href: "/services/criminal-defense" },
//     { name: "Regulatory Compliance & Risk Advisory", href: "/services/legal-advisory-regulatory-compliance" },
//     { name: "Arbitration & Mediation Services", href: "/services/adr" },
//     { name: "Cross-Border & NRI Representation", href: "/services/cross-border-legal-services" },
//   ];

//   /* ================= QUICK LINKS ================= */
//   const quickLinks = [
//     { name: "About Us", href: "/about" },
//     { name: "Practice Areas", href: "/services" },
//     { name: "Our Team", href: "/team" },
//     { name: "Insights / Legal Articles", href: "/insights" },
//     { name: "Contact", href: "/contact" },
//     { name: "Book Consultation", href: "/contact" },
//   ];

//   /* ================= LEGAL LINKS ================= */
//   const legalLinks = [
//     { name: "Privacy Policy", href: "/privacy-policy" },
//     { name: "Terms of Use", href: "/terms-of-use" },
//     { name: "Disclaimer", href: "/disclaimer" },
//   ];

//   const container =
//     "max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20";

//   const footerHeading =
//     "text-lg font-semibold text-[#C9A24D] mb-5";

//   return (
//     <footer className="bg-[#0c0c0c] text-white">

//       {/* ================= MAIN FOOTER ================= */}
//       <div className={`${container} py-16`}>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

//           {/* ================= ABOUT ================= */}
//           <div>
//             <img
//               src="/logo2.jpg"
//               className="h-12 mb-4"
//               alt="S Jain & Attorneys Law Firm Bangalore"
//             />

//             <p className="text-gray-300 text-sm leading-relaxed mb-4">
//               <strong>S Jain & Attorneys</strong> is a leading law firm in Bangalore providing full-service legal representation across litigation, advisory, and regulatory matters.
//             </p>

//             {/* <p className="text-gray-400 text-sm leading-relaxed mb-4">
//               Our experienced lawyers deliver strategic, result-oriented legal solutions across corporate, civil, criminal, family, property, employment, NRI, and dispute resolution matters with integrity, confidentiality, and professionalism.
//             </p>

//             <p className="text-gray-400 text-sm leading-relaxed">
//               Serving clients across Bangalore, Karnataka, throughout India, and representing NRI clients globally with structured and professional legal representation.
//             </p> */}
//           </div>

//           {/* ================= PRACTICE AREAS ================= */}
//           <div>
//             <h3 className={footerHeading}>Practice Areas</h3>
//             <ul className="space-y-3 text-sm max-h-64  pr-2">
//               {practiceAreas.map((area, i) => (
//                 <li key={i}>
//                   <Link
//                     href={area.href}
//                     className="text-gray-300 hover:text-[#C9A24D] transition"
//                   >
//                     {area.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* ================= LEGAL SERVICES ================= */}
//           <div>
//             <h3 className={footerHeading}>Legal Services</h3>
//             <ul className="space-y-3 text-sm">
//               {legalServices.map((service, i) => (
//                 <li key={i}>
//                   <Link
//                     href={service.href}
//                     className="text-gray-300 hover:text-[#C9A24D] transition"
//                   >
//                     {service.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>

//             <div className="mt-8">
//               <h3 className={footerHeading}>Office Hours</h3>
//               <p className="text-gray-300 text-sm">
//                 Monday – Saturday<br />
//                 9:30 AM – 6:30 PM
//               </p>
//               <p className="text-gray-400 text-sm mt-2">
//                 Same-day consultation available.<br />
//                 Response within 24 hours guaranteed.
//               </p>
//             </div>
//           </div>

//           {/* ================= CONTACT ================= */}
//           <div>
//             <h3 className={footerHeading}>Office Address</h3>

//             <p className="text-gray-300 text-sm mb-4 leading-relaxed">
//               S Jain & Attorneys<br />
//               [Full Office Address Line 1]<br />
//               [Full Office Address Line 2]<br />
//               Bangalore – 5600XX<br />
//               Karnataka, India
//             </p>

//             <p className="text-gray-300 text-sm mb-2">
//               📞 +91 XXXXX XXXXX
//             </p>

//             <p className="text-gray-300 text-sm mb-4">
//               📧 info@sjainlaw.in
//             </p>

//             <div className="rounded-lg overflow-hidden border border-gray-800">
//               <iframe
//                 src="https://maps.google.com/maps?q=Bangalore&t=&z=13&ie=UTF8&iwloc=&output=embed"
//                 width="100%"
//                 height="180"
//                 loading="lazy"
//               />
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* ================= FOOTER BOTTOM ================= */}
//       <div className="border-t border-[#1a1a1a]">
//         <div className={`${container} py-6 flex flex-col md:flex-row justify-between items-center gap-4`}>

//           <p className="text-gray-400 text-sm text-center md:text-left">
//             © 2026 S Jain & Attorneys | Law Firm in Bangalore | All Rights Reserved
//           </p>

//           <div className="flex flex-wrap gap-6 text-sm justify-center">
            

//             {legalLinks.map((link, i) => (
//               <Link
//                 key={i}
//                 href={link.href}
//                 className="text-gray-400 hover:text-[#C9A24D]"
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </div>

//         </div>
//       </div>

//     </footer>
//   );
// }

// "use client";

// import Link from "next/link";

// export default function Footer() {
//   const practiceAreas = [
//     { name: "Corporate & Commercial Law", href: "/services/corporate-law" },
//     { name: "Civil Litigation Services", href: "/services/civil-litigation" },
//     { name: "Criminal Defense & Prosecution", href: "/services/criminal-defense" },
//     { name: "Family & Divorce Law", href: "/services/family-divorce-law" },
//     { name: "Property & Real Estate Law", href: "/services/property-real-estate-law" },
//     { name: "Employment & Labour Law", href: "/services/employment-labour-law" },
//     { name: "Cheque Bounce & NI Act Cases", href: "/services/cheque-bounce-lawyer" },
//     { name: "High Court & Supreme Court Practice", href: "/services/high-court-lawyer" },
//     { name: "Consumer Protection Law", href: "/services/consumer-court-lawyer" },
//     { name: "Mediation & ADR", href: "/services/adr" },
//     { name: "NRI Legal Services", href: "/services/nri-legal-services" },
//     { name: "International & Cross-Border Legal Services", href: "/services/international-legal-services" },
//   ];

//   const legalServices = [
//     { name: "Legal Consultation in Bangalore", href: "/services/legal-consultation" },
//     { name: "Corporate Legal Advisory & Compliance", href: "/services/corporate-law" },
//     { name: "Civil & Commercial Dispute Resolution", href: "/services/civil-litigation" },
//     { name: "Criminal Trial & Appellate Representation", href: "/services/criminal-defense" },
//     { name: "Regulatory Compliance & Risk Advisory", href: "/services/legal-advisory-regulatory-compliance" },
//     { name: "Arbitration & Mediation Services", href: "/services/adr" },
//     { name: "Cross-Border & NRI Representation", href: "/services/cross-border-legal-services" },
//   ];

//   const legalLinks = [
//     { name: "Privacy Policy", href: "/privacy-policy" },
//     { name: "Terms of Use", href: "/terms-of-use" },
//     { name: "Disclaimer", href: "/disclaimer" },
//   ];

//   const container = "max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20";
//   const footerHeading = "text-lg font-semibold text-[#C9A24D] mb-5";

//   return (
//     <footer className="bg-[#0c0c0c] text-white">
//       {/* MAIN FOOTER */}
//       <div className={`${container} py-16`}>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

//           {/* ABOUT */}
//           <div>
//             <img src="/logo2.jpg" className="h-12 mb-4" alt="S Jain & Attorneys Law Firm Bangalore" />
//             <p className="text-gray-300 text-sm leading-relaxed mb-4">
//               <strong>S Jain & Attorneys</strong> is a leading law firm in Bangalore providing full-service legal representation across litigation, advisory, and regulatory matters.
//             </p>
//           </div>

//           {/* PRACTICE AREAS */}
//           <div>
//             <h3 className={footerHeading}>Practice Areas</h3>
//             <ul className="space-y-2 text-sm max-h-64  pr-2">
//               {practiceAreas.map((area, i) => (
//                 <li key={i}>
//                   <Link href={area.href} className="text-gray-300 hover:text-[#C9A24D] transition">
//                     {area.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* LEGAL SERVICES */}
//           <div>
//             <h3 className={footerHeading}>Legal Services</h3>
//             <ul className="space-y-2 text-sm">
//               {legalServices.map((service, i) => (
//                 <li key={i}>
//                   <Link href={service.href} className="text-gray-300 hover:text-[#C9A24D] transition">
//                     {service.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>

//             <div className="mt-8">
//               <h3 className={footerHeading}>Office Hours</h3>
//               <p className="text-gray-300 text-sm">
//                 Monday – Saturday<br />
//                 9:30 AM – 6:30 PM
//               </p>
//               <p className="text-gray-400 text-sm mt-2">
//                 Same-day consultation available.<br />
//                 Response within 24 hours guaranteed.
//               </p>
//             </div>
//           </div>

//           {/* CONTACT */}
//           <div>
//             <h3 className={footerHeading}>Office Address</h3>
//             <p className="text-gray-300 text-sm mb-4 leading-relaxed">
//               S Jain & Attorneys<br />
//               #42, 2nd Floor, MG Road<br />
//               Bengaluru – 560001<br />
//               Karnataka, India
//             </p>
//             <p className="text-gray-300 text-sm mb-2">📞 +91 XXXXX XXXXX</p>
//             <p className="text-gray-300 text-sm mb-4">📧 info@sjainlaw.in</p>

//             {/* GOOGLE MAP */}
//             <div className="rounded-lg overflow-hidden border border-gray-800">
//               <iframe
//                 src="https://maps.google.com/maps?q=Bangalore&t=&z=13&ie=UTF8&iwloc=&output=embed"
//                 width="100%"
//                 height="180"
//                 className="w-full"
//                 loading="lazy"
//               />
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* FOOTER BOTTOM */}
//       <div className="border-t border-[#1a1a1a]">
//         <div className={`${container} py-6 flex flex-col md:flex-row justify-between items-center gap-4`}>
//           <p className="text-gray-400 text-sm text-center md:text-left">
//             © 2026 S Jain & Attorneys | Law Firm in Bangalore | All Rights Reserved
//           </p>

//           <div className="flex flex-wrap gap-6 text-sm justify-center">
//             {legalLinks.map((link, i) => (
//               <Link key={i} href={link.href} className="text-gray-400 hover:text-[#C9A24D]">
//                 {link.name}
//               </Link>
//             ))}
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

// "use client";

// import Link from "next/link";

// export default function Footer() {
//   const practiceAreas = [
//     { name: "Corporate & Commercial Law", href: "/services/corporate-law" },
//     { name: "Civil Litigation Services", href: "/services/civil-litigation" },
//     { name: "Criminal Defense & Prosecution", href: "/services/criminal-defense" },
//     { name: "Family & Divorce Law", href: "/services/family-divorce-law" },
//     { name: "Property & Real Estate Law", href: "/services/property-real-estate-law" },
//     { name: "Employment & Labour Law", href: "/services/employment-labour-law" },
//     { name: "Cheque Bounce & NI Act Cases", href: "/services/cheque-bounce-lawyer" },
//     { name: "High Court & Supreme Court Practice", href: "/services/high-court-lawyer" },
//     { name: "Consumer Protection Law", href: "/services/consumer-court-lawyer" },
//     { name: "Mediation & ADR", href: "/services/adr" },
//     { name: "NRI Legal Services", href: "/services/nri-legal-services" },
//     { name: "International & Cross-Border Legal Services", href: "/services/international-legal-services" },
//   ];

//   const legalServices = [
//     { name: "Legal Consultation in Bangalore", href: "/services/legal-consultation" },
//     { name: "Corporate Legal Advisory & Compliance", href: "/services/corporate-law" },
//     { name: "Civil & Commercial Dispute Resolution", href: "/services/civil-litigation" },
//     { name: "Criminal Trial & Appellate Representation", href: "/services/criminal-defense" },
//     { name: "Regulatory Compliance & Risk Advisory", href: "/services/legal-advisory-regulatory-compliance" },
//     { name: "Arbitration & Mediation Services", href: "/services/adr" },
//     { name: "Cross-Border & NRI Representation", href: "/services/cross-border-legal-services" },
//   ];

//   const legalLinks = [
//     { name: "Privacy Policy", href: "/privacy-policy" },
//     { name: "Terms of Use", href: "/terms-of-use" },
//     { name: "Disclaimer", href: "/disclaimer" },
//   ];

//   const container = "max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20";
//   const footerHeading = "text-lg font-semibold text-[#C9A24D] mb-5";

//   return (
//     <footer className="bg-[#0c0c0c] text-white">
//       {/* MAIN FOOTER */}
//       <div className={`${container} py-16`}>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">

//           {/* ABOUT */}
//           <div className="break-words">
//             <img src="/logo2.jpg" className="h-12 mb-4" alt="S Jain & Attorneys Law Firm Bangalore" />
//             <p className="text-gray-300 text-sm leading-relaxed mb-4">
//               <strong>S Jain & Attorneys</strong> is a leading law firm in Bangalore providing full-service legal representation across litigation, advisory, and regulatory matters.
//             </p>
//           </div>

//           {/* PRACTICE AREAS */}
//           <div className="break-words">
//             <h3 className={footerHeading}>Practice Areas</h3>
//             <ul className="space-y-2 text-sm max-h-64  pr-2">
//               {practiceAreas.map((area, i) => (
//                 <li key={i}>
//                   <Link href={area.href} className="text-gray-300 hover:text-[#C9A24D] transition break-words">
//                     {area.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* LEGAL SERVICES */}
//           <div className="break-words mt-12 sm:mt-0">
//             <h3 className={footerHeading}>Legal Services</h3>
//             <ul className="space-y-2 text-sm">
//               {legalServices.map((service, i) => (
//                 <li key={i}>
//                   <Link href={service.href} className="text-gray-300 hover:text-[#C9A24D] transition break-words">
//                     {service.name}
//                   </Link>
//                 </li>
//               ))} 
//             </ul>

//             <div className="mt-8">
//               <h3 className={footerHeading}>Office Hours</h3>
//               <p className="text-gray-300 text-sm">
//                 Monday – Saturday<br />
//                 9:30 AM – 6:30 PM
//               </p>
//               <p className="text-gray-400 text-sm mt-2">
//                 Same-day consultation available.<br />
//                 Response within 24 hours guaranteed.
//               </p>
//             </div>
//           </div>

//           {/* CONTACT */}
//           <div className="break-words">
//             <h3 className={footerHeading}>Office Address</h3>
//             <p className="text-gray-300 text-sm mb-4 leading-relaxed">
//               S Jain & Attorneys<br />
//               #42, 2nd Floor, MG Road<br />
//               Bengaluru – 560001<br />
//               Karnataka, India
//             </p>
//             <p className="text-gray-300 text-sm mb-2">📞 +91 XXXXX XXXXX</p>
//             <p className="text-gray-300 text-sm mb-4">📧 info@sjainlaw.in</p>

//             {/* GOOGLE MAP */}
//             <div className="rounded-lg overflow-hidden border border-gray-800">
//               <iframe
//                 src="https://maps.google.com/maps?q=Bangalore&t=&z=13&ie=UTF8&iwloc=&output=embed"
//                 width="100%"
//                 height="180"
//                 className="w-full"
//                 loading="lazy"
//               />
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* FOOTER BOTTOM */}
//       <div className="border-t border-[#1a1a1a]">
//         <div className={`${container} py-6 flex flex-col md:flex-row justify-between items-center gap-4`}>
//           <p className="text-gray-400 text-sm text-center md:text-left break-words">
//             © 2026 S Jain & Attorneys | Law Firm in Bangalore | All Rights Reserved
//           </p>

//           <div className="flex flex-wrap gap-6 text-sm justify-center">
//             {legalLinks.map((link, i) => (
//               <Link key={i} href={link.href} className="text-gray-400 hover:text-[#C9A24D] break-words">
//                 {link.name}
//               </Link>
//             ))}
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }


"use client";

import Link from "next/link";
import { useState } from "react";

export default function Footer() {

  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  city: "",
  legalConcern: "",
});

const handleChange = (e) => {
  setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("https://api.nakshatranamahacreations.in/api/sjainlaw/consultation", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (data.success) {
      alert("Form submitted successfully ✅");
      setOpen(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        city: "",
        legalConcern: "",
      });
    } else {
      alert("Something went wrong ❌");
    }
  } catch (err) {
    console.error(err);
    alert("Server error ❌");
  }
};

  const practiceAreas = [
    { name: "Corporate & Commercial Law", href: "/corporate-commercial-law-firm" },
    { name: "Civil Litigation Services", href: "/civil-litigation/" },
     { name: "Family & Divorce Law", href: "/family-divorce-law/" },
      { name: "Property & Real Estate Law", href: "/property-real-estate-law" },
    { name: "Criminal Defense & Prosecution", href: "/criminal-defense-and-prosecution/" },
    { name: "Cheque Bounce & NI Act Cases", href: "/cheque-bounce-matters" },
   { name: "High Court & Supreme Court Practice", href: "/high-court-litigation" },
    { name: "Consumer Protection Law", href: "/consumer-protection-law" },
    { name: "Legal Advisort & Regulatory Complaince", href:"/legal-advisory-and-regulatory"},
      { name: "Alternative Dispute Resolution (ADR)", href: "/alternate-dispute-resolution" },
       { name: "NRI Legal Services", href: "/nri-legal-services" },
        { name: "International & Cross-Border Legal Services", href: "/international-private-law" },
    { name: "Employment & Labour Law", href: "/employment-and-labour-law" },
   
    
   
  
   
   
  ];

  const legalServices = [
    { name: "Legal Consultation in Bangalore", href: "/contact-us" },
    { name: "Corporate Legal Advisory & Compliance", href: "/corporate-commercial-law-firm/" },
    { name: "Civil & Commercial Dispute Resolution", href: "/civil-litigation/" },
    { name: "Criminal Trial & Appellate Representation", href: "/criminal-defense-and-prosecution/" },
    { name: "Arbitration & Mediation Services", href: "/mediation-lawyer-in-bangalore/" },
    { name: "Cross-Border & NRI Representation", href: "/nri-lawyer-in-bangalore/" },
  ];

  const quickLinks = [
    { name: "About Us", href: "/about-us" },
    { name: "Practice Areas", href: "/corporate-commercial-law-firm/" },
    { name: "Our Team", href: "/our-team" },
    { name: "Insights / Blogs", href: "/our-insights" },
    { name: "Contact", href: "/contact-us" },
  ];

  const legalLinks = [
    // { name: "Privacy Policy", href: "/privacy-policy" },
    // { name: "Terms of Use", href: "/terms-of-use" },
    // { name: "Disclaimer", href: "/disclaimer" },
  ];

 const container = "max-w-7xl mx-auto px-5 sm:px-4 md:px-12 lg:px-16 xl:px-20";
  const footerHeading = "text-lg font-semibold text-[#C9A24D] mb-5";

  return (
    <footer className="bg-[#0c0c0c] text-white">

      {/* MAIN FOOTER */}
  <div className={`${container} py-1 md:py-16`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12">

          {/* COL 1 — ABOUT + CONTACT */}
          <div className="break-words">
            <img src="/SJAINlogo.png" className=" mb-4" alt="S Jain & Attorneys Law Firm Bangalore" style={{width:"120px", height:"120px", objectFit:"cover"}}/>

            <p className="text-gray-300 text-sm leading-relaxed mb-5">
              <strong>S Jain & Attorneys</strong> is a leading law firm in Bangalore providing full-service legal
              representation across litigation, advisory, and regulatory matters. Our experienced lawyers deliver
              strategic, result-oriented legal solutions across corporate, civil, criminal, family, property,
              employment, NRI, and dispute resolution matters with integrity, confidentiality, and professionalism.
            </p>

           
          </div>

          {/* COL 2 — PRACTICE AREAS */}
          <div className="break-words">
            <h3 className={footerHeading}>Practice Areas</h3>
            <ul className="space-y-2 text-sm">
              {practiceAreas.map((area, i) => (
                <li key={i}>
                  <Link href={area.href} className="text-gray-300 hover:text-[#C9A24D] transition break-words">
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 3 — LEGAL SERVICES + QUICK LINKS */}
          <div className="break-words">
             <h3 className={footerHeading}>Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-gray-300 hover:text-[#C9A24D] transition break-words">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            {/* <h3 className={footerHeading}>Legal Services</h3>
            <ul className="space-y-2 text-sm mb-8">
              {legalServices.map((service, i) => (
                <li key={i}>
                  <Link href={service.href} className="text-gray-300 hover:text-[#C9A24D] transition break-words">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul> */}
             {/* Address */}
            <div className="mb-4 mt-4">
              <h3 className={footerHeading}>Office Address</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                S Jain &amp; Attorneys<br />
                3rd Floor, Blue cross chambers, 306, B-Wing, Infantry Rd, Bengaluru, Karnataka 560001
              </p>
            </div>

            {/* Contact */}
            <p className="text-gray-300 text-sm mb-1">📞 +91  7019504495</p>
            <p className="text-gray-300 text-sm mb-5">📧 info@sjainlaw.in</p>

            {/* Google Map */}
            <div className="rounded-lg overflow-hidden border border-gray-800">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.8086465427923!2d77.60153762460396!3d12.98084666467645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1774113431e1%3A0x73654a647be50a8e!2sS%20Jain%20%26%20Attorneys!5e1!3m2!1sen!2sin!4v1774004032472!5m2!1sen!2sin"
                width="100%"
  height="220"
  style={{ border: 0, borderRadius: "10px" }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="S Jain & Attorneys Location"
              />
            </div>

           
          </div>

          {/* COL 4 — OFFICE HOURS + SERVICE COVERAGE */}
          <div className="break-words">
            <h3 className={footerHeading}>Office Hours</h3>
            <p className="text-gray-300 text-sm mb-1">
             10 am - 8 pm
            </p>
            <p className="text-gray-400 text-sm mb-8">
              Same-day consultation available.<br />
              Response within 24 hours guaranteed.
            </p>

            <h3 className={footerHeading}>Service Coverage</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Serving clients across <strong className="text-gray-200">Bangalore</strong>, across{" "}
              <strong className="text-gray-200">Karnataka</strong>, throughout{" "}
              <strong className="text-gray-200">India</strong>, and representing{" "}
              <strong className="text-gray-200">NRI clients globally</strong> with structured and professional
              legal representation.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              All matters handled with complete confidentiality and legal discretion.
            </p>

            {/* CTA */}
           <div className="mt-8">
  {/* <button
    onClick={() => setOpen(true)}
    className="inline-block bg-[#C9A24D] hover:bg-[#b8902f] text-black text-sm font-semibold px-5 py-3 rounded transition cursor-pointer"
  >
    Book a Consultation →
  </button> */}
</div>
          </div>

        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="border-t border-[#1a1a1a]">
        <div className={`${container} py-6 flex flex-col items-center justify-center gap-4 text-center`}>
          <p className="text-gray-400 text-sm text-center md:text-left break-words">
  © 2026 S Jain &amp; Attorneys | Law Firm in Bangalore | All Rights Reserved | Designed & Developed by{" "}
  <a 
    href="https://www.nakshatranamahacreations.com/" 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-[#C9A24D] hover:underline"
  >
    Nakshatra Namaha Creations
  </a>
</p>
          {/* <div className="flex flex-wrap gap-6 text-sm justify-center">
            {legalLinks.map((link, i) => (
              <Link key={i} href={link.href} className="text-gray-400 hover:text-[#C9A24D] transition break-words">
                {link.name}
              </Link>
            ))}
          </div> */}
        </div>
      </div>

      {open && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">

    <div className="relative w-[420px] bg-black border border-[#C9A24D]/40 rounded-xl shadow-xl p-8">

      <button
        onClick={() => setOpen(false)}
        className="absolute top-4 right-4 text-gray-400 hover:text-white"
      >
        ✕
      </button>

      <h2 className="text-white text-xl font-semibold mb-6">
        Book a Consultation
      </h2>

<form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
  value={formData.name}
  onChange={handleChange}
          placeholder="Full Name"
          className="w-full bg-transparent border border-gray-700 px-3 py-2 rounded text-white text-sm"
        />

        <input
          type="email"
          name="email"
  value={formData.email}
  onChange={handleChange}
          placeholder="Email Address"
          className="w-full bg-transparent border border-gray-700 px-3 py-2 rounded text-white text-sm"
        />

        <input
          type="text"
          name="phone"
  value={formData.phone}
  onChange={handleChange}
          placeholder="Phone Number"
          className="w-full bg-transparent border border-gray-700 px-3 py-2 rounded text-white text-sm"
        />

        <input
          type="text"
          name="city"
  value={formData.city}
  onChange={handleChange}
          placeholder="City"
          className="w-full bg-transparent border border-gray-700 px-3 py-2 rounded text-white text-sm"
        />

        <textarea
        name="legalConcern"
  value={formData.legalConcern}
  onChange={handleChange} 
          placeholder="Briefly describe your legal concern..."
          className="w-full bg-transparent border border-gray-700 px-3 py-2 rounded text-white text-sm"
        />

        <button className="w-full bg-[#C9A24D] hover:bg-[#b8902f] text-black font-semibold py-3 rounded">
          Book Consultation
        </button>
      </form>

    </div>
  </div>
)}

    </footer>
  );
}