import { useEffect,useState } from "react";
import Layout from "../../components/Layout";
import API from "../../services/api";

export default function DoctorQueue(){

  const [data,setData] = useState([]);

  useEffect(()=>{
    API.get("/doctor/queue").then(res=>setData(res.data));
  },[]);

  return(
    <Layout>
      <h2>Doctor Queue</h2>
      {data.map(d=>(
        <div key={d.id}>{d.patient?.name}</div>
      ))}
    </Layout>
  )
}