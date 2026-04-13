import { useEffect, useState } from "react"
import { getHomes, getAgents } from "../homeApi.js"
import { Link } from "react-router"


export default function Home() {

    const [homes, setHomes] = useState([])
    const [agents, setAgents] = useState([])

    useEffect(() => {
        async function fetchHomes() {
            const hom = await getHomes()
            console.log("Homes:", hom)
            const agen = await getAgents()
            console.log("Agents:", agen)

            if (hom) {
                setHomes(hom)
            }
            if (agen) {
                setAgents(agen)
            }
        }
        fetchHomes()
    }, [])

    if (!homes) return <p>Loading</p>

    return (
        <div className="home">
            <div className="search">
                <h2>Søg efter din drømmebolig</h2>
                <div className="search-box">
                    <span className="search-box__title">
                        Søg blandt 158 boliger til salg i 74 butikker
                    </span>
                    <div className="line"></div>
                    <label>Hvad skal din næste bolig indeholde</label>
                    <div className="search-input-wrapper">
                        <input className="search-input" type="search" placeholder="Søg på fx. glaskeramisk komfur, bryggers, kælder eller lignende" />
                        <button className="search-btn">Søg</button>
                    </div>
                </div>
            </div>

            <section className="home-sec1">
                <img className="fam-img" src="/family.png" alt="" />


                <div className="sec1-content">
                    <h2>Vi har fulgt danskerne hjem i snart 4 årtier</h2>
                    <h4>Det synes vi siger noget om os!</h4>
                    <p>It is a long established fact that a reader will be
                        distracted by the readable content of a page when looking at its
                        layout. The point of using Lorem Ipsum is that it has normal distribution.</p>
                    <p>It is a long established fact that a reader will be distracted by
                        the readable content of a page when looking at its layout.</p>

                    <div className="sec1-stats">
                        <div className="stat">
                            <img className="stat__icon" src="/stat.png" alt="" />
                            <div className="stat__divs">
                                <strong>4829</strong>
                                <span>boliger solgt</span>
                            </div>
                        </div>
                        <div className="stat">
                            <img className="stat__icon" src="/Group.png" alt="" />
                            <div className="stat__divs">
                                <strong>158</strong>

                                <span>boliger til salg</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <hr />
            <section className="sec1-subsec">
                <div className="stat">
                    <img className="stat__icon" src="/property 1.png" alt="" />
                    <div className="stat__divs">
                        <strong>Bestil et salgstjek</strong>
                        <span>Med et Din Mægler Salgstjek
                            bliver du opdateret på værdien
                            af din bolig. </span>
                    </div>
                </div>
                <div className="stat">
                    <img className="stat__icon" src="/customer.png" alt="" />
                    <div className="stat__divs">
                        <strong>74 butikker</strong>
                        <span>Hos Din Mægler er din bolig
                            til salg i alle vores 74 butikker, som er fordelt rundt om i Danmark.</span>
                    </div>
                </div>
                <div className="stat">
                    <img className="stat__icon" src="/stat.png" alt="" />
                    <div className="stat__divs">
                        <strong>Tilmeld køberkartotek</strong>
                        <span>Når du er tilmeldt vores køberkartotek, bliver du kontaktet inden en ny bolig bliver annonceret.</span>
                    </div>
                </div>

            </section>


            <section className="sec2">
                <h2>Udvalgte Boliger</h2>
                <p>There are many variations of passages of Lorem Ipsum available but the this in majority have suffered alteration in some</p>
                <div className="homes-list">
                    {homes.map(home => (
                        <div key={home.id} className="home-card">
                            <div className="home-card__img">
                                <img src={home.images?.[0]?.url} />
                            </div>
                            <div className="home-card__info">
                                <div className="home-card__top">
                                    <h4 className="home-card__address1">{home.adress1}</h4>
                                    <p className="home-card__address2">{home.postalcode} {home.city}</p>
                                    <p className="home-card__type"><strong>{home.type}</strong> • Ejerudgift: {home.cost.toLocaleString("da-DK")} kr.</p>
                                </div>
                                <div className="home-card__bottom">
                                    <span className="home-card__energylabel">{home.energylabel}</span>
                                    <span className="home-card__details">{home.rooms} værelser • {home.livingspace} m²</span>
                                    <span className="home-card__price">Kr. {home.price?.toLocaleString("da-DK")}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <Link to="/homes">
                    <button className="sec2-btn">Se alle boliger</button>
                </Link>
            </section>


            <section className="sec3">
                <h2>Tilmeld dig vores nyhedsbrev og hold dig opdateret på boligmarkedet</h2>
                <div className="newsletter__form">
                    <input type="email" placeholder="Indtast din email adresse" />
                    <button><img src="/Arrow.png" alt="" /></button>
                </div>
            </section>


            <section className="sec4">
                <h2>Mød vores engagerede medarbejdere</h2>
                <p>Din Mægler er garant for altid veluddannet assistance i dit boligsalg. Kontakt en af vores medarbejdere.</p>

                <div className="agents-list">
                    {agents.map(agent => (
                        <div key={agent.id} className="agent-card">
                            <img className="agent-card__image" src={agent.image.url} />

                            <div className="agent-card__info">
                                <h4>{agent.name}</h4>
                                <p>{agent.title}</p>
                                <div className="agent-icons">
                                    <img src="/email.png" />
                                    <img src="/linkedin.png" />
                                </div>
                            </div>

                        </div>

                    ))}
                </div>
                <Link to="/agents">
                <button className="sec4-btn">Se alle mæglere</button>
                </Link>

            </section>

            <section className="sec5">
                <div className="sec5-info">
                    <h2>Hold dig opdateret
                        på salgsprocessen </h2>
                    <p>Når du sælger din bolig hos Din Mægler, kommunikerer du nemt med den ansvarlige mægler
                        eller butik med vores app. Her kan du også se statistik på interessen for
                        din bolig i alle vores salgskanaler.</p>
                    <div className="sec5-btns">
                        <button className="sec5-btn sec5-btns__wbtn"> <img src="/play-store.png" />Google Play</button>
                        <button className="sec5-btn sec5-btns__bbtn"><img src="/apple.png" />Apple Store</button>

                    </div>
                </div>

                <div className="sec5-images">
                    <img src="/57923 1.png" alt="" /> <img src="/57923-1 1.png" alt="" />
                </div>
            </section>




        </div >
    )
}