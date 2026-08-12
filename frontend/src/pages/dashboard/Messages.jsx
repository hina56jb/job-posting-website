import { useEffect, useState } from "react";
import { api } from "../../lib/api.js";

export default function Messages() {
  const [threads, setThreads] = useState([]);
  const [active, setActive] = useState(0);
  const [text, setText] = useState("");

  async function load() {
    const data = await api("/api/messages");
    setThreads(data.threads || []);
  }

  useEffect(() => { load().catch(() => {}); }, []);

  async function send(event) {
    event.preventDefault();
    const thread = threads[active];
    if (!thread) return;
    await api("/api/messages", { method: "POST", body: JSON.stringify({ to: thread.user._id, body: text }) });
    setText("");
    load();
  }

  const current = threads[active];

  return (
    <section className="message-layout">
      <div className="thread-list">
        {threads.map((thread, index) => (
          <button className={`thread-item ${index === active ? "is-active" : ""}`} type="button" key={thread.user._id} onClick={() => setActive(index)}>
            <h4>{thread.user.firstName} {thread.user.lastName}</h4>
            <p className="muted">{thread.lastMessage}</p>
          </button>
        ))}
        {!threads.length ? <p className="muted" style={{ padding: "1rem" }}>No messages yet.</p> : null}
      </div>
      <div className="thread-pane">
        <div className="thread-head">
          <h3>{current ? `${current.user.firstName} ${current.user.lastName}` : "Messages"}</h3>
        </div>
        <div className="thread-body">
          {(current?.messages || []).slice().reverse().map((msg) => (
            <div className="bubble bubble-in" key={msg._id}>{msg.body}</div>
          ))}
        </div>
        {current ? (
          <form className="thread-compose" onSubmit={send}>
            <input className="input" value={text} onChange={(e) => setText(e.target.value)} required />
            <button className="btn btn-primary" type="submit">Send</button>
          </form>
        ) : null}
      </div>
    </section>
  );
}
