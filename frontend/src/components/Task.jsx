import React from 'react';

const Task = ({ task, onDelete }) => {
    // Define color styles depending on task status
    const getBackgroundColor = (status) => {
        switch (status) {
            case 'todo':
                return '#e3f2fd'; // light blue
            case 'in-progress':
                return '#fff3cd'; // soft yellow
            case 'done':
                return '#d4edda'; // light green
            default:
                return '#f8f9fa'; // neutral gray
        }
    };

    // Define inline styles
    const styles = {
        card: {
            backgroundColor: getBackgroundColor(task.status),
            borderRadius: '12px',
            padding: '14px',
            marginBottom: '10px',
            width: '100%',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        },
        title: {
            fontSize: '1rem',
            fontWeight: '600',
            color: '#333',
            marginBottom: '6px',
        },
        desc: {
            fontSize: '0.9rem',
            color: '#555',
            marginBottom: '8px',
        },
        deleteBtn: {
            backgroundColor: '#ff4d4f',
            border: 'none',
            color: 'white',
            padding: '6px 10px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '0.85rem',
            fontWeight: '500',
            transition: 'background 0.2s ease',
        },
    };

    return (
        <div
            className={`task-card task-${task.status}`}
            style={styles.card}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.03)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.1)';
            }}
        >
            <h4 className="task-title" style={styles.title}>
                {task.title}
            </h4>
            {task.description && (
                <p className="task-desc" style={styles.desc}>
                    {task.description}
                </p>
            )}
            <button
                className="task-delete"
                style={styles.deleteBtn}
                onClick={() => onDelete(task._id)}
                onMouseOver={(e) => (e.target.style.backgroundColor = '#d9363e')}
                onMouseOut={(e) => (e.target.style.backgroundColor = '#ff4d4f')}
            >
                Delete
            </button>
        </div>
    );
};

export default Task;
