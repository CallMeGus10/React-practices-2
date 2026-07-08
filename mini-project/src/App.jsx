import { useState } from "react";
import UserContext from "./UserContext";
import Home from "./Home";
import Profile from "./Profile";

function App() {
  const [name, setName] = useState("John")

  return (
    <div>
      <UserContext.Provider value={{name, setName}}>
        <Home />
        <Profile />
      </UserContext.Provider>
    </div>
  )
}

export default App;