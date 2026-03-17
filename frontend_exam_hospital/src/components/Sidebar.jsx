import { Link } from "react-router-dom";

export default function Sidebar(){

  const role = localStorage.getItem("role");

  return(
    <div style={{width:"200px",background:"#111",color:"#fff",padding:"20px"}}>

      <Link to="/dashboard" style={{color:"white"}}>Dashboard</Link><br/><br/>

      {role==="admin" && (
        <>
          <Link to="/admin/users" style={{color:"white"}}>Users</Link><br/><br/>
          <Link to="/admin/clinic" style={{color:"white"}}>Clinic</Link>
        </>
      )}

      {role==="patient" && (
        <>
          <Link to="/patient/book" style={{color:"white"}}>Book</Link><br/><br/>
          <Link to="/patient/appointments" style={{color:"white"}}>Appointments</Link><br/><br/>
          <Link to="/patient/prescriptions" style={{color:"white"}}>Prescriptions</Link><br/><br/>
          <Link to="/patient/reports" style={{color:"white"}}>Reports</Link>
        </>
      )}

      {role==="doctor" && (
        <Link to="/doctor/queue" style={{color:"white"}}>Queue</Link>
      )}

      {role==="receptionist" && (
        <Link to="/reception/queue" style={{color:"white"}}>Queue</Link>
      )}

      <br/><br/>
      <button onClick={()=>{localStorage.clear(); window.location.href="/"}}>
        Logout
      </button>

    </div>
  )
}