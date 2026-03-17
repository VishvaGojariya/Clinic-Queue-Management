import Layout from "../components/Layout"

export default function Dashboard(){
    const role = localStorage.getItem("role")

    return(
        <Layout>
            <h1>Dashboard</h1>

            <div style={{display:"flex",gap:"20px"}}>
               <div style={{
                    background:"white",
                    padding:"20px",
                    borderRadius:"10px",
                    width:"200px"
                    }}>
                    <h3>Role</h3>
                    <p>{role}</p>
                </div>

                <div style={{
                    background:"white",
                    padding:"20px",
                    borderRadius:"10px",
                    width:"200px"
                    }}>
                    <h3>Status</h3>
                    <p>Active</p>
                </div>
            </div>

        </Layout>
    )
}