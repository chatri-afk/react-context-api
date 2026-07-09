import { createContext } from "react"
import { useState } from "react"

export const UserDataContext = createContext()

const userData = {
    username: "John",
    avatar: "https://placedog.net/100/100",
    level: "platinum",
  };

export function UserDataProvider({ children }) {
    return (
        <UserDataContext.Provider value={{ userData }}>
            {children}
        </UserDataContext.Provider>
    )
}