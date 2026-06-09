import { FaArrowRight } from "react-icons/fa";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="bg-[#010124] text-white">

      {/* CTA */}
      <section className="px-12 pt-24 pb-32">

        <h1
          className="
          max-w-[1400px]
          text-[70px]
          md:text-[110px]
          leading-[0.92]
          font-bold
        "
        >
          Staff your outage with fast response,
          and crews you can rely on.
        </h1>

        <button
          className="
          mt-12
          bg-white
          text-black
          px-8
          py-4
          rounded-full
        "
        >
          REQUEST CREWS
        </button>

      </section>

      {/* Navigation */}
      <div className="grid md:grid-cols-3 border-t border-[#1f1f45]">

        {[
          "Our Industries",
          "Our Mission",
          "Apply",
        ].map((item) => (
          <div
            key={item}
            className="
            group
            h-[220px]
            border-r
            border-[#1f1f45]
            flex
            items-center
            px-12
            cursor-pointer
            transition-all
            duration-500
            hover:bg-white
            hover:text-[#010124]
          "
          >
            <div className="flex justify-between w-full">

              <h2 className="text-5xl font-semibold">
                {item}
              </h2>

              <FaArrowRight
                size={42}
                className="
                text-blue-600
                transition-all
                duration-500
                group-hover:translate-x-5
              "
              />

            </div>
          </div>
        ))}

      </div>

      {/* Bottom */}
      <div className="relative overflow-hidden">

        <h1
          className="
          text-[30vw]
          leading-none
          font-black
          tracking-[-0.08em]
          text-[#f2f2f2]
          px-4
        "
        >
          VECTR
        </h1>

        <div
          className="
          absolute
          bottom-8
          left-12
          right-12
          flex
          justify-between
          text-gray-400
          text-sm
        "
        >
          <p>© 2026 Vectr, Inc.</p>

          <div className="flex gap-8">
            <a href="#">Privacy Policy</a>
            <a href="#">ToS</a>
            <a href="#">Made by Utsubo</a>
          </div>

        </div>

      </div>

    </footer>
  );
}