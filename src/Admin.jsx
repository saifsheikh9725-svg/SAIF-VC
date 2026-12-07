import { useMemo, useState } from "react";
import { LayoutDashboard, Users, MessageSquare, ShieldAlert, Settings, Search, Bell, Menu, MoreHorizontal, ArrowUpRight, Activity, ShieldCheck, Ban, UserCheck, X } from "lucide-react";
import "./admin.css";

const seedUsers = [
  {id:1,name:"Aamir Khan",phone:"+91 98••• 4210",email:"aamir@example.com",joined:"07 Dec 2026",status:"Active",last:"2 min ago"},
  {id:2,name:"Dinesh Kumar",phone:"+91 99••• 1802",email:"dinesh@example.com",joined:"06 Dec 2026",status:"Active",last:"18 min ago"},
  {id:3,name:"Sameer Shaikh",phone:"+91 97••• 6331",email:"sameer@example.com",joined:"05 Dec 2026",status:"Active",last:"1 hour ago"},
  {id:4,name:"Riya Sharma",phone:"+91 88••• 2914",email:"riya@example.com",joined:"04 Dec 2026",status:"Suspended",last:"Yesterday"},
  {id:5,name:"Office Team",phone:"Group account",email:"—",joined:"03 Dec 2026",status:"Active",last:"Yesterday"}
];
export default function Admin() {
  const [section,setSection] = useState("Overview");
  const [users,setUsers] = useState(seedUsers);
  const [query,setQuery] = useState("");
  const [mobile,setMobile] = useState(false);
  const [notice,setNotice] = useState("");
  const filtered = useMemo(()=>users.filter(u=>(u.name+" "+u.phone+" "+u.email).toLowerCase().includes(query.toLowerCase())),[users,query]);
  const nav = [{name:"Overview",icon:LayoutDashboard},{name:"Users",icon:Users},{name:"Messages",icon:MessageSquare},{name:"Reports",icon:ShieldAlert},{name:"Settings",icon:Settings}];
  const toggle = id => {setUsers(v=>v.map(u=>u.id===id?{...u,status:u.status==="Active"?"Suspended":"Active"}:u));setNotice("Demo user status updated locally.");};
  return <div className="admin-shell">
    <aside className={"admin-sidebar "+(mobile?"open":"")}>
      <div className="admin-brand"><span>S</span><b>SAIF <i>VC</i></b><small>ADMIN</small><button onClick={()=>setMobile(false)}><X/></button></div>
      <div className="admin-workspace"><div className="workspace-icon">S</div><div><b>SAIF VC</b><small>Workspace</small></div><span>⌄</span></div>
      <small className="admin-label">MANAGEMENT</small>
      <nav>{nav.map(({name,icon:Icon})=><button key={name} className={section===name?"active":""} onClick={()=>{setSection(name);setMobile(false);}}><Icon size={18}/>{name}{name==="Reports"&&<em>3</em>}</button>)}</nav>
      <div className="admin-side-bottom"><div className="secure-card"><ShieldCheck/><b>Admin access</b><p>Manage your SAIF VC workspace.</p></div><div className="admin-profile"><div className="admin-avatar">SA</div><div><b>Super Admin</b><small>admin@saifvc.app</small></div><MoreHorizontal/></div></div>
    </aside>
    <main className="admin-main">
      <header className="admin-topbar"><button className="admin-menu" onClick={()=>setMobile(true)}><Menu/></button><div className="crumb">Workspace <span>/</span> <b>{section}</b></div><div className="top-actions"><span className="environment">DEMO ENVIRONMENT</span><button className="bell" onClick={()=>setNotice("You’re all caught up.")}><Bell/></button><div className="top-avatar">SA</div></div></header>
      <div className="admin-content">
        <div className="admin-heading"><div><div className="eyebrow">SAIF VC CONTROL CENTER</div><h1>{section}</h1><p>{section==="Overview"?"Monitor your messaging platform at a glance.":section==="Users"?"View and manage registered accounts.":section==="Messages"?"Monitor message activity across the platform.":section==="Reports"?"Review reported content and user safety.":"Manage workspace preferences."}</p></div><div className="heading-date">Monday, 07 December 2026</div></div>
        {notice&&<div className="admin-notice">{notice}<button onClick={()=>setNotice("")}>Dismiss</button></div>}
        {section==="Overview"&&<>
          <div className="metric-grid">
            <Metric icon={Users} label="Total users" value="1,284" change="+12.8%" detail="vs last month"/>
            <Metric icon={Activity} label="Active today" value="846" change="+8.2%" detail="vs yesterday"/>
            <Metric icon={MessageSquare} label="Messages today" value="12,490" change="+18.4%" detail="vs yesterday"/>
            <Metric icon={ShieldAlert} label="Open reports" value="03" change="Needs review" detail="moderation queue" warning/>
          </div>
          <div className="admin-panels"><section className="admin-panel activity-panel"><div className="panel-head"><div><h2>Platform activity</h2><p>Message volume · Demo analytics</p></div><select aria-label="Activity range"><option>Last 7 days</option><option>Last 30 days</option></select></div><div className="activity-chart">{[42,58,49,76,63,88,71].map((v,i)=><div key={i} className="chart-col"><div className="chart-bar" style={{height:v+"%"}}/><small>{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</small></div>)}</div><div className="chart-legend"><span/> Messages sent</div></section>
          <section className="admin-panel health-panel"><div className="panel-head"><div><h2>System health</h2><p>Service status overview</p></div><span className="health-live">● Demo</span></div>{[["Authentication","Configured UI"],["Messaging","Demo only"],["Media storage","Not connected"],["Calling service","Not connected"]].map(([a,b])=><div className="health-row" key={a}><span>{a}</span><b>{b}</b></div>)}<p className="panel-footnote">Connect production services before inviting real users.</p></section></div>
          <section className="admin-panel user-panel"><div className="panel-head"><div><h2>Recent users</h2><p>Latest accounts in the demo dataset</p></div><button className="text-action" onClick={()=>setSection("Users")}>View all <ArrowUpRight size={15}/></button></div><UserTable users={users.slice(0,4)} toggle={toggle}/></section>
        </>}
        {section==="Users"&&<section className="admin-panel user-panel"><div className="panel-head"><div><h2>All users</h2><p>{users.length} sample accounts · Changes are local to this browser</p></div><div className="user-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search users"/></div></div><UserTable users={filtered} toggle={toggle}/></section>}
        {section==="Messages"&&<section className="admin-panel placeholder-panel"><MessageSquare/><h2>Message monitoring</h2><p>Message analytics will appear here after a secure messaging backend is connected.</p><span>Backend not connected</span></section>}
        {section==="Reports"&&<section className="admin-panel placeholder-panel"><ShieldAlert/><h2>Moderation queue</h2><p>No live reports are connected. Report review and moderation actions require the production backend.</p><span>3 sample reports · Demo only</span></section>}
        {section==="Settings"&&<section className="admin-panel settings-panel"><h2>Workspace settings</h2><div className="setting-row"><div><b>Admin dashboard</b><p>SAIF VC workspace management</p></div><span>Enabled</span></div><div className="setting-row"><div><b>Two-factor authentication</b><p>Require 2FA for all administrator accounts</p></div><span>Not configured</span></div><div className="setting-row"><div><b>Production services</b><p>Authentication, database, media and calling</p></div><span>Not connected</span></div></section>}
        <footer className="admin-footer"><span>© 2026 SAIF VC</span><span><ShieldCheck size={14}/> Admin dashboard · Prototype</span></footer>
      </div>
    </main>
  </div>;
}
function Metric({icon:Icon,label,value,change,detail,warning}){return <section className="metric-card"><div className="metric-top"><span className="metric-icon"><Icon size={19}/></span><span className={warning?"metric-warning":"metric-change"}>{warning?"!": "↗"} {change}</span></div><div className="metric-value">{value}</div><div className="metric-label">{label}</div><small>{detail}</small></section>}
function UserTable({users,toggle}){return <div className="table-scroll"><table className="admin-table"><thead><tr><th>USER</th><th>PHONE</th><th>JOINED</th><th>STATUS</th><th>LAST ACTIVE</th><th>ACTION</th></tr></thead><tbody>{users.map(u=><tr key={u.id}><td><div className="table-user"><span>{u.name.split(" ").map(x=>x[0]).join("").slice(0,2)}</span><div><b>{u.name}</b><small>{u.email}</small></div></div></td><td>{u.phone}</td><td>{u.joined}</td><td><span className={"status-pill "+u.status.toLowerCase()}>{u.status}</span></td><td>{u.last}</td><td><button className="user-action" onClick={()=>toggle(u.id)} title={u.status==="Active"?"Suspend user":"Activate user"}>{u.status==="Active"?<Ban size={16}/>:<UserCheck size={16}/>}</button></td></tr>)}</tbody></table>{!users.length&&<div className="empty-users">No matching users found.</div>}</div>}
