import { useEffect,useState } from "react";
import Layout from "../../components/Layout";
import API from "../../services/api";

export default function MyAppointments(){

  const [data,setData] = useState([]);

  const getData = async ()=>{
    const res = await API.get("/appointments/my");
    setData(res.data.data || res.data);
  };

  useEffect(()=>{getData()},[]);

  return(
    <Layout>
      <h2>Appointments</h2>
      {data.map(a=>(
        <div key={a.id}>{a.appointmentDate} - {a.timeSlot}</div>
      ))}
    </Layout>
  )
}