import { useEffect,useState } from "react";
import Layout from "../../components/Layout";
import API from "../../services/api";

export default function MyPrescriptions(){

  const [data,setData] = useState([]);

  useEffect(()=>{
    API.get("/prescriptions/my").then(res=>setData(res.data));
  },[]);

  return(
    <Layout>
      <h2>Prescriptions</h2>
      {data.map(p=>(
        <div key={p.id}>{p.notes}</div>
      ))}
    </Layout>
  )
}