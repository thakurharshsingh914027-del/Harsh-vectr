import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-[120vh] bg-[#dfe8f2] overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#dfe8f2] to-[#d7e2ec]" />

      {/* Center Content */}
      <div className="relative z-10 max-w-[1600px] mx-auto pt-32">

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="
            text-center
            font-black
            text-[#020221]
            leading-[0.85]
            text-[90px]
            md:text-[140px]
            lg:text-[180px]
          "
        >
          The New Standard
          <br />
          in Staffing
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="
            text-center
            text-[#020221]
            text-xl
            md:text-3xl
            max-w-5xl
            mx-auto
            mt-10
          "
        >
          AI driven speed. Expert curation.
          <br />
          We mobilize verified crews to protect your schedule and
          your bottom line in high-consequence environments.
        </motion.p>

        <div className="text-center mt-16">
          <button className="border-b-2 border-[#020221] pb-2 font-medium">
            SCROLL TO DISCOVER OUR PROCESS
          </button>
        </div>
      </div>

      {/* Floating Objects */}
      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="
          absolute
          left-[10%]
          bottom-[20%]
          w-32
          h-32
          bg-white
          rounded-3xl
          shadow-2xl
        "
      />

      <motion.div
        animate={{ y: [0, 25, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
        className="
          absolute
          right-[12%]
          top-[35%]
          w-40
          h-40
          bg-white
          rounded-3xl
          shadow-2xl
        "
      />

      <motion.div
        animate={{
          rotate: [0, 15, 0],
          y: [0, -20, 0]
        }}
        transition={{
          repeat: Infinity,
          duration: 7
        }}
        className="
          absolute
          bottom-[10%]
          right-[30%]
          w-28
          h-28
          bg-white/40
          rounded-2xl
        "
      />
    </section>
  );
}
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const steps = [
//   {
//     id: "01",
//     title: "Activation, simplified",
//     desc: "One call triggers mobilization."
//   },
//   {
//     id: "02",
//     title: "Cleared to count",
//     desc: "Verified workforce only."
//   },
//   {
//     id: "03",
//     title: "Proven field match",
//     desc: "AI matches crews to projects."
//   },
//   {
//     id: "04",
//     title: "Seamless arrival",
//     desc: "Workers arrive site-ready."
//   }
// ];

// export default function Hero() {
//   const [active, setActive] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActive((prev) => (prev + 1) % steps.length);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section className="bg-[#dfe8f2] min-h-screen">

//       <div className="max-w-[1600px] mx-auto flex items-center justify-between px-12 py-20">

//         <div className="w-[35%]">

//           {steps.map((step, index) => (
//             <div
//               key={step.id}
//               className="mb-8 cursor-pointer"
//               onClick={() => setActive(index)}
//             >
//               <div className="flex gap-6 items-center">

//                 <div
//                   className={`px-5 py-4 rounded-xl font-bold ${
//                     active === index
//                       ? "bg-white"
//                       : "bg-transparent"
//                   }`}
//                 >
//                   {step.id}
//                 </div>

//                 <h2
//                   className={`font-bold transition-all duration-500 ${
//                     active === index
//                       ? "text-5xl"
//                       : "text-2xl"
//                   }`}
//                 >
//                   {step.title}
//                 </h2>

//               </div>

//               {active === index && (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   className="ml-8 border-l-2 pl-8 mt-6"
//                 >
//                   <p className="text-xl text-gray-700">
//                     {step.desc}
//                   </p>
//                 </motion.div>
//               )}
//             </div>
//           ))}

//         </div>

//         <div className="w-[60%] relative">

//           <AnimatePresence mode="wait">

//             <motion.img
//               key={active}
//               src={`/step${active + 1}.png`}
//               initial={{
//                 opacity: 0,
//                 scale: 0.8,
//                 rotate: -10
//               }}
//               animate={{
//                 opacity: 1,
//                 scale: 1,
//                 rotate: 0
//               }}
//               exit={{
//                 opacity: 0,
//                 scale: 1.2
//               }}
//               transition={{
//                 duration: 0.8
//               }}
//               className="w-full"
//             />

//           </AnimatePresence>

//           <motion.div
//             animate={{
//               x: [0, 500]
//             }}
//             transition={{
//               repeat: Infinity,
//               duration: 2
//             }}
//             className="absolute top-1/2 left-0 h-2 w-40 bg-cyan-300 blur-md"
//           />

//         </div>

//       </div>

//     </section>
//   );
// }