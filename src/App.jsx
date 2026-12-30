/* =========================================================
   SANTINIA · Agencia de viajes y turismo
   App.jsx: toda la web (inicio + ficha de cada viaje).
   La ficha de un viaje se abre con ?v=<id>, por ejemplo:
   https://santinia.tur.ar/?v=punta-tombo
   ========================================================= */
import { StrictMode, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './App.css';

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
     texto y con el formato "por persona en base doble · desde".
   ========================================================= */
const VIAJES = [

  /* ------------------------------------------------------- */
  {
    id: 'punta-tombo',                       // va en la dirección: viaje.html?v=punta-tombo
    fechaOrden: '2026-10-16',   // para ordenar por fecha. REVISAR: aproximada (carpeta 16.10)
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
    fechaOrden: '2026-11-15',           // para ordenar los viajes por fecha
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
    fechaOrden: '2026-09-28',           // para ordenar los viajes por fecha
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
,
  /* ------------------------------------------------------- */
  {
    id: 'ruta-66',
    fechaOrden: '2026-10-01',   // para ordenar por fecha. REVISAR: día exacto de octubre
    nombre: 'Ruta 66',
    titulo: 'La *Ruta 66*, de punta a punta',
    tipo: 'Viaje organizado por Maite',
    fechaTexto: 'Octubre 2026',             // REVISAR: el material está en la carpeta de octubre
    color: '#D07E1F',
    resumen: 'Maite armó y recorrió la ruta más famosa del mundo: Casi 4.000 km de Chicago a Santa Mónica, atravesando 8 estados, con el pasaporte de Santinia sellado en cada parada.',
    carpeta: 'viajes/ruta-66/',
    portada: {
      archivo: 'portada-ancha.jpg',
      vertical: 'portada.jpg',
      chica: 'portada-chica.jpg',
      alt: 'El pasaporte de Santinia frente al Gran Cañón',
      foco: 'center 45%'
    },
    video: { archivo: 'video.mp4', poster: 'video.jpg', alt: 'Video del arranque de la Ruta 66 en Chicago' },

    datos: [
      { etiqueta: 'Recorrido', valor: 'Chicago → Santa Mónica' },
      { etiqueta: 'Distancia', valor: 'Casi 4.000 km' },
      { etiqueta: 'Estados', valor: '8' },
      { etiqueta: 'Organizó', valor: 'Maite, de Santinia' }
    ],
    comoFueTitulo: 'Así la *vivimos*',
    comoFue: [
      'La Ruta 66 es la Mother Road: La ruta que une Chicago con la costa oeste de Estados Unidos. Maite la organizó de punta a punta y la recorrió para mostrarnos todo el viaje.',
      'Pueblos con homenajes a la ruta, autos clásicos, estaciones de servicio de otra época, desiertos de rocas rojas y el Gran Cañón. En cada parada, un sello nuevo en el pasaporte de Santinia.'
    ],
    pasoAPaso: [
      { hora: 'Parada 1', titulo: 'Chicago, Illinois', texto: 'Acá empieza la ruta más famosa del mundo. The Bean, la Crown Fountain y el Chicago Cultural Center antes de arrancar.' },
      { hora: 'Parada 2', titulo: 'Joliet y Wilmington, Illinois', texto: 'Los Blues Brothers nos dieron la bienvenida. Autos clásicos, estaciones de otra época y el Pink Elephant de Livingston, con pasillos infinitos de souvenirs.' },
      { hora: 'Parada 3', titulo: 'St. Louis y Springfield, Missouri', texto: 'St. Louis desde las alturas en el Gateway Arch. Después, los Ozarks y Springfield, donde nació el nombre "Ruta 66" en 1926. Dejamos nuestro pin y entramos a un museo de autos clásicos.' },
      { hora: 'Parada 4', titulo: 'Sapulpa y El Reno, Oklahoma', texto: 'Charlamos con la gente de Sapulpa Motor Co., el corazón de la Ruta 66, que se acordaba de los argentinos que pasaron en el Mundial.' },
      { hora: 'Parada 5', titulo: 'Amarillo, Texas', texto: 'El desafío de The Big Texan (72 oz de carne en 1 hora), los 10 Cadillacs enterrados de Cadillac Ranch, el museo de la Ruta 66 y botas en Cavender\u2019s.' },
      { hora: 'Parada 6', titulo: 'Gallup, New Mexico', texto: 'Kilómetros de desierto y rocas rojas, y el Hotel El Rancho, donde dormían las estrellas de las películas del Oeste.' },
      { hora: 'Parada 7', titulo: 'Gran Cañón, Arizona', texto: '446 km de largo y casi 2 km de profundidad. Tierra de pueblos originarios, y ninguna foto le hace justicia. Misión cumplida: El pasaporte Santinia llegó al Gran Cañón.' },
      { hora: 'Parada 8', titulo: 'Cool Springs y Oatman, Arizona', texto: 'La Radiator Springs real, que dicen que inspiró la película Cars. En Oatman, burros sueltos por el pueblo, paredes forradas de dólares (dejamos nuestro billete argentino) y un fantasma.' },
      { hora: 'Parada 9', titulo: 'Desvío a Las Vegas, Nevada', texto: 'Oatman queda camino a Las Vegas: Desde ahí hicimos el desvío para conocerla, y nos alojamos en el hotel Paris, sobre el Strip.' },
      { hora: 'Parada 10', titulo: 'California: De Calico a Santa Mónica', texto: 'El último tramo de la ruta: De Calico a Santa Mónica, pasando por Los Ángeles. Ahí termina la Ruta 66, frente al Pacífico.' }
    ],
    incluyo: false,                           // viaje familiar de Maite: sin bloque "Qué incluyó"
    mensajes: [],

    extras: [
      {
        antetitulo: 'Fuera de ruta · Nevada',
        titulo: 'Las *Vegas*',
        texto: 'Desde Oatman hicimos el desvío a Las Vegas. Nos alojamos en el hotel Paris, con su Torre Eiffel y su Arco del Triunfo sobre el Strip.',
        items: [
          { tipo: 'video', archivo: 'lv-paris-arco.mp4', poster: 'lv-paris-arco.jpg', alt: 'El Arco del Triunfo del hotel Paris iluminado de noche', etiqueta: 'Hotel Paris' },
          { tipo: 'video', archivo: 'lv-paris-habitacion.mp4', poster: 'lv-paris-habitacion.jpg', alt: 'La habitación del hotel Paris', etiqueta: 'Nuestra habitación' },
          { tipo: 'video', archivo: 'lv-strip-noche.mp4', poster: 'lv-strip-noche.jpg', alt: 'Las luces del Strip de noche', etiqueta: 'El Strip de noche' },
          { tipo: 'video', archivo: 'lv-strip-luces.mp4', poster: 'lv-strip-luces.jpg', alt: 'Manejando por el Strip', etiqueta: 'Luces del Strip' },
          { tipo: 'foto', archivo: 'lv-caesars-cartel.jpg', alt: 'El cartel de Caesars Palace', etiqueta: 'Caesars Palace' },
          { tipo: 'video', archivo: 'lv-caesars.mp4', poster: 'lv-caesars.jpg', alt: 'La entrada de Caesars Palace', etiqueta: 'Caesars Palace' },
          { tipo: 'foto', archivo: 'lv-caesars-lobby.jpg', alt: 'Estatua en el lobby de Caesars Palace', etiqueta: 'El lobby' },
          { tipo: 'video', archivo: 'lv-forum-shops.mp4', poster: 'lv-forum-shops.jpg', alt: 'Paseando por las galerías de Caesars Palace', etiqueta: 'Forum Shops' },
          { tipo: 'video', archivo: 'lv-casino-cielo.mp4', poster: 'lv-casino-cielo.jpg', alt: 'Tragamonedas bajo un cielo pintado', etiqueta: 'Casinos' },
          { tipo: 'foto', archivo: 'lv-casino.jpg', alt: 'Mesas de juego en un casino', etiqueta: 'Mesas de juego' },
          { tipo: 'video', archivo: 'lv-paseo.mp4', poster: 'lv-paseo.jpg', alt: 'Paseo peatonal con palmeras en el Strip', etiqueta: 'Paseo por el Strip' },
          { tipo: 'video', archivo: 'lv-pawn-shop.mp4', poster: 'lv-pawn-shop.jpg', alt: 'El local de Pawn Stars', etiqueta: 'El local de Pawn Stars' },
          { tipo: 'video', archivo: 'lv-acuario.mp4', poster: 'lv-acuario.jpg', alt: 'Un acuario gigante dentro de un shopping', etiqueta: 'Acuario' }
        ]
      },
      {
        antetitulo: 'Último tramo · California',
        titulo: 'Los *Ángeles*',
        texto: 'De Calico a Santa Mónica, pasando por Los Ángeles: El cartel de Hollywood, el Paseo de la Fama, The Grove y las carpas del Wigwam Motel, un clásico de la Ruta 66.',
        items: [
          { tipo: 'foto', archivo: 'la-hollywood.jpg', alt: 'El cartel de Hollywood en las colinas', etiqueta: 'El cartel de Hollywood' },
          { tipo: 'video', archivo: 'la-cartel-ruta.mp4', poster: 'la-cartel-ruta.jpg', alt: 'El cartel de Hollywood desde el camino', etiqueta: 'Rumbo al cartel' },
          { tipo: 'video', archivo: 'la-colinas.mp4', poster: 'la-colinas.jpg', alt: 'Las colinas de Hollywood', etiqueta: 'Las colinas' },
          { tipo: 'video', archivo: 'la-paseo-fama.mp4', poster: 'la-paseo-fama.jpg', alt: 'Las estrellas del Paseo de la Fama', etiqueta: 'Paseo de la Fama' },
          { tipo: 'video', archivo: 'la-downtown.mp4', poster: 'la-downtown.jpg', alt: 'Los edificios del centro de Los Ángeles', etiqueta: 'Downtown' },
          { tipo: 'video', archivo: 'la-grove-tranvia.mp4', poster: 'la-grove-tranvia.jpg', alt: 'El tranvía verde de The Grove', etiqueta: 'The Grove' },
          { tipo: 'video', archivo: 'la-farmers.mp4', poster: 'la-farmers.jpg', alt: 'La torre del reloj del Farmers Market', etiqueta: 'Farmers Market' },
          { tipo: 'video', archivo: 'la-compras.mp4', poster: 'la-compras.jpg', alt: 'Calle de tiendas en Los Ángeles', etiqueta: 'De compras' },
          { tipo: 'video', archivo: 'la-wigwam.mp4', poster: 'la-wigwam.jpg', alt: 'Las carpas del Wigwam Motel, sobre la Ruta 66', etiqueta: 'Wigwam Motel' }
        ]
      }
    ],

    relatosAntetitulo: 'La ruta, parada por parada',
    relatosTitulo: 'Contado por *Maite*',
    relatos: [
      { archivo: 'parada-illinois-1.mp4', poster: 'parada-illinois-1.jpg', nombre: 'Illinois', rol: 'Joliet y Wilmington', cita: 'Los Blues Brothers nos dan la bienvenida a Joliet' },
      { archivo: 'parada-illinois-2.mp4', poster: 'parada-illinois-2.jpg', nombre: 'Illinois', rol: 'Livingston, rumbo a St. Louis', cita: 'Surtidores y autos que parecen salidos de una película' },
      { archivo: 'parada-missouri-1.mp4', poster: 'parada-missouri-1.jpg', nombre: 'Missouri', rol: 'St. Louis y los Ozarks', cita: 'Cada pueblo tiene su homenaje a la Mother Road' },
      { archivo: 'parada-missouri-2.mp4', poster: 'parada-missouri-2.jpg', nombre: 'Missouri', rol: 'Rumbo a Springfield', cita: 'Dinosaurios en la Ruta 66? Sí, todo es posible acá' },
      { archivo: 'parada-missouri-3.mp4', poster: 'parada-missouri-3.jpg', nombre: 'Missouri', rol: 'Springfield', cita: 'Acá nació el nombre Ruta 66, en 1926' },
      { archivo: 'parada-oklahoma-1.mp4', poster: 'parada-oklahoma-1.jpg', nombre: 'Oklahoma', rol: 'Sapulpa', cita: 'El corazón de la Ruta 66' },
      { archivo: 'parada-oklahoma-2.mp4', poster: 'parada-oklahoma-2.jpg', nombre: 'Oklahoma', rol: 'Sapulpa y El Reno', cita: 'Maite sigue la Ruta 66' },
      { archivo: 'parada-texas-1.mp4', poster: 'parada-texas-1.jpg', nombre: 'Texas', rol: 'Amarillo', cita: '72 oz de carne en 1 hora. Te animás?' },
      { archivo: 'parada-texas-2.mp4', poster: 'parada-texas-2.jpg', nombre: 'Texas', rol: 'Cadillac Ranch y el museo', cita: '10 Cadillacs enterrados que todos pintan' },
      { archivo: 'parada-new-mexico.mp4', poster: 'parada-new-mexico.jpg', nombre: 'New Mexico', rol: 'Gallup', cita: 'Acá dormían las estrellas de las películas del Oeste' },
      { archivo: 'parada-gran-canon.mp4', poster: 'parada-gran-canon.jpg', nombre: 'Arizona', rol: 'Gran Cañón', cita: 'Ninguna foto le hace justicia' },
      { archivo: 'parada-oatman.mp4', poster: 'parada-oatman.jpg', nombre: 'Arizona', rol: 'Cool Springs y Oatman', cita: 'Burros sueltos, paredes de dólares y un fantasma' }
    ],

    galeria: [
      { tipo: 'foto', archivo: 'foto-escudo-illinois.jpg', chica: 'foto-escudo-illinois-chica.jpg', ancho: 600, alto: 800, alt: 'El escudo de la Ruta 66 pintado en el piso, en Illinois' },
      { tipo: 'foto', archivo: 'foto-surtidor.jpg', ancha: 'foto-surtidor-ancha.jpg', chica: 'foto-surtidor-chica.jpg', ancho: 600, alto: 800, alt: 'Un surtidor antiguo de la Ruta 66' },
      { tipo: 'foto', archivo: 'foto-ladrillos.jpg', chica: 'foto-ladrillos-chica.jpg', ancho: 600, alto: 800, alt: 'Los ladrillos originales de la Ruta 66' },
      { tipo: 'foto', archivo: 'foto-guitarra.jpg', chica: 'foto-guitarra-chica.jpg', ancho: 600, alto: 800, alt: 'Calle de Springfield con carteles de la Ruta 66' },
      { tipo: 'foto', archivo: 'foto-museo.jpg', chica: 'foto-museo-chica.jpg', ancho: 600, alto: 800, alt: 'Recorriendo un museo de la ruta' },
      { tipo: 'foto', archivo: 'foto-st-louis.jpg', ancha: 'foto-st-louis-ancha.jpg', chica: 'foto-st-louis-chica.jpg', ancho: 600, alto: 800, alt: 'St. Louis desde lo alto del Gateway Arch' },
      { tipo: 'foto', archivo: 'foto-cuba.jpg', ancha: 'foto-cuba-ancha.jpg', chica: 'foto-cuba-chica.jpg', ancho: 600, alto: 800, alt: 'El cartel de Cuba, Missouri, sobre la Ruta 66' },
      { tipo: 'foto', archivo: 'foto-mural.jpg', ancha: 'foto-mural-ancha.jpg', chica: 'foto-mural-chica.jpg', ancho: 600, alto: 800, alt: 'Mural con el mapa de la Ruta 66' },
      { tipo: 'foto', archivo: 'foto-mapa.jpg', chica: 'foto-mapa-chica.jpg', ancho: 600, alto: 800, alt: 'El mapa de la ruta en la vereda' },
      { tipo: 'foto', archivo: 'foto-autos.jpg', chica: 'foto-autos-chica.jpg', ancho: 600, alto: 800, alt: 'Autos clásicos en el museo de Springfield' },
      { tipo: 'foto', archivo: 'foto-autos-2.jpg', ancha: 'foto-autos-2-ancha.jpg', chica: 'foto-autos-2-chica.jpg', ancho: 600, alto: 800, alt: 'Pasillos de autos clásicos' },
      { tipo: 'foto', archivo: 'foto-joplin.jpg', chica: 'foto-joplin-chica.jpg', ancho: 600, alto: 800, alt: 'Murales de Joplin, Missouri' },
      { tipo: 'foto', archivo: 'foto-escudo-66.jpg', chica: 'foto-escudo-66-chica.jpg', ancho: 600, alto: 800, alt: 'El escudo de la Route 66 en el asfalto' },
      { tipo: 'foto', archivo: 'foto-big-texan.jpg', ancha: 'foto-big-texan-ancha.jpg', chica: 'foto-big-texan-chica.jpg', ancho: 600, alto: 800, alt: 'Adentro de The Big Texan, en Amarillo' },
      { tipo: 'foto', archivo: 'foto-cadillac.jpg', chica: 'foto-cadillac-chica.jpg', ancho: 600, alto: 800, alt: 'Un Cadillac pintado en Cadillac Ranch' },
      { tipo: 'foto', archivo: 'foto-cadillac-firma.jpg', ancha: 'foto-cadillac-firma-ancha.jpg', chica: 'foto-cadillac-firma-chica.jpg', ancho: 600, alto: 800, alt: 'La S de Santinia pintada en el camino de Cadillac Ranch' },
      { tipo: 'foto', archivo: 'foto-pasaporte.jpg', chica: 'foto-pasaporte-chica.jpg', ancho: 600, alto: 800, alt: 'El pasaporte de Santinia en el Gran Cañón' },
      { tipo: 'foto', archivo: 'foto-cool-springs.jpg', chica: 'foto-cool-springs-chica.jpg', ancho: 600, alto: 800, alt: 'La estación de Cool Springs, Arizona' },
      { tipo: 'foto', archivo: 'foto-sobrevivi.jpg', chica: 'foto-sobrevivi-chica.jpg', ancho: 600, alto: 800, alt: 'Cartel "I survived" en la ruta a Oatman' },
      { tipo: 'foto', archivo: 'foto-oatman-bar.jpg', chica: 'foto-oatman-bar-chica.jpg', ancho: 600, alto: 800, alt: 'El bar de Oatman con las paredes forradas de billetes' },
      { tipo: 'foto', archivo: 'foto-dolares.jpg', chica: 'foto-dolares-chica.jpg', ancho: 600, alto: 800, alt: 'El billete de Santinia entre los dólares de Oatman' }
    ],

    whatsapp: 'Hola, vi el viaje de la Ruta 66 en la web y quiero info para hacerlo',
    cierreTitulo: 'La próxima ruta la manejás *vos*',
    cierreTexto: 'Escribinos por WhatsApp y armamos tu Ruta 66, o el road trip que tengas en mente.'
  },
  /* ------------------------------------------------------- */
  {
    id: 'iguazu',
    fechaOrden: '2026-07-12',           // para ordenar los viajes por fecha
    nombre: 'Cataratas del Iguazú y Buenos Aires',
    titulo: 'Cataratas del *Iguazú*',
    tipo: 'Viaje familiar',
    fechaTexto: 'Julio 2026',
    color: '#99B8D3',
    resumen: 'Una familia confió en Santinia para sus vacaciones soñadas: Las cataratas de los dos lados, el Parque de las Aves, la Garganta del Diablo y un cierre en Caminito, sin preocuparse por nada.',
    carpeta: 'viajes/iguazu/',
    portada: {
      archivo: 'portada-ancha.jpg',
      vertical: 'portada.jpg',
      chica: 'portada-chica.jpg',
      alt: 'Las Cataratas del Iguazú y las pasarelas sobre el agua',
      foco: 'center 55%'
    },
    video: { archivo: 'video.mp4', poster: 'video.jpg', alt: 'La familia cuenta su viaje a las Cataratas del Iguazú' },
    comoFueVideo: 'Dale play: La familia cuenta en primera persona cómo fue el viaje.',

    datos: [
      { etiqueta: 'Destinos', valor: 'Iguazú y Buenos Aires' },
      { etiqueta: 'Lados', valor: 'Brasil y Argentina' },
      { etiqueta: 'Viajaron', valor: 'En familia' }
    ],
    comoFue: [
      'Esta familia recorrió las Cataratas del Iguazú sin preocuparse por nada: Confiaron en Santinia para armar sus vacaciones soñadas, de punta a punta.',
      'Vieron las cataratas desde Brasil y desde Argentina, conocieron el Parque de las Aves y terminaron el viaje paseando por Caminito.'
    ],
    pasoAPaso: [
      { titulo: 'Foz do Iguaçu, lado brasileño', texto: 'La primera vista de las cataratas: Desde el lado de Brasil se ven casi todos los saltos juntos, y la vista es impresionante.' },
      { titulo: 'Parque de las Aves', texto: 'Tucanes, guacamayos y aves de especies muy diferentes, bien de cerca.' },
      { titulo: 'Las pasarelas, lado argentino', texto: 'Caminaron por las pasarelas sobre el río hasta llegar a la Garganta del Diablo.' },
      { titulo: 'Garganta del Diablo', texto: 'Lo que más los impresionó: La fuerza y el ruido del agua.' },
      { titulo: 'Buenos Aires', texto: 'Para cerrar el viaje, Caminito: Las casas de colores de La Boca y un montón de fotos.' }
    ],
    incluyo: ['Aéreos', 'Hotel', 'Traslados', 'Excursiones'],
    mensajes: [
      { texto: 'Si alguna vez tienen la oportunidad de hacer este viaje, se los recomiendo mucho, porque realmente vale la pena.', nombre: 'La familia viajera', detalle: 'Iguazú y Buenos Aires' }
    ],

    galeria: [
      { tipo: 'video', archivo: 'clip-valijas.mp4', poster: 'clip-valijas.jpg', alt: 'La familia lista para viajar, con sus valijas de Santinia' },
      { tipo: 'foto',  archivo: 'foto-arcoiris.jpg', ancha: 'foto-arcoiris-ancha.jpg', chica: 'foto-arcoiris-chica.jpg', ancho: 600, alto: 800, alt: 'Arcoíris sobre las Cataratas del Iguazú' },
      { tipo: 'video', archivo: 'clip-mirador.mp4', poster: 'clip-mirador.jpg', alt: 'Las cataratas entre la bruma' },
      { tipo: 'foto',  archivo: 'foto-saltos.jpg', ancha: 'foto-saltos-ancha.jpg', chica: 'foto-saltos-chica.jpg', ancho: 600, alto: 800, alt: 'Los saltos desde el lado brasileño' },
      { tipo: 'video', archivo: 'clip-cascada.mp4', poster: 'clip-cascada.jpg', alt: 'El agua cayendo con toda su fuerza' },
      { tipo: 'foto',  archivo: 'foto-garganta.jpg', chica: 'foto-garganta-chica.jpg', ancho: 600, alto: 800, alt: 'Muy cerca de la caída del agua' },
      { tipo: 'video', archivo: 'clip-arcoiris.mp4', poster: 'clip-arcoiris.jpg', alt: 'Arcoíris sobre las pasarelas' },
      { tipo: 'foto',  archivo: 'foto-nubes.jpg', ancha: 'foto-nubes-ancha.jpg', chica: 'foto-nubes-chica.jpg', ancho: 600, alto: 800, alt: 'Las cataratas bajo las nubes de agua' },
      { tipo: 'video', archivo: 'clip-tucan.mp4', poster: 'clip-tucan.jpg', alt: 'Un loro en el Parque de las Aves' },
      { tipo: 'video', archivo: 'clip-guacamayos.mp4', poster: 'clip-guacamayos.jpg', alt: 'Aves de colores en el Parque de las Aves' },
      { tipo: 'video', archivo: 'clip-acuario.mp4', poster: 'clip-acuario.jpg', alt: 'Un buzo en el acuario de Foz do Iguaçu' },
      { tipo: 'video', archivo: 'clip-puente.mp4', poster: 'clip-puente.jpg', alt: 'Mantarrayas en el acuario' },
      { tipo: 'foto',  archivo: 'foto-caminito.jpg', ancha: 'foto-caminito-ancha.jpg', chica: 'foto-caminito-chica.jpg', ancho: 600, alto: 800, alt: 'Las casas de colores de Caminito, en La Boca' },
      { tipo: 'foto',  archivo: 'foto-caminito-2.jpg', chica: 'foto-caminito-2-chica.jpg', ancho: 600, alto: 800, alt: 'Recuerdos de fútbol en Caminito' },
      { tipo: 'foto',  archivo: 'foto-messi.jpg', chica: 'foto-messi-chica.jpg', ancho: 600, alto: 800, alt: 'El mural de Messi con la Copa del Mundo' },
      { tipo: 'video', archivo: 'clip-caminito.mp4', poster: 'clip-caminito.jpg', alt: 'Paseando por Caminito' },
      { tipo: 'foto',  archivo: 'foto-caminito-3.jpg', ancha: 'foto-caminito-3-ancha.jpg', chica: 'foto-caminito-3-chica.jpg', ancho: 600, alto: 800, alt: 'Una esquina de Caminito' }
    ],

    whatsapp: 'Hola, vi el viaje a las Cataratas del Iguazú en la web y quiero armar uno parecido',
    cierreTitulo: 'Tus vacaciones soñadas, *sin preocuparte*',
    cierreTexto: 'Contanos quiénes viajan y cuándo, y armamos el viaje completo por WhatsApp.'
  },

  /* ------------------------------------------------------- */
  {
    id: 'famtour-brasil',
    fechaOrden: '2026-09-14',           // para ordenar los viajes por fecha
    nombre: 'Famtour Brasil: Río y Mato Grosso',
    titulo: 'Famtour por *Brasil*',
    tipo: 'Famtour con agencias de Argentina',
    fechaTexto: 'Septiembre 2026',          // REVISAR: fecha exacta del Famtour
    color: '#D07E1F',
    resumen: 'Romi viajó a Brasil junto a agencias de viajes de Argentina para conocer de primera mano hoteles, excursiones y servicios: Río de Janeiro y el corazón verde de Mato Grosso.',
    carpeta: 'viajes/famtour-brasil/',
    portada: {
      archivo: 'portada-ancha.jpg',
      vertical: 'portada.jpg',
      chica: 'portada-chica.jpg',
      alt: 'El grupo del Famtour con agentes de viajes de Argentina, a orillas del lago',
      foco: 'center 50%'
    },
    video: { archivo: 'video.mp4', poster: 'video.jpg', alt: 'Romi cuenta cómo fue el Famtour por Brasil' },
    comoFueTitulo: 'Así lo *vivió* Romi',
    comoFueVideo: 'Dale play: Romi cuenta cómo fue el Famtour, de Río a Mato Grosso.',

    datos: [
      { etiqueta: 'Destinos', valor: 'Río de Janeiro y Mato Grosso' },
      { etiqueta: 'Viajó', valor: 'Romi, de Santinia' },
      { etiqueta: 'Con', valor: 'Agencias de Argentina' },
      { etiqueta: 'Tipo', valor: 'Famtour' }
    ],
    comoFue: [
      'Un Famtour es un viaje de familiarización: Las agencias conocemos los destinos, hoteles y excursiones antes de recomendarlos. Romi viajó junto a agencias de viajes de Argentina, en el primer Famtour argentino a este destino.',
      'Recorrer cada lugar en persona nos permite contarte, de primera mano, todo lo que el destino tiene para ofrecerte. Brasil es mucho más que playa.'
    ],
    pasoAPaso: [
      { titulo: 'Río de Janeiro', texto: 'Arrancamos con Site Inspection: Recorrimos hoteles, conocimos sus espacios y servicios. Una ciudad de contrastes que nunca deja de sorprender.' },
      { titulo: 'Mato Grosso, el corazón verde de Brasil', texto: 'Cambiamos totalmente de escenario para pasar dos noches increíbles.' },
      { titulo: 'Acuario Natural', texto: 'Un río de aguas transparentes: El agua corre sobre suelos de piedra caliza y se ve absolutamente todo. Una experiencia de esas que te conectan con la naturaleza.' },
      { titulo: 'Hotel all inclusive', texto: 'Site Inspection donde nos alojamos: Habitaciones, áreas comunes y gastronomía. Un lugar ideal para familias y grupos que buscan descanso, con todo resuelto.' },
      { titulo: 'Noche de fiesta', texto: 'Porque un Famtour también se trata de compartir.' },
      { titulo: 'Lago do Manso', texto: 'Navegamos en lancha y nos metimos al agua, donde la arena tiene un color rojizo muy particular de la región.' }
    ],
    incluyo: false,
    mensajes: [],

    galeria: [
      { tipo: 'foto',  archivo: 'foto-grupo.jpg', ancha: 'foto-grupo-ancha.jpg', chica: 'foto-grupo-chica.jpg', ancho: 600, alto: 800, alt: 'El grupo del Famtour con agentes de viajes de Argentina' },
      { tipo: 'foto',  archivo: 'foto-rio.jpg', ancha: 'foto-rio-ancha.jpg', chica: 'foto-rio-chica.jpg', ancho: 600, alto: 800, alt: 'Agentes de viajes en el río de aguas transparentes' },
      { tipo: 'foto',  archivo: 'foto-acuario.jpg', ancha: 'foto-acuario-ancha.jpg', chica: 'foto-acuario-chica.jpg', ancho: 600, alto: 800, alt: 'El Acuario Natural: Peces en agua cristalina' },
      { tipo: 'foto',  archivo: 'foto-flotando.jpg', chica: 'foto-flotando-chica.jpg', ancho: 600, alto: 800, alt: 'Flotando en el Acuario Natural' },
      { tipo: 'foto',  archivo: 'foto-agua.jpg', chica: 'foto-agua-chica.jpg', ancho: 600, alto: 800, alt: 'El río sobre suelo de piedra caliza' },
      { tipo: 'foto',  archivo: 'foto-sendero.jpg', ancha: 'foto-sendero-ancha.jpg', chica: 'foto-sendero-chica.jpg', ancho: 600, alto: 800, alt: 'Sendero entre la selva de Mato Grosso' },
      { tipo: 'foto',  archivo: 'foto-carpinchos.jpg', ancha: 'foto-carpinchos-ancha.jpg', chica: 'foto-carpinchos-chica.jpg', ancho: 600, alto: 800, alt: 'Carpinchos a la orilla del agua' },
      { tipo: 'foto',  archivo: 'foto-mutum.jpg', chica: 'foto-mutum-chica.jpg', ancho: 600, alto: 800, alt: 'Un mutum, ave típica de la región' },
      { tipo: 'foto',  archivo: 'foto-iguana.jpg', chica: 'foto-iguana-chica.jpg', ancho: 600, alto: 800, alt: 'Una iguana tomando sol' },
      { tipo: 'video', archivo: 'clip-lancha.mp4', poster: 'clip-lancha.jpg', alt: 'Navegando hasta el Lago do Manso' },
      { tipo: 'foto',  archivo: 'foto-pies.jpg', chica: 'foto-pies-chica.jpg', ancho: 600, alto: 800, alt: 'Los pies en el agua del Acuario Natural' },
      { tipo: 'foto',  archivo: 'foto-selva.jpg', chica: 'foto-selva-chica.jpg', ancho: 600, alto: 800, alt: 'La selva alrededor del río' },
      { tipo: 'foto',  archivo: 'foto-orquideas.jpg', chica: 'foto-orquideas-chica.jpg', ancho: 600, alto: 800, alt: 'Orquídeas en el hotel' },
      { tipo: 'foto',  archivo: 'foto-noche.jpg', chica: 'foto-noche-chica.jpg', ancho: 600, alto: 800, alt: 'La noche en el hotel all inclusive' },
      { tipo: 'foto',  archivo: 'foto-grupo-2.jpg', ancha: 'foto-grupo-2-ancha.jpg', chica: 'foto-grupo-2-chica.jpg', ancho: 600, alto: 800, alt: 'Foto grupal a orillas del lago' }
    ],

    whatsapp: 'Hola, vi el Famtour de Brasil en la web y quiero info sobre Río y Mato Grosso',
    cierreTitulo: '¿Te animás a descubrirlo *con nosotros*?',
    cierreTexto: 'Escribinos por WhatsApp y te contamos todo lo que vimos para armar tu viaje a Brasil.'
  },
  /* ------------------------------------------------------- */
  {
    id: 'punta-cana',
    fechaOrden: '2026-04-26',           // para ordenar los viajes por fecha
    nombre: 'Punta Cana y Bayahibe',
    titulo: 'Punta Cana y *Bayahibe*',
    tipo: 'Salida grupal con Maite',
    fechaTexto: '26 de abril al 4 de mayo de 2026',
    color: '#99B8D3',
    resumen: 'Dos destinos y ocho noches en el Caribe: Cuatro noches en un all inclusive de Punta Cana y cuatro en las aguas mansas de Bayahibe, con un grupo que armó Maite y que volvió con amigos para toda la vida.',
    carpeta: 'viajes/punta-cana/',
    portada: {
      archivo: 'portada-ancha.jpg',
      vertical: 'portada.jpg',
      chica: 'portada-chica.jpg',
      alt: 'El grupo de Santinia festejando en la playa de República Dominicana',
      foco: 'center 60%'
    },
    video: { archivo: 'video.mp4', poster: 'video.jpg', alt: 'El grupo viajando a República Dominicana con Fast Pass y salas VIP' },

    datos: [
      { etiqueta: 'Destinos', valor: 'Punta Cana y Bayahibe' },
      { etiqueta: 'Noches', valor: '8 (4 + 4)' },
      { etiqueta: 'Salida', valor: '26/04 · Regreso 04/05' },
      { etiqueta: 'Acompañó', valor: 'Maite, de Santinia' }
    ],
    comoFue: [
      'Punta Cana o Bayahibe? Por qué elegir si podés tener los dos. Este grupo salió con Maite rumbo a República Dominicana y viajó con beneficios: Fast Pass en el aeropuerto y salas VIP para arrancar relajados.',
      'La idea era descansar y vincularse, y pasó eso y mucho más: Se formó un grupo hermoso que ya está planificando nuevos viajes juntos.'
    ],
    pasoAPaso: [
      { hora: 'Día 1', titulo: 'Salida con beneficios', texto: 'Fast Pass y salas VIP en el aeropuerto: Viajar con beneficios se siente así de bien.' },
      { hora: '4 noches', titulo: 'Punta Cana', texto: 'Cuatro noches de diversión y lujo en un resort diseñado para relajarse y disfrutar del mejor all inclusive: Pileta con toboganes, playa y noches de fiesta.' },
      { hora: 'Excursión', titulo: 'Buggies entre cañaverales', texto: 'Aventura en buggies por caminos de tierra y plantaciones de caña.' },
      { hora: '4 noches', titulo: 'Bayahibe', texto: 'El paraíso de las aguas mansas: Esa postal de paz que necesitás para desconectar del mundo, con agua turquesa y transparente.' },
      { hora: '4 de mayo', titulo: 'La vuelta', texto: 'Este grupo volvió de Punta Cana con la felicidad intacta y ganas de la próxima aventura.' }
    ],
    incluyo: ['Aéreos', 'Hoteles all inclusive', 'Traslados', 'Excursión en buggies', 'Fast Pass y salas VIP', 'Acompañamiento de Maite'],
    mensajes: [
      { texto: 'Todavía me dura la felicidad que sentí todos estos días', nombre: 'Del grupo', detalle: 'Punta Cana y Bayahibe' },
      { texto: 'La idea era descansar y vincularnos. Se formó un grupo hermoso, disfrutamos un montón y ya seguimos planificando nuevos viajes juntos', nombre: 'Del grupo', detalle: 'Punta Cana y Bayahibe' },
      { texto: 'Hermosa experiencia, la pasamos genial. Gracias, Maite! La pasamos re lindo con este grupo que armaste', nombre: 'Del grupo', detalle: 'Punta Cana y Bayahibe' }
    ],

    relatosAntetitulo: 'Contado en stories',
    relatosTitulo: 'Así lo *mostramos*',
    relatos: [
      { archivo: 'relato-itinerario.mp4', poster: 'relato-itinerario.jpg', nombre: 'El itinerario', rol: 'Resort, buggies y playa', cita: 'Querés info sobre RD? No dudes en consultar por este itinerario' },
      { archivo: 'relato-vuelta.mp4', poster: 'relato-vuelta.jpg', nombre: 'La vuelta', rol: 'Del aeropuerto a la playa', cita: 'Este grupo ya volvió de Punta Cana y estamos ansiosos por mostrarte todo' }
    ],

    galeria: [
      { tipo: 'foto',  archivo: 'foto-grupo-playa.jpg', ancha: 'foto-grupo-playa-ancha.jpg', chica: 'foto-grupo-playa-chica.jpg', ancho: 600, alto: 800, alt: 'El grupo festejando en la playa de Punta Cana' },
      { tipo: 'video', archivo: 'clip-resort.mp4', poster: 'clip-resort.jpg', alt: 'Llegada al resort all inclusive de Punta Cana' },
      { tipo: 'foto',  archivo: 'foto-avion.jpg', ancha: 'foto-avion-ancha.jpg', chica: 'foto-avion-chica.jpg', ancho: 600, alto: 800, alt: 'El grupo en el avión rumbo a República Dominicana' },
      { tipo: 'video', archivo: 'clip-toboganes.mp4', poster: 'clip-toboganes.jpg', alt: 'Los toboganes del resort' },
      { tipo: 'foto',  archivo: 'foto-toboganes.jpg', chica: 'foto-toboganes-chica.jpg', ancho: 600, alto: 800, alt: 'La pileta con toboganes del resort' },
      { tipo: 'foto',  archivo: 'foto-agua.jpg', ancha: 'foto-agua-ancha.jpg', chica: 'foto-agua-chica.jpg', ancho: 600, alto: 800, alt: 'Agua turquesa y transparente en Bayahibe' },
      { tipo: 'video', archivo: 'clip-buggy.mp4', poster: 'clip-buggy.jpg', alt: 'Excursión en buggies entre cañaverales' },
      { tipo: 'foto',  archivo: 'foto-buggies.jpg', ancha: 'foto-buggies-ancha.jpg', chica: 'foto-buggies-chica.jpg', ancho: 600, alto: 800, alt: 'El grupo en la excursión de buggies' },
      { tipo: 'video', archivo: 'clip-buggy-camino.mp4', poster: 'clip-buggy-camino.jpg', alt: 'Buggies por los caminos de tierra' },
      { tipo: 'foto',  archivo: 'foto-costa.jpg', ancha: 'foto-costa-ancha.jpg', chica: 'foto-costa-chica.jpg', ancho: 600, alto: 800, alt: 'La costa de arena blanca desde el aire' },
      { tipo: 'foto',  archivo: 'foto-reposeras.jpg', chica: 'foto-reposeras-chica.jpg', ancho: 600, alto: 800, alt: 'Reposeras frente al mar' },
      { tipo: 'foto',  archivo: 'foto-atardecer.jpg', ancha: 'foto-atardecer-ancha.jpg', chica: 'foto-atardecer-chica.jpg', ancho: 600, alto: 800, alt: 'Atardecer en la playa' },
      { tipo: 'video', archivo: 'clip-pileta-noche.mp4', poster: 'clip-pileta-noche.jpg', alt: 'La pileta iluminada de noche' },
      { tipo: 'foto',  archivo: 'foto-noche.jpg', ancha: 'foto-noche-ancha.jpg', chica: 'foto-noche-chica.jpg', ancho: 600, alto: 800, alt: 'El grupo en la playa de noche' },
      { tipo: 'video', archivo: 'clip-fiesta.mp4', poster: 'clip-fiesta.jpg', alt: 'Noche de fiesta en el resort' }
    ],

    whatsapp: 'Hola, vi el viaje a Punta Cana y Bayahibe en la web y quiero info para la próxima salida',
    cierreTitulo: 'Listos para la próxima *aventura*',
    cierreTexto: 'Se vienen grandes cosas y muchos destinos más. Escribinos por WhatsApp y sumate a la próxima salida grupal.'
  }

];

// Los viajes se muestran en orden de fecha (del más viejo al más nuevo del 2026)
VIAJES.sort((a, b) => (a.fechaOrden || '').localeCompare(b.fechaOrden || ''));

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
  const links = [['#viajes', 'Viajes reales'], ['#destino', 'Encontrá tu destino'], ['#sorpresa', 'Viaje sorpresa'], ['#giftcard', 'Gift card'], ['#quince', 'Viajes de 15'], ['#ceferino', 'Viajes grupales']];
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
            <a className="pie__logo" href="./" aria-label="Santinia, volver al inicio"><img src="img/logo.png" alt="Santinia" width="993" height="235" /></a>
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
    const pendientes = [];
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
        const posViejo = orden.indexOf(viejo);
        ubicar(cViejo, posViejo, medidas());
        cViejo.style.zIndex = 5 + posViejo; cViejo.tabIndex = 0; cViejo.setAttribute('aria-hidden', 'false');
        void cViejo.offsetWidth;
        cViejo.classList.remove('vr__card--sin-anim');
        cViejo.style.opacity = ''; cViejo.style.transform = '';
        ocupado = false;
        if (pendientes.length) {
          const direccion = pendientes.shift();
          (direccion > 0 ? siguiente : anterior)();
        }
      }, red ? 30 : ANIM);
    };
    const siguiente = () => {
      if (ocupado) { if (pendientes.length < VIAJES.length) pendientes.push(1); return; }
      ir(orden[1 % orden.length]);
    };
    const anterior = () => {
      if (ocupado) { if (pendientes.length < VIAJES.length) pendientes.push(-1); return; }
      ir(orden[orden.length - 1]);
    };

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
      <div className="contenedor seccion">
        <div className="inicio-gift__texto">
          <span className="antetitulo" style={{ color: 'var(--bordo)' }}>Gift card</span>
          <h2 className="h2">Regalá un viaje. <span style={{ color: 'var(--azul)' }}>Que elija a dónde ir.</span></h2>
          <div className="linea" />
          <p className="bajada">Vos elegís el monto y quien la recibe elige el destino. Es el regalo que no entra en una caja.</p>
          <BotonWa clase="boton boton--naranja" msg="Hola, quiero regalar una gift card de Santinia">Quiero regalar un viaje</BotonWa>
        </div>
        <div className="inicio-gift__medios">
          <div className="inicio-gift__tarjeta">
            <img src="img/giftcard.png" alt="Gift card de Santinia: Tarjeta de regalo para viajar" width="1000" height="630" loading="lazy" />
          </div>
          {[['gift-regalo', 'Cómo funciona la gift card de Santinia'], ['gift-destino', 'Un destino para cada uno']].map(([n, t]) => (
            <figure className="inicio-gift__video" key={n}>
              <video controls playsInline preload="none" poster={'img/' + n + '.jpg'} aria-label={t}><source src={'img/' + n + '.mp4'} type="video/mp4" /></video>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Instagram solo se puede incrustar en la web real (santinia.tur.ar).
   En la vista previa (claude.ai) se muestran tarjetas que abren Instagram. */
const EMBEBIBLE = typeof location !== 'undefined' && !/claude|anthropic|localhost|127\.0\.0\.1/.test(location.hostname);
const codigoIg = (c) => String(c.codigo || c).replace(/^.*\/(p|reel)\//, '').replace(/[/?].*$/, '');

function TarjetaIg({ href, img, titulo, texto }) {
  return (
    <a className="tarjeta-ig" href={href} target="_blank" rel="noopener">
      {img && <img src={img} alt="" loading="lazy" />}
      <span className="tarjeta-ig__play" aria-hidden="true"><Icono n="play" /></span>
      <span className="tarjeta-ig__pie"><strong>{titulo}</strong><span>{texto}</span></span>
    </a>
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
        {EMBEBIBLE
          ? <iframe src="https://www.instagram.com/santinia.travel/embed/" loading="lazy" title="Feed de Instagram de Santinia" scrolling="no" />
          : <div className="inicio-insta__grilla">
              {VIAJES.slice(0, 6).map((v) => (
                <a key={v.id} href="https://www.instagram.com/santinia.travel/" target="_blank" rel="noopener" aria-label={'Ver ' + v.nombre + ' en Instagram'}>
                  <img src={v.carpeta + (v.portada.chica || v.portada.archivo)} alt={v.portada.alt} loading="lazy" style={{ objectPosition: v.portada.foco || 'center' }} />
                </a>
              ))}
            </div>}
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

function Inauguracion() {
  const fotos = [['cartel', 'El vinilo de Santinia: Más que una agencia, somos tus cómplices de viaje'], ['brindis', 'Invitados brindando en la inauguración'],
    ['mozos', 'Los mozos sirviendo la comida'], ['festejo', 'Una invitada festejando'], ['discurso', 'Unas palabras para todos los invitados'], ['equipo', 'Brindis final en la barra']];
  return (
    <section id="casa" className="inicio-casa">
      <div className="contenedor seccion inicio-casa__grilla">
        <figure className="inicio-casa__video">
          <video controls playsInline preload="none" poster="img/inauguracion/video.jpg" aria-label="Video de la inauguración de Santinia en Trelew">
            <source src="img/inauguracion/video.mp4" type="video/mp4" />
          </video>
        </figure>
        <div className="inicio-casa__texto">
          <span className="antetitulo" style={{ color: 'var(--naranja)' }}>Inauguración · Mayo 2026</span>
          <h2 className="h2">Abrimos nuestra <span style={{ color: 'var(--celeste)' }}>casa en Trelew</span></h2>
          <div className="linea" />
          <p className="bajada">En mayo inauguramos nuestro local con amigos, clientes y todos los que nos acompañan desde el primer viaje. Una noche para brindar, compartir y empezar a recorrer el mundo juntos.</p>
          <div className="inicio-casa__fotos">
            {fotos.map(([n, alt]) => <img key={n} src={'img/inauguracion/' + n + '.jpg'} alt={alt} loading="lazy" width="600" height="800" />)}
          </div>
          <p className="inicio-casa__dir">Roca 356, EP · Trelew, Chubut</p>
          <div className="inicio-casa__botones">
            <a className="boton boton--naranja" href="https://www.google.com/maps/search/?api=1&query=Roca+356,+Trelew,+Chubut,+Argentina" target="_blank" rel="noopener">Cómo llegar</a>
            <BotonWa clase="boton boton--borde" msg="Hola, quiero pasar por la agencia">Escribinos</BotonWa>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   VIAJES DE 15 (Fifteens) · recuadro en el inicio + ventana con el detalle
   Sin precios: solo lo que incluye cada programa.
   ========================================================= */
const LOCALIDADES_15 = ['Trelew', 'Puerto Madryn', 'Gaiman', 'Dolavon', '28 de Julio'];
const BASE_15 = ['Aéreos ida y vuelta y traslados', 'Beach Party en Miami Beach: Día en beach club y hotel exclusivo de Fifteens', '11 noches en Orlando, en hotel categoría Value cerca de Disney y/o Universal', 'Parques de Disney y Universal ilimitados, más Epic', 'Pensión completa', 'Acompañamiento de coordinadores Crew Fifteens', 'Shopping tour en Premium Outlets y Disney Springs', 'Fiesta de 15', 'Asistencia al viajero con cobertura de USD 500.000'];
const PROGRAMAS_15 = [
  { nombre: 'Eleven', dias: '12 días', destinos: 'Miami y Orlando', salidas: 'Enero/febrero y julio',
    incluye: [...BASE_15, '1 Fifteens Private Event'] },
  { nombre: 'Power', dias: '12 días', destinos: 'Miami y Orlando', salidas: 'Enero/febrero y julio',
    incluye: [...BASE_15, '2 Fifteens Private Events', 'Parques acuáticos'] },
  { nombre: 'Infinity Beach', dias: '16 días', destinos: 'Miami, Orlando y Punta Cana', salidas: 'Enero/febrero y julio',
    incluye: [...BASE_15, '2 Fifteens Private Events', 'Parques acuáticos', '4 noches en Punta Cana'] },
  { nombre: 'Infinity City', dias: '15 días', destinos: 'Miami, Orlando y Nueva York', salidas: 'Julio',
    incluye: [...BASE_15, '2 Fifteens Private Events', 'Parques acuáticos', '3 noches en Nueva York', '7 actividades en Nueva York: City Ride, Liberty Cruise, Walking Tour, Summit One Vanderbilt, Central Park, Times Square y Hard Rock Café'] }
];

/* trazos de colores al estilo Fifteens (decoración) */
function TrazosFifteens() {
  return (
    <svg className="quince__trazos" viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true" fill="none" strokeLinecap="round">
      <path d="M1220 130 C 1150 40, 1060 60, 1075 125 C 1090 180, 1165 165, 1140 115 C 1120 70, 1040 55, 990 20" stroke="#0CBEE1" strokeWidth="14" />
      <path d="M1040 440 C 1060 330, 1130 300, 1180 330 C 1215 352, 1190 395, 1150 380" stroke="#F982AA" strokeWidth="16" />
      <path d="M-20 380 C 20 350, 60 370, 80 440" stroke="#FFD436" strokeWidth="10" />
      <path d="M1100 300 L 1230 300" stroke="#E83A54" strokeWidth="26" />
    </svg>
  );
}

function Quince() {
  const [abierto, setAbierto] = useState(false);
  const cerrarRef = useRef(null);
  const botonRef = useRef(null);
  useEffect(() => {
    if (!abierto) return;
    const previo = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    cerrarRef.current && cerrarRef.current.focus();
    const tecla = (e) => { if (e.key === 'Escape') setAbierto(false); };
    document.addEventListener('keydown', tecla);
    return () => { document.body.style.overflow = previo; document.removeEventListener('keydown', tecla); botonRef.current && botonRef.current.focus(); };
  }, [abierto]);
  return (
    <section id="quince" className="quince">
      <div className="contenedor seccion">
        <button type="button" className="quince__recuadro" ref={botonRef} onClick={() => setAbierto(true)} aria-haspopup="dialog">
          <TrazosFifteens />
          <span className="quince__marcas">
            <img src="img/fifteens-logo.svg" alt="Fifteens" width="145" height="48" />
            <span aria-hidden="true">×</span>
            <img src="img/logo.png" alt="Santinia" width="993" height="235" />
          </span>
          <span className="quince__titulo">Tu viaje de <em>15</em></span>
          <span className="quince__bajada">Miami, Orlando, Punta Cana y Nueva York con Fifteens. Santinia es la <strong>única agencia autorizada</strong> en {LOCALIDADES_15.slice(0, -1).join(', ')} y {LOCALIDADES_15[LOCALIDADES_15.length - 1]}.</span>
          <span className="quince__pie"><span className="quince__ver">Ver los programas <span aria-hidden="true">→</span></span><span className="quince__hashtag">#ElMundoPorDelante</span></span>
        </button>
      </div>
      {abierto && (
        <div className="quince__fondo" onClick={(e) => { if (e.target === e.currentTarget) setAbierto(false); }}>
          <div className="quince__ventana" role="dialog" aria-modal="true" aria-labelledby="quince-titulo">
            <button type="button" className="quince__cerrar" ref={cerrarRef} onClick={() => setAbierto(false)} aria-label="Cerrar"><Icono n="cerrar" /></button>
            <div className="quince__cabecera">
              <TrazosFifteens />
              <span className="quince__marcas">
                <img src="img/fifteens-logo.svg" alt="Fifteens" width="145" height="48" />
                <span aria-hidden="true">×</span>
                <img src="img/logo.png" alt="Santinia" width="993" height="235" />
              </span>
              <h2 id="quince-titulo" className="quince__titulo">Experiencias de <em>15</em></h2>
              <span className="quince__hashtag">#ElMundoPorDelante</span>
            </div>
            <p className="quince__intro">Ofrecemos los programas de Fifteens para festejar los 15 viajando: Parques, playa, compras y fiesta, siempre con coordinadores. Somos la <strong>única agencia autorizada</strong> en {LOCALIDADES_15.slice(0, -1).join(', ')} y {LOCALIDADES_15[LOCALIDADES_15.length - 1]}.</p>
            <div className="quince__programas">
              {PROGRAMAS_15.map((pr) => (
                <article className="quince__programa" key={pr.nombre}>
                  <h3><small>Experiencia</small>{pr.nombre}</h3>
                  <ul className="quince__datos">
                    <li><span>Duración</span>{pr.dias}</li>
                    <li><span>Destinos</span>{pr.destinos}</li>
                    <li><span>Salidas</span>{pr.salidas}</li>
                  </ul>
                  <ul className="quince__incluye">{pr.incluye.map((x) => <li key={x}>{x}</li>)}</ul>
                </article>
              ))}
            </div>
            <div className="quince__notas">
              <p>Alojamiento en Orlando y Punta Cana en habitaciones cuádruples con dos camas full size. Los viajes salen desde Ezeiza, salvo que Fifteens indique otro punto de partida.</p>
              <p>No incluye traslados desde tu ciudad, hotel y comidas antes del viaje ni ropa extra. Los programas están sujetos al itinerario final que se confirma al reservar.</p>
            </div>
            <BotonWa clase="boton boton--naranja" msg="Hola, quiero info sobre los viajes de 15 de Fifteens">Quiero info por WhatsApp</BotonWa>
          </div>
        </div>
      )}
    </section>
  );
}

function Inicio() {
  return (
    <main>
      <Portada />
      <PorQue />
      <Inauguracion />
      <SliderViajes />
      <DestinoYSorpresa />
      <GiftCard />
      <Quince />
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

      {/* 5. Qué incluyó (incluyo: false = viaje sin este bloque) */}
      {v.incluyo !== false && <section className="f-incluye"><div className="contenedor seccion">
        <span className="antetitulo" style={{ color: 'var(--bordo)' }}>Qué incluyó</span>
        <h2 className="h2" style={{ marginTop: 12 }}>Vos solo <span style={{ color: '#fff' }}>disfrutaste</span></h2>
        {lleno(v.incluyo)
          ? <ul className="f-incluye__lista">{v.incluyo.map((i) => <li className="f-aparece" key={i}>{i}</li>)}</ul>
          : <div style={{ marginTop: 36 }}><Falta t="Lo que incluyó la salida (por ejemplo: Traslado, guía, entradas, comida). Pasame la lista real." /></div>}
        {v.incluyoNota && <p className="f-incluye__nota f-aparece">{v.incluyoNota}</p>}
      </div></section>}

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
              <div className="contenedor"><span className="antetitulo" style={{ color: 'var(--naranja)' }}>{v.relatosAntetitulo || 'Relatos de los que fueron'}</span>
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
                {v.instagram.map((c, i) => {
                  const cod = codigoIg(c);
                  const fotos = gal.filter((g) => g.tipo === 'foto');
                  const img = c.poster ? r(c.poster) : fotos.length ? r(fotos[(i * 3 + 1) % fotos.length].chica || fotos[(i * 3 + 1) % fotos.length].archivo) : null;
                  return <div className="f-insta__item" key={cod}>{EMBEBIBLE
                    ? <iframe src={'https://www.instagram.com/p/' + cod + '/embed/'} loading="lazy" title="Publicación de Instagram" scrolling="no" />
                    : <TarjetaIg href={'https://www.instagram.com/p/' + cod + '/'} img={img} titulo={c.titulo || 'Reel de un viajero'} texto="Ver en Instagram" />}</div>;
                })}
              </div>
            </>
          )}
        </section>
      )}

      {/* 6c. Apartados extra: lugares sin video editado (ej. Las Vegas, Los Ángeles) */}
      {lleno(v.extras) && v.extras.map((ex) => lleno(ex.items) && (
        <section className="f-aire f-extra seccion" key={ex.titulo}>
          <div className="contenedor"><span className="antetitulo" style={{ color: 'var(--bordo)' }}>{ex.antetitulo || 'Fuera de ruta'}</span>
            <h2 className="h2" style={{ marginTop: 12 }}><Titulo t={ex.titulo} /></h2>
            {ex.texto && <p className="bajada f-extra__texto">{ex.texto}</p>}</div>
          <div className="f-relatos__fila f-aire__fila">
            {ex.items.map((c) => (
              <figure className="f-extra__item" key={c.archivo}>
                <div className="f-aire__clip">{c.tipo === 'foto'
                  ? <img src={r(c.archivo)} alt={c.alt} loading="lazy" />
                  : <video src={r(c.archivo)} poster={r(c.poster)} muted loop playsInline preload="none" data-auto aria-label={c.alt} />}</div>
                {c.etiqueta && <figcaption>{c.etiqueta}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      ))}

      {/* 7. Mensajes de viajeros */}
      {lleno(v.mensajes) && (
        <section className="f-mensajes"><div className="contenedor seccion">
          <span className="antetitulo" style={{ color: 'var(--celeste)' }}>Mensajes de los viajeros</span>
          <h2 className="h2" style={{ margin: '12px 0 44px' }}>Lo que nos <span style={{ color: 'var(--celeste)' }}>escribieron</span></h2>
          <div className="g3">
            {v.mensajes.map((m, i) => (
              <figure className="f-mensaje f-aparece" key={i}><blockquote>“{m.texto.replace(/[.\s]+$/, '')}”</blockquote><figcaption>{m.nombre}{m.detalle ? ' · ' + m.detalle : ''}</figcaption></figure>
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
