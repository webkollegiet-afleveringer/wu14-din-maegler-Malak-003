import { getAllHomes } from "../homeApi.js"
import { useEffect, useState } from "react"
import { Link } from "react-router"


export default function HomesList() {
    const [homes, setHomes] = useState([])

    const [filteredHomes, setFilteredHomes] = useState([])

    const [selectedType, setSelectedType] = useState("")
    const [maxPrice, setMaxPrice] = useState(12000000)



    useEffect(() => {
        async function fetchHomes() {
            const data = await getAllHomes()
            console.log("All Homes:", data)

            if (data) {
                setHomes(data)
                setFilteredHomes(data)
            }
        }
        fetchHomes()
    }, [])


    //filters both type and price
    useEffect(() => {
        let filtered = homes

        if (selectedType) {
            filtered = filtered.filter(home => home.type === selectedType)
        }

        if (maxPrice) {
            filtered = filtered.filter(home => home.price <= maxPrice)
        }

        setFilteredHomes(filtered)
    }, [selectedType, maxPrice, homes])



    function toggleFavorite(event, homeId) {
        event.preventDefault() // stop Link from navigating
        const savedIds = JSON.parse(localStorage.getItem("favorites") || "[]")
        if (savedIds.includes(homeId)) {
            localStorage.setItem("favorites", JSON.stringify(savedIds.filter(id => id !== homeId)))
        } else {
            localStorage.setItem("favorites", JSON.stringify([...savedIds, homeId]))
        }
    } 


    return (

        <div className="homeList">
            <div className="homeList__hero">
                <h1>Boliger til salg</h1>
            </div>

            <div className="filters">
                <h3>Søg efter dit drømmehus</h3>
                <div className="filters__line"></div>

                <div className="filters__row">

                    <div className="filters__dropdown">
                        <label>Ejendomstype</label>
                        <select value={selectedType} onChange={(event) => setSelectedType(event.target.value)}>
                            <option value="">Ejendomstype</option>
                            <option value="Villa">Villa</option>
                            <option value="Ejerlejlighed">Ejerlejlighed</option>
                            <option value="Landejendom">Landejendom</option>
                            <option value="Byhus">Byhus</option>
                        </select>
                    </div>

                    <div className="filters__slider">
                        <label>Pris-interval</label>
                        <input type="range" min="0" max="12000000" step="100000"
                            value={maxPrice}
                            onChange={(event) => setMaxPrice(Number(event.target.value))}
                        />
                        <div className="filters__price-labels">
                            <span>0 kr.</span>
                            <span>{maxPrice.toLocaleString("da-DK")} kr.</span>
                        </div>
                    </div>
                </div>
            </div>


            <div className="homeList__list">
                {filteredHomes.map(home => (
                    <Link to={`/homes/${home.id}`} key={home.id} className="home-card">
                        <div className="home-card__img">
                            <img src={home.images?.[0]?.url} />
                            <button className="home-card__heart"
                            onClick={event => toggleFavorite(event, home.id)}><img src="/heart (1) 1.png" /></button>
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
                    </Link>
                ))}
            </div>
        </div>
    )
}
