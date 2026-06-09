import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function RequestCrews() {
    return (
        <div className="bg-[#f4f4f4] min-h-screen pt-32">

            {/* Top Section */}
            <section className="grid lg:grid-cols-2 border-t border-gray-300">

                {/* Left Content */}
                <div className="p-12 border-r border-gray-300">

                    <h1 className="text-[80px] md:text-[100px] font-black leading-none text-[#020221]">
                        Request Crews
                    </h1>

                    <div className="mt-16 text-[#020221] space-y-10">

                        <p className="text-[22px] leading-relaxed max-w-xl">
                            Critical outages don't wait.
                            Contact Vectr 24/7 to mobilize a specialized team
                            to your site immediately.
                        </p>

                        <p className="text-[22px]">
                            Tell us your scope; we'll handle the scale.
                        </p>

                    </div>

                </div>

                {/* Right Form */}
                <div className="p-12">

                    <form className="space-y-6">

                        <div className="grid md:grid-cols-2 gap-4">

                            <input
                                type="text"
                                placeholder="First Name"
                                className="border rounded-full px-6 py-4 w-full"
                            />

                            <input
                                type="text"
                                placeholder="Last Name"
                                className="border rounded-full px-6 py-4 w-full"
                            />

                        </div>

                        <input
                            type="text"
                            placeholder="Company Name"
                            className="border rounded-full px-6 py-4 w-full"
                        />

                        <input
                            type="email"
                            placeholder="Work Email"
                            className="border rounded-full px-6 py-4 w-full"
                        />

                        <input
                            type="text"
                            placeholder="Contact Number"
                            className="border rounded-full px-6 py-4 w-full"
                        />

                        <textarea
                            rows="5"
                            placeholder="Project Details"
                            className="border rounded-3xl px-6 py-4 w-full"
                        />

                        <button
                            type="submit"
                            className="
                w-full
                bg-[#020221]
                text-white
                py-5
                rounded-full
                text-lg
                font-semibold
                hover:opacity-90
                transition
              "
                        >
                            SUBMIT
                        </button>

                    </form>

                </div>

            </section>

            {/* Footer Navigation */}
            <section className="bg-[#020221] mt-24">

                <div className="grid md:grid-cols-3 border-t border-gray-700">

                    {/* Industries */}
                    <Link to="/industries">

                        <motion.div
                            whileHover={{
                                backgroundColor: "#ffffff",
                                color: "#020221",
                            }}
                            transition={{ duration: 0.3 }}
                            className="
                h-[240px]
                flex
                items-center
                justify-between
                px-14
                border-r
                border-gray-700
                text-white
                cursor-pointer
              "
                        >
                            <h2 className="text-5xl font-bold">
                                Our Industries
                            </h2>

                            <motion.span
                                whileHover={{ x: 20 }}
                                className="text-6xl"
                            >
                                →
                            </motion.span>
                        </motion.div>

                    </Link>

                    {/* Mission */}
                    <Link to="/mission">

                        <motion.div
                            whileHover={{
                                backgroundColor: "#ffffff",
                                color: "#020221",
                            }}
                            transition={{ duration: 0.3 }}
                            className="
                h-[240px]
                flex
                items-center
                justify-between
                px-14
                border-r
                border-gray-700
                text-white
                cursor-pointer
              "
                        >
                            <h2 className="text-5xl font-bold">
                                Our Mission
                            </h2>

                            <motion.span
                                whileHover={{ x: 20 }}
                                className="text-6xl"
                            >
                                →
                            </motion.span>
                        </motion.div>

                    </Link>

                    {/* Apply */}
                    <Link to="/apply">

                        <motion.div
                            whileHover={{
                                backgroundColor: "#ffffff",
                                color: "#020221",
                            }}
                            transition={{ duration: 0.3 }}
                            className="
                h-[240px]
                flex
                items-center
                justify-between
                px-14
                text-white
                cursor-pointer
              "
                        >
                            <h2 className="text-5xl font-bold">
                                Apply
                            </h2>

                            <motion.span
                                whileHover={{ x: 20 }}
                                className="text-6xl"
                            >
                                →
                            </motion.span>
                        </motion.div>

                    </Link>

                </div>

                {/* Huge VECTR */}
                {/* Huge VECTR */}
                <motion.div
                    initial={{ opacity: 0, y: 120 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="w-full flex justify-center overflow-hidden"
                >
                    <h1
                        className="
                                   text-[18vw]
                                    font-black
                                   leading-none
                                      text-white
                                       text-center
                                       pt-8
                                    "
                    >
                        VECTR
                    </h1>
                </motion.div>
            </section>

        </div>
    );
}



