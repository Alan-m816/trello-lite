import React from 'react';
import Task from './Task';

const Column = ({ title, tasks, onDelete }) => {
    
    const getColumnColor = (status) => {
        switch (status.toLowerCase()) {
            case 'to do':
                return '#e3f2fd'; 
            case 'in progress':
                return '#fff3cd'; 
            case 'done':
                return '#d4edda'; 
            default:
                return '#f8f9fa'; 
        }
    };

    // Define inline styles
    const styles = {
        columnContainer: {
            backgroundColor: getColumnColor(title),
            borderRadius: '14px',
            padding: '16px',
            width: '300px',
            minHeight: '300px',
            boxShadow: '0 3px 10px rgba(0,0,0,0.1)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            margin: '10px',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        },
        columnTitle: {
            fontSize: '1.2rem',
            fontWeight: '600',
            marginBottom: '12px',
            color: '#333',
            backgroundColor: 'rgba(255,255,255,0.7)',
            padding: '6px 12px',
            borderRadius: '8px',
            width: '100%',
            textAlign: 'center',
        },
    };

    return (
        <div
            className="column-container"
            style={styles.columnContainer}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.02)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 3px 10px rgba(0,0,0,0.1)';
            }}
        >
            <h3 className="column-title" style={styles.columnTitle}>
                {title}
            </h3>
            {tasks.length > 0 ? (
                tasks.map((task) => (
                    <Task key={task._id} task={task} onDelete={onDelete} />
                ))
            ) : (
                <p style={{ color: '#666', fontStyle: 'italic', marginTop: '10px' }}>
                    No tasks yet
                </p>
            )}
        </div>
    );
};

export default Column;
