import Card from "./card";
import type { Pokemon } from "./types";
import pokeball from "./assets/pokeball.svg";
import type { GameboardProps } from "./types";

function Gameboard({
  pokemonData,
  setPokemonData,
  score,
  setScore,
  setBestScore,
  shuffleCards,
  resetClickedProperty,
}: GameboardProps) {
  const updateClickedProperty = (clickedPokemon: Pokemon) => {
    setPokemonData((prevData) =>
      prevData.map((pokemon) =>
        pokemon.id === clickedPokemon.id
          ? { ...pokemon, wasClicked: true } // Update the wasClicked property
          : pokemon
      )
    );
  };
  const newGame = () => {
    setScore(0);
    setBestScore(0);
    setPokemonData((previousData) => resetClickedProperty(previousData));
  };

  const isGameOver = () => {
    if (score === 12) return true;
    return false;
  };

  function capitalizeFirstLetter(name: string) {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }
  const handleClick = (pokemon: Pokemon) => {
    //Shuffle card order on each turn
    setPokemonData((previousPokemonData) => {
      const updatedData = shuffleCards(previousPokemonData);
      return updatedData;
    });
    if (!pokemon.wasClicked) {
      setScore((previousScore) => {
        const newScore = previousScore + 1;
        setBestScore((previousBestScore) =>
          newScore > previousBestScore ? newScore : previousBestScore
        );
        updateClickedProperty(pokemon);
        return newScore;
      });
    } else {
      setPokemonData((previousData) => resetClickedProperty(previousData));
      setScore((previousScore) => {
        setBestScore((previousBestScore) =>
          previousScore > previousBestScore ? previousScore : previousBestScore
        );

        return 0; // Reset the score
      });
    }
  };

  return (
    <section id="gameboard">
      {isGameOver() && (
        <div className="game-over-modal-wrapper">
          <div className="game-over-modal">
            <h2 className="modal-header">Congratulations!</h2>
            <p className="modal-message">You've memorized every card!</p>
            <button className="modal-button" onClick={newGame}>
              Play Again
            </button>
          </div>
        </div>
      )}
      {pokemonData.map((pokemon) => (
        <Card
          key={pokemon.id}
          name={capitalizeFirstLetter(pokemon.name)}
          image={pokemon.images?.officialArtwork ?? pokeball}
          onClick={() => {
            handleClick(pokemon);
          }}
        ></Card>
      ))}
    </section>
  );
}
export default Gameboard;
