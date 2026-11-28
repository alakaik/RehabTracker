import {useState, useEffect} from "react"

export function CurrentSessionId({currentSessionId}){
    return(
        <div>
            <h1>Current Session ID</h1>
            <h2>{currentSessionId}</h2>

        </div>
    )
}

//Rehab Sessions
export function SelectRehabSession({GetCurrentSession, setCurrentSessionId}){
    const [sessionId, setSessionId] = useState("")
    const handleSubmit = (e) => {
        e.preventDefault();
        fetch(`http://localhost:8000/rehab/${sessionId}`)
        .then(response => {
            if(!response.ok){
                throw Error('Please select a valid session id');
            }
            return response.json()
        })
        .then(data => {
            setCurrentSessionId(sessionId)
        })
        .then(
        )
        .catch(e => {
            alert(e)
        })
    }
    return(
        <div>
            <h1>Please Select A Session ID</h1>
            <p>This will set the session id for any future exercises input</p>
            <form onSubmit={handleSubmit}>
                <input 
                placeholder="Session ID number"
                type="number" 
                value={sessionId}
                onChange={(event) => setSessionId(event.target.value)}
                />
                <button type="submit"> Submit </button>
            </form>
        </div>
    )
}

export function RehabSessions({rehabSessions}){
    return(
        <div>
            <h1>
                REHAB LIST
            </h1>
            {rehabSessions.map((rehabSession) => (
                <div key={rehabSession.id}>
                    <h2>{rehabSession.name}</h2>
                    <p>Session ID: {rehabSession.id}</p>
                    <p>Notes: {rehabSession.notes}</p>
                </div>
            ))}
        </div>
    );
}

export function AddRehabSession({GetRehabSessions}){
    const [name_, setName_] = useState("")
    const [notes, setNotes] = useState("")
    const handleSubmit = (e) => {
        e.preventDefault();
        fetch("http://localhost:8000/rehab", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name_,
                notes: notes === "" ? null : notes
            })
        })
        .then(response => {
            if(!response.ok){
                alert('Please enter a valid id number')
                throw Error();
            }
            return response.json()
        })
        .then(() => {
            GetRehabSessions();
        })
        .catch(e => {
            alert(e)
        })
    }
    return(
        <div>
            <h1>
                Add Rehab Session
            </h1>
            <form onSubmit={handleSubmit}>
                <input 
                placeholder="Name"
                type="text" 
                value={name_}
                onChange={(event) => setName_(event.target.value)}
                />
                <br></br>
                <input
                placeholder="Notes"
                type="text"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                />
                <br></br>
                <button type="submit"> Submit </button>
            </form>
        </div>
    );
}

// export function DeleteRehabSession({GetRehabSessions, currentSessionId}){
//     const [id, setId] = useState("")
    
//     const handleSubmit = (e) => {
//         e.preventDefault();
//         fetch(`http://localhost:8000/rehab/${id}`, {
//             method: "DELETE",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//         })
//         .then(response => {
//             if(!response.ok){
//                 alert('Please enter a valid id number')
//                 throw Error();
//             }
//             return response.json()
//         })
//         .then(() => {
//             fetch(`http://localhost:8000/exercises?new_id=${currentSessionId - 1}`, {
//             method: "PATCH",
//         })
//         })
//         .then(() => {
//             GetRehabSessions();
//         })
//         .catch(e => {
//             alert(e)
//         })
//     }
//     return(
//         <div>
//             <h1>
//                 Delete Rehab Session
//             </h1>
//             <form onSubmit={handleSubmit}>
//                 <input 
//                 placeholder="ID number"
//                 type="number" 
//                 value={id}
//                 onChange={(event) => setId(event.target.value)}
//                 />
//                 <button type="submit"> Submit </button>
//             </form>
//         </div>
//     );
// }

export function PatchRehabSession({GetRehabSessions}){
    const [id, setId] = useState("")
    const [columnToUpdate, setColumnToUpdate] = useState("")
    const [updateTo, setUpdateTo] = useState("")
    
    const handleSubmit = (e) => {
        e.preventDefault();
        fetch(`http://localhost:8000/rehab/${id}?column_to_update=${columnToUpdate}&update_to=${updateTo}`, {
            method: "PATCH",
        })
        .then(response => {
            if(!response.ok){
                alert('Please put valid inputs')
                throw Error();
            }
            return response.json()
        })
        .then(() => {
            GetRehabSessions();
        })
        .catch(e => {
            alert(e)
        })
    }
    return(
        <div>
            <h1>
                Update Rehab Session
            </h1>
                <form onSubmit={handleSubmit}>
                    <input 
                        placeholder="ID number"
                        type="number" 
                        value={id}
                        onChange={(event) => setId(event.target.value)}
                    />
                    <br></br>
                    <select onChange={(event) => setColumnToUpdate(event.target.value)}>
                        <option value="" hidden>
                            Select a column to update
                        </option>
                        <option value="name">
                            Name
                        </option>
                        <option value="notes">
                            Notes
                        </option>
                    </select>
                    <br></br>
                    <input 
                        placeholder="Update to"
                        type="text"
                        value={updateTo}
                        onChange={(event) => setUpdateTo(event.target.value)}
                    />
                    <br></br>
                    <button type="submit"> Submit </button>
                </form>
        </div>
    );
}


//Exercises
export function GetExercises({exerciseList}){
    return(
        <div>
            <h1>
                EXERCISE SESSION LIST
            </h1>
            {exerciseList.map((exercises) => (
                <div key={exercises.id}>
                    <h2>ID: {exercises.id}</h2>
                    <p>Name: {exercises.name}</p>
                    <p>Sets: {exercises.sets}</p>
                    <p>Reps: {exercises.reps}</p>
                    <p>Weight: {exercises.weight}</p>
                    <p>Band Color: {exercises.band_color}</p>
                    <p>Notes: {exercises.notes}</p>
                </div>
            ))}
        </div>
    );
}

export function GetExercise(){
    const [id, setId] = useState("")
    const [sessionId, setSessionId] = useState("")
    const [exercise, setExercise] = useState("")
    
    const handleSubmit = (e) => {
        e.preventDefault();
        fetch(`http://localhost:8000/exercises/${sessionId}/${id}`)
        .then(response => {
            if(!response.ok){
                throw Error('Network response was not ok');
            }
            return response.json()
        })
        .then(data => {
            setExercise(data)
        })
        .catch(e => {
            alert(e)
        })
    }
    return(
        <div>
            <h1>
                Get Exercise
            </h1>
            <form onSubmit={handleSubmit}>
                <input 
                placeholder="Session ID number"
                type="number" 
                value={sessionId}
                onChange={(event) => setSessionId(event.target.value)}
                />
                <br></br>
                <input 
                placeholder="ID number"
                type="number" 
                value={id}
                onChange={(event) => setId(event.target.value)}
                />
                
                <button type="submit"> Submit </button>
            </form>
            <h2>
                Exercise Returned
            </h2>
                <div key={exercise.id}>
                    <h2>{exercise.name}</h2>
                    <p>ID: {exercise.id}</p>
                    <p>Sets: {exercise.sets}</p>
                    <p>Reps: {exercise.reps}</p>
                    <p>Weight: {exercise.weight}</p>
                    <p>Band Color: {exercise.band_color}</p>
                    <p>Notes: {exercise.notes}</p>
                </div>

        </div>
    );
}

//add drop down menu for band color
export function AddExercise({GetCurrentSession, currentSessionId}){
    const [name_, setName_] = useState("")
    const [sets, setSets] = useState("")
    const [reps, setReps] = useState("")
    const [weight, setWeight] = useState("")
    const [bandColor, setBandColor] = useState("")
    const [notes, setNotes] = useState("")
    const handleSubmit = (e) => {
        e.preventDefault();
        fetch("http://localhost:8000/exercises", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                session_id: currentSessionId,
                name: name_,
                sets: sets === "" ? null : sets,
                reps: reps === "" ? null : reps,
                weight: weight === "" ? null : weight,
                band_color: bandColor === "" ? null : bandColor,
                notes: notes === "" ? null : notes
            })
        })
        .then(response => {
            if(!response.ok){
                alert('Please enter a valid id number')
                throw Error();
            }
            return response.json()
        })
        .then(() => {
            GetCurrentSession();
        })
        .catch(e => {
            alert(e)
        })
    }
    return(
        <div>
            <h1>
                Add Exercise
            </h1>
            <form onSubmit={handleSubmit}>
                <input 
                placeholder="Name"
                type="text" 
                value={name_}
                onChange={(event) => setName_(event.target.value)}
                />
                <br></br>
                <input
                placeholder="Sets"
                type="number"
                value={sets}
                onChange={(event) => setSets(event.target.value)}
                />
                <br></br>
                <input
                placeholder="Reps"
                type="number"
                value={reps}
                onChange={(event) => setReps(event.target.value)}
                />
                <br></br>
                <input
                placeholder="Weight"
                type="number"
                value={weight}
                onChange={(event) => setWeight(event.target.value)}
                />
                <br></br>
                <input
                placeholder="Band Color"
                type="text"
                value={bandColor}
                onChange={(event) => setBandColor(event.target.value)}
                />
                <br></br>
                <input
                placeholder="Notes"
                type="text"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                />
                <br></br>
                <button type="submit"> Submit </button>
            </form>
        </div>
    );
}

export function DeleteExercise({GetCurrentSession}){
    const [sessionId, setSessionId] = useState("")
    const [id, setId] = useState("")
    
    const handleSubmit = (e) => {
        e.preventDefault();
        fetch(`http://localhost:8000/exercises/${sessionId}/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            },
        })
        .then(response => {
            if(!response.ok){
                alert('Please enter a valid id number')
                throw Error();
            }
            return response.json()
        })
        .then(() => {
            GetCurrentSession();
        })
        .catch(e => {
            alert(e)
        })
    }
    return(
        <div>
            <h1>
                Delete Exercise
            </h1>
            <form onSubmit={handleSubmit}>
                <input 
                placeholder="Session ID number"
                type="number" 
                value={sessionId}
                onChange={(event) => setSessionId(event.target.value)}
                />
                <br></br>
                <input 
                placeholder="ID number"
                type="number" 
                value={id}
                onChange={(event) => setId(event.target.value)}
                />
                <button type="submit"> Submit </button>
            </form>
        </div>
    );
}

export function PatchExercise({GetCurrentSession}){
    const [sessionId, setSessionId] = useState("")
    const [id, setId] = useState("")
    const [columnToUpdate, setColumnToUpdate] = useState("")
    const [updateTo, setUpdateTo] = useState("")
    
    const handleSubmit = (e) => {
        e.preventDefault();
        fetch(`http://localhost:8000/exercises/${sessionId}/${id}?column_to_update=${columnToUpdate}&update_to=${updateTo}`, {
            method: "PATCH",
        })
        .then(response => {
            if(!response.ok){
                alert('Please put valid inputs')
                throw Error();
            }
            return response.json()
        })
        .then(() => {
            GetCurrentSession();
        })
        .catch(e => {
            alert(e)
        })
    }
    return(
        <div>
            <h1>
                Update Exercise
            </h1>
                <form onSubmit={handleSubmit}>
                    <input 
                        placeholder="Session ID number"
                        type="number" 
                        value={sessionId}
                        onChange={(event) => setSessionId(event.target.value)}
                    />
                    <br></br>
                    <input 
                        placeholder="ID number"
                        type="number" 
                        value={id}
                        onChange={(event) => setId(event.target.value)}
                    />
                    <br></br>
                    <select onChange={(event) => setColumnToUpdate(event.target.value)}>
                        <option value="" hidden>
                            Select a column to update
                        </option>
                        <option value="name">
                            Name
                        </option>
                        <option value="sets">
                            Sets
                        </option>
                        <option value="reps">
                            Reps
                        </option>
                        <option value="weight">
                            Weight
                        </option>
                        <option value="band_color">
                            Band Color
                        </option>
                        <option value="notes">
                            Notes
                        </option>
                    </select>
                    <br></br>
                    <input 
                        placeholder="Update to"
                        type="text"
                        value={updateTo}
                        onChange={(event) => setUpdateTo(event.target.value)}
                    />
                    <br></br>
                    <button type="submit"> Submit </button>
                </form>
        </div>
    );
}
