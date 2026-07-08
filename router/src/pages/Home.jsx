import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();


    function handleClick() {
        navigate("/contact")
    }

    return (
        <>
            <h1>Home Page</h1>
            <button onClick={() => navigate("/about")}>
                Go to About
            </button>
            <button onClick={handleClick}>Contact</button>
        </>
    )
}

export default Home;