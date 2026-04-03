import React, { createContext, useContext, useState, ReactNode } from "react";

type UserData = {
  name: string;
  email: string;
  carrera: string;
  semestre: string;
  darkMode: boolean;
};

type UserContextType = {
  user: UserData;
  setUser: (user: UserData) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserData>({
    name: "",
    email: "",
    carrera: "",
    semestre: "",
    darkMode: false,
  });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used inside UserProvider");
  return context;
};