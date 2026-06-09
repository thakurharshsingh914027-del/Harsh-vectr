
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Apply() {
  const industries = [
    {
      title: "Nuclear Power",
      desc: "Specialized staffing for outage support and nuclear operations.",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e",
    },
    {
      title: "Data Centers",
      desc: "Experienced professionals for mission-critical facilities.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    },
    {
      title: "Gas",
      desc: "Reliable workforce solutions for gas infrastructure projects.",
      image: "https://images.unsplash.com/photo-1509395176047-4a66953fd231",
    },
    {
      title: "Semiconductor",
      desc: "Skilled technicians supporting advanced manufacturing.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    },
  ];

  return (
    <div className="bg-[#f5f5f5] text-[#020221]">

      {/* HERO */}
      <section className="pt-40 pb-32 px-8">
        <div className="max-w-7xl mx-auto">

          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="
              text-[70px]
              md:text-[120px]
              font-black
              leading-[0.9]
            "
          >
            Great projects rely
            <br />
            on great people.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="
              mt-10
              max-w-xl
              text-xl
              text-gray-600
              leading-relaxed
            "
          >
            We continuously source top industry talent,
            from engineers to precision millwrights.
            When work begins, the right team is already in place.
          </motion.p>

        </div>
      </section>

      {/* HERO IMAGE */}
      <section className="px-8 pb-24">
        <div className="max-w-7xl mx-auto">

          <motion.img
            initial={{ opacity: 0, scale: 1.05 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758"
            alt=""
            className="
              w-full
              h-[600px]
              object-cover
              rounded-[40px]
            "
          />

        </div>
      </section>

      {/* GET ON OUR RADAR */}
      <section className="bg-[#020221] text-white py-32">
        <div className="max-w-7xl mx-auto px-8">

          <motion.h2
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-7xl font-black"
          >
            Get on our Radar
          </motion.h2>

          <p className="mt-8 text-xl max-w-2xl text-gray-300">
            Join our talent network and stay connected to
            opportunities across nuclear power, data centers,
            gas infrastructure and semiconductor manufacturing.
          </p>

        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {industries.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -10 }}
                className="
                  bg-white
                  rounded-[30px]
                  overflow-hidden
                  shadow-sm
                "
              >
                <img
                  src={item.image}
                  alt=""
                  className="
                    w-full
                    h-[250px]
                    object-cover
                  "
                />

                <div className="p-8">

                  <h3 className="text-3xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-gray-600">
                    {item.desc}
                  </p>

                </div>
              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* APPLICATION FORM */}
      <section className="pb-32 px-8">
        <div className="max-w-5xl mx-auto">

          <div className="bg-white rounded-[40px] p-12">

            <h2 className="text-6xl font-black mb-10">
              Apply Now
            </h2>

            <form className="space-y-6">

              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="text"
                  placeholder="Full Name"
                  className="border rounded-full px-6 py-4"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="border rounded-full px-6 py-4"
                />

              </div>

              <input
                type="text"
                placeholder="Phone Number"
                className="w-full border rounded-full px-6 py-4"
              />

              <select className="w-full border rounded-full px-6 py-4">
                <option>Select Industry</option>
                <option>Nuclear</option>
                <option>Data Centers</option>
                <option>Gas</option>
                <option>Semiconductor</option>
              </select>

              <textarea
                rows="5"
                placeholder="Tell us about your experience"
                className="
                  w-full
                  border
                  rounded-[30px]
                  px-6
                  py-4
                "
              />

              <input
                type="file"
                className="w-full border rounded-full px-6 py-4"
              />

              <button
                className="
                  bg-[#020221]
                  text-white
                  px-12
                  py-5
                  rounded-full
                  font-semibold
                "
              >
                Submit Application
              </button>

            </form>

          </div>

        </div>
      </section>

      {/* FOOTER NAV */}
      <section className="bg-[#020221]">

        <div className="grid md:grid-cols-3">

          <Link
            to="/industries"
            className="
              h-[220px]
              border
              border-gray-700
              text-white
              flex
              items-center
              justify-between
              px-12
              hover:bg-white
              hover:text-[#020221]
              transition
            "
          >
            <h2 className="text-5xl font-bold">
              Our Industries
            </h2>

            <span className="text-6xl">→</span>
          </Link>

          <Link
            to="/mission"
            className="
              h-[220px]
              border
              border-gray-700
              text-white
              flex
              items-center
              justify-between
              px-12
              hover:bg-white
              hover:text-[#020221]
              transition
            "
          >
            <h2 className="text-5xl font-bold">
              Our Mission
            </h2>

            <span className="text-6xl">→</span>
          </Link>

          <Link
            to="/request-crews"
            className="
              h-[220px]
              border
              border-gray-700
              text-white
              flex
              items-center
              justify-between
              px-12
              hover:bg-white
              hover:text-[#020221]
              transition
            "
          >
            <h2 className="text-5xl font-bold">
              Request Crews
            </h2>

            <span className="text-6xl">→</span>
          </Link>

        </div>

        <div className="flex justify-center overflow-hidden">

          <motion.h1
            initial={{ opacity: 0, y: 120 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="
              text-[18vw]
              font-black
              text-white
              leading-none
              text-center
            "
          >
            VECTR
          </motion.h1>

        </div>

      </section>

    </div>
  );
}


