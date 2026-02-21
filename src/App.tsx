import {useState} from "react";
import Header from "./components/Header";

function App() {
    const[clicks, setClicks] = useState(0);
    
    return (
        <main style={{ padding: "40px", fontFamily: "system-ui" }}>
            <Header name="Giang Hoang" title="Aspiring .NET Developer" />
            
            <button onClick={() => setClicks(clicks +1)}>
                Clicked {clicks} times
            </button>
        </main>
    );
}

export default App;