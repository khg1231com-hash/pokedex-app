import { useParams } from "react-router";

const PokemonDetail = () => {
    const { id } = useParams();
    const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

    return (
        <section className="page">
            <span className="page-badge">Detalle</span>
            <h2 className="page-title">Pokémon #{id}</h2>
            <div className="pokemon-detail">
                <img src={spriteUrl} alt={`Pokemon ${id}`} />
                <p className="page-text">Mostrando datos para el Pokémon con Id: {id}</p>
            </div>
        </section>
    );
}

export default PokemonDetail;