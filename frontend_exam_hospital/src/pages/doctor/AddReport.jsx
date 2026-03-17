import { useState } from "react";
import Layout from "../../components/Layout";
import API from "../../services/api";

export default function AddReport(){

  const [id,setId] = useState("");
  const [desc,setDesc] = useState("");

  const submit = async ()=>{
    await API.post(`/reports/${id}`,{description:desc});
  };

  return(
    <Layout>
      <h2>Add Report</h2>
      <input placeholder="Appointment ID" onChange={e=>setId(e.target.value)}/>
      <input placeholder="Description" onChange={e=>setDesc(e.target.value)}/>
      <button onClick={submit}>Submit</button>
    </Layout>
  )
}