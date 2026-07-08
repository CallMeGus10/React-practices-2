import { useContext } from "react";
import UserContext from "./UserContext";

function Home() {
  const name = useContext(UserContext);

  return <h1>Hello {name}</h1>;
}

export default Home;