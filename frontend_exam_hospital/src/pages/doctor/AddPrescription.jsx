import { useState } from "react";
import Layout from "../../components/Layout";
import API from "../../services/api";

export default function AddPrescription(){

  const [id,setId] = useState("");
  const [notes,setNotes] = useState("");

  const submit = async ()=>{
    await API.post(`/prescriptions/${id}`,{notes});
  };

  return(
    <Layout>
      <h2>Add Prescription</h2>
      <input placeholder="Appointment ID" onChange={e=>setId(e.target.value)}/>
      <input placeholder="Notes" onChange={e=>setNotes(e.target.value)}/>
      <button onClick={submit}>Submit</button>
    </Layout>
  )
}