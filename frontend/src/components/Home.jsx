import React, { useState, useEffect } from "react";
import { getTasks, createTask, deleteTask } from "../api/tasks";
import Column from "./Column";
import AddTaskForm from "./AddTaskForm";
import "./home.css";
import Footer from "./Footer";
import Navbar from "./Navbar";

function Home() {
  // Changing messages in hero
  const messages = [
    "Organize your tasks effortlessly!",
    "Drag & Drop your tasks easily!",
    "Collaborate with your team in real-time!",
    "Track your project progress quickly!",
  ];

  const [currentMessage, setCurrentMessage] = useState(messages[0]);
  const [tasks, setTasks] = useState([]);

  // Hero message rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage(prev => {
        const index = messages.indexOf(prev);
        return messages[(index + 1) % messages.length];
      });
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  // Fetch tasks from backend
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  const handleAddTask = async (task) => {
    const newTask = await createTask(task);
    setTasks([...tasks, newTask]);
  };

  const handleDeleteTask = async (id) => {
    await deleteTask(id);
    setTasks(tasks.filter((task) => task._id !== id));
  };

  const todoTasks = tasks.filter(t => t.status === 'todo');
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress');
  const doneTasks = tasks.filter(t => t.status === 'done');

  return (
    <>
    <Navbar />
    <div className="home-containerr">
      {/* Hero Section */}
      <section className="home-hero">
        <h1 className="home-titlee">Trello-lite</h1>
        <p className="home-changing-messagee">{currentMessage}</p>
        <button className="home-cta-btnn">Get Started</button>
      </section>

      {/* Task Board */}
      <section className="home-task-boardd">
        <AddTaskForm onAdd={handleAddTask} />
        <div className="home-columns-containerr">
          <Column title="To Do" tasks={todoTasks} onDelete={handleDeleteTask} />
          <Column title="In Progress" tasks={inProgressTasks} onDelete={handleDeleteTask} />
          <Column title="Done" tasks={doneTasks} onDelete={handleDeleteTask} />
        </div>
      </section>
    </div>
    <Footer />
    </>
  );
}

export default Home;
