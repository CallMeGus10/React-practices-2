import { useContext } from "react";
import UserContext from "./UserContext";

function Navbar() {
    const name = useContext(UserContext);

    return <h1>Hola {name}</h1>
}

export default Navbar;