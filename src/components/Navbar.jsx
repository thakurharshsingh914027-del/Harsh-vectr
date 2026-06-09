import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#dfe8f2] px-10 py-6 flex justify-between items-center">

      <div className="flex gap-8">
        <Link to="/industries">OUR INDUSTRIES</Link>
        <Link to="/mission">OUR MISSION</Link>
      </div>

      <Link
        to="/"
        className="text-4xl font-black"
      >
        VECTR
      </Link>

      <div className="flex gap-4">

        <Link
          to="/apply"
          className="bg-gray-200 px-6 py-3 rounded-full"
        >
          APPLY
        </Link>

        <Link
          to="/request-crews"
          className="bg-[#020221] text-white px-6 py-3 rounded-full"
        >
          REQUEST CREWS
        </Link>

      </div>
    </nav>
  );
}
// export default function Navbar() {
//   return (
//     <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-10 py-6 bg-[#dfe8f2]">

//       <div className="flex gap-8">
//         <a href="#industries">OUR INDUSTRIES</a>
//         <a href="#mission">OUR MISSION</a>
//       </div>

//       <h1 className="text-4xl font-bold">VECTR</h1>

//       <div className="flex gap-4">
//         <a
//           href="#faq"
//           className="bg-gray-200 px-8 py-3 rounded-full"
//         >
//           APPLY
//         </a>

//         <a
//           href="#footer"
//           className="bg-[#020221] text-white px-8 py-3 rounded-full"
//         >
//           REQUEST CREWS
//         </a>
//       </div>

//     </nav>
//   );
// }