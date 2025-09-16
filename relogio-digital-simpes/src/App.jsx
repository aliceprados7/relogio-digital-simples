import { useState, useEffect } from 'react';

export function Relogio(){
  const [hora, setHora] = useState(new Date());

  useEffect(() => {
    const idIntervalo = setInterval(() => {
      console.log ("Atualizando o relógio...");
      setHora(new Date());
    },1000);

    return () => {
      clearInterval(idIntervalo);
      console.log("Relógio parado. Intervalo limpo.");
    };
  },[]);

  return(
    <div>
      <h2>Relógio Digital</h2>
      <p>A hora atual é: {hora.toLocaleTimeString()}</p>
    </div>
  )
}