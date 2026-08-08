import { useNavigate } from "react-router";

const List = ({
    pokemonList,
    total,
    nextUrl,
    previousUrl,
    changePageHandler = () => {}
}) => {
    return (
        <>
            <section className="plList">
                {pokemonList?.map((pk) => {
                    return (<ListItem name={pk.name} url={pk.url} key={pk.name} />)
                })}
            </section>
            <section className="pActions">
                {previousUrl && (
                    <button onClick={() => { changePageHandler(previousUrl) }}>
                        Atrás
                    </button>
                )}
                {nextUrl && (
                    <button onClick={() => { changePageHandler(nextUrl) }}>
                        Siguiente
                    </button>
                )}
            </section>
        </>
    );
}

const ListItem = ({ name, url }) => {
    const navigateTo = useNavigate();
    const id = url.split('/').at(-2);
    const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

    return (
        <div
            onClick={() => { navigateTo(`/pokemon/${id}`); }}
            className="PokemonCard"
        >
            <span className="pokemon-id">#{id.padStart(3, '0')}</span>
            <img src={spriteUrl} alt={name} loading="lazy" />
            <span className="pokemon-name">{name}</span>
        </div>
    );
}

export default List;