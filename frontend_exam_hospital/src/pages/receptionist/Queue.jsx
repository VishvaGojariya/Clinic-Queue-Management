import { useEffect,useState } from "react";
import Layout from "../../components/Layout";
import API from "../../services/api";

export default function Queue(){

  const [data,setData] = useState([]);

  const getData = async ()=>{
    const res = await API.get("/queue");
    setData(res.data);
  };

  const update = async (id)=>{
    await API.patch(`/queue/${id}`,{status:"completed"});
    getData();
  };

  useEffect(()=>{getData()},[]);

  return(
    <Layout>
      <h2>Queue</h2>
      {data.map(q=>(
        <div key={q.id}>
          {q.patient?.name} - {q.status}
          <button onClick={()=>update(q.id)}>Complete</button>
        </div>
      ))}
    </Layout>
  )
}