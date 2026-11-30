
import { useState, useEffect } from "react";

function Relogio() {
  const [hora, setHora] = useState(new Date());

  useEffect(() => {
    const intervalo = setInterval(() => {
      setHora(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalo);
    };
  }, []);

  return (
    <div>
      <h2>Relógio Digital</h2>
      <h1>{hora.toLocaleTimeString()}</h1>
    </div>
  );
}

export default Relogio;
