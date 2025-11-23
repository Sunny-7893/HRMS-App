

import { useState} from "react";
import { useNavigate} from "react-router-dom";

import api from "../api/axios";

export default function RegisterPage(){
    const navigate = useNavigate();    
    const [form,setForm] = useState({orgName: "",adminName: "",email: "",password: ""});

    const submit = async (e) => {
        e.preventDefault()
        
         await api.post("/auth/register",form);
        
        
        alert("Registration Successful");
        navigate("/login")

        }
    

    return(
        <form onSubmit={submit}>
            <h1>Create Organisation</h1>
            <input placeholder="Organisation Name" onChange={(e) => setForm({...form,orgName: e.target.value})}/>
            <input placeholder="Admin Name" onChange={(e) => setForm({...form,adminName: e.target.value})}/>
            <input placeholder="Email" onChange={(e) => setForm({...form,email: e.target.value})}/>
            <input type="password" placeholder="Password" onChange={(e) => setForm({...form,password: e.target.value})}/>
            <button type = "submit">Register</button>
        </form>
    );
}