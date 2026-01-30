"use client";
import { webConfig } from "@/config/metadata";
import React, { createContext, useContext } from "react";

interface VillageContextType {
  village_code: number;
}

const defaultValue: VillageContextType = {
village_code: webConfig.kode
};

const VillageContext = createContext<VillageContextType>(defaultValue);

export const VillageProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <VillageContext.Provider value={defaultValue}>
      {children}
    </VillageContext.Provider>
  );
};

export const useVillage = () => {
  const context = useContext(VillageContext);
  if (!context) {
    throw new Error("useVillage harus digunakan dalam VillageProvider");
  }
  return context;
};
