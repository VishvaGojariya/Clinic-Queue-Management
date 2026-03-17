import { useEffect,useState } from "react";
import Layout from "../../components/Layout";
import API from "../../services/api";

export default function AdminUsers(){

  const [users,setUsers] = useState([]);
  const [form,setForm] = useState({
    name:"",email:"",password:"",role:"patient",phone:""
  });

  const getUsers = async ()=>{
    const res = await API.get("/admin/users");
    setUsers(res.data.data || res.data);
  };

  const create = async ()=>{
    await API.post("/admin/users",form);
    getUsers();
  };

  useEffect(()=>{getUsers()},[]);

  return(
    <Layout>
      <h2>Users</h2>

      <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})}/>
      <input placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})}/>
      <input placeholder="Password" onChange={e=>setForm({...form,password:e.target.value})}/>
      <input placeholder="Phone" onChange={e=>setForm({...form,phone:e.target.value})}/>

      <select onChange={e=>setForm({...form,role:e.target.value})}>
        <option value="patient">Patient</option>
        <option value="doctor">Doctor</option>
        <option value="receptionist">Receptionist</option>
      </select>

      <button onClick={create}>Create</button>

      {users.map(u=>(
        <div key={u.id}>{u.name} - {u.role}</div>
      ))}
    </Layout>
  )
}