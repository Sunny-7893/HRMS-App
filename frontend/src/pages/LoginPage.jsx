
import { useContext,useState} from "react";
import { useNavigate} from "react-router-dom";
import { AuthContext} from "../context/AuthContext";
import api from "../api/axios";

export default function LoginPage(){
    const navigate = useNavigate();
    const {login} = useContext(AuthContext);
    const [form,setForm] = useState({email: "",password: ""});

    const submit = async (e) => {
        e.preventDefault()
        try{
            const res = await api.post("/auth/login",form);
            login(res.data.token);
            alert("Login successfull");
            navigate("/")
        }catch{
            alert("Invalid Credentials");
        }
    };

    return(
        <form onSubmit={submit}>
            <h1>Login</h1>
            <input placeholder="Email" onChange={(e) => setForm({...form,email: e.target.value})}/>
            <input type="password" placeholder="Password" onChange={(e) => setForm({...form,password: e.target.value})}/>
            <button type="submit">Login</button>
        </form>
    );
}