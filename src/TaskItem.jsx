import React from 'react';

export default function TaskItem({task, toggleTaskCheckbox, deleteTask}) {

    return (
        <li>
            <div className="list-items mt-2 d-flex justify-content-between align-items-center">
                <label className="retro-checkbox col-9">
                    <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTaskCheckbox(task.id)}
                    />
                    <span className="box"></span>
                    {task.name}
                </label>

                <button className="col-3 delete-btn" onClick={() => deleteTask(task.id)}>
                    Delete
                </button>
            </div>
        </li>

    )
}