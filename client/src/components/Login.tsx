import {useState} from "react";
import Axios from "axios";
import Cookies from "universal-cookie";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const cookies = new Cookies();

    const login = () => {
        Axios.post("http://localhost:3000/login", {username, password}).then((res) => {
            const {firstName, lastName, username, token, userId } = res.data;
            cookies.set ("token", token);
            cookies.set("userId", userId);
            cookies.set("firstName", firstName);
            cookies.set("lastName", lastName);
            cookies.set("username", username);
            // setIsAuth(true);
        });
    };
    return (
        <div className="login">
            <label>Login</label>
            <input placeholder="Username" onChange={(event)=> {
                setUsername(event.target.value);
                console.log(username, password)
            }}/>
            <input placeholder="Password" onChange={(event)=> {
                setPassword(event.target.value);
            }}/>
            <button onClick={login}>Login</button>
        </div>
    )
}

export default Login;