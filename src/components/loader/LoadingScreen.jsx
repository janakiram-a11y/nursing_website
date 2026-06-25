import React from "react";
import { useLocation } from "react-router-dom";
import { T } from "@/theme";

const asramNursingLogo = "/assets/nursing/asramlogo.svg";
const LatestAsramLogo = "/assets/asram/asramlatestlogo.svg";
const AsramLogoFull = "/assets/asram/ASymbol.png";

export default function LoadingScreen() {
  const location = useLocation();
  const path = location.pathname;

  const isNursing = path.includes("/nursing");
  const isParamedical = path.includes("/paramedical");

  return (
    <div className="w-full h-screen flex items-center justify-center bg-white relative overflow-hidden">
      {/* Background Glow Ring (Common) */}
      <div className="absolute w-[260px] h-[260px] rounded-full bg-[#008C8C]/10 animate-pingSlow" />

     <img
          src={LatestAsramLogo}
          alt="Loading..."
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="w-[280px] animate-logoBreath relative z-10"
        />
    </div>
  );
}
