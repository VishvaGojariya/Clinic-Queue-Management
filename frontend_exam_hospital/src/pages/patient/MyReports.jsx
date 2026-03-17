import { useEffect,useState } from "react";
import Layout from "../../components/Layout";
import API from "../../services/api";

export default function MyReports(){

  const [data,setData] = useState([]);

  useEffect(()=>{
    API.get("/reports/my").then(res=>setData(res.data));
  },[]);

  return(
    <Layout>
      <h2>Reports</h2>
      {data.map(r=>(
        <div key={r.id}>{r.description}</div>
      ))}
    </Layout>
  )
}