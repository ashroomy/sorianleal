import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans items-center justify-items-center min-h-screen pb-20 gap-4">
      <div className="h-full relative w-full">
        <h1 className="absolute inline-block text-shadow-lg top-[10%] transform -translate-x-1/2  left-1/2 text-4xl sm:text-5xl font-extrabold text-center sm:text-left">
           Under construction
        </h1>
        <img
          className="w-full h-full object-cover"
          src="/bg.png"
          alt="Next.js logo"
        />
      </div>
      <div className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start mt-10">
        <p className="text-lg text-center sm:text-left">
          We're working hard to bring you an amazing experience. Stay tuned for
          updates!
        </p>
      </div>
    </div>
  );
}
