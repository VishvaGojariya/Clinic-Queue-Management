import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login(){

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();

  const login = async ()=>{
    const res = await API.post("/auth/login",{ email,password });

    localStorage.setItem("token",res.data.token);
    localStorage.setItem("role",res.data.user.role);

    const role = res.data.user.role;

    if(role==="admin") navigate("/admin/users");
    if(role==="doctor") navigate("/doctor/queue");
    if(role==="receptionist") navigate("/reception/queue");
    if(role==="patient") navigate("/patient/appointments");
  };

  return(
    <div>
      <h2>Login</h2>
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
    </div>
  )
}