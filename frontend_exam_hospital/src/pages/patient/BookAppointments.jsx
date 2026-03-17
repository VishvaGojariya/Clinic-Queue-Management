import { useState } from "react";
import Layout from "../../components/Layout";
import API from "../../services/api";

export default function BookAppointment(){

  const [date,setDate] = useState("");
  const [time,setTime] = useState("");

  const book = async ()=>{
    await API.post("/appointments",{appointmentDate:date,timeSlot:time});
    alert("Booked");
  };

  return(
    <Layout>
      <h2>Book Appointment</h2>
      <input type="date" onChange={e=>setDate(e.target.value)}/>
      <input placeholder="Time" onChange={e=>setTime(e.target.value)}/>
      <button onClick={book}>Book</button>
    </Layout>
  )
}