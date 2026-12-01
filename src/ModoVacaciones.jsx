import React, { useState, useRef } from 'react';

// Completá cada línea con el verso correspondiente de la canción
const KARAOKE = [
  { tiempo: 1, texto: '♪ ... ♪'},
  { tiempo: 3, texto: 'ey, ey, El sol salió a janguear con las nube'},
  { tiempo: 8, texto: 'y me regalaron un día cabrón'},
  { tiempo: 11, texto: 'Como cuando me quedaba en Boquerón o en Manati'},
  { tiempo: 17, texto: 'Lo mejor nunca se sube, a menos que en la radio salga esta canción'},
  { tiempo: 21, texto: 'Hoy voa darle paz a mi corazón' },
  { tiempo: 24, texto: 'por eso me perdi'},
  // Estribillo 1
  { tiempo: 28, texto: 'Me fui de vacacione con muchas cerveza y cancione'},
  { tiempo: 32, texto: 'Un shot por las buenas amistade'},
  { tiempo: 35, texto: 'y por las bendicione'},
  { tiempo: 39, texto: 'Y sin el dia se pone feo, tu me lo hace bonito'},
  { tiempo: 43, texto: 'Ya no pido mas deseo'},
  { tiempo: 46, texto: 'Tengo todo lo que necesito'},
  { tiempo: 50, texto: '♪ Instrumental ♪'},
  // Verso 2
  { tiempo: 72, texto: 'Y sorry con la gente que quiere saberlo todo'},
  { tiempo: 75, texto: 'Si pongo el location, ya no e un secret spot'},
  { tiempo: 78, texto: 'Hoy voa pasarla bien y no pensar en na, Y no pensar en na, y no pensar en na'},
  { tiempo: 82, texto: 'Porque aveces pienso tanto'},
  { tiempo: 85, texto: 'Que me olvido dar gracias cuando me levanto'},
  { tiempo: 89, texto: 'A veces pienso tanto que me olvido de pensar en mí'},
  { tiempo: 92, texto: 'Que me olvido hasta de dormir, ey'},
  { tiempo: 95, texto: 'Asi que no se asusten si desaparezco'},
  { tiempo: 98, texto: 'Un rato bien lejo, yo me lo merezco. No me hablen del trabajo'},
  { tiempo: 102, texto: 'No me hablen de excuela que ya subi el ancla y abri las velas'},
  { tiempo: 105, texto: 'Puedo ver el paraiso llegando a Isabela'},
  { tiempo: 108, texto: 'Un mango de Mayagüe, despues pa la Palguera'},
  { tiempo: 111, texto: 'Puerto Rico se ve lindo hasta en google maps'},
  { tiempo: 115, texto: 'Y hoy le quiero dar la vuelta con sensei, con Gabs'},
  { tiempo: 118, texto: 'Lo que traigo es vibra linda, no quiero frontear'},
  { tiempo: 121, texto: 'Pa la baibe yo despues saco un disco de trap, No me busque, que no me va a encontrar'},
  { tiempo: 125, texto: 'No me va a encontrar, no, no' },
  // Estribillo 2
  { tiempo: 128, texto: 'Me fui de vacacione, con mucha cerveza y cancione'},
  { tiempo: 132, texto: 'Un shot por las buenas amistade'},
  { tiempo: 135, texto: 'Y por las bendicione'},
  { tiempo: 139, texto: 'Y si el dia se pone feo,'},
  { tiempo: 143, texto: 'Tu me lo hace bonito'},
  { tiempo: 146, texto: 'Ya no pido mas deseo, tengo todo lo que necesito'},
  { tiempo: 150, texto: '♪ ... ♪' },
  { tiempo: 156, texto: 'ey, ya no pido mas deseo, tengo todo lo que necesito' },
  { tiempo: 162, texto: '♪ ... ♪' },
];

export default function ModoVacaciones() {
  const audioRef = useRef(null);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [tiempoActual, setTiempoActual] = useState(0);

  const alternarAudio = () => {
    if (!audioRef.current) return;
    if (reproduciendo) {
      audioRef.current.pause();
      setReproduciendo(false);
    } else {
      audioRef.current.play();
      setReproduciendo(true);
    }
  };

  // Buscamos la última línea cuyo tiempo sea menor o igual al segundo actual
  let indiceActivo = -1;
  for (let i = 0; i < KARAOKE.length; i++) {
    if (tiempoActual >= KARAOKE[i].tiempo) {
      indiceActivo = i;
    }
  }

  const lineaActual = indiceActivo >= 0 ? KARAOKE[indiceActivo].texto : 'Modo Vacaciones ✈️';
  const lineaSiguiente =
    indiceActivo >= 0 && indiceActivo + 1 < KARAOKE.length
      ? KARAOKE[indiceActivo + 1].texto
      : '';

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        zIndex: 9999,
      }}
    >
      {/* Imagen de fondo fija a pantalla completa */}
      <img
        src="/jake.jpeg"
        alt="Fondo"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
        }}
      />

      {/* Audio oculto controlado por React */}
      <audio
        ref={audioRef}
        src="/vacaciones.mp3"
        onTimeUpdate={(e) => setTiempoActual(e.target.currentTime)}
        onEnded={() => {
          setReproduciendo(false);
          setTiempoActual(0);
        }}
      />

      {/* Capa oscura + texto neón encima de la imagen */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(10, 15, 28, 0.50)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '32px 24px',
          boxSizing: 'border-box',
          textAlign: 'center',
        }}
      >
        {/* Frase activa en blanco neón */}
        <h1
          style={{
            color: '#ffffff',
            fontSize: 'clamp(1.7rem, 4.5vw, 3rem)',
            fontWeight: '800',
            maxWidth: '850px',
            lineHeight: '1.35',
            margin: '0 0 18px 0',
            transition: 'all 0.3s ease',
            textShadow:
              '0 0 8px rgba(255, 255, 255, 0.95), 0 0 20px rgba(255, 255, 255, 0.75), 0 0 40px rgba(186, 230, 253, 0.65)',
          }}
        >
          {lineaActual}
        </h1>

        {/* Vista previa suave de la próxima línea */}
        {reproduciendo && lineaSiguiente && (
          <p
            style={{
              color: 'rgba(255, 255, 255, 0.45)',
              fontSize: 'clamp(1rem, 2.2vw, 1.35rem)',
              maxWidth: '720px',
              margin: '0 0 36px 0',
              textShadow: '0 0 10px rgba(255, 255, 255, 0.25)',
            }}
          >
            {lineaSiguiente}
          </p>
        )}

        {/* Botón Play / Pausa */}
        <button
          onClick={alternarAudio}
          style={{
            marginTop: '16px',
            padding: '12px 28px',
            borderRadius: '999px',
            border: '1px solid rgba(255, 255, 255, 0.7)',
            backgroundColor: 'rgba(15, 23, 42, 0.55)',
            color: '#ffffff',
            fontSize: '15px',
            fontWeight: 'bold',
            cursor: 'pointer',
            backdropFilter: 'blur(6px)',
            boxShadow: '0 0 15px rgba(255, 255, 255, 0.35)',
            transition: 'transform 0.2s ease',
          }}
        >
          {reproduciendo ? '⏸ Pausar' : '▶ Reproducir'}
        </button>
      </div>
    </div>
  );
}