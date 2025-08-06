"use client";
import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-white px-6 py-16 md:px-20 flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden">
      
      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2 z-10 space-y-6">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
          <span className="text-gray-900">Best </span>
          <span className="text-teal-400">Website </span>
          <span className="text-teal-400">Development </span>
          <span className="text-gray-900">Company in Hyderabad</span>
        </h1>

        <div className="text-gray-700 text-base">
          <h3 className="uppercase text-sm font-semibold tracking-wide text-gray-600">
            About Our Company
          </h3>
          <p className="mt-2">
            Analogue is a Best mobile app development company in Hyderabad that
            specialises in creating and enhancing user experience through the
            design and development of mobile and web applications. Our focus
            lies in helping businesses expand and reach their specific customer
            base by collaborating with individuals and organisations to
            conceptualise and promote their products.
          </p>
        </div>

        {/* LOGOS */}
        <div className="flex items-center gap-6 mt-6 flex-wrap ">
          {[1, 2, 3, 4, 5].map((id) => (
            <Image
              key={id}
              src={`/ellipse${id}.png`}
              width={60}
              height={60}
              alt={`Logo ${id}`}
              className="rounded-full shadow-md"
            />
          ))}
        </div>

        {/* Social Icons (optional based on screenshot footer) */}
        <div className="mt-6 flex items-center gap-3 text-sm text-gray-600">
          <span>Follow Us</span>
          {/* Icons here */}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 relative flex justify-center items-center min-h-[600px]">
        {/* Center Mobile Image */}
        <Image
          src="/Main-mobile.png"
          width={270}
          height={600}
          alt="Mobile Mockup"
          className="z-10 rounded-xl shadow-l"
        />

        {/* Floating Cards */}
        <Image
          src="/logo1.png"
          alt="Top Left"
          width={230}
          height={280}
          className="absolute top-[15%] left-[-5%] rotate-[-10deg] rounded-xl shadow-l z-0"/>
        <Image
          src="/logo2.png"
          alt="Top Overlap Left"
          width={250}
          height={200}
          className="absolute top-[10%] left-[60%] rotate-[5deg] rounded-xl shadow-l z-10"/>

        {/* Floating Cards – Right side of mobile */}
        <Image
          src="/logo3.png"
          alt="Bottom Right"
          width={230}
          height={250}
          className="absolute bottom-[15%] right-[70%] rotate-[-5deg] rounded-xl shadow-l z-0"/>
        <Image
          src="/logo4.png"
          alt="Bottom Overlap Right"
          width={180}
          height={200}
          className="absolute bottom-[26%] right-[11%] rotate-[5deg] rounded-xl shadow-l z-10"/>
      </div>
    </main>
  );
}
