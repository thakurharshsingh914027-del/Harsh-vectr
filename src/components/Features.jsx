// src/components/Features.jsx

import { motion } from "framer-motion";
import { FaBolt, FaGlobe, FaUsers, FaFileAlt } from "react-icons/fa";

const features = [
  {
    icon: <FaBolt />,
    title: "Rapid Activation",
    text: "We believe speed is a skill. Our platform uses machine learning to turn staffing into instant logistics, deploying a precisely matched workforce the moment demand strikes.",
  },
  {
    icon: <FaGlobe />,
    title: "Rigorous Selection",
    text: "Geography is a core metric. Our engine uses AI to find and contact qualified talent within defined radii, securing top local contractors first.",
  },
  {
    icon: <FaUsers />,
    title: "100% Verified Before Arrival",
    text: "We use a Zero-Trust verification model with secure API integrations to run automated background checks and compliance verification.",
  },
  {
    icon: <FaFileAlt />,
    title: "Controlled Outcomes",
    text: "We guarantee controlled outcomes by managing staffing's biggest variables—cost, compliance, mobilization, and safety.",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 120,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Features() {
  return (
    <section className="bg-[#f3f3f3] py-24 overflow-hidden">
      <div className="max-w-[1700px] mx-auto px-8">

        {/* Heading Animation */}
        <motion.h2
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-[60px] md:text-[90px] leading-[0.95] font-bold text-[#020221] mb-24"
        >
          Designed for today's operations,
          <br />
          beyond legacy staffing workflows.
        </motion.h2>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="grid md:grid-cols-4 border-l border-gray-300"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                y: -10,
              }}
              className="border-r border-gray-300 px-8 py-12"
            >
              {/* Icon */}
              <div className="text-6xl text-[#020221] mb-10">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-4xl font-semibold text-[#020221] mb-6">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-xl leading-relaxed">
                {feature.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
// import { motion } from "framer-motion";

// const data=[
//   "Rapid Activation",
//   "Rigorous Selection",
//   "100% Verified Before Arrival",
//   "Controlled Outcomes"
// ];

// export default function Features(){
//   return(
//     <section className="py-24">

//       <div className="max-w-7xl mx-auto px-10">

//         <h2 className="text-6xl font-bold mb-16">
//           Designed for today's operations
//         </h2>

//         <div className="grid md:grid-cols-4 gap-8">

//           {data.map((item,index)=>(
//             <motion.div
//               key={index}
//               initial={{ opacity:0,y:50 }}
//               whileInView={{ opacity:1,y:0 }}
//               transition={{ duration:0.6 }}
//               className="border p-6 rounded-xl"
//             >
//               <h3 className="text-2xl font-bold">
//                 {item}
//               </h3>
//             </motion.div>
//           ))}

//         </div>

//       </div>

//     </section>
//   );
// }