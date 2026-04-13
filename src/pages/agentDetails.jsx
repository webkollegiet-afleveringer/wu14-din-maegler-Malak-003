import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { getAgentById } from "../homeApi.js"

export default function AgentDetails() {
    const { id } = useParams()
    const [agent, setAgent] = useState(null)

    // form field states
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [subject, setSubject] = useState("")
    const [message, setMessage] = useState("")

    const [errors, setErrors] = useState({})

    useEffect(() => {
        async function fetchAgent() {
            const data = await getAgentById(id)
            if (data) setAgent(data)
        }
        fetchAgent()
    }, [id])

    if (!agent) return <p>loading...</p>

    function validate() {
        const newErrors = {}

        if (!name) {
            newErrors.name = "Navn er required"
        } else if (name.length < 2) {
            newErrors.name = "Navn skal være mindst 2 tegn"
        }

        if (!email) {
            newErrors.email = "Email er required"
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Indtast en gyldig email"
        }

        if (!subject) {
            newErrors.subject = "Emne er required"
        }

        if (!message) {
            newErrors.message = "Besked er required"
        } else if (message.length < 10) {
            newErrors.message = "Besked skal være mindst 10 tegn"
        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    function handleSubmit() {
        if (validate()) {
            console.log("Besked sendt:", { name, email, subject, message })
        }
    }

    return (
        <div className="agentDetails">

            {/* Hero */}
            <div className="agentDetails__hero">
                <h1>Kontakt en medarbejder</h1>
            </div>

            <div className="agentDetails__content">

                {/* LEFT SIDE  */}
                <div className="agentDetails__left">

                    <div className="agentDetails__card">
                        <img src={agent.image?.url} />
                        <div className="agentDetails__card-info">
                            <h3>{agent.name}</h3>
                            <p className="agentDetails__title">{agent.title}</p>
                            <hr />
                            <div>
                                <span><img src="/call.png" /> {agent.phone}</span>
                                <span><img src="/paper-plane-blue.png" />{agent.email}</span>
                            </div>
                        </div>
                    </div>

                    <div className="agentDetails__about">
                        <h4>Om {agent.name}</h4>
                        <hr />
                        <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.</p>
                        <br />
                        <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form by injected humour.</p>
                    </div>
                    <br />

                    {/* Contact form - validation */}
                    <div className="agentDetails__form">
                        <h4>Kontakt {agent.name}</h4>
                        <hr />
                        <div className="agentDetails__form-row">
                            <div className="agentDetails__form-group">
                                <label>Navn</label>
                                <input type="text" placeholder="Indtast navn" value={name}
                                    onChange={event => setName(event.target.value)} />
                                {errors.name && <p className="form-error">{errors.name}</p>}
                            </div>
                            <div className="agentDetails__form-group">
                                <label>Email</label>
                                <input type="email" placeholder="Indtast email" value={email}
                                    onChange={event => setEmail(event.target.value)} />
                                {errors.email && <p className="form-error">{errors.email}</p>}
                            </div>
                        </div>

                        <div className="agentDetails__form-group">
                            <label>Emne</label>
                            <input type="text" placeholder="Hvad drejer din henvendelse sig om?" value={subject}
                                onChange={event => setSubject(event.target.value)} />
                            {errors.subject && <p className="form-error">{errors.subject}</p>}
                        </div>

                        <div className="agentDetails__form-group">
                            <label>Besked</label>
                            <textarea placeholder="Skriv din besked her..." value={message}
                                onChange={event => setMessage(event.target.value)}></textarea>
                            {errors.message && <p className="form-error">{errors.message}</p>}
                        </div>

                        <button className="agentDetails__submit" onClick={handleSubmit}>Send besked</button>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="agentDetails__right">

                    {/* Search */}
                    <div className="agentDetails__search">
                        <h4>Search Property</h4>
                        <hr />
                        <div className="agentDetails__search-input">
                            <img src="/search (1) 1.png" alt="" />
                            <input type="text" placeholder="Search" />
                        </div>
                    </div>

                    <div className="agentDetails__box">
                        <h3>Find The Best Property For Rent Or Buy</h3>
                        <hr />
                        <p>Call Us Now</p>
                        <strong>+00 123 456 789</strong>
                    </div>

                </div>
            </div>
        </div>
    )
}