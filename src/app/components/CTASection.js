
// // "use client";

// // import { motion } from "framer-motion";
// // import Link from "next/link";
// // import { FaPhoneAlt } from "react-icons/fa";

// // export default function CTASection() {

// //   /* ANIMATION */
// //   const container = {
// //     hidden: { opacity: 0, y: 40 },
// //     show: {
// //       opacity: 1,
// //       y: 0,
// //       transition: {
// //         duration: 0.8,
// //         ease: "easeOut"
// //       }
// //     }
// //   };

// //   return (

// //     <section className="relative bg-black text-white py-20 px-6 overflow-hidden">

// //       {/* GOLD GLOW */}
// //       <div className="absolute left-1/2 -translate-x-1/2 top-[-120px] w-[500px] h-[500px] bg-[#C9A24D]/10 blur-[140px] rounded-full" />

// //       <motion.div
// //         variants={container}
// //         initial="hidden"
// //         whileInView="show"
// //         viewport={{ once: true }}
// //         className="relative max-w-4xl mx-auto text-center"
// //       >

// //         {/* HEADLINE */}
// //         <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
// //           Get Immediate Legal Help from Experienced Advocates
// //         </h2>


// //         {/* SUBTEXT */}
// //         <p className="text-gray-400 text-lg mb-4">
// //           Confidential legal consultation for corporate, civil, family, criminal, and property matters.
// //         </p>


// //         {/* RESPONSE LINE */}
// //         <p className="text-[#C9A24D] text-sm mb-10 font-medium">
// //           Response within 24 hours guaranteed.
// //         </p>


// //         {/* CTA BUTTONS */}
// //         <div className="flex flex-wrap justify-center gap-4">
// //           {/* REQUEST CALLBACK */}
// //           <Link href="/contact-us">
// //             <button className="border border-[#C9A24D] text-[#C9A24D] px-7 py-3 font-semibold rounded-md hover:bg-[#C9A24D] hover:text-black transition duration-300">
// //               Request Callback
// //             </button>
// //           </Link>


// //           {/* BOOK CONSULTATION */}
// //           <Link href="/contact-us">
// //             <button className="bg-[#C9A24D] text-black px-7 py-3 font-semibold rounded-md hover:scale-105 transition duration-300 shadow-lg">
// //               Book Confidential Consultation
// //             </button>
// //           </Link>
// //         </div>
// //         {/* TRUST LINE */}
// //         <p className="text-gray-500 text-sm mt-8">
// //           All matters handled with complete confidentiality and legal discretion.
// //         </p>
// //       </motion.div>
// //     </section>
// //   );

// // }


// "use client";

// import { motion } from "framer-motion";
// import Link from "next/link";

// export default function CTASection() {

//   const container = {
//     hidden: { opacity: 0, y: 40 },
//     show: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.8, ease: "easeOut" }
//     }
//   };

//   return (
//     <section className="relative bg-black text-white py-20 px-6 overflow-hidden">

//       {/* GOLD GLOW */}
//       <div className="absolute left-1/2 -translate-x-1/2 top-[-120px] w-[500px] h-[500px] bg-[#C9A24D]/10 blur-[140px] rounded-full" />

//       <motion.div
//         variants={container}
//         initial="hidden"
//         whileInView="show"
//         viewport={{ once: true }}
//         className="relative max-w-4xl mx-auto text-center"
//       >

//         {/* HEADLINE */}
//         <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
//           Get Immediate Legal Help from Experienced Advocates
//         </h2>

//         {/* SUBTEXT */}
//         <p className="text-gray-400 text-lg mb-4">
//           Confidential legal consultation for corporate, civil, family, criminal, and property matters.
//         </p>

//         {/* RESPONSE LINE */}
//         <p className="text-[#C9A24D] text-sm mb-10 font-medium">
//           Response within 24 hours guaranteed.
//         </p>

//         {/* CTA BUTTONS */}
//         <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
//           {/* REQUEST CALLBACK */}
//           <Link href="/contact-us">
//             <button className="w-full sm:w-auto border border-[#C9A24D] text-[#C9A24D] px-5 py-3 font-semibold rounded-md hover:bg-[#C9A24D] hover:text-black transition duration-300">
//               Request Callback
//             </button>
//           </Link>

//           {/* BOOK CONSULTATION */}
//           <Link href="/contact-us">
//             <button className="w-full sm:w-auto bg-[#C9A24D] text-black px-5 py-3 font-semibold rounded-md hover:scale-105 transition duration-300 shadow-lg">
//               Book Confidential Consultation
//             </button>
//           </Link>
//         </div>

//         {/* TRUST LINE */}
//         <p className="text-gray-500 text-sm mt-8">
//           All matters handled with complete confidentiality and legal discretion.
//         </p>
//       </motion.div>
//     </section>
//   );
// }


"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CTASection() {

  const container = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section className="relative bg-black text-white py-20 px-6 overflow-hidden">

      {/* GOLD GLOW */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[-120px] w-[500px] h-[500px] bg-[#C9A24D]/10 blur-[140px] rounded-full" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative max-w-4xl mx-auto text-center"
      >

        {/* HEADLINE */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
          Get Immediate Legal Help from Experienced Advocates
        </h2>

        {/* SUBTEXT */}
        <p className="text-gray-400 text-lg mb-4">
          Confidential legal consultation for corporate, civil, family, criminal, and property matters.
        </p>

        {/* RESPONSE LINE */}
        <p className="text-[#C9A24D] text-sm mb-10 font-medium">
          Response within 24 hours guaranteed.
        </p>

        {/* CTA BUTTONS */}
        {/* CTA BUTTONS */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-6 w-full">

          {/* REQUEST CALLBACK */}
          <Link href="tel: +917019504495" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto min-w-[200px] px-6 sm:px-8 py-3 border border-[#C9A24D] text-[#C9A24D] font-medium rounded-lg hover:bg-[#C9A24D] hover:text-black transition-all duration-300 cursor-pointer">
              Request Callback
            </button>
          </Link>

          {/* BOOK CONSULTATION */}
          <Link href="/contact-us" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto min-w-[220px] px-6 sm:px-8 py-3 bg-[#C9A24D] text-black font-medium rounded-lg hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer">
              Book Confidential Consultation
            </button>
          </Link>
        </div>
        {/* TRUST LINE */}
        <p className="text-gray-500 text-sm mt-8">
          All matters handled with complete confidentiality and legal discretion.
        </p>
      </motion.div>
    </section>
  );
}