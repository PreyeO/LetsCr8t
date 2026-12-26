import React from "react";
import Link from "next/link";
import AnimatedButton from "../ui/animatedButton";

const ElevateCard = () => {
  return (
    <div className="md:w-[592px] w-[342px] bg-[#F8F8F8] shadow-[0.15] rounded-[25px] md:h-[275px] absolute lg:mt-[-100px] mt-[100px] ">
      <div className="md:w-[462px] w-[298px] flex flex-col md:py-[35px] py-6 md:pl-[35px] pl-6">
        <h1 className=" text-cr8tBlack md:text-[32px] text-2xl font-grotesk font-medium">
          Have a{" "}
          <span className="text-cr8tOrange font-normal font-urban">
            PRODUCT
          </span>{" "}
          in mind?
        </h1>
        <p className="md:pt-[10px] pt-[5px] text-cr8tLightBlack text-base font-light font-poppins leading-[23px]">
          Tell us what you want to build. We’ll help you work out the best place
          to start.
        </p>
        <Link href="/contact" className="mt-[25px] ">
          <AnimatedButton className="w-[180px] h-[56px]">
            Start Your Product
          </AnimatedButton>
        </Link>
      </div>
    </div>
  );
};

export default ElevateCard;
