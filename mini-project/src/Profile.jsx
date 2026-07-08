import { useContext } from "react";
import UserContext from "./UserContext";

function Profile() {
    const { name } = useContext(UserContext)

    return (
        <div>
            <h1>Profile</h1>
            <p>Current User: {name}</p>
        </div>
    )
}

export default Profile;