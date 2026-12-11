const SITE_DATA = {
  // Ajusta a tu fecha exacta de inicio: new Date(Año, Mes - 1, Día, Hora, Minuto, Segundo)
  startDate: new Date(2026, 7, 11, 0, 0, 0),

  playlist: [
    {
      title: "Mi Bello Ángel",
      artist: "Natanael Cano",
      src: "assets/audio/01-mi-bello-angel.mp3",
      cover: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=300&q=80"
    },
    {
      title: "Hecha Pa' Mí",
      artist: "Grupo Frontera",
      src: "assets/audio/02-hecha-pa-mi.mp3",
      cover: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=300&q=80"
    },
    {
      title: "Lo Tienes Todo",
      artist: "Julián Álvarez y su Norteño Banda",
      src: "assets/audio/03-lo-tienes-todo.mp3",
      cover: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=300&q=80"
    },
    {
      title: "Tú",
      artist: "Los Elegantes de Jerez",
      src: "assets/audio/04-tu.mp3",
      cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&q=80"
    },
    {
      title: "NIÑA ELEGANTE",
      artist: "LA SANTA GRIFA",
      src: "assets/audio/05-niña-elegante.mp3",
      cover: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&q=80"
    },
    {
      title: "Como Yo Te Amo",
      artist: "Fondo Blanco",
      src: "assets/audio/06-como-yo-te-amo.mp3",
      cover: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=300&q=80"
    },
    {
      title: "Quizás",
      artist: "Afaz Natural",
      src: "assets/audio/07-quizas.mp3",
      cover: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=300&q=80"
    },
    {
      title: "Amor de Siempre",
      artist: "CUCO",
      src: "assets/audio/08-amor-de-siempre.mp3",
      cover: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=300&q=80"
    },
    {
      title: "Anhelo",
      artist: "Adolescent's Orquesta",
      src: "assets/audio/09-anhelo.mp3",
      cover: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=300&q=80"
    },
    {
      title: "Bajo El Agua",
      artist: "Manuel Medrano",
      src: "assets/audio/10-bajo-el-agua.mp3",
      cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&q=80"
    },
    {
      title: "Reina Pepiada",
      artist: "Alvarito Diaz",
      src: "assets/audio/11-reina-pepiada.mp3",
      cover: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&q=80"
    },
    {
      title: "True Love",
      artist: "SASKE Y CARRION GODBLE$$",
      src: "assets/audio/12-true-love.mp3",
      cover: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=300&q=80"
    },
    {
      title: "POR ESOS OJOS",
      artist: "Fuerza Regida",
      src: "assets/audio/13-por-esos-ojos.mp3",
      cover: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=300&q=80"
    },
    {
      title: "Regalo de Dios",
      artist: "Julián Álvarez y su Norteño Banda",
      src: "assets/audio/14-regalo-de-dios.mp3",
      cover: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=300&q=80"
    },
    {
      title: "Ya Borracho",
      artist: "Herencia De Grandes",
      src: "assets/audio/15-ya-borracho.mp3",
      cover: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=300&q=80"
    },
    {
      title: "ADMV",
      artist: "Maluma",
      src: "assets/audio/16-admv.mp3",
      cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&q=80"
    },
    {
      title: "Tu Aroma",
      artist: "Keenwan",
      src: "assets/audio/17-tu-aroma.mp3",
      cover: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&q=80"
    },
    {
      title: "Te Pienso Y Te Pienso",
      artist: "Almas De Barrio",
      src: "assets/audio/18-te-pienso-y-te-pienso.mp3",
      cover: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=300&q=80"
    },
    {
      title: "Beso",
      artist: "Jósean Log",
      src: "assets/audio/19-beso.mp3",
      cover: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=300&q=80"
    },
    {
      title: "HASTA LA MUERTE",
      artist: "Eslabon Armado",
      src: "assets/audio/20-hasta-la-muerte.mp3",
      cover: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=300&q=80"
    },
    {
      title: "Amándote",
      artist: "Al2 El Aldeano",
      src: "assets/audio/21-amandote.mp3",
      cover: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=300&q=80"
    },
    {
      title: "Tengo Ganas",
      artist: "Andrés Cepeda",
      src: "assets/audio/22-tengo-ganas.mp3",
      cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&q=80"
    },
    {
      title: "SEXTO SENTIDO",
      artist: "008RACCA",
      src: "assets/audio/23-sexto-sentido.mp3",
      cover: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&q=80"
    },
    {
      title: "Yoko",
      artist: "Alvaro Diaz",
      src: "assets/audio/24-yoko.mp3",
      cover: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=300&q=80"
    },
    {
    title: "Besame Mucho",
    artist: "Lisa Ono",
    src: "assets/audio/25-besame-mucho.mp3",
    cover: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=150&q=80"
  },
  {
    title: "Cachito",
    artist: "Lisa Ono",
    src: "assets/audio/26-cachito.mp3",
    cover: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=150&q=80"
  }
  ],


  memories: [
    {
      id: 1,
      date: "11 Ago 2026",
      title: "El comienzo de nuestra órbita",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
      keywords: ["Saturno 🪐", "Nervios", "Primera mirada", "El inicio"],
      story: "Aquí irá la historia o las palabras especiales que los hacen recordar este momento exacto."
    },
    {
      id: 2,
      date: "Septiembre 2026",
      title: "Risas bajo las estrellas",
      image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&q=80",
      keywords: ["Complicidad", "Noches largas", "Nuestra canción"],
      story: "Otro recuerdo inolvidable que marcó estos primeros meses juntos."
    },
    {
      id: 3,
      date: "Octubre 2026",
      title: "Nuestro lugar seguro",
      image: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=800&q=80",
      keywords: ["Abrazos", "Paz", "Tú y yo"],
      story: "Cada momento contigo se siente como estar fuera del tiempo."
    }

],

  // Párrafos del texto largo sobre ustedes dos (edítalos o amplíalos cuando quieras)
longStoryParagraphs: [
    "Cuando empecé a sentir lo que sentía por ti, lo hice con una sinceridad que no supe esconder. Tú en su momento me dijiste que no estabas preparada para una relación, y aun así yo seguí ahí, insistiendo con paciencia, creyendo en lo que veía en ti y queriéndote de una forma tan profunda que no necesitaba apresurar nada para saber que me importabas de verdad.Como te dije, tu encendiste una llama en mi corazon que es indescriptible",
    "El 11 de septiembre, en medio de una formación en nuestro colegio, me declaré y te exprese todo lo que por ti sentí. Fue un momento real, honesto y lleno de nervios, porque para mí lo que sentía no era pasajero ni superficial; era un cariño intenso y auténtico.",
    "Después llegó el 22 de octubre, cuando salimos y vivimos uno de mis mejores días. Guardé ese instante como algo valioso, porque en ese momento sentí que todo lo que había esperado y entregado tenía un espacio bonito y real.",
    "Hemos pasado buenos, malos y bajones mamil, pero, siempre ha sido juntos y eso es lo que me importa a mi, tu eres una persona tan pero tan maravillosa, tan unica y especial, que todo este tiempo que hemos pasado es demasiado importante y lo guardo en lo mas profundo de mi corazon, porque es ahi donde siempre vas a estar mi vida.",
    "Eres tan pero tan hermosa mi vida, esa forma tuya de ser es tan tuu, tu personalidad, tus lindos ojos, esa boca con la que me das besos tan dulces, tu pelo que huele a coco, ese empeño que le pones a tu estuco para que , tus cejas y pestañas te queden tan hermosas, son cosas que nunca voy a olvidar, porque te hacen unica, te hacen tu.",
    "Todos esos recuerdos que tenemos nunca voy a dejar que el viento los lleve, esas llamadas, cuando jugamos roblox los dos, cuando escuchamos musica los dos, esos mensajes que me llenan de amor y felicidad mi corazón, tampoco esos regalos que me diste, a quesho, a Lalo ni mucho menos a cocoa, esa manilla y ese carrito tan lindo, son cosas que, sin importar el paso del tiempo, van a estar en mi, porque eso eres, una parte de mi",
    "Las cosas son complicadas, eso no es ninguna mentira, pero, sin importar las complicaciones siempre te voy a amar, pq fuiste y eres esa persona que me ayudo en tantas ocasiones, esa que me dijo las mejores palabras en mis peores momentos, en donde no queria ni levantarme de mi cama, pero al saber que me esperaba un dia a tu lado en el colegio, me llenaba de ánimo he iba al colegio con una sonrisa, solo pq podia irte a abrazar lleno de felicidad, pq eso reflejas amor mio, una inmensa felicidad",
    "Sin importar que pase, no dejes de sonreir, no dejes de ser tu, no dejes de hacer chistes tontos que le alegran el dia a mas de uno, no dejes de ser tan unica como solo lo eres tu, con ese corazoncito tan lindo y puro que tienes, porque sin importar quien este a tu lado, ya que va a ser afortunado de tener una personita como tu, que no va a encontrar en otra parte, tampoco dejes que nadie te aplaste ni mucho menos que te hagan creer que no vales, pq vales millones amor, se que vives cada dia mas dificil que el anterior, pero eres muy fuerte y puedes con todo y con mucho mas, vas a llegar a ser una gran profesional, vas a llegar a ser una gran medico, vas a cumplir todos tu sueños y seras una de las grandes, de las mejores, una gran mujer, una gran persona, incluso mas de lo que ya eres, esto que estas viviendo es solo una etapa de tu vida, donde solo va a ser un recuerdo y ya muy pronto vas a poder ser lo que tu quieras, es emocionante, no crees?",
    "Si te soy sincero las palabras se me quedan demasiado cortas para poder expresar el amor que te tengo, es inmenso y espero llenarte de felicidad, paz y sentimientos bonitos tu corazon, pq eso es lo que te mereces por ser tan linda, si pudiera te daria el mundo completo, te bajo la cantidad de estrellas que tu quieras, solo para hacerte entender que te mereces la mas grande de las felicidades",
    "Se que quizás no soy la mayor cosa, ni tengo muchas cosas para ofrecerte, pero todo lo que te he dado ha sido con todo mi amor y espero que nunca olvides eso mi amorcito, quiero que te quede claro que no eres fea, no lo eres, eres tan hermosa que cada vez que te veo se me iluminan los ojos, y no solamente por tu cuerpo, sino tambien poque, como te dije, veo es tu alma y es demasiado linda y pura, asi que no quiero que vuelvas a decir cosas de amotras, ES QUE NO SOY LINDA ÑIÑIÑIÑIÑÑIÑÑIÑ, calla mi reina, mas bien te mando un beso asi bien gigante y un abrazo para que se te quite todo eso malo que piensas.", 
    "Siempre te voy a amar, mi niña, no importa que pase siempre lo voy a hacer, porque dejaste en mi una huella que ni el as fuerte de los vientos o la mas grave de las quemaduras o la herida mas profunda podran borrar. TEEEE AMOOOOOOOOO MI VIDITAAAA, como tu vaquito, MUUUUUUUUUUUUUUUUUUUUUUUSHOO, nunca lo olvides si? MUUUUUUUUUUUUAAAAAAAAAAA"
  
],

  // Fotos que irán alrededor del texto largo (se reparten izquierda y derecha)
  aroundStoryPhotos: [
    { src: "assets/imagenes/foto-1.jpg"},
    { src: "assets/imagenes/foto-2.jpg"},
    { src: "assets/imagenes/foto-3.png"},
    { src: "assets/imagenes/foto-4.jpg"},
    { src: "assets/imagenes/foto-5.jpg"},
    { src: "assets/imagenes/foto-6.jpg"},
    { src: "assets/imagenes/foto-7.jpg"},
    { src: "assets/imagenes/foto-8.jpg"},
    { src: "assets/imagenes/foto-9.jpg"},
    { src: "assets/imagenes/foto-10.jpg"},
    { src: "assets/imagenes/foto-12.jpg"},
    { src: "assets/imagenes/foto-13.jpg"},
    { src: "assets/imagenes/foto-14.jpg"},
    { src: "assets/imagenes/foto-15.jpg"},
    { src: "assets/imagenes/foto-16.jpg"},
    { src: "assets/imagenes/foto-17.jpg"},
    { src: "assets/imagenes/foto-18.jpg"},
    { src: "assets/imagenes/foto-19.jpg"},
    { src: "assets/imagenes/foto-20.jpg"},
    { src: "assets/imagenes/foto-21.jpg"},
    { src: "assets/imagenes/foto-22.jpg"},
    { src: "assets/imagenes/foto-23.jpg"},
    { src: "assets/imagenes/foto-24.jpg"},
    { src: "assets/imagenes/foto-25.jpg"}
  ]
};