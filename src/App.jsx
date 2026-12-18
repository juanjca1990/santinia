/* =========================================================
   SANTINIA · Agencia de viajes y turismo
   App.jsx: toda la web (inicio + ficha de cada viaje).
   La ficha de un viaje se abre con ?v=<id>, por ejemplo:
   https://santinia.tur.ar/?v=punta-tombo
   ========================================================= */
import { StrictMode, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './app.css';

/* =========================================================
   VIAJES REALES DE SANTINIA
   ---------------------------------------------------------
   Para sumar un viaje, solo se toca esta lista (VIAJES).
   Cada viaje es un bloque { ... } dentro de la lista.
   El primero de la lista es el que aparece primero en el slider.
   Paso a paso completo: ver INSTRUCTIVO.md (en esta versión los datos están acá, en App.jsx)

   Reglas:
   - Textos entre comillas simples '...'. Si el texto lleva un
     apóstrofo, usá ’ (o escribí \').
   - En "titulo", la palabra entre *asteriscos* sale destacada en color.
   - Si todavía no tenés un dato, dejá la lista vacía [] o null:
     la web muestra un espacio marcado "FALTA" en lugar de inventar.
   - Nunca pongas precios en fotos. Si hace falta un precio, va como
     texto y con el formato "por persona en base doble · desde."
   ========================================================= */
const VIAJES = [

  /* ------------------------------------------------------- */
  {
    id: 'punta-tombo',                       // va en la dirección: viaje.html?v=punta-tombo
    nombre: 'Punta Tombo',
    titulo: 'Punta *Tombo*',
    tipo: 'Excursión',
    fechaTexto: null,                        // sin fecha: solo muestra "Excursión"
    color: '#99B8D3',                        // color de la palabra destacada
    resumen: 'Caminamos entre más de un millón de pingüinos de Magallanes, a centímetros de sus nidos.',
    carpeta: 'viajes/punta-tombo/',
    portada: {
      archivo: 'portada-ancha.jpg',          // horizontal, para computadora
      vertical: 'portada.jpg',               // vertical, para el celular
      chica: 'portada-chica.jpg',            // liviana, para las tarjetas
      alt: 'Un guanaco mirando el mar en Punta Tombo',
      foco: 'center 45%'
    },
    video: { archivo: 'video.mp4', poster: 'video.jpg', alt: 'Video del viaje a Punta Tombo' },

    datos: [],          // vacío: no se muestra la franja de datos (salida, duración, viajeros)
    comoFue: [],        // vacío: lo cuenta el video de al lado
    pasoAPaso: [        // sin "hora": los pasos se numeran 01, 02, 03...
      { titulo: 'Salida', texto: 'Arrancamos por la ruta, cruzando la estepa patagónica, hasta el último tramo de ripio que llega a la reserva.' },
      { titulo: 'Llegada a Punta Tombo', texto: 'Entramos al Área Natural Protegida y sacamos las entradas.' },
      { titulo: 'Centro de interpretación', texto: 'Recorrimos el Centro Tombo: La historia de la reserva, la cultura tehuelche y la fauna del mar y la estepa.' },
      { titulo: 'La pingüinera', texto: 'Caminamos por las pasarelas y los senderos entre los nidos, con los pingüinos a centímetros. Eso sí: No se tocan ni se persiguen.' },
      { titulo: 'Guanacos y miradores', texto: 'En el camino nos cruzamos guanacos y, desde los miradores, vimos cómo la estepa se termina en el mar.' },
      { titulo: 'Confitería', texto: 'Antes de volver se puede pasar a comer algo por la confitería del lugar.' },
      { titulo: 'Vuelta' }
    ],
    incluyo: ['Traslado', 'Guía, si lo necesitás'],
    incluyoNota: 'En la reserva hay una confitería para comer algo (no está incluida).',
    mensajes: [],       // vacío: la sección de mensajes no aparece

    galeria: [
      { tipo: 'video', archivo: 'clip-pasarela.mp4', poster: 'clip-pasarela.jpg', alt: 'Pingüino cruzando la pasarela' },
      { tipo: 'foto',  archivo: 'foto-pinguino-pasarela.jpg', ancha: 'foto-pinguino-pasarela-ancha.jpg', chica: 'foto-pinguino-pasarela-chica.jpg', ancho: 450, alto: 800, alt: 'Pingüino descansando junto a la pasarela' },
      { tipo: 'foto',  archivo: 'foto-pareja-pinguinos.jpg', ancha: 'foto-pareja-pinguinos-ancha.jpg', chica: 'foto-pareja-pinguinos-chica.jpg', ancho: 450, alto: 800, alt: 'Pareja de pingüinos debajo de la pasarela' },
      { tipo: 'foto',  archivo: 'foto-centro-interpretacion.jpg', ancha: 'foto-centro-interpretacion-ancha.jpg', chica: 'foto-centro-interpretacion-chica.jpg', ancho: 450, alto: 800, alt: 'Sala del centro de interpretación con pingüinos y una orca' },
      { tipo: 'video', archivo: 'clip-aleteo.mp4', poster: 'clip-aleteo.jpg', alt: 'Pingüino aleteando entre los arbustos' },
      { tipo: 'foto',  archivo: 'foto-choique.jpg', chica: 'foto-choique-chica.jpg', ancho: 450, alto: 800, alt: 'Choique y fauna patagónica en el centro de interpretación' },
      { tipo: 'foto',  archivo: 'foto-pinguino-cerca.jpg', ancha: 'foto-pinguino-cerca-ancha.jpg', chica: 'foto-pinguino-cerca-chica.jpg', ancho: 450, alto: 800, alt: 'Pingüino de Magallanes de cerca' },
      { tipo: 'foto',  archivo: 'foto-paisaje-costa.jpg', ancha: 'foto-paisaje-costa-ancha.jpg', chica: 'foto-paisaje-costa-chica.jpg', ancho: 450, alto: 800, alt: 'Estepa y mar en Punta Tombo' },
      { tipo: 'video', archivo: 'clip-guanaco.mp4', poster: 'clip-guanaco.jpg', alt: 'Guanaco en la reserva' },
      { tipo: 'foto',  archivo: 'foto-guanaco-mar.jpg', ancha: 'foto-guanaco-mar-ancha.jpg', chica: 'foto-guanaco-mar-chica.jpg', ancho: 450, alto: 800, alt: 'Guanaco con el mar de fondo' },
      { tipo: 'foto',  archivo: 'foto-pinguino-sol.jpg', ancha: 'foto-pinguino-sol-ancha.jpg', chica: 'foto-pinguino-sol-chica.jpg', ancho: 450, alto: 800, alt: 'Pingüino al sol junto a su nido' },
      { tipo: 'foto',  archivo: 'foto-nido.jpg', ancha: 'foto-nido-ancha.jpg', chica: 'foto-nido-chica.jpg', ancho: 450, alto: 800, alt: 'Pingüinos en su nido' },
      { tipo: 'video', archivo: 'clip-nido.mp4', poster: 'clip-nido.jpg', alt: 'Pingüino en su nido entre las ramas' },
      { tipo: 'foto',  archivo: 'foto-pasarela.jpg', ancha: 'foto-pasarela-ancha.jpg', chica: 'foto-pasarela-chica.jpg', ancho: 450, alto: 800, alt: 'Viajera recorriendo la pasarela' }
    ],

    whatsapp: 'Hola, vi el viaje a Punta Tombo en la web y quiero info de la próxima salida'
  },

  /* ------------------------------------------------------- */
  {
    id: 'trekking-costa',
    nombre: 'Trekking en la costa',
    titulo: 'Trekking en la *costa*',
    tipo: 'Trekking',
    fechaTexto: '15 de noviembre 2026',      // REVISAR: los videos y el reel son del 15/11 (vos me pasaste 16/11)
    color: '#D07E1F',
    resumen: '8 km de sendero por cañadones y costa hasta El Sombrerito, en Playa Unión, con el guía de Activo Outdoor y un lunch patagónico a las brasas de Gazpacho.',
    carpeta: 'viajes/trekking-costa/',
    portada: {
      archivo: 'portada-ancha.jpg',
      vertical: 'portada.jpg',
      chica: 'portada-chica.jpg',
      alt: 'El grupo de Santinia con la bandera, frente al mar',
      foco: 'center 55%'
    },
    video: { archivo: 'video.mp4', poster: 'video.jpg', alt: 'Video del trekking en la costa' },

    datos: [],
    // Lo que cuenta Maite, creadora de Santinia (su video está en "Relatos")
    comoFue: [
      'En Santinia no solo viajamos lejos: También queremos que descubras todo lo que tiene Chubut. Este trekking fue eso, una salida a paisajes que están a minutos de Trelew y que muchos todavía no conocían.',
      'Por eso armamos experiencias así, para conocer la provincia desde adentro.'
    ],
    pasoAPaso: [
      { hora: '08:00', titulo: 'Salida desde Santinia', texto: 'Nos juntamos en la agencia y Ceferino nos llevó hasta El Sombrerito, en Playa Unión.' },
      { hora: '10:00', titulo: 'Arranca el sendero', texto: 'Empezamos los 8 km de trekking con Alejandro Murillo, guía de Activo Outdoor.' },
      { hora: '8 km', titulo: 'Cañadones, costa y El Sombrerito', texto: 'Pasamos por cañadones, por la costa y por las rocas del Sombrerito. Más de uno terminó con los pies en el mar.' },
      { hora: 'Mediodía', titulo: 'Lunch de Gazpacho', texto: 'Volvimos del sendero y nos esperaba un menú patagónico a las brasas.' }
    ],
    incluyo: ['Traslado con Ceferino', 'Guía de Activo Outdoor', 'Lunch de Gazpacho'],
    mensajes: [],

    // Sección "En colaboración con" (opcional)
    colaboracion: {
      nombre: 'Activo Outdoor',
      titulo: 'Activo *Outdoor*',
      logo: 'logo-activo.png',      // con logo, no se repite el nombre
      link: { url: 'https://www.instagram.com/activooutdoor_trelew/', texto: '@activooutdoor_trelew en Instagram' },
      texto: [
        'Este trekking lo hicimos en colaboración con Activo Outdoor. Alejandro Murillo, su guía, nos llevó por los 8 km de sendero de El Sombrerito.',
        'Es un recorrido cerca de Playa Unión y relativamente fácil: Ideal si recién arrancás con el trekking.'
      ],
      consejo: 'Conocé tu nivel de entrenamiento y no te arriesgues a querer hacer más. Andá de a poquito, con recorridos cortos, y después vas afianzándote para ir más lejos.',
      video: { archivo: 'voz-alejandro.mp4', poster: 'voz-alejandro.jpg', subtitulos: 'voz-alejandro.vtt', nombre: 'Alejandro Murillo', rol: 'Guía de Activo Outdoor' }
    },

    // Apartado especial (opcional): el catering
    apartado: {
      antetitulo: 'El catering',
      titulo: 'Un lunch patagónico a las *brasas*',
      texto: [
        'Al mediodía, de vuelta del sendero, nos esperaba Gazpacho con un menú por pasos a las brasas, bien patagónico y pensado con productos regionales.',
        'Después de 8 km de caminata, fue el cierre perfecto.'
      ],
      menu: ['Langostinos', 'Hamburguesas de capón', 'Ragú de cordero', 'Trucha'],
      link: { url: 'https://www.instagram.com/catering.gazpacho/', texto: '@catering.gazpacho en Instagram' },
      video: { archivo: 'voz-axel.mp4', poster: 'voz-axel.jpg', subtitulos: 'voz-axel.vtt', nombre: 'Axel', rol: 'Gazpacho' },
      fotos: [
        { tipo: 'video', archivo: 'clip-langostinos.mp4', poster: 'clip-langostinos.jpg', alt: 'Langostinos a la parrilla' },
        { tipo: 'video', archivo: 'comida-parrilla.mp4', poster: 'comida-parrilla.jpg', alt: 'La parrilla y las ollas en marcha' },
        { tipo: 'video', archivo: 'comida-armado.mp4', poster: 'comida-armado.jpg', alt: 'Armando los vasitos del primer paso' },
        { tipo: 'foto', archivo: 'foto-parrilla.jpg', chica: 'foto-parrilla-chica.jpg', alt: 'La parrilla de Gazpacho' },
        { tipo: 'video', archivo: 'comida-langostinos.mp4', poster: 'comida-langostinos.jpg', alt: 'Langostinos con salsa en la parrilla' },
        { tipo: 'video', archivo: 'comida-bandeja.mp4', poster: 'comida-bandeja.jpg', alt: 'Sirviendo con la bandeja' },
        { tipo: 'video', archivo: 'comida-servicio.mp4', poster: 'comida-servicio.jpg', alt: 'Pasando los platos entre el grupo' },
        { tipo: 'video', archivo: 'comida-preparacion.mp4', poster: 'comida-preparacion.jpg', alt: 'Preparando un paso del menú' },
        { tipo: 'foto', archivo: 'foto-almuerzo.jpg', chica: 'foto-almuerzo-chica.jpg', alt: 'Un plato del menú' }
      ],
      cta: {
        titulo: 'Sumá esta experiencia a tu salida',
        texto: 'Podés contratar el catering para cualquier trekking, salida o evento de este tipo. Contanos qué estás organizando y lo armamos juntos.',
        boton: 'Quiero el catering'
      },
      whatsapp: 'Hola, vi el catering de Gazpacho en la web y quiero sumarlo a un trekking o evento'
    },

    // Relatos en video con subtítulos (opcional)
    // Videos del drone (opcional): una fila de videos cortos que se reproducen solos
    aire: {
      titulo: 'El Sombrerito desde *arriba*',
      clips: [
        { archivo: 'dron-sombrerito.mp4', poster: 'dron-sombrerito.jpg', alt: 'El grupo en El Sombrerito, visto desde el drone' },
        { archivo: 'dron-playa.mp4', poster: 'dron-playa.jpg', alt: 'Caminando por la playa al pie de los acantilados' },
        { archivo: 'dron-canadon.mp4', poster: 'dron-canadon.jpg', alt: 'Los cañadones bajando hacia el mar' },
        { archivo: 'dron-olas.mp4', poster: 'dron-olas.jpg', alt: 'Las olas sobre la costa' },
        { archivo: 'dron-sendero.mp4', poster: 'dron-sendero.jpg', alt: 'El grupo reunido en el sendero' },
        { archivo: 'dron-rocas.mp4', poster: 'dron-rocas.jpg', alt: 'Las rocas y la playa desde el aire' }
      ]
    },

    relatosTitulo: 'Contado por *ellas*',
    relatos: [
      { archivo: 'voz-maite.mp4', poster: 'voz-maite.jpg', subtitulos: 'voz-maite.vtt', nombre: 'Maite', rol: 'Creadora de Santinia', cita: 'Queremos que conozcan más de adentro la provincia' },
      { archivo: 'relato-1.mp4', poster: 'relato-1.jpg', subtitulos: 'relato-1.vtt', nombre: 'Viajera del trekking', cita: 'Increíble que tengamos estos paisajes acá alrededor y no los conozcamos' },
      { archivo: 'relato-4.mp4', poster: 'relato-4.jpg', subtitulos: 'relato-4.vtt', nombre: 'Viajera del trekking', cita: 'Cañadones, la costita, el mar… mucha variedad de paisaje' },
      { archivo: 'relato-3.mp4', poster: 'relato-3.jpg', subtitulos: 'relato-3.vtt', nombre: 'Viajera del trekking', cita: 'El mar, definitivamente. Y la comida, un 10 de 10' },
      { archivo: 'relato-5.mp4', poster: 'relato-5.jpg', subtitulos: 'relato-5.vtt', nombre: 'Viajera del trekking', cita: 'Superó ampliamente mis expectativas. Espero el próximo' },
      { archivo: 'relato-6.mp4', poster: 'relato-6.jpg', subtitulos: 'relato-6.vtt', nombre: 'Viajera del trekking', cita: 'Una experiencia completa, más que recomendada' },
      { archivo: 'relato-2.mp4', poster: 'relato-2.jpg', subtitulos: 'relato-2.vtt', nombre: 'Viajera del trekking', cita: 'Es una experiencia que la gente no conoce y tiene que hacerla' }
    ],

    // Publicaciones de Instagram (van debajo de los relatos). Solo el código de cada link:
    // https://www.instagram.com/p/Df0YOVmIauB/  →  'Df0YOVmIauB'
    instagram: ['Df0YOVmIauB', 'Df0rSPLx5OA', 'Df2dlK3OylS', 'Df3Mm8aoNLP', 'Df2DzXRB2Gi'],

    galeria: [
      { tipo: 'foto',  archivo: 'foto-grupo-festejo.jpg', ancha: 'foto-grupo-festejo-ancha.jpg', chica: 'foto-grupo-festejo-chica.jpg', ancho: 600, alto: 800, alt: 'El grupo festejando arriba de la roca, con la bandera de Santinia' },
      { tipo: 'video', archivo: 'clip-micro.mp4', poster: 'clip-micro.jpg', alt: 'Llegada en micro al punto de partida' },
      { tipo: 'foto',  archivo: 'foto-canadon.jpg', ancha: 'foto-canadon-ancha.jpg', chica: 'foto-canadon-chica.jpg', ancho: 450, alto: 800, alt: 'Caminando por el cañadón' },
      { tipo: 'foto',  archivo: 'foto-guia-cima.jpg', ancha: 'foto-guia-cima-ancha.jpg', chica: 'foto-guia-cima-chica.jpg', ancho: 450, alto: 800, alt: 'El guía en lo alto del cañadón' },
      { tipo: 'video', archivo: 'clip-subida.mp4', poster: 'clip-subida.jpg', alt: 'Subida entre las bardas' },
      { tipo: 'foto',  archivo: 'foto-cima.jpg', ancha: 'foto-cima-ancha.jpg', chica: 'foto-cima-chica.jpg', ancho: 450, alto: 800, alt: 'El grupo en la cima' },
      { tipo: 'foto',  archivo: 'foto-mirador-mar.jpg', ancha: 'foto-mirador-mar-ancha.jpg', chica: 'foto-mirador-mar-chica.jpg', ancho: 450, alto: 800, alt: 'Mirador con el mar de fondo' },
      { tipo: 'foto',  archivo: 'foto-roca.jpg', ancha: 'foto-roca-ancha.jpg', chica: 'foto-roca-chica.jpg', ancho: 450, alto: 800, alt: 'Formación de roca en la playa' },
      { tipo: 'video', archivo: 'clip-olas.mp4', poster: 'clip-olas.jpg', alt: 'Las olas en la orilla' },
      { tipo: 'foto',  archivo: 'foto-grupo-roca.jpg', ancha: 'foto-grupo-roca-ancha.jpg', chica: 'foto-grupo-roca-chica.jpg', ancho: 450, alto: 800, alt: 'Foto grupal en la roca' },
      { tipo: 'foto',  archivo: 'foto-subida.jpg', ancha: 'foto-subida-ancha.jpg', chica: 'foto-subida-chica.jpg', ancho: 450, alto: 800, alt: 'El grupo subiendo entre las bardas' },
      { tipo: 'video', archivo: 'clip-langostinos.mp4', poster: 'clip-langostinos.jpg', alt: 'Langostinos a la parrilla' },
      { tipo: 'foto',  archivo: 'foto-parrilla.jpg', ancha: 'foto-parrilla-ancha.jpg', chica: 'foto-parrilla-chica.jpg', ancho: 450, alto: 800, alt: 'La parrilla de Gazpacho' },
      { tipo: 'foto',  archivo: 'foto-almuerzo.jpg', ancha: 'foto-almuerzo-ancha.jpg', chica: 'foto-almuerzo-chica.jpg', ancho: 450, alto: 800, alt: 'El almuerzo al aire libre' }
    ],

    whatsapp: 'Hola, vi el trekking en la costa en la web y quiero info de la próxima salida',

    // Tarjeta en la sección "Viajes con Ceferino" del inicio (opcional)
    ceferino: {
      texto: 'Ceferino nos llevó desde Santinia hasta El Sombrerito, en Playa Unión, y nos trajo de vuelta después del lunch.',
      video: { archivo: 'clip-micro.mp4', poster: 'clip-micro.jpg' }
    }
  },

  /* ------------------------------------------------------- */
  {
    id: 'san-nicolas',
    nombre: 'San Nicolás y Rosario',
    titulo: 'San Nicolás y *Rosario*',
    tipo: 'Salida grupal',
    fechaTexto: 'Septiembre 2026',          // REVISAR: el material está en la carpeta de septiembre (28.9)
    color: '#8E172F',
    resumen: 'Salimos desde la Patagonia en el micro de Ceferino para vivir la vigilia de la Virgen del Rosario de San Nicolás, recorrer Rosario y volver pasando por Luján.',
    carpeta: 'viajes/san-nicolas/',
    portada: {
      archivo: 'portada-ancha.jpg',
      vertical: 'portada.jpg',
      chica: 'portada-chica.jpg',
      alt: 'El grupo de Santinia con la bandera, frente al micro de Ceferino',
      foco: 'center 60%'
    },
    video: { archivo: 'video.mp4', poster: 'video.jpg', alt: 'Video del viaje a San Nicolás y Rosario' },

    datos: [],
    comoFue: [
      'Viajeros de Trelew, Rawson, Madryn, Esquel, Río Colorado y Choele Choel subieron al micro de Ceferino, y el viaje se disfrutó desde el primer kilómetro.',
      'Fue una salida para la fe y para pasear: La vigilia en el Santuario de San Nicolás, los clásicos de Rosario y una última parada en Luján antes de volver.'
    ],
    pasoAPaso: [
      { titulo: 'Salida en el micro de Ceferino', texto: 'Subimos en Trelew, Rawson, Madryn, Esquel, Río Colorado y Choele Choel. Charlas, risas y sorpresas desde el primer kilómetro.' },
      { titulo: 'Llegada a San Nicolás de los Arroyos', texto: 'Recorrimos calles llenas de color y compartimos una misa íntima.' },
      { titulo: 'Rosario', texto: 'El mural gigante de Messi, el Monumento a la Bandera con su llama que nunca se apaga, templos llenos de historia y la Catedral.' },
      { titulo: 'Tiempo libre', texto: 'Caminamos tranquilos, disfrutamos del sol y de los parques.' },
      { titulo: 'La vigilia en el Santuario', texto: 'De noche, luces, velas y miles de fieles acompañando a la Virgen del Rosario de San Nicolás.' },
      { titulo: 'Vuelta por Luján', texto: 'Pasamos por la Basílica de Luján para dejar pedidos y recibir bendiciones.' }
    ],
    incluyo: ['Traslado en el micro de Ceferino', 'Acompañamiento de Santinia', 'Alojamiento'],
    mensajes: [],

    colaboracion: {
      nombre: 'Transportes Ceferino',
      logo: '../../img/logo-ceferino.png',
      fondo: 'claro',
      texto: [
        'Este viaje lo hicimos junto a Transportes Ceferino. Ceferino pone el micro, Santinia arma el viaje.',
        'Un solo equipo y todo coordinado, desde la salida hasta la vuelta.'
      ]
    },

    galeria: [
      { tipo: 'foto',  archivo: 'foto-micro-ida.jpg', chica: 'foto-micro-ida-chica.jpg', ancho: 600, alto: 800, alt: 'Viajeras en el micro, rumbo a San Nicolás' },
      { tipo: 'video', archivo: 'clip-micro.mp4', poster: 'clip-micro.jpg', alt: 'El micro de Ceferino' },
      { tipo: 'foto',  archivo: 'foto-san-nicoland.jpg', chica: 'foto-san-nicoland-chica.jpg', ancho: 600, alto: 800, alt: 'Entrada colorida en San Nicolás' },
      { tipo: 'foto',  archivo: 'foto-monumento.jpg', ancha: 'foto-monumento-ancha.jpg', chica: 'foto-monumento-chica.jpg', ancho: 600, alto: 800, alt: 'El Monumento a la Bandera, en Rosario' },
      { tipo: 'video', archivo: 'clip-bandera.mp4', poster: 'clip-bandera.jpg', alt: 'La bandera flameando en el Monumento' },
      { tipo: 'video', archivo: 'clip-llama.mp4', poster: 'clip-llama.jpg', alt: 'La llama que nunca se apaga' },
      { tipo: 'foto',  archivo: 'foto-catedral-rosario.jpg', ancha: 'foto-catedral-rosario-ancha.jpg', chica: 'foto-catedral-rosario-chica.jpg', ancho: 600, alto: 800, alt: 'La Catedral de Rosario' },
      { tipo: 'foto',  archivo: 'foto-templo.jpg', chica: 'foto-templo-chica.jpg', ancho: 600, alto: 800, alt: 'Interior de un templo' },
      { tipo: 'foto',  archivo: 'foto-parque.jpg', ancha: 'foto-parque-ancha.jpg', chica: 'foto-parque-chica.jpg', ancho: 600, alto: 800, alt: 'Paseo por los parques' },
      { tipo: 'foto',  archivo: 'foto-santuario-noche.jpg', chica: 'foto-santuario-noche-chica.jpg', ancho: 600, alto: 800, alt: 'La bandera de Santinia frente al Santuario de noche' },
      { tipo: 'video', archivo: 'clip-santuario.mp4', poster: 'clip-santuario.jpg', alt: 'La vigilia frente al Santuario' },
      { tipo: 'foto',  archivo: 'foto-sellos.jpg', chica: 'foto-sellos-chica.jpg', ancho: 600, alto: 800, alt: 'Las estampas del viaje' },
      { tipo: 'video', archivo: 'clip-multitud.mp4', poster: 'clip-multitud.jpg', alt: 'Miles de fieles con banderas' },
      { tipo: 'foto',  archivo: 'foto-virgen.jpg', chica: 'foto-virgen-chica.jpg', ancho: 600, alto: 800, alt: 'La imagen de la Virgen entre la gente' },
      { tipo: 'video', archivo: 'clip-virgen.mp4', poster: 'clip-virgen.jpg', alt: 'La procesión de la Virgen' },
      { tipo: 'foto',  archivo: 'foto-bandera.jpg', chica: 'foto-bandera-chica.jpg', ancho: 600, alto: 800, alt: 'Una viajera con la bandera de Santinia' },
      { tipo: 'foto',  archivo: 'foto-lujan.jpg', ancha: 'foto-lujan-ancha.jpg', chica: 'foto-lujan-chica.jpg', ancho: 600, alto: 800, alt: 'La Basílica de Luján' },
      { tipo: 'foto',  archivo: 'foto-lujan-interior.jpg', chica: 'foto-lujan-interior-chica.jpg', ancho: 600, alto: 800, alt: 'Dentro de la Basílica de Luján' },
      { tipo: 'foto',  archivo: 'foto-grupo-lujan.jpg', ancha: 'foto-grupo-lujan-ancha.jpg', chica: 'foto-grupo-lujan-chica.jpg', ancho: 600, alto: 800, alt: 'El grupo frente a la Basílica de Luján' },
      { tipo: 'video', archivo: 'clip-chofer.mp4', poster: 'clip-chofer.jpg', alt: 'El chofer de Ceferino en la ruta' },
      { tipo: 'foto',  archivo: 'foto-micro-bolsas.jpg', chica: 'foto-micro-bolsas-chica.jpg', ancho: 600, alto: 800, alt: 'Sorpresas en el micro' },
      { tipo: 'video', archivo: 'clip-canto.mp4', poster: 'clip-canto.jpg', alt: 'Cantando en el micro de vuelta' },
      { tipo: 'foto',  archivo: 'foto-micro-vuelta.jpg', chica: 'foto-micro-vuelta-chica.jpg', ancho: 600, alto: 800, alt: 'De vuelta en el micro' }
    ],

    instagramTitulo: 'Lo que dijeron los *pasajeros*',
    instagram: ['Dd2eK3jjJvC'],

    whatsapp: 'Hola, vi el viaje a San Nicolás en la web y quiero info de la próxima salida grupal',

    ceferino: {
      texto: 'Viajeros de seis ciudades de la Patagonia, un mismo micro de Ceferino y todo coordinado por Santinia hasta San Nicolás, Rosario y Luján.',
      video: { archivo: 'clip-micro.mp4', poster: 'clip-micro.jpg' }
    }
  }

];

/* =========================================================
   VIDEOS DEL INICIO (al lado de "Más que una agencia")
   Pasan uno detrás del otro, sin sonido. Cada uno dice de qué
   viaje es ("viaje" = el id del viaje de arriba) y lleva a su ficha.
   ========================================================= */
const VIDEOS_INICIO = [
  { viaje: 'trekking-costa', archivo: 'dron-sombrerito.mp4', poster: 'dron-sombrerito.jpg' },
  { viaje: 'punta-tombo',    archivo: 'clip-pasarela.mp4',   poster: 'clip-pasarela.jpg' },
  { viaje: 'trekking-costa', archivo: 'dron-playa.mp4',      poster: 'dron-playa.jpg' },
  { viaje: 'punta-tombo',    archivo: 'clip-guanaco.mp4',    poster: 'clip-guanaco.jpg' },
  { viaje: 'trekking-costa', archivo: 'clip-subida.mp4',     poster: 'clip-subida.jpg' },
  { viaje: 'punta-tombo',    archivo: 'clip-aleteo.mp4',     poster: 'clip-aleteo.jpg' },
  { viaje: 'trekking-costa', archivo: 'dron-olas.mp4',       poster: 'dron-olas.jpg' },
  { viaje: 'trekking-costa', archivo: 'clip-langostinos.mp4', poster: 'clip-langostinos.jpg' }
];


/* Íconos (SVG) */
const ICONOS = {
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z"/></svg>',
    flechaIzq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    flechaDer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    cerrar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>'
  };

/* =========================================================
   Utilidades
   ========================================================= */
const NUMERO = '5492804300845';
const wa = (msg) => 'https://wa.me/' + NUMERO + (msg ? '?text=' + encodeURIComponent(msg) : '');
const reducido = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Icono({ n }) {
  return <span className="icono" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: ICONOS[n] || '' }} />;
}

/** "Punta *Tombo*" → Punta <em>Tombo</em> */
function Titulo({ t }) {
  const partes = String(t || '').split(/\*(.+?)\*/g);
  return <>{partes.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p))}</>;
}

const etiqueta = (v) => (v.fechaTexto ? v.fechaTexto + ' · ' + v.tipo : v.tipo);
const fichaUrl = (id) => '?v=' + encodeURIComponent(id);

function ImagenPortada({ v, lazy, clase }) {
  const p = v.portada, c = v.carpeta;
  return (
    <picture>
      {p.vertical && <source media="(max-aspect-ratio: 1/1)" srcSet={c + p.vertical} />}
      <img className={clase} src={c + p.archivo} alt={p.alt} style={{ objectPosition: p.foco || 'center' }}
        loading={lazy ? 'lazy' : undefined} decoding="async" />
    </picture>
  );
}

function BotonWa({ msg, clase, children, icono = true, style }) {
  return (
    <a className={clase} href={wa(msg)} target="_blank" rel="noopener" style={style}>
      {icono && <Icono n="whatsapp" />}{children}
    </a>
  );
}

/** Reproduce los videos (sin sonido) solo mientras se ven */
function useAutoplay(raizRef, selector, umbral = 0.35, deps = []) {
  useEffect(() => {
    const raiz = raizRef.current;
    if (!raiz || !('IntersectionObserver' in window) || reducido()) return;
    const vids = raiz.querySelectorAll(selector);
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      const el = en.target;
      if (en.isIntersecting) { el.preload = 'auto'; const p = el.play(); if (p && p.catch) p.catch(() => {}); }
      else el.pause();
    }), { threshold: umbral });
    vids.forEach((x) => io.observe(x));
    return () => io.disconnect();
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}

/* =========================================================
   Encabezado, pie y WhatsApp flotante
   ========================================================= */
function Encabezado({ enFicha }) {
  const [abierto, setAbierto] = useState(false);
  const pre = enFicha ? './' : '';
  const links = [['#viajes', 'Viajes reales'], ['#destino', 'Encontrá tu destino'], ['#sorpresa', 'Viaje sorpresa'], ['#giftcard', 'Gift card'], ['#ceferino', 'Viajes grupales']];
  return (
    <header className={'encabezado' + (abierto ? ' encabezado--abierto' : '')}>
      <div className="contenedor encabezado__fila">
        <a className="encabezado__logo" href={enFicha ? './' : '#inicio'} aria-label="Santinia, inicio">
          <img src="img/logo.png" alt="Santinia" width="993" height="235" />
        </a>
        <nav className="encabezado__nav" id="menu" aria-label="Principal">
          {links.map(([h, t]) => <a key={h} href={pre + h} onClick={() => setAbierto(false)}>{t}</a>)}
        </nav>
        <div className="encabezado__acciones">
          <a className="encabezado__cta" href={wa('Hola, quiero hacer una consulta de viaje')} target="_blank" rel="noopener">Escribinos</a>
          <button type="button" className="encabezado__menu" aria-label="Abrir menú" aria-controls="menu"
            aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>
            <Icono n={abierto ? 'cerrar' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Pie() {
  return (
    <>
      <footer className="pie">
        <div className="contenedor pie__fila">
          <div className="pie__marca">
            <img src="img/logo.png" alt="Santinia" width="993" height="235" />
            <p>Más que una agencia, somos tus cómplices de viaje.</p>
          </div>
          <div className="pie__datos">
            <a href={wa('Hola, quiero hacer una consulta de viaje')} target="_blank" rel="noopener">WhatsApp</a>
            <a href="https://www.google.com/maps/search/?api=1&query=Roca+356,+Trelew,+Chubut,+Argentina" target="_blank" rel="noopener">Roca 356, EP, Trelew 9100</a>
            <a href="https://instagram.com/santinia.travel" target="_blank" rel="noopener">Instagram</a>
            <a href="https://facebook.com/santinia.travel" target="_blank" rel="noopener">Facebook</a>
          </div>
        </div>
        <div className="contenedor pie__legal">Leg. 20299 · © {new Date().getFullYear()} Santinia · Agencia de viajes en Chubut</div>
      </footer>
      <a className="wa-flotante" href={wa('Hola, quiero hacer una consulta de viaje')} target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp">
        <Icono n="whatsapp" /><span>WhatsApp</span>
      </a>
    </>
  );
}

/* =========================================================
   INICIO
   ========================================================= */

/** Videos de la portada: pasan uno detrás del otro, con fundido */
function InicioVideos() {
  const items = useMemo(() => VIDEOS_INICIO.map((x) => {
    const v = VIAJES.find((y) => y.id === x.viaje);
    return v ? { src: v.carpeta + x.archivo, poster: v.carpeta + x.poster, v } : null;
  }).filter(Boolean), []);
  const caja = useRef(null);
  const [actual, setActual] = useState(0);

  useEffect(() => {
    const raiz = caja.current;
    if (!raiz || !items.length) return;
    const vids = raiz.querySelectorAll('video');
    let act = 0, cual = 0, visible = true;
    const cargar = (el, n) => { el.src = items[n].src; el.poster = items[n].poster; };
    cargar(vids[0], 0);
    if (reducido()) { vids[0].removeAttribute('src'); vids[0].load(); return; }
    cargar(vids[1], 1 % items.length);
    const siguiente = () => {
      const prox = (act + 1) % items.length, otro = vids[1 - cual];
      if (otro.getAttribute('src') !== items[prox].src) cargar(otro, prox);
      otro.currentTime = 0;
      const p = otro.play(); if (p && p.catch) p.catch(() => {});
      otro.classList.add('activa'); vids[cual].classList.remove('activa');
      const viejo = vids[cual];
      setTimeout(() => { viejo.pause(); cargar(viejo, (prox + 1) % items.length); }, 1300);
      cual = 1 - cual; act = prox; setActual(prox);
    };
    const onEnd = (e) => { if (e.target.classList.contains('activa')) siguiente(); };
    const onErr = (e) => { if (e.target.classList.contains('activa')) setTimeout(siguiente, 800); };
    vids.forEach((x) => { x.addEventListener('ended', onEnd); x.addEventListener('error', onErr); });
    const arrancar = () => { const a = vids[cual]; if (visible && !document.hidden) { const p = a.play(); if (p && p.catch) p.catch(() => {}); } else a.pause(); };
    const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; arrancar(); }, { threshold: 0.2 });
    io.observe(raiz);
    document.addEventListener('visibilitychange', arrancar);
    return () => {
      io.disconnect(); document.removeEventListener('visibilitychange', arrancar);
      vids.forEach((x) => { x.removeEventListener('ended', onEnd); x.removeEventListener('error', onErr); });
    };
  }, [items]);

  if (!items.length) return null;
  const v = items[actual].v;
  return (
    <div className="inicio-videos" ref={caja}>
      <video muted playsInline preload="auto" className="activa" aria-hidden="true" />
      <video muted playsInline preload="auto" aria-hidden="true" />
      <a className="inicio-videos__etiqueta" href={fichaUrl(v.id)}>
        <span className="pildora pildora--vidrio">Viajes reales</span>
        <strong>{v.nombre} <Icono n="flechaDer" /></strong>
      </a>
    </div>
  );
}

function Portada() {
  return (
    <section id="inicio" style={{ background: 'var(--azul)', color: '#fff', position: 'relative', overflow: 'hidden' }}>
      <div className="contenedor hero" style={{ paddingTop: 64, paddingBottom: 96 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 24 }}>
          <span className="pildora pildora--vidrio">Agencia de viajes · Trelew, Chubut</span>
          <h1 className="h1">Más que una agencia, somos tus <span style={{ color: 'var(--celeste)' }}>cómplices de viaje</span></h1>
          <div className="linea" />
          <p className="bajada" style={{ color: '#E4EBF3', maxWidth: 520 }}>En Santinia diseñamos cada experiencia con creatividad, calidez y atención a cada detalle.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 8 }}>
            <BotonWa clase="boton boton--naranja" msg="Hola, quiero hacer una consulta de viaje">Escribinos por WhatsApp</BotonWa>
            <a className="boton boton--borde" href="#destino">Encontrá tu destino</a>
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <InicioVideos />
          <img src="img/sticker-avion.png" alt="" aria-hidden="true" style={{ position: 'absolute', right: -26, top: -30, width: 110, height: 'auto', transform: 'rotate(10deg)', zIndex: 3 }} />
        </div>
      </div>
    </section>
  );
}

function PorQue() {
  const items = [
    ['01', 'Pagalo en cuotas', 'Señá tu aéreo y pagá el resto en cuotas.'],
    ['02', 'El viaje completo', 'Aéreos, hoteles, traslados y excursiones en un solo lugar.'],
    ['03', 'Salidas grupales', 'Viajá en grupo, con coordinador de principio a fin.'],
    ['04', 'Cómplices de viaje', 'Te acompañamos antes, durante y después de viajar.']
  ];
  return (
    <section id="nosotros" className="contenedor seccion">
      <span className="antetitulo" style={{ color: 'var(--bordo)' }}>Por qué Santinia</span>
      <h2 className="h2" style={{ margin: '12px 0 48px', maxWidth: 760 }}>Vos elegís el destino. <span style={{ color: 'var(--azul)' }}>Nosotros armamos todo lo demás.</span></h2>
      <div className="g4">
        {items.map(([n, t, p]) => (
          <div className="tarjeta" key={n}><span className="tarjeta__num">{n}</span><h3 className="h3">{t}</h3><p>{p}</p></div>
        ))}
      </div>
    </section>
  );
}

/** Slider "Viajes reales": la tarjeta elegida crece hasta ocupar la pantalla */
function SliderViajes() {
  const raizRef = useRef(null);
  const DURACION = 7000, ANIM = 950;

  useEffect(() => {
    const raiz = raizRef.current;
    if (!raiz || !VIAJES.length) return;
    const red = reducido();
    const escena = raiz.querySelector('.vr__escena');
    const cajaTextos = raiz.querySelector('.vr__textos');
    const barra = raiz.querySelector('.vr__progreso span');
    const contador = raiz.querySelector('.vr__contador');
    const aviso = raiz.querySelector('[aria-live]');
    const cards = [...raiz.querySelectorAll('.vr__card')];
    const textos = [...raiz.querySelectorAll('.vr__texto')];
    let orden = VIAJES.map((_, i) => i);
    const pad = (n) => (n < 10 ? '0' : '') + n;

    const medidas = () => {
      const cs = getComputedStyle(escena), W = escena.clientWidth, H = escena.clientHeight;
      const left = cs.getPropertyValue('--cards-left').trim();
      return {
        W, H,
        cw: parseFloat(cs.getPropertyValue('--card-w')), ch: parseFloat(cs.getPropertyValue('--card-h')),
        gap: parseFloat(cs.getPropertyValue('--card-gap')),
        left: left.indexOf('%') > -1 ? W * parseFloat(left) / 100 : parseFloat(left),
        bottom: parseFloat(cs.getPropertyValue('--cards-bottom'))
      };
    };
    const ubicar = (c, pos, m) => {
      if (pos === 0) Object.assign(c.style, { left: '0px', top: '0px', width: m.W + 'px', height: m.H + 'px', borderRadius: '0px' });
      else Object.assign(c.style, {
        left: (m.left + (pos - 1) * (m.cw + m.gap)) + 'px', top: (m.H - m.bottom - m.ch) + 'px',
        width: m.cw + 'px', height: m.ch + 'px', borderRadius: '18px'
      });
    };
    const acomodar = (sinAnim) => {
      const m = medidas();
      orden.forEach((idx, pos) => {
        const c = cards[idx];
        if (sinAnim) c.classList.add('vr__card--sin-anim');
        ubicar(c, pos, m);
        c.style.zIndex = pos === 0 ? 1 : 5 + pos;
        c.classList.toggle('es-activa', pos === 0);
        c.tabIndex = pos === 0 ? -1 : 0;
        c.setAttribute('aria-hidden', pos === 0 ? 'true' : 'false');
      });
      if (sinAnim) { void escena.offsetWidth; cards.forEach((c) => c.classList.remove('vr__card--sin-anim')); }
    };
    const mostrarTexto = (nuevo, viejo) => {
      if (viejo != null && viejo !== nuevo) {
        const tv = textos[viejo];
        tv.classList.remove('es-activo'); tv.classList.add('saliendo'); tv.setAttribute('aria-hidden', 'true');
        setTimeout(() => tv.classList.remove('saliendo'), 650);
      }
      const tn = textos[nuevo];
      tn.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => requestAnimationFrame(() => tn.classList.add('es-activo')));
      contador.innerHTML = pad(nuevo + 1) + ' <small>/ ' + pad(VIAJES.length) + '</small>';
      if (aviso) aviso.textContent = 'Viaje ' + (nuevo + 1) + ' de ' + VIAJES.length + ': ' + VIAJES[nuevo].nombre;
    };

    let ocupado = false, timer = null, visible = false, enPausa = false;
    const reiniciarBarra = () => {
      clearTimeout(timer);
      barra.style.transition = 'none'; barra.style.transform = 'scaleX(0)';
      if (!visible || enPausa || red || VIAJES.length < 2) return;
      void barra.offsetWidth;
      barra.style.transition = 'transform ' + DURACION + 'ms linear'; barra.style.transform = 'scaleX(1)';
      timer = setTimeout(siguiente, DURACION);
    };
    const ir = (destino) => {
      if (ocupado || destino === orden[0]) return;
      ocupado = true;
      const viejo = orden[0], m = medidas();
      const cDest = cards[destino], cViejo = cards[viejo];
      const n = VIAJES.length, nuevo = [];
      for (let k = 0; k < n; k++) nuevo.push((destino + k) % n);
      nuevo.splice(nuevo.indexOf(viejo), 1); nuevo.push(viejo);
      orden = nuevo;
      cDest.classList.add('creciendo'); cDest.style.zIndex = 50;
      ubicar(cDest, 0, m);
      orden.forEach((idx, pos) => { if (idx !== destino && idx !== viejo) { ubicar(cards[idx], pos, m); cards[idx].style.zIndex = 5 + pos; } });
      mostrarTexto(destino, viejo);
      reiniciarBarra();
      setTimeout(() => {
        cDest.classList.remove('creciendo');
        cDest.classList.add('es-activa'); cDest.style.zIndex = 1; cDest.tabIndex = -1; cDest.setAttribute('aria-hidden', 'true');
        cViejo.classList.remove('es-activa');
        cViejo.classList.add('vr__card--sin-anim');
        cViejo.style.opacity = '0'; cViejo.style.transform = 'translateY(30px)';
        ubicar(cViejo, orden.length - 1, medidas());
        cViejo.style.zIndex = 5 + orden.length - 1; cViejo.tabIndex = 0; cViejo.setAttribute('aria-hidden', 'false');
        void cViejo.offsetWidth;
        cViejo.classList.remove('vr__card--sin-anim');
        cViejo.style.opacity = ''; cViejo.style.transform = '';
        ocupado = false;
      }, red ? 30 : ANIM);
    };
    const siguiente = () => ir(orden[1 % orden.length]);
    const anterior = () => ir(orden[orden.length - 1]);

    const clicks = cards.map((c, i) => { const f = () => { if (orden[0] !== i) ir(i); }; c.addEventListener('click', f); return f; });
    const bSig = raiz.querySelector('[data-siguiente]'), bAnt = raiz.querySelector('[data-anterior]');
    bSig.addEventListener('click', siguiente); bAnt.addEventListener('click', anterior);
    const onKey = (e) => { if (e.key === 'ArrowRight') siguiente(); if (e.key === 'ArrowLeft') anterior(); };
    raiz.addEventListener('keydown', onKey);
    let x0 = null, y0 = null;
    const ts = (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; };
    const te = (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? siguiente : anterior)();
      x0 = null;
    };
    escena.addEventListener('touchstart', ts, { passive: true });
    escena.addEventListener('touchend', te);
    const me = () => { enPausa = true; reiniciarBarra(); }, ml = () => { enPausa = false; reiniciarBarra(); };
    cajaTextos.addEventListener('mouseenter', me); cajaTextos.addEventListener('mouseleave', ml);
    const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting && !document.hidden; reiniciarBarra(); }, { threshold: 0.5 });
    io.observe(escena);
    const vis = () => { visible = !document.hidden; reiniciarBarra(); };
    document.addEventListener('visibilitychange', vis);
    let rt; const rs = () => { clearTimeout(rt); rt = setTimeout(() => acomodar(true), 120); };
    window.addEventListener('resize', rs);

    acomodar(true);
    mostrarTexto(orden[0], null);

    return () => {
      clearTimeout(timer); io.disconnect();
      cards.forEach((c, i) => c.removeEventListener('click', clicks[i]));
      bSig.removeEventListener('click', siguiente); bAnt.removeEventListener('click', anterior);
      raiz.removeEventListener('keydown', onKey);
      escena.removeEventListener('touchstart', ts); escena.removeEventListener('touchend', te);
      cajaTextos.removeEventListener('mouseenter', me); cajaTextos.removeEventListener('mouseleave', ml);
      document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', rs);
    };
  }, []);

  return (
    <section id="viajes" className="vr" ref={raizRef} aria-roledescription="carrusel" aria-label="Viajes reales">
      <div className="vr__escena">
        {VIAJES.map((v, i) => (
          <button type="button" className="vr__card" key={v.id} aria-label={'Ver el viaje ' + v.nombre}>
            <ImagenPortada v={v} lazy={i > 3} />
            <span className="vr__card-oscuro" />
            <span className="vr__card-info">
              <span className="pildora pildora--celeste">{v.fechaTexto || v.tipo}</span>
              <span className="vr__card-titulo">{v.nombre}</span>
            </span>
          </button>
        ))}
        <div className="vr__marco">
          <div className="contenedor vr__cabecera">
            <div>
              <span className="antetitulo">Viajes reales</span>
              <p className="vr__cabecera-titulo">Ellos ya viajaron <span>con nosotros</span></p>
            </div>
            <a className="boton boton--borde" href="https://instagram.com/santinia.travel" target="_blank" rel="noopener" style={{ padding: '11px 20px', fontSize: 15 }}>Ver más en Instagram</a>
          </div>
          <div className="contenedor vr__textos" style={{ position: 'absolute' }}>
            {VIAJES.map((v) => (
              <div className="vr__texto" key={v.id} aria-hidden="true" style={{ '--destaque': v.color || 'var(--celeste)' }}>
                <span className="vr__mascara"><span className="vr__anim"><span className="pildora pildora--vidrio">{etiqueta(v)}</span></span></span>
                <h3 className="vr__titulo"><span className="vr__mascara"><span className="vr__anim vr__d1"><Titulo t={v.titulo} /></span></span></h3>
                <span className="vr__mascara"><span className="vr__anim vr__d2"><span className="linea" style={{ display: 'block' }} /></span></span>
                <p className="bajada vr__anim vr__d3">{v.resumen}</p>
                <div className="vr__botones vr__anim vr__d4">
                  <a className="boton boton--naranja" href={fichaUrl(v.id)}>Ver cómo fue</a>
                  <BotonWa clase="boton boton--borde" msg={v.whatsapp}>Quiero ir</BotonWa>
                </div>
              </div>
            ))}
          </div>
          <div className="contenedor vr__controles">
            <button type="button" className="vr__flecha" data-anterior aria-label="Viaje anterior"><Icono n="flechaIzq" /></button>
            <button type="button" className="vr__flecha" data-siguiente aria-label="Viaje siguiente"><Icono n="flechaDer" /></button>
            <div className="vr__progreso" aria-hidden="true"><span /></div>
            <div className="vr__contador" aria-hidden="true" />
          </div>
        </div>
        <p className="sr" aria-live="polite" />
      </div>
    </section>
  );
}

function DestinoYSorpresa() {
  return (
    <section className="inicio-duo">
      <div className="contenedor seccion inicio-duo__grilla">
        <div id="destino" className="inicio-duo__caja inicio-duo__caja--blanca">
          <img className="inicio-duo__sticker" src="img/sticker-valija.png" alt="" aria-hidden="true" />
          <span className="antetitulo" style={{ color: 'var(--bordo)' }}>Encontrá tu destino</span>
          <h2 className="h2">¿No sabés por dónde empezar?</h2>
          <p>Contanos tus intereses, tu tiempo, tu presupuesto y cómo te gusta viajar. Te ayudamos a elegir.</p>
          <BotonWa clase="boton boton--azul" msg="Hola, no sé a dónde viajar y quiero que me ayuden a elegir">Ayudame a elegir</BotonWa>
        </div>
        <div id="sorpresa" className="inicio-duo__caja inicio-duo__caja--naranja">
          <img className="inicio-duo__sticker" src="img/sticker-campana.png" alt="" aria-hidden="true" />
          <span className="antetitulo" style={{ color: 'var(--tinta)' }}>Viaje sorpresa</span>
          <h2 className="h2">¿Te animás a lo inesperado?</h2>
          <p>Vos ponés las fechas. El destino lo descubrís cuando llega el momento. También lo podés regalar.</p>
          <BotonWa clase="boton boton--tinta" msg="Hola, quiero regalar un viaje sorpresa">Quiero regalar un viaje sorpresa</BotonWa>
        </div>
      </div>
    </section>
  );
}

function GiftCard() {
  return (
    <section id="giftcard" className="inicio-gift">
      <div className="contenedor seccion inicio-gift__grilla">
        <div className="inicio-gift__tarjeta">
          <img src="img/giftcard.png" alt="Gift card de Santinia: Tarjeta de regalo para viajar" width="1000" height="630" loading="lazy" />
        </div>
        <div className="inicio-gift__texto">
          <span className="antetitulo" style={{ color: 'var(--bordo)' }}>Gift card</span>
          <h2 className="h2">Regalá un viaje. <span style={{ color: 'var(--azul)' }}>Que elija a dónde ir.</span></h2>
          <div className="linea" />
          <p className="bajada">Vos elegís el monto y quien la recibe elige el destino. Es el regalo que no entra en una caja.</p>
          <BotonWa clase="boton boton--naranja" msg="Hola, quiero regalar una gift card de Santinia">Quiero regalar un viaje</BotonWa>
        </div>
      </div>
    </section>
  );
}

function Instagram() {
  return (
    <section id="instagram" className="contenedor seccion inicio-insta">
      <div className="inicio-insta__texto">
        <span className="antetitulo" style={{ color: 'var(--naranja)' }}>Instagram</span>
        <h2 className="h2">Seguí nuestros viajes en <span style={{ color: 'var(--bordo)' }}>Instagram</span></h2>
        <div className="linea" />
        <p className="bajada" style={{ color: 'var(--gris)' }}>Salidas, destinos, ideas para tu próxima valija y lo que vivimos en cada viaje.</p>
        <a className="boton boton--tinta" href="https://www.instagram.com/santinia.travel/" target="_blank" rel="noopener">@santinia.travel</a>
      </div>
      <div className="inicio-insta__feed">
        <iframe src="https://www.instagram.com/santinia.travel/embed/" loading="lazy" title="Feed de Instagram de Santinia" scrolling="no" />
      </div>
    </section>
  );
}

function Ceferino() {
  const tarjetas = [
    ['01', 'Programa a medida para tu grupo', 'Diseñamos el itinerario según el perfil del grupo: Fechas, paradas, excursiones y tiempos de viaje coordinados con el traslado.'],
    ['02', 'Alojamiento grupal confirmado', 'Cotizamos y reservamos hoteles, cabañas o apart con tarifa grupal y armamos la distribución de habitaciones. El grupo sale con todo confirmado.'],
    ['03', 'Coordinación de punta a punta', 'Un solo contacto para el organizador del grupo: Reservas, vouchers, horarios y cualquier imprevisto, resueltos antes, durante y después del viaje.']
  ];
  return (
    <section id="ceferino" className="inicio-cef">
      <div className="contenedor seccion">
        <div className="inicio-cef__cabecera">
          <div className="inicio-cef__logos">
            <img src="img/logo-ceferino.png" alt="Transportes Ceferino" width="900" height="130" loading="lazy" />
            <span aria-hidden="true">+</span>
            <img src="img/logo-azul.png" alt="Santinia" loading="lazy" />
          </div>
          <span className="antetitulo" style={{ color: 'var(--bordo)' }}>Viajes grupales</span>
          <h2 className="h2">Ceferino pone el micro. <span style={{ color: 'var(--azul)' }}>Santinia arma el viaje.</span></h2>
          <p className="bajada">Para grupos, contingentes, delegaciones y empresas: Sumamos la gestión integral del viaje y el alojamiento a tu traslado. Un solo equipo, un solo programa y todo coordinado desde la salida hasta la vuelta.</p>
        </div>
        <div className="inicio-cef__tarjetas">
          {tarjetas.map(([n, t, p]) => (
            <article className="inicio-cef__tarjeta" key={n}><span>{n}</span><h3>{t}</h3><p>{p}</p></article>
          ))}
        </div>
        <div className="inicio-cef__cierre">
          <p>Organizar un viaje grupal puede ser un dolor de cabeza.<br /><strong>O puede ser solo decir "vamos" y que el resto lo hagamos nosotros.</strong></p>
          <BotonWa clase="boton boton--naranja" msg="Hola, quiero cotizar un viaje grupal con Santinia y Ceferino">Quiero armar un viaje grupal</BotonWa>
        </div>
      </div>
    </section>
  );
}

function ConCeferino() {
  const ref = useRef(null);
  const viajes = VIAJES.filter((v) => v.ceferino);
  useAutoplay(ref, 'video', 0.3);
  if (!viajes.length) return null;
  return (
    <section id="con-ceferino" className="inicio-concef" ref={ref}>
      <div className="contenedor seccion">
        <span className="antetitulo" style={{ color: 'var(--naranja)' }}>Viajes reales · En el micro de Ceferino</span>
        <h2 className="h2">Los viajes que hicimos <span style={{ color: 'var(--celeste)' }}>juntos</span></h2>
        <div className="linea" />
        <div className="inicio-concef__lista">
          {viajes.map((v) => {
            const c = v.ceferino, vid = c.video;
            return (
              <a className="inicio-concef__item" href={fichaUrl(v.id)} key={v.id}>
                <span className="inicio-concef__media">
                  {vid
                    ? <video src={v.carpeta + vid.archivo} poster={v.carpeta + vid.poster} muted loop playsInline preload="none" aria-hidden="true" />
                    : <img src={v.carpeta + (v.portada.chica || v.portada.archivo)} alt="" loading="lazy" />}
                  <span className="inicio-concef__sello"><img src="img/logo-ceferino.png" alt="Transporte: Ceferino" /></span>
                </span>
                <span className="inicio-concef__info">
                  <span className="pildora pildora--celeste">{v.tipo}</span>
                  <strong>{v.nombre}</strong>
                  <span>{c.texto}</span>
                  <em>Ver el viaje <Icono n="flechaDer" /></em>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Inicio() {
  return (
    <main>
      <Portada />
      <PorQue />
      <SliderViajes />
      <DestinoYSorpresa />
      <GiftCard />
      <Instagram />
      <Ceferino />
      <ConCeferino />
    </main>
  );
}

/* =========================================================
   FICHA DE CADA VIAJE  (?v=<id del viaje>)
   ========================================================= */
function Falta({ t, oscuro }) {
  return <div className={'falta' + (oscuro ? ' falta--oscuro' : '')}>{t}</div>;
}
const lleno = (x) => !!(x && x.length);

function VideoVoz({ x, r, clase }) {
  return (
    <figure className={'f-voz ' + (clase || '')}>
      <div className="f-voz__video">
        <video controls playsInline preload="none" poster={r(x.poster)} data-voz>
          <source src={r(x.archivo)} type="video/mp4" />
          {x.subtitulos && <track kind="subtitles" srcLang="es" label="Español" src={r(x.subtitulos)} default />}
        </video>
      </div>
      {x.cita && <blockquote>“{x.cita.replace(/[.\s]+$/, '')}”</blockquote>}
      <figcaption><strong>{x.nombre}</strong>{x.rol && <span>{x.rol}</span>}</figcaption>
    </figure>
  );
}

function Ficha({ v }) {
  const raiz = useRef(null);
  const r = (a) => v.carpeta + a;
  const gal = v.galeria || [];
  const co = v.colaboracion, ap = v.apartado;
  const waProxima = v.whatsapp;
  const [visor, setVisor] = useState(-1);
  const [sonido, setSonido] = useState(false);
  const fotosPortada = useMemo(() => gal.filter((g) => g.tipo === 'foto' && g.ancha), [v.id]); // eslint-disable-line
  const [slide, setSlide] = useState(0);
  const [vistas, setVistas] = useState(1); // fotos de la portada ya cargadas (se cargan de a una)
  const otros = VIAJES.filter((x) => x.id !== v.id);

  useEffect(() => {
    document.title = v.nombre + ' · Viajes reales · Santinia';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', v.resumen);
    window.scrollTo(0, 0);
  }, [v.id]); // eslint-disable-line

  useAutoplay(raiz, 'video[data-auto]', 0.35, [v.id]);

  /* aparición suave al hacer scroll */
  useEffect(() => {
    const els = raiz.current.querySelectorAll('.f-aparece');
    if (!('IntersectionObserver' in window)) { els.forEach((x) => x.classList.add('visto')); return; }
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visto'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((x) => io.observe(x));
    return () => io.disconnect();
  }, [v.id]);

  /* videos con sonido: suena uno solo a la vez */
  useEffect(() => {
    const voces = raiz.current.querySelectorAll('video[data-voz], video[data-principal]');
    const fns = [...voces].map((x) => { const f = () => { if (x.muted) return; voces.forEach((o) => { if (o !== x && !o.muted) o.pause(); }); }; x.addEventListener('play', f); return f; });
    return () => voces.forEach((x, i) => x.removeEventListener('play', fns[i]));
  }, [v.id]);

  /* portada: van pasando las fotos del álbum */
  useEffect(() => {
    if (!fotosPortada.length || reducido()) return;
    const t = setInterval(() => { if (!document.hidden && visor < 0) setSlide((s) => { const n = (s + 1) % (fotosPortada.length + 1); setVistas((m) => Math.max(m, n + 1)); return n; }); }, 5000);
    return () => clearInterval(t);
  }, [fotosPortada, visor]);

  /* carrusel de la galería: avanza solo hacia el costado */
  useEffect(() => {
    const carru = raiz.current.querySelector('.f-carru');
    if (!carru) return;
    let pausaHasta = 0, visible = false;
    const anchoPaso = () => { const it = carru.querySelector('.f-carru__item'); return it ? it.getBoundingClientRect().width + parseFloat(getComputedStyle(carru).columnGap || 16) : 300; };
    const mover = (dir) => {
      const fin = carru.scrollLeft + carru.clientWidth >= carru.scrollWidth - 8;
      if (dir > 0 && fin) carru.scrollTo({ left: 0, behavior: 'smooth' });
      else if (dir < 0 && carru.scrollLeft <= 4) carru.scrollTo({ left: carru.scrollWidth, behavior: 'smooth' });
      else carru.scrollBy({ left: dir * anchoPaso(), behavior: 'smooth' });
    };
    const pausar = (ms) => { pausaHasta = Date.now() + (ms || 7000); };
    const t = reducido() ? null : setInterval(() => { if (visible && !document.hidden && !document.querySelector('.f-visor.abierto') && Date.now() > pausaHasta) mover(1); }, 3200);
    const flechas = raiz.current.querySelectorAll('[data-carru]');
    const fl = [...flechas].map((b) => { const f = () => { pausar(); mover(+b.getAttribute('data-carru')); }; b.addEventListener('click', f); return f; });
    const pe = (ev) => { if (ev.pointerType === 'mouse') pausaHasta = Infinity; };
    const pl = (ev) => { if (ev.pointerType === 'mouse') pausar(1500); };
    const tp = () => pausar();
    const kd = (ev) => { if (ev.key === 'ArrowRight') { pausar(); mover(1); ev.preventDefault(); } if (ev.key === 'ArrowLeft') { pausar(); mover(-1); ev.preventDefault(); } };
    carru.addEventListener('pointerenter', pe); carru.addEventListener('pointerleave', pl);
    carru.addEventListener('touchstart', tp, { passive: true }); carru.addEventListener('wheel', tp, { passive: true });
    carru.addEventListener('keydown', kd);
    const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0.4 });
    io.observe(carru);
    return () => {
      clearInterval(t); io.disconnect();
      flechas.forEach((b, i) => b.removeEventListener('click', fl[i]));
      carru.removeEventListener('pointerenter', pe); carru.removeEventListener('pointerleave', pl);
      carru.removeEventListener('touchstart', tp); carru.removeEventListener('wheel', tp); carru.removeEventListener('keydown', kd);
    };
  }, [v.id]);

  /* visor: teclado y bloqueo del scroll */
  useEffect(() => {
    if (visor < 0) return;
    document.body.style.overflow = 'hidden';
    const kd = (ev) => {
      if (ev.key === 'Escape') setVisor(-1);
      if (ev.key === 'ArrowLeft') setVisor((i) => (i - 1 + gal.length) % gal.length);
      if (ev.key === 'ArrowRight') setVisor((i) => (i + 1) % gal.length);
    };
    document.addEventListener('keydown', kd);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', kd); };
  }, [visor >= 0]); // eslint-disable-line

  const verConSonido = (e) => {
    const p = e.currentTarget.parentNode.querySelector('video');
    p.removeAttribute('data-auto');
    p.muted = false; p.loop = false; p.controls = true; p.currentTime = 0;
    const pr = p.play(); if (pr && pr.catch) pr.catch(() => {});
    setSonido(true);
  };

  const g = visor >= 0 ? gal[visor] : null;

  return (
    <main id="ficha" ref={raiz}>
      {/* 1. Portada */}
      <section className="f-portada" style={{ '--destaque': v.color || 'var(--celeste)' }}>
        <div className="f-portada__fotos">
          <div className={'f-portada__slide' + (slide === 0 ? ' activa' : '')}><ImagenPortada v={v} /></div>
          {fotosPortada.map((f, i) => (
            <div className={'f-portada__slide' + (slide === i + 1 ? ' activa' : '')} key={f.archivo}>
              {i + 1 <= vistas
                ? <picture><source media="(max-aspect-ratio: 1/1)" srcSet={r(f.archivo)} /><img src={r(f.ancha)} alt="" decoding="async" /></picture>
                : null}
            </div>
          ))}
        </div>
        <div className="f-volver"><div className="contenedor"><a href="./#viajes"><Icono n="flechaIzq" />Viajes reales</a></div></div>
        <div className="contenedor f-portada__contenido">
          <span className="f-pildoras f-anim">
            <span className="pildora pildora--vidrio">{etiqueta(v)}</span>
            {co && <a className="pildora pildora--vidrio" href="#colaboracion">En colaboración con {co.nombre}</a>}
          </span>
          <h1 className="h1 f-anim"><Titulo t={v.titulo} /></h1>
          <div className="linea f-anim" />
          <p className="bajada f-anim">{v.resumen}</p>
          <div className="f-botones f-anim">
            <BotonWa clase="boton boton--naranja" msg={waProxima}>Quiero la próxima salida</BotonWa>
            <a className="boton boton--borde" href="#galeria">Ver fotos y videos</a>
          </div>
        </div>
      </section>

      {/* 2. Datos rápidos */}
      {lleno(v.datos) && (
        <section className="f-datos" aria-label="Datos del viaje"><div className="contenedor" style={{ padding: 0 }}><div className="f-datos__fila">
          {v.datos.map((d) => (
            <div className="f-dato" key={d.etiqueta}><span>{d.etiqueta}</span>
              <strong>{d.valor || <span className="falta falta--oscuro" style={{ display: 'block', fontSize: 14 }}>Completar</span>}</strong></div>
          ))}
        </div></div></section>
      )}

      {/* 3. Cómo fue */}
      <section className="contenedor seccion"><div className="f-como">
        <div className="f-como__texto">
          <span className="antetitulo" style={{ color: 'var(--bordo)' }}>Cómo fue</span>
          <h2 className="h2"><Titulo t={v.comoFueTitulo || 'Así lo *vivimos*'} /></h2>
          <div className="linea" />
          {lleno(v.comoFue) ? v.comoFue.map((p, i) => <p key={i}>{p}</p>)
            : v.video ? <p>{v.comoFueVideo || 'Dale play: En el video te contamos cómo fue, de punta a punta.'}</p>
            : <Falta t="El relato de cómo fue el viaje (2 o 3 párrafos: el clima, el grupo, lo que más les gustó)." />}
          <BotonWa clase="boton boton--azul" msg={waProxima}>Escribinos por WhatsApp</BotonWa>
        </div>
        {v.video && (
          <div className="f-video-envoltorio"><div className="f-video">
            <video src={r(v.video.archivo)} poster={r(v.video.poster)} muted loop playsInline preload="none" data-auto data-principal aria-label={v.video.alt || ('Video del viaje ' + v.nombre)} />
            {!sonido && <button type="button" className="f-video__sonido" onClick={verConSonido}><Icono n="play" /><span>Ver con sonido</span></button>}
          </div><img className="f-video__sticker" src="img/sticker-avion.png" alt="" aria-hidden="true" /></div>
        )}
      </div></section>

      {/* 4. El día paso a paso */}
      <section className="f-dia"><div className="contenedor seccion">
        <span className="antetitulo" style={{ color: 'var(--naranja)' }}>El día paso a paso</span>
        <h2 className="h2" style={{ marginTop: 12 }}><Titulo t={v.pasoAPasoTitulo || 'De la salida a la *vuelta*'} /></h2>
        {lleno(v.pasoAPaso) ? (
          <ol className="f-linea-tiempo">
            {v.pasoAPaso.map((p, i) => (
              <li className="f-paso f-aparece" key={i}>
                <span className="f-paso__hora">{p.hora || ((i < 9 ? '0' : '') + (i + 1))}</span><span className="f-paso__punto" />
                <div><h3>{p.titulo}</h3>{p.texto && <p>{p.texto}</p>}</div>
              </li>
            ))}
          </ol>
        ) : <div style={{ marginTop: 40 }}><Falta oscuro t="El itinerario del día: Horario y qué hicieron en cada momento (salida, paradas, recorrido, almuerzo, regreso)." /></div>}
      </div></section>

      {/* 5. Qué incluyó */}
      <section className="f-incluye"><div className="contenedor seccion">
        <span className="antetitulo" style={{ color: 'var(--bordo)' }}>Qué incluyó</span>
        <h2 className="h2" style={{ marginTop: 12 }}>Vos solo <span style={{ color: '#fff' }}>disfrutaste</span></h2>
        {lleno(v.incluyo)
          ? <ul className="f-incluye__lista">{v.incluyo.map((i) => <li className="f-aparece" key={i}>{i}</li>)}</ul>
          : <div style={{ marginTop: 36 }}><Falta t="Lo que incluyó la salida (por ejemplo: Traslado, guía, entradas, comida). Pasame la lista real." /></div>}
        {v.incluyoNota && <p className="f-incluye__nota f-aparece">{v.incluyoNota}</p>}
      </div></section>

      {/* 5a. Desde el aire */}
      {v.aire && lleno(v.aire.clips) && (
        <section className="f-aire seccion">
          <div className="contenedor"><span className="antetitulo" style={{ color: 'var(--bordo)' }}>Desde el aire</span>
            <h2 className="h2" style={{ marginTop: 12 }}><Titulo t={v.aire.titulo || 'Desde *arriba*'} /></h2></div>
          <div className="f-relatos__fila f-aire__fila">
            {v.aire.clips.map((c) => (
              <div className="f-aire__clip" key={c.archivo}><video src={r(c.archivo)} poster={r(c.poster)} muted loop playsInline preload="none" data-auto aria-label={c.alt} /></div>
            ))}
          </div>
        </section>
      )}

      {/* 5b. En colaboración con... */}
      {co && (
        <section id="colaboracion" className={'f-colab-seccion' + (co.fondo === 'claro' ? ' f-colab-seccion--claro' : '')}><div className="contenedor seccion"><div className="f-colab">
          <div className="f-colab__texto">
            <span className="antetitulo" style={{ color: 'var(--naranja)' }}>En colaboración con</span>
            {co.logo ? <h2 className="f-colab__logo"><img src={r(co.logo)} alt={co.nombre} /></h2> : <h2 className="h2"><Titulo t={co.titulo || co.nombre} /></h2>}
            <div className="linea" />
            {(co.texto || []).map((p, i) => <p key={i}>{p}</p>)}
            {co.link && <a className="f-apartado__link" href={co.link.url} target="_blank" rel="noopener">{co.link.texto}</a>}
            {co.consejo && <div className="f-colab__consejo"><span>El consejo del guía</span><p>{co.consejo}</p></div>}
          </div>
          {co.video && <VideoVoz x={co.video} r={r} clase="f-voz--grande f-voz--oscuro" />}
        </div></div></section>
      )}

      {/* 5c. Apartado especial (por ejemplo, el catering) */}
      {ap && (
        <section className="f-apartado"><div className="contenedor seccion">
          <div className="f-apartado__grilla">
            <div className="f-apartado__texto">
              <span className="antetitulo" style={{ color: 'var(--naranja)' }}>{ap.antetitulo}</span>
              <h2 className="h2"><Titulo t={ap.titulo} /></h2>
              <div className="linea" />
              {(ap.texto || []).map((p, i) => <p key={i}>{p}</p>)}
              {lleno(ap.menu) && <ul className="f-apartado__menu">{ap.menu.map((m) => <li key={m}>{m}</li>)}</ul>}
              {ap.link && <a className="f-apartado__link" href={ap.link.url} target="_blank" rel="noopener">{ap.link.texto}</a>}
            </div>
            {ap.video && <VideoVoz x={ap.video} r={r} clase="f-voz--grande f-voz--oscuro" />}
          </div>
          {lleno(ap.fotos) && (
            <div className="f-apartado__fotos">
              {ap.fotos.map((f) => (
                <div className="f-apartado__foto" key={f.archivo}>
                  {f.tipo === 'video'
                    ? <video src={r(f.archivo)} poster={r(f.poster)} muted loop playsInline preload="none" data-auto aria-label={f.alt} />
                    : <img src={r(f.chica || f.archivo)} alt={f.alt} loading="lazy" />}
                </div>
              ))}
            </div>
          )}
          {ap.cta && (
            <div className="f-apartado__cta">
              <div><h3>{ap.cta.titulo}</h3><p>{ap.cta.texto}</p></div>
              <BotonWa clase="boton boton--tinta" msg={ap.whatsapp || v.whatsapp}>{ap.cta.boton || 'Quiero contratarlo'}</BotonWa>
            </div>
          )}
        </div></section>
      )}

      {/* 6. Galería */}
      <section id="galeria" className="seccion f-galeria-seccion">
        <div className="contenedor f-galeria-cabecera">
          <div>
            <span className="antetitulo" style={{ color: 'var(--bordo)' }}>Galería</span>
            <h2 className="h2" style={{ marginTop: 12 }}>Fotos y videos <span style={{ color: 'var(--azul)' }}>reales del viaje</span></h2>
          </div>
          {gal.length > 1 && (
            <div className="f-carru__flechas">
              <button type="button" className="f-carru__flecha" data-carru="-1" aria-label="Fotos anteriores"><Icono n="flechaIzq" /></button>
              <button type="button" className="f-carru__flecha" data-carru="1" aria-label="Más fotos"><Icono n="flechaDer" /></button>
            </div>
          )}
        </div>
        {gal.length ? (
          <div className="f-carru" tabIndex={0} aria-label="Galería de fotos y videos, deslizá hacia el costado">
            {gal.map((x, i) => {
              const prop = x.ancho ? { aspectRatio: x.ancho + '/' + x.alto } : undefined;
              return x.tipo === 'video' ? (
                <button type="button" className="f-carru__item f-carru__item--video" key={i} onClick={() => setVisor(i)} aria-label={'Ver video: ' + x.alt} style={prop}>
                  <video src={r(x.archivo)} poster={r(x.poster)} muted loop playsInline preload="none" data-auto aria-hidden="true" />
                  <span className="f-carru__play"><Icono n="play" /></span>
                </button>
              ) : (
                <button type="button" className="f-carru__item" key={i} onClick={() => setVisor(i)} aria-label={'Ampliar foto: ' + x.alt} style={prop}>
                  <img src={r(x.chica || x.archivo)} alt={x.alt} loading="lazy" decoding="async" />
                </button>
              );
            })}
          </div>
        ) : <div className="contenedor"><Falta t="Fotos y videos del viaje." /></div>}
      </section>

      {/* 6b. Relatos y publicaciones de Instagram */}
      {(lleno(v.relatos) || lleno(v.instagram)) && (
        <section className="f-relatos seccion">
          {lleno(v.relatos) && (
            <>
              <div className="contenedor"><span className="antetitulo" style={{ color: 'var(--naranja)' }}>Relatos de los que fueron</span>
                <h2 className="h2" style={{ marginTop: 12 }}><Titulo t={v.relatosTitulo || 'Contado por *ellos*'} /></h2></div>
              <div className="f-relatos__fila">{v.relatos.map((x) => <VideoVoz x={x} r={r} key={x.archivo} />)}</div>
            </>
          )}
          {lleno(v.instagram) && (
            <>
              <div className="contenedor f-insta__cabecera">
                {v.instagramTitulo
                  ? <div><span className="antetitulo" style={{ color: 'var(--naranja)' }}>En Instagram</span><h2 className="h2" style={{ marginTop: 12 }}><Titulo t={v.instagramTitulo} /></h2></div>
                  : <h3>Más en <em>Instagram</em></h3>}
                <a href="https://www.instagram.com/santinia.travel/" target="_blank" rel="noopener">@santinia.travel</a>
              </div>
              <div className="f-relatos__fila f-insta">
                {v.instagram.map((c) => {
                  const cod = String(c).replace(/^.*\/(p|reel)\//, '').replace(/[/?].*$/, '');
                  return <div className="f-insta__item" key={cod}><iframe src={'https://www.instagram.com/p/' + cod + '/embed/'} loading="lazy" title="Publicación de Instagram de Santinia" scrolling="no" /></div>;
                })}
              </div>
            </>
          )}
        </section>
      )}

      {/* 7. Mensajes de viajeros */}
      {lleno(v.mensajes) && (
        <section className="f-mensajes"><div className="contenedor seccion">
          <span className="antetitulo" style={{ color: 'var(--celeste)' }}>Mensajes de los viajeros</span>
          <h2 className="h2" style={{ margin: '12px 0 44px' }}>Lo que nos <span style={{ color: 'var(--celeste)' }}>escribieron</span></h2>
          <div className="g3">
            {v.mensajes.map((m, i) => (
              <figure className="f-mensaje f-aparece" key={i}><blockquote>“{m.texto}”</blockquote><figcaption>{m.nombre}{m.detalle ? ' · ' + m.detalle : ''}</figcaption></figure>
            ))}
          </div>
        </div></section>
      )}

      {/* 8. Cierre */}
      <section className="contenedor seccion"><div className="f-cierre">
        <img className="f-cierre__sticker" src="img/sticker-valija.png" alt="" aria-hidden="true" />
        <div><span className="antetitulo" style={{ color: 'var(--tinta)' }}>¿Te sumás a la próxima?</span>
          <h2 className="h2" style={{ marginTop: 12 }}><Titulo t={v.cierreTitulo || 'La próxima la vivís *vos*'} /></h2>
          <p>{v.cierreTexto || 'Escribinos por WhatsApp y agendemos tu próxima aventura grupal.'}</p></div>
        <BotonWa clase="boton boton--tinta" msg={waProxima}>Quiero ir</BotonWa>
      </div></section>

      {/* 9. Otros viajes reales */}
      {otros.length > 0 && (
        <section className="contenedor seccion" style={{ paddingTop: 0 }}>
          <span className="antetitulo" style={{ color: 'var(--bordo)' }}>Más viajes reales</span>
          <h2 className="h2" style={{ marginTop: 12 }}>Ellos también viajaron <span style={{ color: 'var(--azul)' }}>con nosotros</span></h2>
          <div className="f-otros">
            {otros.map((o) => (
              <a className="f-otro" href={fichaUrl(o.id)} key={o.id}>
                <img src={o.carpeta + (o.portada.chica || o.portada.archivo)} alt={o.portada.alt} loading="lazy" style={{ objectPosition: o.portada.foco || 'center' }} />
                <span className="f-otro__info"><span className="pildora pildora--celeste">{o.fechaTexto || o.tipo}</span><strong>{o.nombre}</strong></span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Visor de fotos y videos */}
      <div className={'f-visor' + (g ? ' abierto' : '')} role="dialog" aria-modal="true" aria-label="Galería"
        onClick={(e) => { if (e.target === e.currentTarget || e.target.classList.contains('f-visor__media')) setVisor(-1); }}>
        <div className="f-visor__media" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
          {g && (g.tipo === 'video'
            ? <video src={r(g.archivo)} poster={r(g.poster)} controls autoPlay playsInline loop />
            : <img src={r(g.archivo)} alt={g.alt} />)}
        </div>
        <button type="button" className="f-visor__cerrar" aria-label="Cerrar" onClick={() => setVisor(-1)}><Icono n="cerrar" /></button>
        <button type="button" className="f-visor__ant" aria-label="Anterior" onClick={() => setVisor((i) => (i - 1 + gal.length) % gal.length)}><Icono n="flechaIzq" /></button>
        <button type="button" className="f-visor__sig" aria-label="Siguiente" onClick={() => setVisor((i) => (i + 1) % gal.length)}><Icono n="flechaDer" /></button>
      </div>
    </main>
  );
}

function NoEncontrado() {
  return (
    <main><section className="contenedor seccion f-no-encontrado">
      <span className="antetitulo" style={{ color: 'var(--bordo)' }}>Viajes reales</span>
      <h1 className="h2">No encontramos <span style={{ color: 'var(--azul)' }}>ese viaje</span></h1>
      <a className="boton boton--azul" href="./#viajes">Ver todos los viajes</a>
    </section></main>
  );
}

/* =========================================================
   APP: el inicio, o la ficha de un viaje si la dirección
   tiene ?v=<id>  (por ejemplo santinia.tur.ar/?v=punta-tombo)
   ========================================================= */
export default function App() {
  const id = new URLSearchParams(window.location.search).get('v');
  const v = id ? VIAJES.find((x) => x.id === id) : null;
  return (
    <>
      <Encabezado enFicha={!!id} />
      {id ? (v ? <Ficha v={v} /> : <NoEncontrado />) : <Inicio />}
      <Pie />
    </>
  );
}

/* Arranque (index.html carga este archivo directamente) */
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
