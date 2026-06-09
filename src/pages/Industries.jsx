import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import banner from "../assets/banner.jpg";

import nuclear from "../assets/nuclear.jpg";
import gas from "../assets/gas.jpg";
import datacenter from "../assets/datacenter.jpg";
import semiconductor from "../assets/semiconductor.jpg";

export default function Industries() {
  const industries = {
    nuclear: {
      title: "Nuclear Power",
      image: nuclear,
      heading: "Precision staffing for nuclear facilities and outages",
      jobs: [
        "Schedulers",
        "Welders",
        "Radiation Protection",
        "Scaffolders",
        "Administrative",
        "Boilermakers",
        "Electricians",
        "Pipefitters",
        "Supervisors",
      ],
    },

    gas: {
      title: "Gas",
      image: gas,
      heading: "Workforce solutions for gas infrastructure",
      jobs: [
        "Operators",
        "Inspectors",
        "Electricians",
        "Project Managers",
        "Mechanical Technicians",
        "Commissioning Specialists",
        "Safety Coordinators",
      ],
    },

    datacenter: {
      title: "Data Centers",
      image: datacenter,
      heading: "Mission-critical staffing for data centers",
      jobs: [
        "Fiber Technicians",
        "Network Engineers",
        "Commissioning Specialists",
        "Electricians",
        "QA/QC",
        "Project Managers",
        "Construction Leads",
      ],
    },

    semiconductor: {
      title: "Semiconductors",
      image: semiconductor,
      heading: "Talent for advanced manufacturing environments",
      jobs: [
        "Process Technicians",
        "Equipment Engineers",
        "Maintenance Specialists",
        "QA Engineers",
        "Manufacturing Leads",
        "Automation Technicians",
        "Cleanroom Operators",
      ],
    },
  };

  const [active, setActive] = useState("nuclear");
  const data = industries[active];

  return (
    <>
      <section className="bg-[#f5f5f5]">

        <div className="max-w-[1600px] mx-auto px-8 pt-36">

          {/* HERO */}
          <div className="min-h-[70vh] flex flex-col justify-center">

            <div className="grid lg:grid-cols-2 gap-20 items-end">

              <motion.div
                initial={{ opacity: 0, x: -80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
              >
                <h1
                  className="
                    text-[60px]
                    md:text-[90px]
                    lg:text-[110px]
                    font-black
                    leading-[0.9]
                    tracking-[-4px]
                    text-[#020221]
                    max-w-[850px]
                  "
                >
                  Staffing the World's
                  <br />
                  Critical Systems
                </h1>

                <button
                  className="
                    mt-14
                    w-14
                    h-14
                    rounded-xl
                    bg-[#020221]
                    text-white
                    text-2xl
                  "
                >
                  ↓
                </button>
              </motion.div>

              <div className="flex justify-end">
                <p
                  className="
                    text-[22px]
                    leading-relaxed
                    text-[#020221]
                    max-w-[620px]
                  "
                >
                  We specialize in high-stakes environments:
                  Nuclear Power, Gas Turbines, Data Centers,
                  and Semiconductors.
                </p>
              </div>

            </div>
          </div>

          {/* TOP BANNER */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mb-24"
          >
            <img
              src={banner}
              alt=""
              className="
                w-full
                h-[650px]
                object-cover
                rounded-[40px]
              "
            />
          </motion.div>

          {/* TITLE */}
          <div className="mb-20">
            <h2 className="text-[64px] font-bold text-[#020221]">
              Our Industries
            </h2>
          </div>

          {/* INDUSTRY CONTENT */}
          <div className="grid lg:grid-cols-[280px_1fr] gap-24 pb-32">

            {/* LEFT MENU */}
            <div>
              {Object.keys(industries).map((key) => (
                <button
                  key={key}
                  onClick={() => setActive(key)}
                  className={`
                    block
                    text-left
                    text-[28px]
                    font-semibold
                    mb-5
                    transition-all
                    duration-300
                    ${
                      active === key
                        ? "text-[#020221]"
                        : "text-gray-400 hover:text-[#020221]"
                    }
                  `}
                >
                  {industries[key].title}
                </button>
              ))}
            </div>

            {/* RIGHT CONTENT */}
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <img
                src={data.image}
                alt={data.title}
                className="
                  w-full
                  h-[450px]
                  object-cover
                  rounded-[35px]
                "
              />

              <h2
                className="
                  mt-14
                  text-[42px]
                  font-bold
                  text-[#020221]
                "
              >
                {data.heading}
              </h2>

              <div className="mt-12">
                {data.jobs.map((job, index) => (
                  <div
                    key={index}
                    className="
                      py-6
                      border-b
                      border-gray-300
                      text-[24px]
                      text-[#020221]
                    "
                  >
                    {job}
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <section className="bg-[#020221]">

        <div className="grid md:grid-cols-3">

          <Link
            to="/mission"
            className="
              h-[220px]
              border
              border-gray-700
              flex
              items-center
              justify-between
              px-12
              text-white
              hover:bg-white
              hover:text-[#020221]
              transition-all
            "
          >
            <h2 className="text-5xl font-bold">
              Our Mission
            </h2>

            <span className="text-6xl">→</span>
          </Link>

          <Link
            to="/apply"
            className="
              h-[220px]
              border
              border-gray-700
              flex
              items-center
              justify-between
              px-12
              text-white
              hover:bg-white
              hover:text-[#020221]
              transition-all
            "
          >
            <h2 className="text-5xl font-bold">
              Apply
            </h2>

            <span className="text-6xl">→</span>
          </Link>

          <Link
            to="/request-crews"
            className="
              h-[220px]
              border
              border-gray-700
              flex
              items-center
              justify-between
              px-12
              text-white
              hover:bg-white
              hover:text-[#020221]
              transition-all
            "
          >
            <h2 className="text-5xl font-bold">
              Request Crews
            </h2>

            <span className="text-6xl">→</span>
          </Link>

        </div>

        <div className="overflow-hidden">
          <h1
            className="
              text-[22vw]
              font-black
              text-white
              leading-none
              text-center
            "
          >
            VECTR
          </h1>
        </div>

      </section>
    </>
  );
}

// import { useState } from "react";
// import {
//     motion,
//     useScroll,
//     useTransform,
// } from "framer-motion";
// import { Link } from "react-router-dom";

// import banner from "../assets/banner.jpg";

// import nuclear from "../assets/nuclear.jpg";
// import gas from "../assets/gas.jpg";
// import datacenter from "../assets/datacenter.jpg";
// import semiconductor from "../assets/semiconductor.jpg";

// export default function Industries() {
//     const industries = {
//         nuclear: {
//             title: "Nuclear Power",
//             image: nuclear,
//             heading: "Precision staffing for nuclear facilities and outages",
//             jobs: [
//                 "Schedulers",
//                 "Welders",
//                 "Radiation Protection",
//                 "Scaffolders",
//                 "Administrative",
//                 "Boilermakers",
//                 "Electricians",
//                 "Pipefitters",
//                 "Supervisors",
//             ],
//         },

//         gas: {
//             title: "Gas",
//             image: gas,
//             heading: "Workforce solutions for gas infrastructure",
//             jobs: [
//                 "Operators",
//                 "Inspectors",
//                 "Electricians",
//                 "Project Managers",
//                 "Mechanical Technicians",
//                 "Commissioning Specialists",
//                 "Safety Coordinators",
//             ],
//         },

//         datacenter: {
//             title: "Data Centers",
//             image: datacenter,
//             heading: "Mission-critical staffing for data centers",
//             jobs: [
//                 "Fiber Technicians",
//                 "Network Engineers",
//                 "Commissioning Specialists",
//                 "Electricians",
//                 "QA/QC",
//                 "Project Managers",
//                 "Construction Leads",
//             ],
//         },

//         semiconductor: {
//             title: "Semiconductors",
//             image: semiconductor,
//             heading: "Talent for advanced manufacturing environments",
//             jobs: [
//                 "Process Technicians",
//                 "Equipment Engineers",
//                 "Maintenance Specialists",
//                 "QA Engineers",
//                 "Manufacturing Leads",
//                 "Automation Technicians",
//                 "Cleanroom Operators",
//             ],
//         },
//     };
//     const { scrollY } = useScroll();

//     const rotate = useTransform(
//         scrollY,
//         [0, 500],
//         [-8, 0]
//     );

//     const y = useTransform(
//         scrollY,
//         [0, 500],
//         [0, 80]
//     );

//     const opacity = useTransform(
//         scrollY,
//         [0, 300],
//         [0.4, 1]
//     );
//     const [active, setActive] = useState("nuclear");
//     const data = industries[active];

//     return (
//         <>
//             <section className="bg-[#f5f5f5]">
//                 <div className="max-w-[1600px] mx-auto px-8 pt-36">

//                     {/* HERO */}
//                     <div className="grid lg:grid-cols-2 gap-20 items-end">
//                         <motion.h1
//                             style={{
//                                 rotate,
//                                 y,
//                                 opacity,
//                             }}
//                             className="
//                                        text-[60px]
//                                        md:text-[100px]
//                                        lg:text-[120px]
//                                            font-black
//                                         leading-[0.9]
//                                            text-[#8f8f9d]
//                                     "
//                         >
//                             Staffing the World's
//                             <br />
//                             Critical Systems
//                         </motion.h1>

//                         <div className="flex items-end justify-end">
//                             <p className="text-[22px] text-gray-600 max-w-[600px]">
//                                 We specialize in high-stakes environments:
//                                 Nuclear Power, Gas Turbines, Data Centers,
//                                 and Semiconductors.
//                             </p>
//                         </div>
//                     </div>

//                     {/* LARGE TOP BANNER */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 80 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ duration: 0.8 }}
//                         className="mt-24"
//                     >
//                         <img
//                             src={banner}
//                             alt=""
//                             className="w-full h-[600px] object-cover rounded-[40px]"
//                         />
//                     </motion.div>

//                     {/* TITLE */}
//                     <div className="mt-24 mb-20">
//                         <h2 className="text-[60px] font-bold text-[#020221]">
//                             Our Industries
//                         </h2>
//                     </div>

//                     {/* CONTENT */}
//                     <div className="grid lg:grid-cols-[320px_1fr] gap-24 pb-32">

//                         {/* LEFT MENU */}
//                         <div>
//                             {Object.keys(industries).map((key) => (
//                                 <button
//                                     key={key}
//                                     onClick={() => setActive(key)}
//                                     className={`block text-left text-[42px] font-semibold mb-4 transition-all duration-300 ${active === key
//                                         ? "text-[#020221]"
//                                         : "text-gray-400 hover:text-[#020221]"
//                                         }`}
//                                 >
//                                     {industries[key].title}
//                                 </button>
//                             ))}
//                         </div>

//                         {/* RIGHT CONTENT */}
//                         <motion.div
//                             key={active}
//                             initial={{ opacity: 0 }}
//                             animate={{ opacity: 1 }}
//                         >

//                             {/* SMALL INDUSTRY BANNER */}
//                             <img
//                                 src={data.image}
//                                 alt={data.title}
//                                 className="w-full h-[420px] object-cover rounded-[35px]"
//                             />

//                             <h2 className="mt-14 text-[58px] font-bold text-[#020221]">
//                                 {data.heading}
//                             </h2>

//                             <div className="mt-12">
//                                 {data.jobs.map((job, index) => (
//                                     <div
//                                         key={index}
//                                         className="py-7 border-b border-gray-300 text-[34px] text-[#020221]"
//                                     >
//                                         {job}
//                                     </div>
//                                 ))}
//                             </div>

//                         </motion.div>
//                     </div>
//                 </div>
//             </section>

//             {/* FOOTER NAVIGATION */}
//             <section className="bg-[#020221]">
//                 <div className="grid md:grid-cols-3">

//                     <Link
//                         to="/mission"
//                         className="group h-[220px] border border-gray-700 flex items-center justify-between px-12 text-white hover:bg-white hover:text-[#020221] transition-all duration-500"
//                     >
//                         <h2 className="text-5xl font-bold">Our Mission</h2>
//                         <span className="text-6xl group-hover:translate-x-3 transition">
//                             →
//                         </span>
//                     </Link>

//                     <Link
//                         to="/apply"
//                         className="group h-[220px] border border-gray-700 flex items-center justify-between px-12 text-white hover:bg-white hover:text-[#020221] transition-all duration-500"
//                     >
//                         <h2 className="text-5xl font-bold">Apply</h2>
//                         <span className="text-6xl group-hover:translate-x-3 transition">
//                             →
//                         </span>
//                     </Link>

//                     <Link
//                         to="/request-crews"
//                         className="group h-[220px] border border-gray-700 flex items-center justify-between px-12 text-white hover:bg-white hover:text-[#020221] transition-all duration-500"
//                     >
//                         <h2 className="text-5xl font-bold">Request Crews</h2>
//                         <span className="text-6xl group-hover:translate-x-3 transition">
//                             →
//                         </span>
//                     </Link>

//                 </div>

//                 <div className="overflow-hidden">
//                     <h1 className="text-[22vw] font-black text-white leading-none text-center">
//                         VECTR
//                     </h1>
//                 </div>
//             </section>
//         </>
//     );
// }
