import { useState } from "react";
import api from "../api"
import { useNavigate } from "react-router-dom"; //hook to access the navigate function
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";
import "../styles/Form.css";


function Form({ route, method }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const HandleSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();

        console.log("method:", method);

        try {
            const response = await api.post(route, { username, password });
            if (method === "login") {
                console.log("Login successful");
                console.log("inside if block method:", method);
                localStorage.setItem(ACCESS_TOKEN, response.data.access);
                localStorage.setItem(REFRESH_TOKEN, response.data.refresh);
                navigate("/");
            } else {
                localStorage.clear();
                navigate("/login");
            }
        } catch (error) {
            alert("An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    const name = method === "login" ? "Login" : "Register";
    return <form onSubmit={HandleSubmit} className="form-container">
        <h1>{name}</h1>
        <input
            className="form-input"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
        />

        <input
            className="form-input"
            type="password" // Step 2
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
        />



        <button className="form-button" type="submit">{name}</button>
    </form>

}

export default Form;