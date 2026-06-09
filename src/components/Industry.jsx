
import { motion } from "framer-motion";

export default function Industry(){
  return(
    <section className="py-24">

      <div className="max-w-7xl mx-auto px-10 grid md:grid-cols-2 gap-20">

        <motion.img
          src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c"
          className="rounded-3xl"
          initial={{ opacity:0,scale:0.8 }}
          whileInView={{ opacity:1,scale:1 }}
        />

        <motion.div
          initial={{ opacity:0,x:100 }}
          whileInView={{ opacity:1,x:0 }}
        >
          <h2 className="text-6xl font-bold">
            Nuclear-grade standards
            across every site.
          </h2>

          <button className="mt-10 bg-black text-white px-8 py-4 rounded-full">
            Explore Industries
          </button>
        </motion.div>

      </div>

    </section>
  );
}