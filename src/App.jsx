import {useEffect, useState} from 'react';
import './App.css';
import TaskItem from "./TaskItem.jsx";
import 'bootstrap/dist/css/bootstrap.css';


function App() {
    const [allTasks, setAllTasks] = useState(() => {
        const savedTasks = localStorage.getItem("alltasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    });
    const taskCompletedCount = allTasks.filter(task => task.completed).length;


    const [taskInput, setTaskInput] = useState('');

    const [currentTab, setCurrentTab] = useState(1);
    const filteredTasks = allTasks.filter((task) => {
        if (currentTab === 1) {
            return true;
        } else if (currentTab === 2) {
            return !task.completed;
        } else {
            return task.completed;
        }
    });

    function handleForm(e) {
        e.preventDefault();
        if (taskInput === "") return;
        console.log(taskInput);
        const newAllTasks = [...allTasks, {id: Date.now(), name: taskInput, completed: false}];
        setAllTasks(newAllTasks);
        console.log(newAllTasks);
        setTaskInput('');
    }

    function toggleTaskCheckbox(id) {
        const newAllTasks = allTasks.map(task => task.id === id ? {...task, completed: !task.completed} : task);
        setAllTasks(newAllTasks);
    }

    function deleteTask(id) {
        const newAllTasks = allTasks.filter(task => task.id !== id);
        setAllTasks(newAllTasks);
    }

    function clearCompleted() {
        const newAllTasks = allTasks.filter(task => !task.completed);
        setAllTasks(newAllTasks);
    }

    function checkAllTasks() {
        const newAllTasks = allTasks.map(task => ({...task, completed: true}));
        setAllTasks(newAllTasks);
    }

    function uncheckAllTasks() {
        const newAllTasks = allTasks.map(task => ({...task, completed: false}));
        setAllTasks(newAllTasks);
    }

    const today = new Date().toLocaleDateString("en-US", {
        weekday: "long",  // Saturday
        month: "long",    // December
        day: "numeric",   // 27
        year: "numeric"   // 2025
    });


    useEffect(() => {
        localStorage.setItem("alltasks", JSON.stringify(allTasks));
    }, [allTasks]);


    return (
        <div className="app container">
            <header className="row">
                <h1><i className="fas fa-check-circle"></i>My Tasks</h1>
                <p>{today}</p>
            </header>
            <div className="row mb-1">
                <form onSubmit={handleForm} className="d-flex">
                    <input className="flex-fill" required value={taskInput} onChange={e => setTaskInput(e.target.value)}
                           type="text"
                           placeholder="Add a task"/>
                    <button className="p-2" type="submit"><i className="fa-solid fa-plus"></i></button>
                </form>
            </div>


            <div className="filter row">
                <div className="filter-tabs col-9 d-flex gap-1">
                    <button className={currentTab === 1 ? "active p-2" : "p-2"} type="button"
                            onClick={() => setCurrentTab(1)}>All
                    </button>
                    <button className={currentTab === 2 ? "active p-2" : "p-2"}
                            onClick={() => setCurrentTab(2)}>Active
                    </button>
                    <button className={currentTab === 3 ? "active p-2" : "p-2"}
                            onClick={() => setCurrentTab(3)}>Completed
                    </button>
                </div>
                <div className="check-buttons col-3 d-flex flex-column justify-content-end">
                    <button type="button" onClick={checkAllTasks}>Check All Tasks</button>
                    <button type="button" onClick={uncheckAllTasks}>Uncheck All Tasks</button>
                </div>
            </div>

            {!filteredTasks.length ? (
                <div className="no-tasks mt-4 gap-3 d-flex justify-content-center align-items-center flex-column">
                    <i className="fas fa-clipboard-list"></i>

                    {allTasks.length > 0 && taskCompletedCount === allTasks.length ? (
                        <p>All Tasks Completed!</p>
                    ) : (
                        <p>No Task here yet</p>
                    )}
                </div>
            ) : (
                <ol className="mt-4 ms-2">
                    {filteredTasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            toggleTaskCheckbox={toggleTaskCheckbox}
                            deleteTask={deleteTask}
                        />
                    ))}
                </ol>
            )}


            <footer>
                <p>
                    {allTasks.length === 0
                        ? "No Tasks!"
                        : taskCompletedCount === allTasks.length
                            ? "All Tasks Complete!"
                            : `${taskCompletedCount}/${allTasks.length} Task(s) Completed`}
                </p>
                <button type="button" onClick={clearCompleted}>Clear Completed</button>
            </footer>
        </div>

    )
}

export default App
