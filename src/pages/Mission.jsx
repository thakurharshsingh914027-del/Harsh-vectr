import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

import missionBanner from "../assets/mission-banner.jpg";
import Footer from "../components/Footer";
export default function Mission() {
  const [open, setOpen] = useState(0);

  const sections = [
    {
      number: "01",
      title: "The Friction",
      content:
        "Every day without qualified workers delays production schedules, impacts milestones, creates operational bottlenecks, and slows project completion.",
    },
    {
      number: "02",
      title: "The Risk",
      content:
        "Unfilled positions increase safety concerns, compliance exposure, quality risks, and uncertainty in critical environments.",
    },
    {
      number: "03",
      title: "The Cost",
      content:
        "Delayed projects result in lost revenue, budget overruns, commercial operation delays, and missed business opportunities.",
    },
    {
      number: "04",
      title: "The Solution",
      content:
        "VECTR rapidly deploys highly specialized professionals to keep your projects moving safely, efficiently, and on schedule.",
    },
  ];

  return (
    <>
      <section className="bg-[#f5f5f5]">

        {/* HERO */}
        <div className="max-w-[1600px] mx-auto px-8 pt-36">

          <div className="grid lg:grid-cols-2 gap-24 items-end mb-24">

            <div>
              <h1 className="
                text-[50px]
                md:text-[80px]
                lg:text-[100px]
                font-black
                leading-[0.9]
                text-[#020221]
              ">
                The Real Cost of an Empty Job Site
              </h1>
            </div>

            <div>
              <p className="
                text-[22px]
                leading-relaxed
                text-gray-600
                max-w-[700px]
              ">
                When a specialized project stalls, it's not just an open
                headcount — it's a compounding financial leak. Every hour
                spent waiting on specialized talent burns budget, pushes
                your commercial operation date, and threatens your ROI.
              </p>
            </div>

          </div>

          {/* BANNER */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-28"
          >
            <img
              src={missionBanner}
              alt=""
              className="
                w-full
                h-[650px]
                object-cover
                rounded-[40px]
              "
            />
          </motion.div>

          {/* ACCORDION */}
          <div className="pb-32">

            {sections.map((item, index) => (
              <div
                key={index}
                className="border-b border-gray-300"
              >
                <button
                  onClick={() =>
                    setOpen(open === index ? -1 : index)
                  }
                  className="
                    w-full
                    py-10
                    flex
                    items-center
                    justify-between
                    text-left
                  "
                >
                  <div className="flex items-center gap-8">

                    <span className="
                      text-[60px]
                      md:text-[80px]
                      text-gray-400
                    ">
                      {item.number}
                    </span>

                    <h2 className="
                      text-[42px]
                      md:text-[72px]
                      font-bold
                      text-[#020221]
                    ">
                      {item.title}
                    </h2>

                  </div>

                  <motion.span
                    animate={{
                      rotate: open === index ? 90 : 0,
                    }}
                    className="
                      text-5xl
                      text-blue-600
                    "
                  >
                    →
                  </motion.span>
                </button>

                <AnimatePresence>
                  {open === index && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="
                        pb-10
                        pl-[120px]
                        max-w-[1000px]
                      ">
                        <p className="
                          text-[24px]
                          text-gray-600
                          leading-relaxed
                        ">
                          {item.content}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            ))}

          </div>

        </div>

        {/* BRIDGE SECTION (MOVED TO BOTTOM) */}
        <section className="relative py-40 overflow-hidden">

          <div className="
            absolute inset-0
            flex items-center justify-center
            pointer-events-none
          ">
            <div className="
              absolute
              w-[1600px]
              h-[800px]
              border
              border-dashed
              border-gray-300
              rounded-full
            " />

            <div className="
              absolute
              w-[1000px]
              h-[1000px]
              border
              border-dashed
              border-gray-300
              rounded-full
            " />
          </div>

          <div className="
            relative z-10
            max-w-[1400px]
            mx-auto
            text-center
            px-8
          ">

            <div className="
              text-blue-600
              text-[80px]
              mb-8
            ">
              ➜
            </div>

            <h2 className="
              text-[55px]
              md:text-[85px]
              lg:text-[105px]
              font-black
              leading-[0.9]
              text-[#020221]
            ">
              We are the bridge between digital
              <br />
              intelligence and real world
              <br />
              infrastructure.
            </h2>

            <p className="
              mt-10
              text-[24px]
              text-gray-600
              max-w-[900px]
              mx-auto
              leading-relaxed
            ">
              Bureaucracy doesn't get to slow down the industries
              that power the world.
              <br />
              This isn't resource supply. It's engineered speed.
            </p>

            <div className="
              flex justify-center
              gap-6
              mt-12
            ">

              <Link
                to="/apply"
                className="
                  px-10 py-4
                  rounded-full
                  bg-gray-200
                  hover:bg-gray-300
                "
              >
                APPLY
              </Link>

              <Link
                to="/request-crews"
                className="
                  px-10 py-4
                  rounded-full
                  bg-[#020221]
                  text-white
                "
              >
                REQUEST CREWS
              </Link>

            </div>

          </div>

        </section>

      </section>

      {/* FOOTER NAVIGATION */}
     <Footer />
    </>
  );
}
// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link } from "react-router-dom";
// import missionBanner from "../assets/mission-banner.jpg";

// export default function Mission() {
//   const [open, setOpen] = useState(0);

//   const sections = [
//     {
//       number: "01",
//       title: "The Friction",
//       content:
//         "Every day without qualified workers delays production schedules, impacts milestones, creates operational bottlenecks, and slows project completion.",
//     },
//     {
//       number: "02",
//       title: "The Risk",
//       content:
//         "Unfilled positions increase safety concerns, compliance exposure, quality risks, and uncertainty in critical environments.",
//     },
//     {
//       number: "03",
//       title: "The Cost",
//       content:
//         "Delayed projects result in lost revenue, budget overruns, commercial operation delays, and missed business opportunities.",
//     },
//     {
//       number: "04",
//       title: "The Solution",
//       content:
//         "VECTR rapidly deploys highly specialized professionals to keep your projects moving safely, efficiently, and on schedule.",
//     },
//   ];

//   return (
//     <>
//       <section className="bg-[#f5f5f5] overflow-hidden">

//         {/* TOP HERO */}
//         <section className="relative py-32 overflow-hidden">

//           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

//             <div className="absolute w-[1400px] h-[700px] border border-dashed border-gray-300 rounded-full" />

//             <div className="absolute w-[900px] h-[900px] border border-dashed border-gray-300 rounded-full" />

//           </div>

//           <div className="relative z-10 max-w-[1200px] mx-auto text-center px-8">

//             <motion.div
//               initial={{ scale: 0.5, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               transition={{ duration: 0.8 }}
//               className="mb-10"
//             >
//               <div className="text-blue-600 text-[70px]">➜</div>
//             </motion.div>

//             <motion.h1
//               initial={{ opacity: 0, y: 40 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//               className="
//                 text-[42px]
//                 md:text-[64px]
//                 lg:text-[80px]
//                 font-black
//                 leading-[0.95]
//                 text-[#020221]
//               "
//             >
//               We are the bridge between digital
//               <br />
//               intelligence and real world
//               <br />
//               infrastructure.
//             </motion.h1>

//             <p
//               className="
//                 mt-10
//                 text-[20px]
//                 text-gray-600
//                 max-w-[900px]
//                 mx-auto
//                 leading-relaxed
//               "
//             >
//               Bureaucracy doesn't get to slow down the industries
//               that power the world. This isn't resource supply.
//               It's engineered speed.
//             </p>

//             <div className="flex justify-center gap-5 mt-10">
//               <Link
//                 to="/apply"
//                 className="
//                   px-10 py-4
//                   rounded-full
//                   bg-gray-200
//                   hover:bg-gray-300
//                   transition
//                 "
//               >
//                 APPLY
//               </Link>

//               <Link
//                 to="/request-crews"
//                 className="
//                   px-10 py-4
//                   rounded-full
//                   bg-[#020221]
//                   text-white
//                 "
//               >
//                 REQUEST CREWS
//               </Link>
//             </div>
//           </div>
//         </section>

//         {/* CONTENT AREA */}
//         <div className="max-w-[1600px] mx-auto px-8 pt-12 pb-24">

//           {/* HEADING SECTION */}
//           <div className="grid lg:grid-cols-2 gap-24 items-end mb-24">

//             <div>
//               <h1
//                 className="
//                   text-[50px]
//                   md:text-[80px]
//                   lg:text-[100px]
//                   font-black
//                   leading-[0.9]
//                   text-[#020221]
//                 "
//               >
//                 The Real Cost of an Empty Job Site
//               </h1>
//             </div>

//             <div>
//               <p className="text-[22px] text-gray-600 leading-relaxed">
//                 When a specialized project stalls, it's not just
//                 an open headcount — it's a compounding financial
//                 leak. Every hour spent waiting on specialized talent
//                 burns budget, pushes your commercial operation date,
//                 and threatens your ROI.
//               </p>
//             </div>

//           </div>

//           {/* BANNER */}
//           <div className="mb-24">
//             <img
//               src={missionBanner}
//               alt=""
//               className="
//                 w-full
//                 h-[650px]
//                 object-cover
//                 rounded-[40px]
//               "
//             />
//           </div>

//           {/* ACCORDION */}
//           <div>

//             {sections.map((item, index) => (
//               <div
//                 key={index}
//                 className="border-b border-gray-300"
//               >
//                 <button
//                   onClick={() =>
//                     setOpen(open === index ? -1 : index)
//                   }
//                   className="
//                     w-full
//                     py-10
//                     flex
//                     justify-between
//                     items-center
//                   "
//                 >
//                   <div className="flex items-center gap-8">

//                     <span
//                       className="
//                         text-[60px]
//                         text-gray-400
//                       "
//                     >
//                       {item.number}
//                     </span>

//                     <h2
//                       className="
//                         text-[40px]
//                         md:text-[64px]
//                         font-bold
//                         text-[#020221]
//                       "
//                     >
//                       {item.title}
//                     </h2>

//                   </div>

//                   <motion.span
//                     animate={{
//                       rotate: open === index ? 90 : 0,
//                     }}
//                     className="
//                       text-5xl
//                       text-blue-600
//                     "
//                   >
//                     →
//                   </motion.span>

//                 </button>

//                 <AnimatePresence>
//                   {open === index && (
//                     <motion.div
//                       initial={{
//                         height: 0,
//                         opacity: 0,
//                       }}
//                       animate={{
//                         height: "auto",
//                         opacity: 1,
//                       }}
//                       exit={{
//                         height: 0,
//                         opacity: 0,
//                       }}
//                       className="overflow-hidden"
//                     >
//                       <div className="pb-10 pl-[120px] max-w-[1000px]">
//                         <p className="text-[24px] text-gray-600">
//                           {item.content}
//                         </p>
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>

//               </div>
//             ))}

//           </div>

//         </div>
//       </section>

//       {/* FOOTER */}
//       <section className="bg-[#020221]">
//         <div className="overflow-hidden">
//           <h1 className="text-[22vw] font-black text-white text-center leading-none">
//             VECTR
//           </h1>
//         </div>
//       </section>
//     </>
//   );
// }
// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link } from "react-router-dom";

// import missionBanner from "../assets/mission-banner.jpg";

// export default function Mission() {
//   const [open, setOpen] = useState(0);

//   const sections = [
//     {
//       number: "01",
//       title: "The Friction",
//       content:
//         "Every day without qualified workers delays production schedules, impacts milestones, creates operational bottlenecks, and slows project completion.",
//     },
//     {
//       number: "02",
//       title: "The Risk",
//       content:
//         "Unfilled positions increase safety concerns, compliance exposure, quality risks, and uncertainty in critical environments.",
//     },
//     {
//       number: "03",
//       title: "The Cost",
//       content:
//         "Delayed projects result in lost revenue, budget overruns, commercial operation delays, and missed business opportunities.",
//     },
//     {
//       number: "04",
//       title: "The Solution",
//       content:
//         "VECTR rapidly deploys highly specialized professionals to keep your projects moving safely, efficiently, and on schedule.",
//     },
//   ];

//   return (
//     <>
//       <section className="bg-[#f5f5f5] min-h-screen pt-36 pb-24">
//         <div className="max-w-[1600px] mx-auto px-8">

//           {/* HERO */}
//           <div className="grid lg:grid-cols-2 gap-24 items-end mb-24">

//             <motion.div
//               initial={{ opacity: 0, y: 80 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8 }}
//             >
//               <h1
//                 className="
//                   text-[60px]
//                   md:text-[90px]
//                   lg:text-[110px]
//                   font-black
//                   leading-[0.9]
//                   tracking-[-4px]
//                   text-[#020221]
//                 "
//               >
//                 The Real Cost of an Empty Job Site
//               </h1>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, y: 80 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 1 }}
//             >
//               <p
//                 className="
//                   text-[22px]
//                   leading-relaxed
//                   text-gray-600
//                   max-w-[720px]
//                 "
//               >
//                 When a specialized project stalls, it's not just an open
//                 headcount — it's a compounding financial leak. Every hour
//                 spent waiting on specialized talent burns budget, pushes
//                 your commercial operation date, and threatens your ROI.
//                 We treat open slots as critical operational bottlenecks
//                 that need immediate, precise resolution.
//               </p>
//             </motion.div>

//           </div>

//           {/* BANNER */}
//           <motion.div
//             initial={{ opacity: 0, y: 80 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 1 }}
//             className="mb-24"
//           >
//             <img
//               src={missionBanner}
//               alt="Mission Banner"
//               className="
//                 w-full
//                 h-[650px]
//                 object-cover
//                 rounded-[40px]
//               "
//             />
//           </motion.div>

//           {/* ACCORDION */}
//           <div className="space-y-2">

//             {sections.map((item, index) => (
//               <div
//                 key={index}
//                 className="border-b border-gray-300"
//               >
//                 <button
//                   onClick={() =>
//                     setOpen(open === index ? -1 : index)
//                   }
//                   className="
//                     w-full
//                     py-10
//                     flex
//                     items-center
//                     justify-between
//                     text-left
//                   "
//                 >
//                   <div className="flex items-center gap-8">

//                     <span
//                       className="
//                         text-[60px]
//                         md:text-[72px]
//                         font-light
//                         text-gray-400
//                       "
//                     >
//                       {item.number}
//                     </span>

//                     <h2
//                       className="
//                         text-[42px]
//                         md:text-[70px]
//                         font-bold
//                         leading-none
//                         text-[#020221]
//                       "
//                     >
//                       {item.title}
//                     </h2>

//                   </div>

//                   <motion.span
//                     animate={{
//                       rotate: open === index ? 90 : 0,
//                     }}
//                     transition={{ duration: 0.3 }}
//                     className="
//                       text-5xl
//                       text-blue-600
//                     "
//                   >
//                     →
//                   </motion.span>

//                 </button>

//                 <AnimatePresence>
//                   {open === index && (
//                     <motion.div
//                       initial={{
//                         height: 0,
//                         opacity: 0,
//                       }}
//                       animate={{
//                         height: "auto",
//                         opacity: 1,
//                       }}
//                       exit={{
//                         height: 0,
//                         opacity: 0,
//                       }}
//                       transition={{
//                         duration: 0.4,
//                       }}
//                       className="overflow-hidden"
//                     >
//                       <div
//                         className="
//                           pb-10
//                           pl-[120px]
//                           max-w-[1000px]
//                         "
//                       >
//                         <p
//                           className="
//                             text-[24px]
//                             text-gray-600
//                             leading-relaxed
//                           "
//                         >
//                           {item.content}
//                         </p>
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>

//               </div>
//             ))}

//           </div>

//         </div>
//       </section>

//       {/* FOOTER NAVIGATION */}
//       <section className="bg-[#020221]">

//         <div className="grid md:grid-cols-3">

//           <Link
//             to="/industries"
//             className="
//               group
//               h-[220px]
//               border
//               border-gray-700
//               flex
//               items-center
//               justify-between
//               px-12
//               text-white
//               hover:bg-white
//               hover:text-[#020221]
//               transition-all
//               duration-500
//             "
//           >
//             <h2 className="text-5xl font-bold">
//               Our Industries
//             </h2>

//             <span className="text-6xl">
//               →
//             </span>
//           </Link>

//           <Link
//             to="/apply"
//             className="
//               group
//               h-[220px]
//               border
//               border-gray-700
//               flex
//               items-center
//               justify-between
//               px-12
//               text-white
//               hover:bg-white
//               hover:text-[#020221]
//               transition-all
//               duration-500
//             "
//           >
//             <h2 className="text-5xl font-bold">
//               Apply
//             </h2>

//             <span className="text-6xl">
//               →
//             </span>
//           </Link>

//           <Link
//             to="/request-crews"
//             className="
//               group
//               h-[220px]
//               border
//               border-gray-700
//               flex
//               items-center
//               justify-between
//               px-12
//               text-white
//               hover:bg-white
//               hover:text-[#020221]
//               transition-all
//               duration-500
//             "
//           >
//             <h2 className="text-5xl font-bold">
//               Request Crews
//             </h2>

//             <span className="text-6xl">
//               →
//             </span>
//           </Link>

//         </div>

//         {/* BIG VECTR */}
//         <div className="overflow-hidden">
//           <h1
//             className="
//               text-[22vw]
//               font-black
//               text-white
//               leading-none
//               text-center
//             "
//           >
//             VECTR
//           </h1>
//         </div>

//       </section>
//     </>
//   );
// }


