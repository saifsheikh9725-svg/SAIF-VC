import { useMemo, useState } from "react";
import Admin from "./Admin";
import {
  Search, MessageCircle, CircleDashed, Phone, Video, Paperclip, Smile,
  Mic, Send, MoreVertical, Plus, CheckCheck, Users, Settings, Lock,
  Image as ImageIcon, FileText, ArrowLeft, X
} from "lucide-react";

const initialChats = [
  { id: 1, name: "Aamir Khan", initials: "AK", color: "#d9eee8", message: "Call me when you are free", time: "12:42", unread: 2, online: true, messages: [{from:"them",text:"Hey! How are you?",time:"12:35"},{from:"me",text:"I'm good. What's up?",time:"12:38"},{from:"them",text:"Call me when you are free",time:"12:42"}] },
  { id: 2, name: "Family Group", initials: "FG", color: "#f3e4d2", message: "You: Reached safely 👍", time: "11:18", unread: 5, group: true, messages: [{from:"them",text:"Everyone reached?",time:"11:10"},{from:"me",text:"Reached safely 👍",time:"11:18"}] },
  { id: 3, name: "Dinesh", initials: "D", color: "#e4e0f5", message: "Site report sent", time: "Yesterday", unread: 0, messages: [{from:"them",text:"Please share the site report.",time:"Yesterday"},{from:"me",text:"Site report sent",time:"Yesterday"}] },
  { id: 4, name: "Office Team", initials: "OT", color: "#f5e2e5", message: "Sajid: Okay, noted", time: "Yesterday", unread: 8, group: true, messages: [{from:"them",text:"Tomorrow's site visit is confirmed.",time:"Yesterday"},{from:"me",text:"Okay, noted.",time:"Yesterday"}] },
  { id: 5, name: "Sameer", initials: "S", color: "#e6edcf", message: "Photo", time: "Monday", unread: 0, messages: [{from:"them",text:"Photo",time:"Monday"}] },
  { id: 6, name: "Work Updates", initials: "WU", color: "#dce8f5", message: "New update available", time: "Sunday", unread: 0, group: true, messages: [{from:"them",text:"New update available",time:"Sunday"}] }
];

function ChatApp() {
  const [chats, setChats] = useState(initialChats);
  const [activeId, setActiveId] = useState(1);
  const [tab, setTab] = useState("chats");
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [mobileChat, setMobileChat] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const active = chats.find(c => c.id === activeId) || chats[0];
  const filtered = useMemo(() => chats.filter(c => c.name.toLowerCase().includes(search.toLowerCase())), [chats, search]);

  function sendMessage(e) {
    e.preventDefault();
    const value = draft.trim();
    if (!value || !active) return;
    const time = new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});
    setChats(prev => prev.map(c => c.id === activeId ? {...c, message:value, time, messages:[...c.messages,{from:"me",text:value,time}]} : c));
    setDraft("");
  }
  function addChat() {
    const name = window.prompt("Enter contact name");
    if (!name?.trim()) return;
    const id = Date.now();
    setChats(prev => [{id,name:name.trim(),initials:name.trim().slice(0,2).toUpperCase(),color:"#e0eee9",message:"Start a conversation",time:"Now",unread:0,messages:[]},...prev]);
    setActiveId(id); setTab("chats"); setMobileChat(true); setShowNew(false);
  }

  return <main className="app-shell">
    <aside className={"sidebar " + (mobileChat ? "hide-mobile" : "")}>
      <header className="side-header">
        <div className="brand-mark">S</div><div className="brand-name">SAIF <b>VC</b></div>
        <div className="header-actions"><button aria-label="New chat" onClick={addChat}><MessageCircle/></button><button aria-label="More options" onClick={()=>setShowNew(v=>!v)}><MoreVertical/></button></div>
      </header>
      <nav className="tabs">
        <button className={tab==="chats"?"selected":""} onClick={()=>setTab("chats")}><MessageCircle/> Chats</button>
        <button className={tab==="updates"?"selected":""} onClick={()=>setTab("updates")}><CircleDashed/> Updates</button>
        <button className={tab==="calls"?"selected":""} onClick={()=>setTab("calls")}><Phone/> Calls</button>
      </nav>
      <div className="search-wrap"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search or start a new chat"/></div>
      {showNew && <button className="new-chat" onClick={addChat}><Plus size={17}/> New chat</button>}
      {tab==="chats" ? <section className="chat-list">
        <div className="section-label">MESSAGES <span>{filtered.length}</span></div>
        {filtered.map(chat=><button key={chat.id} className={"chat-row "+(activeId===chat.id?"active":"")} onClick={()=>{setActiveId(chat.id);setMobileChat(true);}}>
          <div className="avatar" style={{background:chat.color}}>{chat.initials}{chat.online&&<i/>}</div>
          <div className="chat-meta"><div className="chat-title"><strong>{chat.name}</strong><time>{chat.time}</time></div><div className="chat-preview"><span>{chat.group&&<Users size={13}/>} {chat.message}</span>{chat.unread>0&&<b>{chat.unread}</b>}</div></div>
        </button>)}
        {!filtered.length&&<div className="no-results">No chats found</div>}
      </section> : <div className="empty-list"><div className="empty-icon">{tab==="updates"?<CircleDashed/>:<Phone/>}</div><b>{tab==="updates"?"Status updates":"Recent calls"}</b><p>{tab==="updates"?"Your contacts' updates will appear here.":"Your recent calls will appear here."}</p></div>}
      <footer className="sidebar-footer"><Lock size={14}/> Your personal conversations</footer>
    </aside>

    <section className={"conversation "+(!mobileChat?"hide-mobile":"")}>
      {active ? <>
        <header className="conversation-header">
          <button className="back-button" onClick={()=>setMobileChat(false)}><ArrowLeft/></button>
          <div className="avatar small" style={{background:active.color}}>{active.initials}</div>
          <div className="contact-heading"><b>{active.name}</b><span>{active.online?"online":"tap here for contact info"}</span></div>
          <div className="conversation-actions"><button title="Video call" onClick={()=>alert("Video calling will be added after call service setup.")}><Video/></button><button title="Voice call" onClick={()=>alert("Voice calling will be added after call service setup.")}><Phone/></button><button title="More"><MoreVertical/></button></div>
        </header>
        <div className="messages-area">
          <div className="encryption-note"><Lock size={13}/> Messages in this demo stay in this browser session. End-to-end encryption is not enabled yet.</div>
          <div className="date-pill">TODAY</div>
          {active.messages.map((m,i)=><div key={i} className={"message-line "+(m.from==="me"?"mine":"")}>
            <div className="bubble">{m.text}<span>{m.time} {m.from==="me"&&<CheckCheck size={14}/>}</span></div>
          </div>)}
        </div>
        <form className="composer" onSubmit={sendMessage}>
          <button type="button" title="Emoji"><Smile/></button><button type="button" title="Attach file" onClick={()=>alert("File sharing will be enabled with backend storage.")}><Paperclip/></button>
          <input value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Type a message" aria-label="Type a message"/>
          {draft.trim()?<button className="send-button" type="submit" title="Send"><Send/></button>:<button type="button" title="Voice message" onClick={()=>alert("Voice messages will be added with media support.")}><Mic/></button>}
        </form>
      </> : <div className="welcome"><div className="welcome-logo">S</div><h1>Welcome to SAIF VC</h1><p>Simple conversations. One place.</p><div><Lock size={14}/> Your messages are waiting</div></div>}
    </section>
    {showNew&&<button className="overlay-close" onClick={()=>setShowNew(false)} aria-label="Close"><X/></button>}
  </main>;
}


export default function App() {
  return window.location.pathname.startsWith("/admin") ? <Admin /> : <ChatApp />;
}
