import { createContext } from "react";

export const UserContext = createContext();

function UserContextProvider({ children }) {
  const userData = {
    username: "Chin",
    avatar: "https://placedog.net/100/100",
    level: "platinum",
  };

  return (
    <UserContext.Provider value={userData}>
        {children}
        </UserContext.Provider>
  );
}

export default UserContextProvider;
