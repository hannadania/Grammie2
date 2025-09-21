import { GrammieIllustration } from "../assets";

const HeroSection = () => {
  return (
    <div className="flex gap-20 justify-center items-center py-12 px-40">
      <div className="w-96">
        <img
          src={GrammieIllustration}
          alt="Grammie Illustration"
          className="w-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="justify-self-start text-6xl text-[#E64320] font-bold">
          Grammie
        </h2>

        <h1 className="justify-self-start text-8xl text-primary-dark-brown font-bold leading-tight">
          Learn Temiar <br />
          with Yaak
        </h1>
      </div>
    </div>
  );
};

export default HeroSection;
