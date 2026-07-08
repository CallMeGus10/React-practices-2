import { useParams } from "react-router-dom";

function User() {
    const {id} = useParams();

    return <h1>User Id: {id}</h1>;
}

export default User;