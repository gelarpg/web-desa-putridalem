"use client";
import { BaseImage } from "@/components/ui/BaseImage/BaseImage";
import { VillageProfile } from "@/lib/types/villageProfileType";
import { useRef } from "react";
import * as motion from "motion/react-client";


interface Props {
  village_profile: VillageProfile | null;
  loading: boolean;
}
const MainHero = ({ village_profile, loading }: Props) => {
  const bottomEl = useRef<HTMLDivElement>(null);
  const scrollToBottom = () => {
    bottomEl?.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "nearest",
    });
  };
  return (
    <div className="px-4 sm:px-6 lg:px-8  ">
      <div className="relative">
        <BaseImage
          src={village_profile?.village_image}
          alt="hero"
          className="w-full h-[35rem] lg:h-screen rounded-2xl brightness-50 object-cover"
        />
        {village_profile && (
          <div className="absolute top-2/4 left-4 mt-auto w-2/3 md:max-w-xl ps-5 pb-5 md:ps-10 md:pb-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{
                duration: 1.5,
                ease: "easeOut",
              }}
            >
              <h1 className="text-xl md:text-3xl lg:text-5xl text-foreground-inverse text-white font-bold">
                Mari Mengenal {village_profile.village.type} Lebih Dekat
              </h1>
              <p className="font-semibold text-lg text-white">Bersama membangun {village_profile.village.type} <span className="capitalize">{village_profile?.village?.name}</span> yang maju dan transparan</p>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MainHero;
