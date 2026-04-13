import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { getHomeById } from "../homeApi.js"

export default function Details() {
    const { id } = useParams()
    const [home, setHome] = useState(null)

    // tracks which overlay is open
    const [overlay, setOverlay] = useState(null)

    const [currentImage, setCurrentImage] = useState(0)

    useEffect(() => {
        async function fetchHome() {
            const data = await getHomeById(id)
            if (data) setHome(data)
        }
        fetchHome()
    }, [id])

    if (!home) return <p>Loading</p>

    // go to previous image in gallery - loops back to last image
    function goToPreviousImage() {
        setCurrentImage(current => current === 0 ? home.images.length - 1 : current - 1)
    }

    // go to next image in gallery - loops back to first image
    function goToNextImage() {
        setCurrentImage(current => current === home.images.length - 1 ? 0 : current + 1)
    }

    function closeOverlay() {
        setOverlay(null)
        setCurrentImage(0)
    }

    return (
        <div className="details">

            {/* OVERLAY */}
            {overlay && (
                <div className="overlay" onClick={closeOverlay}>
                    <div className="overlay__box" onClick={event => event.stopPropagation()}>

                        {/* Gallery with arrows */}
                        {overlay === "gallery" && (
                            <div className="overlay__gallery">
                                <button className="overlay__arrow overlay__arrow--left" onClick={goToPreviousImage}>‹</button>
                                <img src={home.images[currentImage]?.url} alt="" />
                                <button className="overlay__arrow overlay__arrow--right" onClick={goToNextImage}>›</button>
                            </div>
                        )}

                        {/* Floorplan */}
                        {overlay === "floorplan" && (
                            <div className="overlay__floorplan">
                                <img src={home.floorplan?.url} />
                            </div>
                        )}

                        {/* map */}
                        {overlay === "map" && (
                            <div className="overlay__map">
                                <img src="/map.png" />
                            </div>
                        )}

                        <div className="overlay__icons">
                            <img src="/pictur.png" onClick={() => setOverlay("gallery")} />
                            <img src="/filesu.png" onClick={() => setOverlay("floorplan")} />
                            <img src="/loco.png" onClick={() => setOverlay("map")} />
                            <img src="/heartu.png" />
                        </div>

                        <button className="overlay__close" onClick={closeOverlay}>✕</button>
                    </div>
                </div>
            )}

            {/* HERO */}
            <div className="details__hero">
                <img src={home.images?.[0]?.url} />
            </div>

            <div className="details__bar">
                <div className="details__bar-adress">
                    <h3>{home.adress1}</h3>
                    <h3>{home.postalcode} {home.city}</h3>
                </div>
                <div className="details__bar-icons">
                    <img src="/pictur.png" onClick={() => setOverlay("gallery")} />
                    <img src="/filesu.png" onClick={() => setOverlay("floorplan")} />
                    <img src="/loco.png" onClick={() => setOverlay("map")} />
                    <img src="/heartu.png" />
                </div>
                <div className="details__bar-price">
                    <strong>Kr. {home.price?.toLocaleString("da-DK")}</strong>
                </div>
            </div>

            {/* INFO GRID  */}
            <div className="details__info">

                {/* Left column */}
                <div className="details__info-left">
                    <div className="details__info-row">
                        <span>Sagsnummer:</span>
                        <span>{home.id}</span>
                    </div>
                    <div className="details__info-row">
                        <span>Boligareal</span>
                        <span>{home.livingspace} m²</span>
                    </div>
                    <div className="details__info-row">
                        <span>Grundareal:</span>
                        <span>{home.lotsize} m²</span>
                    </div>
                    <div className="details__info-row">
                        <span>Rum/værelser:</span>
                        <span>{home.rooms}</span>
                    </div>
                    <div className="details__info-row">
                        <span>Antal Plan:</span>
                        <span>{home.floors}</span>
                    </div>
                </div>

                {/* Middle column */}
                <div className="details__info-middle">
                    <div className="details__info-row">
                        <span>Kælder:</span>
                        <span>{home.basementsize ? `${home.basementsize}` : "-"}</span>
                    </div>
                    <div className="details__info-row">
                        <span>Byggeår:</span>
                        <span>{home.built}</span>
                    </div>
                    <div className="details__info-row">
                        <span>Ombygget:</span>
                        <span>{home.remodel}</span>
                    </div>
                    <div className="details__info-row">
                        <span>Energimærke:</span>
                        <span>{home.energylabel}</span>
                    </div>
                </div>

                {/* Right column */}
                <div className="details__info-right">
                    <div className="details__info-row">
                        <span>Udbetaling:</span>
                        <span>Kr. {home.payment?.toLocaleString("da-DK")}</span>
                    </div>
                    <div className="details__info-row">
                        <span>Brutto ex ejerudgift:</span>
                        <span>Kr. {home.gross?.toLocaleString("da-DK")}</span>
                    </div>
                    <div className="details__info-row">
                        <span>Netto ex ejerudgift:</span>
                        <span>Kr. {home.netto?.toLocaleString("da-DK")}</span>
                    </div>
                    <div className="details__info-row">
                        <span>Ejerudgifter:</span>
                        <span>Kr. {home.cost?.toLocaleString("da-DK")}</span>
                    </div>
                </div>
            </div>

            <div className="details__bottom">

                <div className="details__bottom-description">
                    <h3>Beskrivelse</h3>
                    <p>{home.description}</p>
                </div>

                <div className="details__bottom-agent">
                    <h3>Ansvalig mægler</h3>
                    <div className="details__bottom-agentCard">
                        <img src={home.agent?.image?.url} />
                        <div className="details__bottom-agentInfo">
                            <h4>{home.agent?.name}</h4>
                            <p>{home.agent?.title}</p>
                            <hr />
                            <div>
                                <span><img src="/call.png" alt="" /> {home.agent?.phone}</span>
                                <span><img src="/paper-plane-blue.png" alt="" />{home.agent?.email}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}