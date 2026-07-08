import UserContext from "./context/UserContext";

function App() {
  const user = "Anto";

  return (
    <UserContext.Provider value={user}>
      <h1>Context API</h1>
    </UserContext.Provider>
  )
}

export default App;