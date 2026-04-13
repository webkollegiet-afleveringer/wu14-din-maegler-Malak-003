import { getAllAgents } from '../homeApi.js'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'

export default function Agents() {
    const [agents, setAgents] = useState([])

    useEffect(() => {
        async function fetchAgents() {
            const data = await getAllAgents()
            console.log("All Agents:", data)
            if (data) {
                setAgents(data)
            }
        }
        fetchAgents()
    }, [])

    return (
        <div className="agents">

            {/* Hero*/}
            <div className="homeList__hero">
                <h1>Medarbejdere i Roskilde</h1>
            </div>

            {/* Grid of agent cards */}
            <div className="agents__list">
                {agents.map(agent => (
                    <Link to={`/agent/${agent.id}`} key={agent.id} className="agent">
                        <img className='agent__img' src={agent.image.url} />
                        <h3>{agent.name}</h3>
                        <p>{agent.title}</p>
                        <div className="agent__icons">
                            <img src="/email.png" alt="" />
                            <img src="/linkedin.png" alt="" />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}