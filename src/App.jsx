import { useEffect, useState } from "react";

function App() {

  const [characters, setCharacters] = useState([])
  
  function getCharacters() {
    const api_url = "https://rickandmortyapi.com/api/character"
    console.log('Clicked');

    fetch(api_url)
      .then(res => res.json())
      .then(data => {
        //console.log(data);
        setCharacters(data)
      })

  }

  useEffect(()=>{
    getCharacters()
  }, [])
  //getCharacters()

  return (
    <>

      {/* <button onClick={getCharacters}>Download Characters</button> */}

      <ul>
        {characters?.results?.map(character => (
          <li key={character.id}>
            <img src={character.image} alt="" /> <br />
            {character.name}
          </li>

        ))}
      </ul>



    </>
  )
}

export default App
