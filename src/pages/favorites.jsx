import { useEffect, useState } from "react"
import { Link } from "react-router"
import { getAllHomes } from "../homeApi.js"

export default function Favorites() {
    const [favorites, setFavorites] = useState([])

    useEffect(() => {
        async function loadFavorites() {
            // get saved homeids from localStorage
            const savedIds = JSON.parse(localStorage.getItem("favorites") || "[]")

            const allHomes = await getAllHomes()

            // keep the homes whose ID is in savedIds
            const myFavorites = allHomes.filter(home => savedIds.includes(home.id))

            setFavorites(myFavorites)
        }

        loadFavorites()
    }, [])

    function removeFavorite(homeId) {
        const savedIds = JSON.parse(localStorage.getItem("favorites") || "[]")

        // filter out the home the user wants to remove
        const updatedIds = savedIds.filter(id => id !== homeId)

        localStorage.setItem("favorites", JSON.stringify(updatedIds))

        // update the page so the removed home disappears
        setFavorites(favorites.filter(home => home.id !== homeId))
    }

    return (
        <div className="favorites">

            {/* Hero */}
            <div className="favorites__hero">
                <h1>Mine favoritboliger</h1>
            </div>

            <div className="favorites__content">

                {/* Show message if no favorites */}
                {favorites.length === 0 && (
                    <div className="favorites__empty">
                        <p>Du har ingen favoritboliger endnu.</p>
                        <Link to="/homes">Se alle boliger</Link>
                    </div>
                )}

                {/* Show the list if there are any */}
                {favorites.length > 0 && (
                    <div className="favorites__list">
                        {favorites.map(home => (
                            <div key={home.id} className="favorites__item">

                                <Link to={`/homes/${home.id}`}>
                                    <img src={home.images?.[0]?.url} alt={home.adress1} />
                                </Link>

                                <div className="favorites__item-info">
                                    <h4>{home.adress1}</h4>
                                    <p>{home.postalcode} {home.city}</p>
                                    <p>
                                        <strong>{home.type}</strong> • Ejerudgift: {home.cost?.toLocaleString("da-DK")} kr.
                                    </p>
                                </div>

                                <div className="favorites__item-info2">
                                    <div className="favorites__item-left">
                                        <div>
                                            <span className={`energy-label energy-label--${home.energylabel?.[0]}`}>
                                                {home.energylabel?.[0]}
                                            </span>
                                            <span>{home.rooms} værelser • {home.livingspace} m2</span>
                                        </div>
                                        <strong>Kr. {home.price?.toLocaleString("da-DK")}</strong>
                                    </div>

                                    {/* Remove button calls removeFavorite*/}
                                    <button className="favorites__remove-btn"
                                        onClick={() => removeFavorite(home.id)}>
                                        Fjern fra favoritter
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>
                )}

            </div>
        </div>
    )
}