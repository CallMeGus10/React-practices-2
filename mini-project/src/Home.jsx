import { useContext } from "react"
import UserContext from "./UserContext"

function Home() {
    const { name, setName } = useContext(UserContext)

    return (
        <div>
            <h1>Home</h1>
            <p>Hello {name}</p>

            <button onClick={() => setName("Alex")}>Change name</button>
        </div>
    )
}

export default Home;