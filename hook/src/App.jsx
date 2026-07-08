import UserContext from "./UserContext";
import Home from "./Home";
import Navbar from "./Navbar";

function App() {
  const name = "John";

  return (
    <UserContext.Provider value={name}>
      <Home />
      <Navbar />
    </UserContext.Provider>
  );
}

export default App;