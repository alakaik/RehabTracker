import {CurrentSessionId, SelectRehabSession, GetExercise, GetExercises, AddExercise, DeleteExercise, PatchExercise, RehabSessions, AddRehabSession, PatchRehabSession} from "./Exercises";
import {GetThrowingSession, AddThrowingSession, DeleteThrowingSession, PatchThrowingSession, ThrowingSessions} from "./Throwing";
import {useState, useEffect} from "react"

function App(){
    const [activeTab, setActiveTab] = useState("rehab")
    const [currentSessionId, setCurrentSessionId] = useState(1)
    const [exerciseList, setExerciseList] = useState([])
    const [sessions, setSession] = useState([])
    function GetCurrentSession(){
        fetch(`http://localhost:8000/exercises?session_id=${currentSessionId}`)
        .then(response => response.json())
        .then(data => {
            setExerciseList(data)
        })
        .catch(e => {
            console.log(e)
        })
    }
    useEffect(() => {
        GetCurrentSession()
    }, [currentSessionId]);
    const [rehabSessions, setRehabSessions] = useState([])
    function GetRehabSessions(){
        fetch("http://localhost:8000/rehab")
        .then(response => response.json())
        .then(data => {
            setRehabSessions(data)
        })
        .catch(e => {
            console.log(e)
        })
    }
    useEffect(() => {
        GetRehabSessions()
    }, []);
    const [throwingSessions, setThrowingSessions] = useState([])
    function GetThrowingList(){
        fetch("http://localhost:8000/throwing")
        .then(response => response.json())
        .then(data => {
            setThrowingSessions(data)
        })
        .catch(e => {
            console.log(e)
        })
    }
    useEffect(() => {
        GetThrowingList()
    }, []);
    return(
        <div className="app-shell">
            <header className="app-header">
                <div>
                    <p className="eyebrow">BASEBALL REHAB TRACKER</p>
                    <h1>Training Dashboard</h1>
                </div>
                <nav className="tab-navigation" aria-label="Dashboard sections">
                    <button className={activeTab === "rehab" ? "active" : ""} onClick={() => setActiveTab("rehab")}>Rehab Sessions</button>
                    <button className={activeTab === "exercises" ? "active" : ""} onClick={() => setActiveTab("exercises")}>Exercises</button>
                    <button className={activeTab === "throwing" ? "active" : ""} onClick={() => setActiveTab("throwing")}>Throwing Sessions</button>
                </nav>
            </header>

            {activeTab === "rehab" && (
                <main className="tab-grid">
                    <RehabSessions rehabSessions={rehabSessions}/>
                    <AddRehabSession GetRehabSessions={GetRehabSessions}/>
                    <PatchRehabSession GetRehabSessions={GetRehabSessions}/>
                </main>
            )}

            {activeTab === "exercises" && (
                <main className="tab-grid">
                    <CurrentSessionId currentSessionId={currentSessionId}/>
                    <SelectRehabSession GetCurrentSession={GetCurrentSession} setCurrentSessionId={setCurrentSessionId}/>
                    <GetExercises exerciseList={exerciseList}/>
                    <GetExercise />
                    <AddExercise GetCurrentSession={GetCurrentSession} currentSessionId={currentSessionId}/>
                    <DeleteExercise GetCurrentSession={GetCurrentSession}/>
                    <PatchExercise GetCurrentSession={GetCurrentSession}/>
                </main>
            )}

            {activeTab === "throwing" && (
                <main className="tab-grid">
                    <ThrowingSessions throwingSessions={throwingSessions}/>
                    <GetThrowingSession />
                    <AddThrowingSession GetThrowingList={GetThrowingList}/>
                    <DeleteThrowingSession GetThrowingList={GetThrowingList}/>
                    <PatchThrowingSession GetThrowingList={GetThrowingList}/>
                </main>
            )}
        </div>
        
    );
}
export default App
