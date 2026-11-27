import { useState } from 'react';

export default function App() {
  const [liste, setListe] = useState(['JS', 'Python']);
  const [numquestion, setNumero] = useState(0);
  const [questions, setQuestions] = useState([
    {text:"2+2",options:[2,3,4,5],correct:2},
    {text:"3+3",options:[3,4,6,9],correct:3},
    {text:"6+6",options:[18,12,6,36],correct:1},
  ]);
  const [reponses, setReponses] = useState([]);
  const [termine, setTermine] = useState(false);

  function precedent() {
    if (numquestion > 0) {
      setNumero(numquestion - 1);
    }
  }

  function suivant() {
    if (numquestion < questions.length - 1 && reponses[numquestion] !== undefined) {
      setNumero(numquestion + 1);
    }
  }

  function choisirReponse(index) {
    const copie = [...reponses];
    copie[numquestion] = index;
    setReponses(copie);
  }

  function calculerScore() {
    let score = 0;
    for (let i = 0; i < questions.length; i++) {
      if (reponses[i] === questions[i].correct) {
        score++;
      }
    }
    return score;
  }

  function recommencer() {
    setReponses([]);
    setNumero(0);
    setTermine(false);
  }

  if (termine) {
    return (
      <>
        <h2>Résultats</h2>
        <p>Score : {calculerScore()} / {questions.length}</p>
        <button onClick={recommencer}>Recommencer</button>
      </>
    );
  }

  return (
    <>
      <h2>Question {numquestion + 1}</h2>
      <p>{questions[numquestion].text}</p>

      <div>
        {questions[numquestion].options.map((option, index) => (
          <button
            key={index}
            onClick={() => choisirReponse(index)}
            style={{
              backgroundColor: reponses[numquestion] === index ? '#007bff' : '',
              color: reponses[numquestion] === index ? 'white' : '',
            }}
          >
            {option}
          </button>
        ))}
      </div>

      <br />

      <span>
        <button onClick={precedent} id="Back" disabled={numquestion === 0}>
          Précédent
        </button>

        {numquestion < questions.length - 1 ? (
          <button
            onClick={suivant}
            id="Next"
            disabled={reponses[numquestion] === undefined}
          >
            Suivant
          </button>
        ) : (
          <button
            onClick={() => setTermine(true)}
            disabled={reponses[numquestion] === undefined}
          >
            Terminer le quiz
          </button>
        )}
      </span>
    </>
  );
}