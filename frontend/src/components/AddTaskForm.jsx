import React, { useState } from 'react';

const AddTaskForm = ({ onAdd }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('todo');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title) return;
        onAdd({ title, description, status });
        setTitle('');
        setDescription('');
        setStatus('todo');
    };

    const styles = {
        formContainer: {
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            background: '#f8f9fa',
            padding: '16px',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            width: '100%',
            maxWidth: '400px',
            margin: '20px auto',
        },
        input: {
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #ccc',
            fontSize: '14px',
            outline: 'none',
        },
        button: {
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            padding: '10px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'background 0.2s ease',
        },
        buttonHover: {
            backgroundColor: '#0056b3',
        },
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="addtask-form-container"
            style={styles.formContainer}
        >
            <input
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="addtask-input"
                style={styles.input}
            />
            <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="addtask-input"
                style={styles.input}
            />
            <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="addtask-select"
                style={styles.input}
            >
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
            </select>
            <button
                type="submit"
                className="addtask-button"
                style={styles.button}
                onMouseOver={(e) =>
                    (e.currentTarget.style.backgroundColor = styles.buttonHover.backgroundColor)
                }
                onMouseOut={(e) =>
                    (e.currentTarget.style.backgroundColor = styles.button.backgroundColor)
                }
            >
                Add Task
            </button>
        </form>
    );
};

export default AddTaskForm;
