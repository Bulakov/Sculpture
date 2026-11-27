import { useState } from "react";
import { sculptureList } from "./data.js";
import './Imagine.css';

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const [indexLiked, setIndexLiked] = useState([]);

  function handleClick() {
    setIndex((index + 1) % sculptureList.length);
  }

  function handlePrev() {
    setIndex((index - 1 + sculptureList.length) % sculptureList.length);
  }
  function handleLike(index) {
    setIndexLiked(current => 
      current.includes(index)
      ? current.filter(sculptId => sculptId !== index)
      : [...current, index]
    );
  }

  let sculpture = sculptureList[index];
  return (
    <>
      <button onClick={handlePrev}>Previous</button>
      <button onClick={handleClick}>Next</button>({index + 1} of{" "}
      {sculptureList.length})
        <div>
        {sculptureList.map((scul, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-current={i === index}
            title={scul.name}
          >
            <img src={scul.url} alt={scul.alt}className= "thumbnail" />
          </button>
        ))}
        </div>

      <h2>
        <i>{sculptureList[index].name} </i>
        by {sculptureList[index].artist}
      </h2>
      <p>{sculptureList[index].year}</p>

      <Panel
        ActiveLike={() => handleLike(index)}
        index={index}
        indexliked={indexLiked}
      />
      <img src={sculpture.url} alt={sculpture.alt} />
      <p>{sculpture.description}</p>
    </>
  );
}

function Panel({ ActiveLike, index, indexliked }) {
  return (
    <>
    {indexliked.includes(index)?(
      <>
      <button onClick={ActiveLike}>Unlike</button>
      <p>♥Was liked♥</p>
      </>
    ):(
      <>
      <button onClick={ActiveLike}>Like</button>
      <p>♡Not yet liked♡</p>
      </>
    )}
  </>
  );
}
