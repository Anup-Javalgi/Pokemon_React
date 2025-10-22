import { useState } from "react";
import { useEffect } from "react";
import { PokemonCard } from "./PokemonCard";
import CircularProgress from "@mui/material/CircularProgress";

export const Pokemon = () => {
  const API = "https://pokeapi.co/api/v2/pokemon?limit=99";
  const [pokemonData, setPokemonData] = useState([]);
  const [load, setLoad] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('')

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const res = await fetch(API);
        const data = await res.json();
        console.log(data);

        const detailsPokemon = data.results.map(async (currPokemon) => {
          try {
            const res = await fetch(currPokemon.url);
            const data = await res.json();
            return data;
          } catch (error) {
            console.log(error);
            setError(error);
          }
        });
        console.log(detailsPokemon);

        const detailedResponses = await Promise.all(detailsPokemon);
        console.log(detailedResponses);
        setPokemonData(detailedResponses);
        // setTimeout(() => setLoad(false), 2000);
        setLoad(false);
      } catch (error) {
        console.log(error);
        setTimeout(() => setLoad(false), 2000);
        setError(error);
      }
    };

    fetchPokemon();
  }, []);


  const searchData = 
    pokemonData.filter((currData)=>{
        return currData.name.toLowerCase().includes(search.toLowerCase())
    })
  


  return (
    <>
      {load ? (
        <div>
          <h1>
            LOADING...
            <CircularProgress />
          </h1>
        </div>
      ) : error ? (
        <div>
          <h1>{error.message}</h1>
        </div>
      ) : (
        <section className="container">
          <header>
            <h1>Let's Catch Pokemon</h1>
          </header>

          <div className="pokemon-search">
            <input type="text" placeholder="Search Pokemon" value={search} onChange={(event)=>{
                setSearch(event.target.value)
            }
            }/>
          </div>

          <div>
            <ul className="cards">
              {searchData.map((currPokemon) => {
                return (
                  <PokemonCard key={currPokemon.id} currPokemon={currPokemon} />
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </>
  );
};
