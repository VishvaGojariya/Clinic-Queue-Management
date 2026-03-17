import { useEffect,useState } from "react";
import Layout from "../../components/Layout";
import API from "../../services/api";

export default function Clinic(){

  const [data,setData] = useState({});

  const getData = async ()=>{
    const res = await API.get("/admin/clinic");
    setData(res.data);
  };

  useEffect(()=>{getData()},[]);

  return(
    <Layout>
      <h2>Clinic Info</h2>
      <p>Name: {data.name}</p>
      <p>Code: {data.code}</p>
      <p>Users: {data.userCount}</p>
      <p>Appointments: {data.appointmentCount}</p>
    </Layout>
  )
}