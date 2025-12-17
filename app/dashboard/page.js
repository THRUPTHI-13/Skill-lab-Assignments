"use client";
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";
import { db } from "../../firebase/config";
import { collection, addDoc, query, where, onSnapshot, updateDoc, doc, deleteDoc, orderBy, serverTimestamp } from "firebase/firestore";

export default function Dashboard() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading]);

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, "tasks"),
      where("userId", "==", user.uid),
      orderBy("timestamp", "desc")
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const taskList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTasks(taskList);
    });
    return () => unsubscribe();
  }, [user]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    await addDoc(collection(db, "tasks"), {
      userId: user.uid,
      title: newTask,
      completed: false,
      timestamp: serverTimestamp(),
    });
    setNewTask("");
  };

  const toggleComplete = async (task) => {
    const taskRef = doc(db, "tasks", task.id);
    await updateDoc(taskRef, { completed: !task.completed });
  };

  const handleDelete = async (task) => {
    const taskRef = doc(db, "tasks", task.id);
    await deleteDoc(taskRef);
  };

  if (loading) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;

  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>Welcome, {user?.email}</h1>
      <button onClick={logout} style={{ display: "block", margin: "10px auto", padding: "8px 16px", background: "#f44336", color: "#fff", border: "none", cursor: "pointer" }}>Logout</button>

      <div style={{ marginTop: "20px" }}>
        <form onSubmit={handleAddTask} style={{ display: "flex", marginBottom: "20px" }}>
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter new task"
            style={{ flex: 1, padding: "8px" }}
          />
          <button type="submit" style={{ padding: "8px 16px", marginLeft: "5px", background: "#4caf50", color: "#fff", border: "none", cursor: "pointer" }}>Add</button>
        </form>

        <div>
          <p><strong>Total Tasks:</strong> {tasks.length}</p>
          <p><strong>Completed:</strong> {completedCount}</p>
          <p><strong>Pending:</strong> {pendingCount}</p>
        </div>

        <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
          {tasks.map(task => (
            <li key={task.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px", padding: "8px", background: "#f1f1f1" }}>
              <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
                {task.title}
              </span>
              <div>
                {!task.completed && (
                  <button
                    onClick={() => toggleComplete(task)}
                    style={{ marginRight: "5px", background: "#4caf50", color: "#fff", border: "none", cursor: "pointer", padding: "4px 8px" }}
                  >
                    Complete
                  </button>
                )}
                <button
                  onClick={() => handleDelete(task)}
                  style={{ background: "#f44336", color: "#fff", border: "none", cursor: "pointer", padding: "4px 8px" }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
