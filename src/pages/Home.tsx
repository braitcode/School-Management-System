import React, { FC } from "react";
const HomeNav = React.lazy(() => import("../ui/navs/HomeNav"));
import shapeBg from "../assets/images/Shape.png";
import { Link } from "react-router-dom";
const Home: FC = () => {
  return (
    <div className="relative h-screen bg-blue-800 flex flex-col overflow-hidden">
      {/* Background Shape Layer */}
      <div
        className="absolute inset-0 bg-no-repeat bg-cover bg-center z-0"
        style={{ backgroundImage: `url(${shapeBg})` }}
      ></div>

      {/* Navigation at the top */}
      <header className="relative z-10">
        <HomeNav />
      </header>

      {/* Center Content */}
      <div className="flex flex-col flex-grow">
        <main className="flex-1 flex items-center justify-center text-center z-40">
          <div className="flex flex-col gap-6 md:w-2/3">
            <h1 className="text-white text-6xl lg:text-[45px] text-h1 leading-tight lg:tracking-wide font-extrabold mb-5">
              Let's Bring Those Great Ideas to life  Effortlessly
            </h1>
            <p className="text-white md:text-4xl px-2 lg:px-8">
              Turn your vision into reality with seamless execution and expert
              guidance. Build, launch, and scale your ideas with ease.
            </p>
            <Link to="/admin/employees">
              <button className="px-16 py-6 lg:w-[185px] text-center text-lg md:text-2xl font-poppins border border-fade-gray rounded-full bg-blue-950 hover:bg-blue-800 text-white">
                Try Now
              </button>
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Home;
