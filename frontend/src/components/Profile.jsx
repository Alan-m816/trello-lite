import React, { useState, useEffect } from 'react';

const Profile = ({ tasks, user }) => {
    // user object could come from parent: { name, email, role }
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [role, setRole] = useState(user?.role || 'Project Manager');
    const [isEditing, setIsEditing] = useState(false);

    // Task stats
    const tasksCreated = tasks?.length || 0;
    const tasksCompleted = tasks?.filter(t => t.status === 'done').length || 0;
    const tasksInProgress = tasks?.filter(t => t.status === 'in-progress').length || 0;

    const handleEditToggle = () => {
        setIsEditing(!isEditing);
    };

    return (
        <div className="page-container profile-page">
            <div className="profile-header">
                <div className="profile-avatar-icon">👤</div>

                <div className="profile-info">
                    {isEditing ? (
                        <>
                            <input
                                className="profile-input"
                                type="text"
                                placeholder="Add Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                            <input
                                className="profile-input"
                                type="email"
                                placeholder="Add Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <button className="profile-edit-btn" onClick={handleEditToggle}>
                                Save
                            </button>
                        </>
                    ) : (
                        <>
                            <h2 className="profile-name">{name || 'Add Name'}</h2>
                            <p className="profile-email">{email || 'Add Email'}</p>
                            <p className="profile-role">{role}</p>
                            <button className="profile-edit-btn" onClick={handleEditToggle}>
                                Edit Profile
                            </button>
                        </>
                    )}
                </div>
            </div>

            <div className="profile-stats">
                <div className="stat-card">
                    <h3>Tasks Created</h3>
                    <p>{tasksCreated}</p>
                </div>
                <div className="stat-card">
                    <h3>Tasks Completed</h3>
                    <p>{tasksCompleted}</p>
                </div>
                <div className="stat-card">
                    <h3>Tasks In Progress</h3>
                    <p>{tasksInProgress}</p>
                </div>
            </div>

            <div className="profile-about">
                <h3>About Me</h3>
                <p>
                    I am a project manager with experience in agile methodologies and task management. I love building productivity tools.
                </p>
            </div>
        </div>
    );
};

export default Profile;
