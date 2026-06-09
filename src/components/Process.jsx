import { motion } from "framer-motion";

const steps = [
  "Activation, simplified",
  "Cleared to count",
  "Proven field match",
  "Seamless arrival"
];

export default function Process() {
  return (
    <section className="bg-[#dfe8f2] py-20">

      <div className="max-w-6xl mx-auto">

        {steps.map((step,index)=>(
          <motion.div
            key={index}
            initial={{ opacity:0,x:-50 }}
            whileInView={{ opacity:1,x:0 }}
            transition={{ duration:0.6 }}
            className="border-b py-10"
          >
            <span className="text-xl font-bold">
              0{index+1}
            </span>

            <h2 className="text-4xl font-bold mt-2">
              {step}
            </h2>
          </motion.div>
        ))}

      </div>

    </section>
  );
}