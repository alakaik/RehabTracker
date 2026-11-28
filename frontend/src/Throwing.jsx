import {useState, useEffect} from "react"

// export function GetThrowingList(){
//     function handleClick(){
//         fetch("http://localhost:8000/throwing")
//         .then(response => response.json())
//         .then(data => {
//             console.log(data)
//         })
//         .catch(e => {
//             console.log(e)
//         })
//     }

//     return(
//         <div>
//             <h1>
//                 Throwing List
//             </h1>
//             <button onClick={handleClick}>
//                 Throwing List
//             </button>
//         </div>
//     );
// }
export function ThrowingSessions({throwingSessions}){
    return(
        <div>
            <h1>
                THROWING SESSION LIST
            </h1>
            {throwingSessions.map((throwingSession) => (
                <div key={throwingSession.id}>
                    <h2>ID: {throwingSession.id}</h2>
                    <p>Total Throws: {throwingSession.total_throws}</p>
                    <p>Pain Level: {throwingSession.pain_level}</p>
                    <p>Max Distance: {throwingSession.max_distance}</p>
                    <p>Target Velocity: {throwingSession.target_velo}</p>
                    <p>Max Velocity: {throwingSession.max_velo}</p>
                    <p>Notes: {throwingSession.notes}</p>
                </div>
            ))}
        </div>
    );
}

export function GetThrowingSession(){
    const [id, setId] = useState("")
    const [throwingSession, setThrowingSession] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch(`http://localhost:8000/throwing/${id}`)
        .then(response => {
            if(!response.ok){
                throw Error('Network response was not ok');
            }
            return response.json()
        })
        .then(data => {
            setThrowingSession(data)
        })
        .catch(e => {
            alert(e)
        })
    }

    return(
        <div>
            <h1>
                Throwing Session
            </h1>
            <form onSubmit={handleSubmit}>
                <input 
                placeholder="ID Number"
                type="number" 
                value={id}
                onChange={(event) => setId(event.target.value)}
                />
                <button type="Submit"> Submit</button>
            </form>
            <h2>
                Throwing Session Returned
            </h2>
            <div key={throwingSession.id}>
                <h2>{throwingSession.id}</h2>
                <p>Total Throws: {throwingSession.total_throws}</p>
                <p>Pain Level: {throwingSession.pain_level}</p>
                <p>Max Distance: {throwingSession.max_distance}</p>
                <p>Target Velocity: {throwingSession.target_velo}</p>                    
                <p>Max Velocity: {throwingSession.max_velo}</p>
                <p>Notes: {throwingSession.notes}</p>
                </div>

        </div>
    );
}

export function AddThrowingSession({GetThrowingList}){
    const [totalThrows, setTotalThrows] = useState("")
    const [painLevel, setPainLevel] = useState("")
    const [maxDistance, setMaxDistance] = useState("")
    const [targetVelo, setTargetVelo] = useState("")
    const [maxVelo, setMaxVelo] = useState("")
    const [notes, setNotes] = useState("")
    const handleSubmit = (e) => {
        e.preventDefault();
        fetch("http://localhost:8000/throwing", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                total_throws: totalThrows,
                pain_level: painLevel,
                max_distance: maxDistance,
                target_velo: targetVelo === "" ? null : targetVelo,
                max_velo: maxVelo === "" ? null : maxVelo,
                notes: notes === "" ? null : notes
            })
        })
        .then(response => {
            if(!response.ok){
                alert('Please put valid inputs')
                throw Error();
            }
            return response.json()
        })
        .then(() => {
            GetThrowingList();
        })
        .catch(e => {
            alert(e)
        })
    }
    return(
        <div>
            <h1>
                Add Throwing Session
            </h1>
            <form onSubmit={handleSubmit}>
                <input 
                placeholder="Total Throws"
                type="number" 
                value={totalThrows}
                onChange={(event) => setTotalThrows(event.target.value)}
                />
                <br></br>
                <input 
                placeholder="Pain Level"
                type="number" 
                value={painLevel}
                onChange={(event) => setPainLevel(event.target.value)}
                />
                <br></br>
                <input 
                placeholder="Max Distance"
                type="number" 
                value={maxDistance}
                onChange={(event) => setMaxDistance(event.target.value)}
                />
                <br></br>
                <input 
                placeholder="Target Velocity"
                type="number" 
                value={targetVelo}
                onChange={(event) => setTargetVelo(event.target.value)}
                />
                <br></br>
                <input 
                placeholder="Max Velocity"
                type="number" 
                value={maxVelo}
                onChange={(event) => setMaxVelo(event.target.value)}
                />
                <br></br>
                <input 
                placeholder="Notes"
                type="text" 
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                />
                <br></br>
                <button type="Submit"> Submit</button>
            </form>
        </div>
    );
}

export function DeleteThrowingSession({GetThrowingList}){
    const [id, setId] = useState("")
    const handleSubmit = (e) => {
        e.preventDefault();
        fetch(`http://localhost:8000/throwing/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            }
        })
        .then(response => {
            if(!response.ok){
                throw Error('Network response was not ok');
            }
            return response.json()
        })
        .then(() => {
            GetThrowingList();
        })
        .catch(e => {
            alert(e)
        })
    }

    return(
        <div>
            <h1>
                Delete Throwing Session
            </h1>
            <form onSubmit={handleSubmit}>
                <input 
                placeholder="ID Number"
                type="number" 
                value={id}
                onChange={(event) => setId(event.target.value)}
                />
                <button type="Submit"> Submit</button>
            </form>
        </div>
    );
}

export function PatchThrowingSession({GetThrowingList}){
    const [id, setId] = useState("")
    const [columnToUpdate, setColumnToUpdate] = useState("")
    const [updateTo, setUpdateTo] = useState("")
    
    const handleSubmit = (e) => {
        e.preventDefault();
        fetch(`http://localhost:8000/throwing/${id}?column_to_update=${columnToUpdate}&update_to=${updateTo}`, {
            method: "PATCH",
        })
        .then(response => {
            if(!response.ok){
                throw Error('Network response was not ok');
            }
            return response.json()
        })
        .then(() => {
            GetThrowingList();
        })
        .catch(e => {
            alert(e)
        })
    }
    return(
        <div>
            <h1>
                Update Throwing Session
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
                        <option value="total_throws">
                            Total Throws
                        </option>
                        <option value="pain_level">
                            Pain Level
                        </option>
                        <option value="max_distance">
                            Max Distance
                        </option>
                        <option value="target_velo">
                            Target Velocity
                        </option>
                        <option value="max_velo">
                            Max Velocity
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