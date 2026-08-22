import React, { useMemo, useState } from "react";
import { NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, CheckSquare, CalendarDays, BarChart3, Settings,
  Plus, Search, Bell, Menu, X, CheckCircle2, Circle, Clock3, AlertCircle,
  Trash2, Edit3, ChevronRight, Sparkles
} from "lucide-react";

const initialTasks = [
  { id: 1, title: "Design landing page", description: "Create responsive hero section and CTA.", status: "In Progress", priority: "High", due: "2026-08-24", category: "Design" },
  { id: 2, title: "Set up CI/CD pipeline", description: "Connect GitHub branches to cloud deployment.", status: "Todo", priority: "High", due: "2026-08-26", category: "DevOps" },
  { id: 3, title: "Write API documentation", description: "Document authentication and task endpoints.", status: "Todo", priority: "Medium", due: "2026-08-28", category: "Development" },
  { id: 4, title: "Test mobile layout", description: "Check navigation and cards on small screens.", status: "Done", priority: "Medium", due: "2026-08-20", category: "Testing" },
  { id: 5, title: "Prepare release notes", description: "Summarize production changes for the team.", status: "Done", priority: "Low", due: "2026-08-19", category: "Release" }
];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [query, setQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const addTask = (task) => setTasks(prev => [...prev, { ...task, id: Date.now() }]);
  const updateTask = (id, patch) => setTasks(prev => prev.map(t => t.id === id ? { ...t, ...patch } : t));
  const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} close={() => setSidebarOpen(false)} />
      <main className="main">
        <Header query={query} setQuery={setQuery} menu={() => setSidebarOpen(true)} />
        <div className="page-wrap">
          <Routes>
            <Route path="/" element={<Dashboard tasks={tasks} />} />
            <Route path="/tasks" element={<Tasks tasks={tasks} query={query} addTask={addTask} updateTask={updateTask} deleteTask={deleteTask} />} />
            <Route path="/calendar" element={<Calendar tasks={tasks} />} />
            <Route path="/analytics" element={<Analytics tasks={tasks} />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Dashboard tasks={tasks} />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function Sidebar({ open, close }) {
  const links = [
    ["/", "Dashboard", LayoutDashboard],
    ["/tasks", "Tasks", CheckSquare],
    ["/calendar", "Calendar", CalendarDays],
    ["/analytics", "Analytics", BarChart3],
    ["/settings", "Settings", Settings]
  ];
  return (
    <>
      <div className={`overlay ${open ? "show" : ""}`} onClick={close} />
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="brand"><div className="brand-mark"><Sparkles size={18}/></div><span>TaskFlow</span><button className="mobile-close" onClick={close}><X/></button></div>
        <div className="workspace">Personal Workspace <ChevronRight size={15}/></div>
        <nav>
          {links.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={close} className={({isActive}) => isActive ? "nav active" : "nav"}>
              <Icon size={19}/><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade"><div className="upgrade-icon"><Sparkles size={17}/></div><div><strong>Stay organized</strong><small>Track work in one place.</small></div></div>
          <div className="profile"><div className="avatar">S</div><div><strong>Sanjana</strong><small>Workspace owner</small></div></div>
        </div>
      </aside>
    </>
  );
}

function Header({ query, setQuery, menu }) {
  const location = useLocation();
  const title = ({"/":"Dashboard","/tasks":"Tasks","/calendar":"Calendar","/analytics":"Analytics","/settings":"Settings"})[location.pathname] || "TaskFlow";
  return (
    <header className="topbar">
      <div className="top-left"><button className="menu-btn" onClick={menu}><Menu/></button><div><h1>{title}</h1><p>Plan, track and finish your work.</p></div></div>
      <div className="top-actions">
        <div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tasks..." /></div>
        <button className="icon-btn" title="Notifications"><Bell size={19}/><span className="dot"/></button>
        <div className="avatar">S</div>
      </div>
    </header>
  );
}

function StatCard({ label, value, note, icon: Icon }) {
  return <div className="stat-card"><div className="stat-icon"><Icon size={19}/></div><div><span>{label}</span><strong>{value}</strong><small>{note}</small></div></div>
}

function Dashboard({ tasks }) {
  const total=tasks.length, done=tasks.filter(t=>t.status==="Done").length, progress=tasks.filter(t=>t.status==="In Progress").length, overdue=tasks.filter(t=>t.status!=="Done" && t.due < "2026-08-21").length;
  return <div>
    <section className="welcome"><div><h2>Ready to get things done?</h2><p>Here’s a quick overview of your workspace.</p></div><NavLink to="/tasks" className="primary"><Plus size={18}/> New task</NavLink></section>
    <div className="stats">
      <StatCard label="Total tasks" value={total} note="Across your workspace" icon={CheckSquare}/>
      <StatCard label="In progress" value={progress} note="Currently being worked on" icon={Clock3}/>
      <StatCard label="Completed" value={done} note={`${total ? Math.round(done/total*100) : 0}% completion rate`} icon={CheckCircle2}/>
      <StatCard label="Needs attention" value={overdue} note="Past due date" icon={AlertCircle}/>
    </div>
    <section className="grid-2">
      <div className="panel"><div className="panel-head"><div><h3>Today’s focus</h3><p>Tasks that deserve your attention.</p></div><NavLink to="/tasks">View all <ChevronRight size={15}/></NavLink></div>
        {tasks.filter(t=>t.status!=="Done").slice(0,4).map(t=><TaskRow key={t.id} task={t}/>)}
        {tasks.filter(t=>t.status!=="Done").length===0 && <Empty text="Nothing pending. Great job!"/>}
      </div>
      <div className="panel"><div className="panel-head"><div><h3>Progress</h3><p>Completion across all tasks.</p></div></div>
        <div className="progress-big"><div className="progress-ring" style={{"--p":`${total ? done/total*100 : 0}%`}}><div><strong>{total ? Math.round(done/total*100) : 0}%</strong><span>complete</span></div></div><div className="legend"><div><i className="legend-dot done"/><span>Completed</span><b>{done}</b></div><div><i className="legend-dot active-dot"/><span>In progress</span><b>{progress}</b></div><div><i className="legend-dot todo-dot"/><span>To do</span><b>{total-done-progress}</b></div></div></div>
      </div>
    </section>
    <section className="panel"><div className="panel-head"><div><h3>Upcoming deadlines</h3><p>Stay ahead of your schedule.</p></div><NavLink to="/calendar">Open calendar <ChevronRight size={15}/></NavLink></div>
      <div className="deadline-grid">{tasks.filter(t=>t.status!=="Done").sort((a,b)=>a.due.localeCompare(b.due)).slice(0,3).map(t=><Deadline key={t.id} task={t}/>)}</div>
    </section>
  </div>
}

function TaskRow({task}) { return <div className="task-row"><div className="task-check">{task.status==="Done"?<CheckCircle2/>:<Circle/>}</div><div className="task-main"><strong>{task.title}</strong><small>{task.category} · Due {formatDate(task.due)}</small></div><Badge value={task.priority}/><Badge value={task.status}/></div> }
function Deadline({task}) { return <div className="deadline"><div className="date-box"><strong>{new Date(task.due+"T00:00:00").getDate()}</strong><span>{new Date(task.due+"T00:00:00").toLocaleString("en",{month:"short"})}</span></div><div><strong>{task.title}</strong><small>{task.priority} priority · {task.status}</small></div></div> }
function Badge({value}) { return <span className={`badge ${value.toLowerCase().replace(" ","-")}`}>{value}</span> }
function Empty({text}) { return <div className="empty">{text}</div> }
function formatDate(s){return new Date(s+"T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})}

function Tasks({tasks, query, addTask, updateTask, deleteTask}) {
  const [filter,setFilter]=useState("All"), [modal,setModal]=useState(false), [editing,setEditing]=useState(null);
  const filtered=tasks.filter(t=>(filter==="All"||t.status===filter) && `${t.title} ${t.description} ${t.category}`.toLowerCase().includes(query.toLowerCase()));
  const save=(task)=>{ editing ? updateTask(editing.id,task) : addTask(task); setModal(false); setEditing(null); };
  return <div>
    <div className="section-intro"><div><h2>All tasks</h2><p>Create, prioritize and manage your work.</p></div><button className="primary" onClick={()=>setModal(true)}><Plus size={18}/> Add task</button></div>
    <div className="filters">{["All","Todo","In Progress","Done"].map(f=><button className={filter===f?"selected":""} onClick={()=>setFilter(f)} key={f}>{f}<span>{f==="All"?tasks.length:tasks.filter(t=>t.status===f).length}</span></button>)}</div>
    <div className="task-list panel">{filtered.map(t=><div className="task-card" key={t.id}><button className="check-button" onClick={()=>updateTask(t.id,{status:t.status==="Done"?"Todo":"Done"})}>{t.status==="Done"?<CheckCircle2/>:<Circle/>}</button><div className="task-card-main"><h3 className={t.status==="Done"?"strike":""}>{t.title}</h3><p>{t.description}</p><div className="task-meta"><Badge value={t.status}/><Badge value={t.priority}/><span>{t.category}</span><span>Due {formatDate(t.due)}</span></div></div><div className="card-actions"><button onClick={()=>{setEditing(t);setModal(true)}}><Edit3 size={17}/></button><button onClick={()=>deleteTask(t.id)}><Trash2 size={17}/></button></div></div>)}{filtered.length===0&&<Empty text="No tasks match your filters."/>}</div>
    {modal && <TaskModal task={editing} close={()=>{setModal(false);setEditing(null)}} save={save}/>}
  </div>
}

function TaskModal({task,close,save}) {
  const [form,setForm]=useState(task||{title:"",description:"",status:"Todo",priority:"Medium",due:"2026-08-30",category:"Development"});
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  return <div className="modal-backdrop"><div className="modal"><div className="modal-head"><div><h2>{task?"Edit task":"Create task"}</h2><p>Add the details for your task.</p></div><button onClick={close}><X/></button></div><form onSubmit={e=>{e.preventDefault();if(form.title.trim())save(form)}}><label>Task title<input name="title" value={form.title} onChange={change} placeholder="e.g. Finish project report" required/></label><label>Description<textarea name="description" value={form.description} onChange={change} placeholder="What needs to be done?"/></label><div className="form-grid"><label>Status<select name="status" value={form.status} onChange={change}><option>Todo</option><option>In Progress</option><option>Done</option></select></label><label>Priority<select name="priority" value={form.priority} onChange={change}><option>Low</option><option>Medium</option><option>High</option></select></label><label>Due date<input type="date" name="due" value={form.due} onChange={change}/></label><label>Category<input name="category" value={form.category} onChange={change}/></label></div><div className="modal-actions"><button type="button" className="secondary" onClick={close}>Cancel</button><button className="primary">{task?"Save changes":"Create task"}</button></div></form></div></div>
}

function Calendar({tasks}) {
  const days=Array.from({length:30},(_,i)=>i+1);
  return <div><div className="section-intro"><div><h2>August 2026</h2><p>Plan deadlines and keep your schedule visible.</p></div></div><div className="calendar panel"><div className="weekdays">{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(x=><b key={x}>{x}</b>)}</div><div className="calendar-days">{Array.from({length:6},(_,i)=><div key={"e"+i} className="blank"/>).concat(days.map(d=>{const date=`2026-08-${String(d).padStart(2,"0")}`; const ts=tasks.filter(t=>t.due===date); return <div className={`day ${d===21?"today":""}`} key={d}><strong>{d}</strong>{ts.map(t=><div className={`cal-task ${t.priority.toLowerCase()}`} key={t.id}>{t.title}</div>)}</div>}))}</div></div></div>
}

function Analytics({tasks}) {
 const done=tasks.filter(t=>t.status==="Done").length, high=tasks.filter(t=>t.priority==="High").length;
 const categories=[...new Set(tasks.map(t=>t.category))];
 return <div><div className="section-intro"><div><h2>Analytics</h2><p>A simple view of your task health and workload.</p></div></div><div className="stats"><StatCard label="Completion rate" value={`${tasks.length?Math.round(done/tasks.length*100):0}%`} note="All tracked tasks" icon={CheckCircle2}/><StatCard label="High priority" value={high} note="Tasks needing focus" icon={AlertCircle}/><StatCard label="Categories" value={categories.length} note="Areas of work" icon={BarChart3}/></div><div className="grid-2"><div className="panel"><div className="panel-head"><div><h3>Status breakdown</h3><p>Current task distribution.</p></div></div>{["Todo","In Progress","Done"].map(s=><Bar key={s} label={s} value={tasks.filter(t=>t.status===s).length} total={tasks.length}/>)}</div><div className="panel"><div className="panel-head"><div><h3>Priority mix</h3><p>How work is prioritized.</p></div></div>{["High","Medium","Low"].map(s=><Bar key={s} label={s} value={tasks.filter(t=>t.priority===s).length} total={tasks.length}/>)}</div></div></div>
}
function Bar({label,value,total}){return <div className="bar-row"><div><span>{label}</span><b>{value}</b></div><div className="bar"><i style={{width:`${total?value/total*100:0}%`}}/></div></div>}

function SettingsPage(){return <div><div className="section-intro"><div><h2>Settings</h2><p>Configure your workspace preferences.</p></div></div><div className="panel settings"><div className="setting"><div><h3>Workspace name</h3><p>Used throughout your TaskFlow workspace.</p></div><input defaultValue="Personal Workspace"/></div><div className="setting"><div><h3>Email notifications</h3><p>Receive reminders about upcoming deadlines.</p></div><label className="switch"><input type="checkbox" defaultChecked/><span/></label></div><div className="setting"><div><h3>Weekly summary</h3><p>Get a weekly overview of your completed work.</p></div><label className="switch"><input type="checkbox" defaultChecked/><span/></label></div></div></div>}

export default App;