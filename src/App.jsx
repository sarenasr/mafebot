import { useState, useEffect, useRef, memo } from 'react';
import { Heart, Sparkles, Music, Star, Gift, Camera, MessageCircle, ChevronDown, X, Flower2 } from 'lucide-react';

/* ═══════════════════════════════════════════════════════════════════════════
   ✨ PERSONALIZATION SECTION - EDIT YOUR DETAILS HERE ✨
   
   This is where you customize everything! Just change the text below
   to make this birthday celebration uniquely yours.
   ═══════════════════════════════════════════════════════════════════════════ */

// ─────────────────────────────────────────────────────────────────────────────
// 🎂 BIRTHDAY PERSON INFO
// ─────────────────────────────────────────────────────────────────────────────
const BIRTHDAY_PERSON = {
  name: "Mafe",                          // Their name (displayed big in hero)
  age: 21,                                // How old they're turning
  date: "Diciembre 5, 2025",             // The special date
  petName: "Pararurita",                     // A cute nickname for them
};

// ─────────────────────────────────────────────────────────────────────────────
// 💝 YOUR INFO (the person giving this gift)
// ─────────────────────────────────────────────────────────────────────────────
const FROM = {
  name: "Santi",                        // Your name or how you sign
  signOff: "Con todo mi amor,",           // How you end the letter
};

// ─────────────────────────────────────────────────────────────────────────────
// 🎵 MUSIC SECTION
// ─────────────────────────────────────────────────────────────────────────────
const MUSIC = {
  // Get your Spotify embed URL: Open Spotify → Right click playlist → Share → Embed
  spotifyEmbedUrl: "https://open.spotify.com/embed/playlist/11cxYjIbLxPivRHOMCuM2U?utm_source=generator&t=" + Date.now(),
  
  // Your personal message about the playlist
  message: `Cada una de de estas canciones me recuerdan a ti, a nuestros momentos y a lo mucho que te amo`,
  
  // Section title
  title: "Musiquita",
  subtitle: "M",
};

// ─────────────────────────────────────────────────────────────────────────────
// 📸 PHOTO GALLERY
// Drop your photos in the /public/photos folder, then update the filenames below!
// Name your files: photo1.jpg, photo2.jpg, etc. (or any name you want)
// ─────────────────────────────────────────────────────────────────────────────
const PHOTOS = [
  { 
    id: 1, 
    src: "./photos/WhatsApp Image 2025-12-04 at 5.38.49 PM.jpeg",
    caption: "Mi modelito",
  },
  { 
    id: 2, 
    src: "./photos/WhatsApp Image 2025-12-04 at 5.39.08 PM.jpeg",
    caption: "😝",
  },
  { 
    id: 3, 
    src: "./photos/WhatsApp Image 2025-12-04 at 5.39.09 PM.jpeg",
    caption: "Gaticos preciosos como tu"
  },
  { 
    id: 4, 
    src: "./photos/WhatsApp Image 2025-12-04 at 5.39.09 PM(1).jpeg",
    caption: "Juntos siempre",
  },
  { 
    id: 5, 
    src: "./photos/WhatsApp Image 2025-12-04 at 5.39.11 PM.jpeg",
    caption: "Chani te ama mucho",
  },
  { 
    id: 6, 
    src: "./photos/WhatsApp Image 2025-12-04 at 5.42.20 PM.jpeg",
    caption: "El amor de mi vida",
  },
  { 
    id: 7, 
    src: "./photos/WhatsApp Image 2025-12-04 at 5.42.46 PM.jpeg",
    caption: "Recuerdos inolvidables",
  },
  { 
    id: 8, 
    src: "./photos/WhatsApp Image 2025-12-04 at 5.42.46 PM(1).jpeg",
    caption: "Cada momento contigo",
  },
  { 
    id: 9, 
    src: "./photos/WhatsApp Image 2025-12-04 at 5.42.46 PM(2).jpeg",
    caption: "Nunca dejes de sonreír",
  },
];

const GALLERY_SECTION = {
  title: "Fotitos",
  subtitle: "Fotos muy bonitas para recordarte lo especial que eres",
};

// ─────────────────────────────────────────────────────────────────────────────
// 💌 BIRTHDAY MESSAGES FROM FRIENDS & FAMILY
// Add more messages by copying an entry and changing the values
// Colors: "rose", "purple", "pink", "amber"
// ─────────────────────────────────────────────────────────────────────────────
const MESSAGES = [
  { 
    id: 1,
    name: "Pali", 
    message: `Querida
Te deseo un muy feliz cumpleaños. Que este nuevo año de vida te traiga serenidad, prosperidad y muchas oportunidades para crecer y cumplir tus metas.
Aprecio profundamente tenerte en mi vida y espero que hoy sea un día lleno de alegría y buenos momentos.

Con cariño, feliz cumpleaños.`,
    avatar: "P",
    color: "purple"
  },
  { 
    id: 2,
    name: "Valeria Espitia", 
    message: `Marifershhh, la vida contigo es tan maravillosa, irradias luz en cada paso que das. Bendita sea esa mañana que destaque tus tenis tan lindos, porque sin saberlo, te convertirías en mi hermana. Eres tan increíble, tan noble y tan bonita, qué me siento privilegiada al ser tu mejor amiga. Te amo en esta y todas mis vidas, feli cumple mi bb`,
    avatar: "VE",
    color: "rose"
  },
  { 
    id: 3,
    name: "Aleja Suarez", 
    message: `Primero que nada, quiero aprovechar este día tan especial —el día en que se celebra tu vida— para agradecerte por estar en la mía. Cuando te conocí jamás imaginé que llegaríamos a ser tan cercanas, y créeme que eso es algo que hoy me llena de felicidad y orgullo. Haber construido este vínculo contigo es de las cosas más bonitas que me han pasado en estos últimos años, y no me arrepiento ni un segundo, porque eres una persona maravillosa, única y demasiado especial.

Cada momento que hemos compartido, cada risa, cada conversación y cada paso que hemos dado para estar más unidas, lo valoro profundamente. Es una amistad que quiero seguir cultivando a lo largo de los años, porque me hace inmensamente feliz tenerte en mi vida.

Gracias por estar para mí cuando necesitaba que alguien me escuchara mis veintiún mil dramas; sabes que yo también voy a estar para ti siempre que lo necesites.

Te deseo un cumpleaños increíble. Me duele mucho no poder estar allí para celebrarlo contigo, y créeme que desearía que fuera diferente. Pero desde la distancia te acompaño, te pienso y te mando todo mi cariño. Y cuando regrese, te voy a celebrar como te lo mereces.

Tu vida es algo que debe festejarse en grande, porque tú eres de esas personas que iluminan todo a su alrededor. Ojalá quienes estén contigo hoy te llenen de amor, porque eso es exactamente lo que mereces.

Que la luz y las bendiciones nunca te falten, Mafe. Sigue iluminando la vida de quienes tenemos la fortuna de estar cerca de ti, porque eso es precisamente lo que haces.

Te quiero muchísimooo.❤️`,
    avatar: "AS",
    color: "pink"
  },
  { 
    id: 4,
    name: "Abuelitos", 
    message: `Feliz cumpleaños, para nuestra hermosa Mafesita, tus abuelitos que te aman 🤗❤️🪷`,
    avatar: "🤗",
    color: "amber"
  },
  { 
    id: 5,
    name: "Sebas", 
    message: `Feliz cumpleaños sis, y muchos éxitos te deseo, Sebas`,
    avatar: "S",
    color: "purple"
  },
  { 
    id: 6,
    name: "Mamá", 
    message: `Feliz cumpleaños mi hija hermosa🎉🎈🎂. Hoy celebro el regalo mas grande que me dió la vida: tenerte a ti. Gracias por llenar mis días de amor, orgullo y sonrisas. Eres una mujer maravillosa, fuerte, noble y tan especial que iluminas por donde vas. Deseo que esté nuevo año te traiga alegrías infinitas, sueños por cumplir y muchas razones para seguir brillando. Nunca olvides cuanto te amo🎀😘🫶 tú mami.`,
    avatar: "💕",
    color: "rose"
  },
  { 
    id: 7,
    name: "Papá", 
    message: `María. QUE CUMPLAS MUCHOS MÁS LLENA DE SALUD Y BUEN GENIO. 👏`,
    avatar: "P",
    color: "amber"
  },
  { 
    id: 8,
    name: "Danna", 
    message: `Mafelú, cuando hablo de ti hay una cualidad que nunca dejo atrás y es que tienes en ti cantidades infinitas de nobleza. Sin embargo, entrar en tu lista de personas dignas de rodearte no es fácil y por eso estoy muy agradecida de que me hayas permitido verte crecer y ser parte de aquellos con quienes compartes tu corazón gigante, mereces todo el amor del mundo. Te amo porque fuimos niñas juntas y espero poder compartir contigo el largo camino que nos queda por recorrer. Feliz cumpleaños, que cumplas muchísimos más. Att: Dannita. 💌`,
    avatar: "D",
    color: "pink"
  },
  { 
    id: 9,
    name: "Silvia", 
    message: `Feliz cumpleaños mi Mafe Lú, estoy demasiado feliz de tener la dicha de celebrarte un año más. Creo que no hay mejor cosa que poder crecer con alguien, conocer cada una de sus versiones y entender que llevamos toda una vida juntas haciendo todas esas cosas increíbles que uno se sueña de chiquita y que a veces parecen imposibles, no cambiaría por nada del mundo cada úno de los recuerdos que tenemos juntas. Gracias por ser mi hermanita mayor y recibirme hace dos años para aventurarnos en la vida juntas, porque así fuéramos solo dos adolescentes intentado sobrevivir logramos que un lugar tan frío se sintiera un poquito más como casa y que aunque ahora lo único que nos separe en distancia no sea solo una pared, nunca nos sentimos distantes. Me siento demasiado feliz de todo lo que hemos pasado juntas y de cómo poco a poco nos hemos convertido en familia, espero sepas que hoy y siempre en donde quepa yo cabemos las dos, que siempre seré incondicional para ti y que si la vida me lo permitiera volvería a elegirte como compañera de vida, en esta y todas. Te amo mucho amiga 🫶🏼🫶🏼`,
    avatar: "S",
    color: "purple"
  },
  { 
    id: 10,
    name: "Esteban", 
    message: `Hola, Mafe, ¿cómo vas?
Te escribo para desearte un muy feliz cumpleaños. Espero que estés con todas las personas que te quieren y que pases un día increíble. Es una lástima no podernos ver en esta fecha, pero igual, desde acá, te mando muchas bendiciones.

Ojalá podamos seguir haciendo muchas cosas chéveres, como el viaje y todos los planes que quedan pendientes, y también tener momentos graciosos como cuando cantamos Anuel o cuando nos reímos del cacas jajaja. En lo personal, me pareces una persona muy auténtica y muy graciosa, y por eso siento que vale la pena, al menos para mí, seguir siendo amigos.

Que comas muy rico y que te emborraches jajaja.
Muchos abrazos y nos vemos pronto. Te quiero mucho.`,
    avatar: "E",
    color: "rose"
  },
  // ────────────────────────────────────────────────────────────────────────
  // ✨ ADD MORE MESSAGES BELOW - Just copy this template:
  // ────────────────────────────────────────────────────────────────────────
  // { 
  //   id: 11,                       // ← Change to next number
  //   name: "Nombre",               // ← Who is this from
  //   message: `Tu mensaje aquí`,   // ← The message (use backticks ` for multi-line)
  //   avatar: "XX",                 // ← Initials or emoji
  //   color: "rose"                 // ← rose, purple, pink, or amber
  // },
];

const MESSAGES_SECTION = {
  title: "Mensajes de Cumpleaños",
  subtitle: "Palabras de quienes más te quieren",
};

// ─────────────────────────────────────────────────────────────────────────────
// 💕 CLOSING LOVE LETTER
// This is your personal message at the end - make it special!
// ─────────────────────────────────────────────────────────────────────────────
const CLOSING = {
  message: `Mafe, cada día que pasa me pongo más feliz de tenerte a mi lado. 
No sabes lo orgulloso que me siento de poder ser tu compañero de vida. Eres una mujer fuerte, inteligente, cariñosa, feliz, pero sobre todo inspiradora.
Eres mi inspiración más grande, la razón por la cual mi sol sale todos los días; eres mi luna y mis estrellas. Hace 1 año, 8 meses y 26 días aposté todo y me gané la lotería; ahí supe que toda la suerte que alguna vez acumule la gaste. Estoy inmensamente agradecido con el destino por habernos cruzado, porque siendo los dos de la misma ciudad, nos viniéramos a encontrar en Bogotá, agradecido con todo por traerte a mi vida, por ponerte ante mis ojos que ahora solo te quieren mirar a ti. Quiero que sepas que contigo veo un futuro emocionante donde las canas no son señal de que se nos acaba el tiempo, sino de que hemos vivido una vida feliz juntos, que cada día que vivamos nos enamoremos más y nos demos aún más cariño. Con tu sonrisa y tus palabras me haces el hombre más feliz de la historia; en todos los universos sé que nos encontramos y nos enamoramos. Te siento en todo lo bonito de la vida, en los gaticos que pasan, en los atardeceres de colores asombrosos como tu mirada, en la brisa que acaricia mi cara y, sobre todo, en la música que me hace sentir.

Mafe, tú me has hecho sentir como una persona valiosa y querida. Con tus actos, tus palabras y tu presencia le das sentido a mi vida. Solamente espero también poder causar un impacto remotamente cercano al que tú causas en mí. Te amo hoy y siempre.`,
};

// ─────────────────────────────────────────────────────────────────────────────
// 🎨 SECTION TITLES (Hero area)
// ─────────────────────────────────────────────────────────────────────────────
const HERO = {
  greeting: "Feliz Cumpleaños",           // Text above the name
  celebratingText: "En tus",          // Before the age
  yearsText: "Años",                      // After the age number
};

/* ═══════════════════════════════════════════════════════════════════════════
   END OF PERSONALIZATION SECTION
   (You don't need to edit below unless you want to change the design)
   ═══════════════════════════════════════════════════════════════════════════ */

// ============================================
// CUSTOM HOOKS
// ============================================

const useScrollReveal = (options = {}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '0px 0px -100px 0px'
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return [ref, isVisible];
};

// ============================================
// DECORATIVE COMPONENTS
// ============================================

const FloatingHeart = memo(({ className, delay = 0, size = 24 }) => (
  <Heart 
    className={`absolute text-pink-300 opacity-20 animate-gentleFloat ${className}`}
    style={{ animationDelay: `${delay}ms` }}
    size={size}
    fill="currentColor"
  />
));

const FloatingFlower = memo(({ className, delay = 0, size = 20 }) => (
  <Flower2 
    className={`absolute text-rose-300 opacity-25 animate-gentleFloat2 ${className}`}
    style={{ animationDelay: `${delay}ms` }}
    size={size}
  />
));

const FloatingSparkle = memo(({ className, delay = 0, size = 20 }) => (
  <Sparkles 
    className={`absolute text-purple-300 opacity-30 animate-twinkle ${className}`}
    style={{ animationDelay: `${delay}ms` }}
    size={size}
  />
));

// Handcrafted ornate divider with more personality
const OrnateDivider = memo(() => (
  <div className="flex items-center justify-center my-16 md:my-20 lg:my-24 px-4">
    <div className="flex items-center gap-3 md:gap-6">
      <div className="flex items-center gap-1">
        <div className="w-2 h-2 rounded-full bg-pink-300 opacity-40"></div>
        <div className="w-8 md:w-16 h-px bg-gradient-to-r from-pink-200 to-pink-300"></div>
      </div>
      <Flower2 className="w-4 h-4 text-rose-400 opacity-60" />
      <Heart className="w-5 h-5 text-pink-400 animate-heartbeat" fill="currentColor" />
      <Flower2 className="w-4 h-4 text-rose-400 opacity-60" />
      <div className="flex items-center gap-1">
        <div className="w-8 md:w-16 h-px bg-gradient-to-l from-pink-200 to-pink-300"></div>
        <div className="w-2 h-2 rounded-full bg-pink-300 opacity-40"></div>
      </div>
    </div>
  </div>
));

const SectionHeader = memo(({ icon: Icon, title, subtitle }) => {
  const [ref, isVisible] = useScrollReveal();
  
  return (
    <div 
      ref={ref}
      className={`text-center mb-12 md:mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      {/* Decorative top element */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <div className="w-12 h-px bg-gradient-to-r from-transparent to-purple-300"></div>
        <Sparkles className="w-4 h-4 text-purple-400 animate-twinkle" />
        <Icon className="w-7 h-7 text-pink-500" />
        <Sparkles className="w-4 h-4 text-purple-400 animate-twinkle" style={{ animationDelay: '500ms' }} />
        <div className="w-12 h-px bg-gradient-to-l from-transparent to-purple-300"></div>
      </div>
      
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-stone-800 mb-4 tracking-wide">
        {title}
      </h2>
      {subtitle && (
        <p className="font-body text-stone-500 text-base md:text-lg max-w-xl mx-auto italic">
          {subtitle}
        </p>
      )}
    </div>
  );
});

// ============================================
// HERO SECTION
// ============================================

const HeroSection = memo(() => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Layered Background for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50 via-pink-50/80 to-purple-50/60"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-amber-50/20"></div>
      
      {/* Subtle organic pattern */}
      <div className="absolute inset-0 opacity-[0.15]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(ellipse at 30% 20%, rgba(255,182,193,0.4) 0%, transparent 50%),
                           radial-gradient(ellipse at 70% 80%, rgba(221,214,254,0.3) 0%, transparent 50%),
                           radial-gradient(ellipse at 50% 50%, rgba(254,205,211,0.2) 0%, transparent 70%)`,
        }}></div>
      </div>

      {/* Floating Decorative Elements - scattered naturally */}
      <FloatingHeart className="top-[8%] left-[8%]" size={28} delay={0} />
      <FloatingFlower className="top-[15%] right-[12%]" size={22} delay={400} />
      <FloatingHeart className="top-[25%] left-[3%]" size={18} delay={800} />
      <FloatingSparkle className="top-[12%] left-[25%]" size={20} delay={200} />
      <FloatingHeart className="bottom-[35%] left-[12%]" size={24} delay={1200} />
      <FloatingFlower className="top-[45%] right-[6%]" size={20} delay={600} />
      <FloatingSparkle className="top-[35%] right-[20%]" size={18} delay={1000} />
      <FloatingHeart className="bottom-[25%] right-[15%]" size={32} delay={1400} />
      <FloatingFlower className="bottom-[18%] left-[20%]" size={24} delay={1600} />
      <FloatingSparkle className="bottom-[40%] right-[28%]" size={16} delay={1800} />

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 md:px-8 max-w-4xl mx-auto">
        {/* Elegant Frame */}
        <div className="relative p-10 md:p-14 lg:p-20">
          {/* Decorative Corner Flourishes */}
          <div className="absolute top-0 left-0 w-20 h-20">
            <div className="absolute top-0 left-0 w-16 h-px bg-gradient-to-r from-pink-400/60 to-transparent"></div>
            <div className="absolute top-0 left-0 h-16 w-px bg-gradient-to-b from-pink-400/60 to-transparent"></div>
            <Flower2 className="absolute top-1 left-1 w-4 h-4 text-pink-400/50" />
          </div>
          <div className="absolute top-0 right-0 w-20 h-20">
            <div className="absolute top-0 right-0 w-16 h-px bg-gradient-to-l from-pink-400/60 to-transparent"></div>
            <div className="absolute top-0 right-0 h-16 w-px bg-gradient-to-b from-pink-400/60 to-transparent"></div>
            <Flower2 className="absolute top-1 right-1 w-4 h-4 text-pink-400/50" />
          </div>
          <div className="absolute bottom-0 left-0 w-20 h-20">
            <div className="absolute bottom-0 left-0 w-16 h-px bg-gradient-to-r from-pink-400/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 h-16 w-px bg-gradient-to-t from-pink-400/60 to-transparent"></div>
            <Flower2 className="absolute bottom-1 left-1 w-4 h-4 text-pink-400/50" />
          </div>
          <div className="absolute bottom-0 right-0 w-20 h-20">
            <div className="absolute bottom-0 right-0 w-16 h-px bg-gradient-to-l from-pink-400/60 to-transparent"></div>
            <div className="absolute bottom-0 right-0 h-16 w-px bg-gradient-to-t from-pink-400/60 to-transparent"></div>
            <Flower2 className="absolute bottom-1 right-1 w-4 h-4 text-pink-400/50" />
          </div>

          {/* Greeting */}
          <div className={`transition-all duration-1000 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <p className="font-script text-2xl md:text-3xl lg:text-4xl text-pink-500 mb-3">
              {HERO.greeting}
            </p>
          </div>

          {/* Main Name - the star of the show */}
          <h1 className={`font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl text-stone-800 mb-6 leading-none tracking-tight transition-all duration-1000 delay-400 ${loaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'}`}>
            {BIRTHDAY_PERSON.name}
          </h1>

          {/* Age celebration */}
          <div className={`flex items-center justify-center gap-3 md:gap-5 mb-8 transition-all duration-1000 delay-600 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className="h-px w-10 md:w-16 bg-gradient-to-r from-transparent via-rose-300 to-rose-300"></div>
            <div className="flex items-center gap-2 md:gap-3 px-4 py-2 bg-white/50 backdrop-blur-sm rounded-full border border-pink-200/50">
              <Star className="w-4 h-4 text-amber-400" fill="currentColor" />
              <span className="font-display text-lg md:text-xl text-stone-700">
                {HERO.celebratingText} {BIRTHDAY_PERSON.age} {HERO.yearsText}
              </span>
              <Star className="w-4 h-4 text-amber-400" fill="currentColor" />
            </div>
            <div className="h-px w-10 md:w-16 bg-gradient-to-l from-transparent via-rose-300 to-rose-300"></div>
          </div>

          {/* Date */}
          <p className={`font-body text-stone-500 text-base md:text-lg tracking-widest uppercase transition-all duration-1000 delay-800 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            {BIRTHDAY_PERSON.date}
          </p>

          {/* Decorative Hearts */}
          <div className={`flex items-center justify-center gap-2 mt-10 transition-all duration-1000 delay-1000 ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
            <Heart className="w-3 h-3 text-pink-300" fill="currentColor" />
            <Heart className="w-4 h-4 text-pink-400" fill="currentColor" />
            <Heart className="w-6 h-6 text-pink-500 animate-heartbeat" fill="currentColor" />
            <Heart className="w-4 h-4 text-pink-400" fill="currentColor" />
            <Heart className="w-3 h-3 text-pink-300" fill="currentColor" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-1200 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex flex-col items-center gap-3 text-stone-400">
          <span className="font-body text-xs tracking-[0.2em] uppercase">Descubre más</span>
          <div className="w-px h-8 bg-gradient-to-b from-stone-300 to-transparent"></div>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </div>
    </header>
  );
});

// ============================================
// PHOTO GALLERY
// ============================================

const PhotoCard = memo(({ photo, index, onClick }) => {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.2 });
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <article
      ref={ref}
      onClick={() => onClick(photo)}
      className={`group cursor-pointer transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="relative bg-white p-3 md:p-4 rounded-sm shadow-lg image-hover ornate-frame">
        {/* Photo Container */}
        <div className="relative overflow-hidden aspect-[4/3]">
          {/* Loading Skeleton */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-purple-100 animate-pulse"></div>
          )}
          
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            style={{ filter: 'sepia(0.05)' }}
          />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        {/* Caption */}
        <div className="mt-3 md:mt-4 text-center">
          <p className="font-script text-lg md:text-xl text-stone-700">
            {photo.caption}
          </p>
        </div>

        {/* Corner Decorations */}
        <div className="absolute -top-1 -left-1 w-6 h-6">
          <Heart className="w-4 h-4 text-pink-400 opacity-60" fill="currentColor" />
        </div>
        <div className="absolute -bottom-1 -right-1 w-6 h-6">
          <Heart className="w-4 h-4 text-pink-400 opacity-60" fill="currentColor" />
        </div>
      </div>
    </article>
  );
});

const Lightbox = memo(({ photo, onClose }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-fadeInScale"></div>
      
      {/* Content */}
      <div 
        className="relative z-10 max-w-4xl w-full animate-fadeInScale"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white/80 hover:text-white transition-colors p-2"
          aria-label="Close lightbox"
        >
          <X className="w-8 h-8" />
        </button>

        {/* Image */}
        <div className="bg-white p-3 md:p-4 rounded-sm shadow-2xl">
          <img
            src={photo.src}
            alt={photo.alt}
            className="w-full h-auto max-h-[70vh] object-contain"
          />
          <p className="text-center font-script text-xl md:text-2xl text-stone-700 mt-4">
            {photo.caption}
          </p>
        </div>
      </div>
    </div>
  );
});

const PhotoGallery = memo(() => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section className="py-20 md:py-28 lg:py-36 bg-gradient-to-b from-white via-rose-50/20 to-purple-50/30" id="gallery">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeader 
          icon={Camera}
          title={GALLERY_SECTION.title}
          subtitle={GALLERY_SECTION.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
          {PHOTOS.map((photo, index) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              index={index}
              onClick={setSelectedPhoto}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <Lightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      )}
    </section>
  );
});

// ============================================
// MUSIC PLAYER
// ============================================

const MusicPlayer = memo(() => {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="py-20 md:py-28 lg:py-36 relative overflow-hidden" id="music">
      {/* Layered Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50/80 via-pink-50 to-rose-50/80"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-white/50 to-transparent"></div>
      
      {/* Floating Musical Elements */}
      <Music className="absolute top-[10%] left-[5%] w-8 h-8 text-purple-300 opacity-30 animate-gentleFloat" />
      <Music className="absolute top-[30%] right-[8%] w-6 h-6 text-pink-300 opacity-25 animate-gentleFloat2" style={{ animationDelay: '1s' }} />
      <Music className="absolute bottom-[20%] left-[10%] w-7 h-7 text-purple-300 opacity-20 animate-gentleFloat" style={{ animationDelay: '2s' }} />
      <FloatingFlower className="top-[15%] right-[20%]" size={18} delay={500} />
      <FloatingSparkle className="bottom-[35%] left-[15%]" size={16} delay={1200} />
      <Sparkles className="absolute top-[20%] right-[15%] w-6 h-6 text-pink-400 opacity-30 animate-twinkle" />
      <Sparkles className="absolute bottom-[30%] right-[5%] w-5 h-5 text-purple-400 opacity-25 animate-twinkle" style={{ animationDelay: '1.5s' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8">
        <SectionHeader 
          icon={Music}
          title={MUSIC.title}
          subtitle={MUSIC.subtitle}
        />

        {/* Music Card */}
        <div 
          ref={ref}
          className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        >
          <div className="relative bg-white/80 backdrop-blur-sm p-8 md:p-12 lg:p-14 rounded-3xl shadow-xl border border-white/50">
            {/* Corner Flourishes */}
            <div className="absolute top-5 left-5">
              <Flower2 className="w-5 h-5 text-rose-400 opacity-50" />
            </div>
            <div className="absolute top-5 right-5">
              <Flower2 className="w-5 h-5 text-rose-400 opacity-50" />
            </div>
            <div className="absolute bottom-5 left-5">
              <Flower2 className="w-5 h-5 text-rose-400 opacity-50" />
            </div>
            <div className="absolute bottom-5 right-5">
              <Flower2 className="w-5 h-5 text-rose-400 opacity-50" />
            </div>

            {/* Personal Message */}
            <p className="font-body text-stone-600 text-center text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed whitespace-pre-line">
              {MUSIC.message}
            </p>

            {/* Spotify Embed */}
            <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <iframe
                src={MUSIC.spotifyEmbedUrl}
                width="100%"
                height="352"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Birthday Playlist"
                style={{ borderRadius: '12px' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

// ============================================
// MESSAGE CARDS
// ============================================

const colorVariants = {
  rose: {
    bg: 'bg-gradient-to-br from-rose-50 to-pink-50',
    border: 'border-rose-200/60',
    avatar: 'bg-gradient-to-br from-rose-200 to-pink-200 text-rose-700'
  },
  purple: {
    bg: 'bg-gradient-to-br from-purple-50 to-violet-50',
    border: 'border-purple-200/60',
    avatar: 'bg-gradient-to-br from-purple-200 to-violet-200 text-purple-700'
  },
  pink: {
    bg: 'bg-pink-50',
    border: 'border-pink-200',
    avatar: 'bg-pink-200 text-pink-700'
  },
  amber: {
    bg: 'bg-gradient-to-br from-amber-50 to-orange-50',
    border: 'border-amber-200/60',
    avatar: 'bg-gradient-to-br from-amber-200 to-orange-200 text-amber-700'
  },
  pink: {
    bg: 'bg-gradient-to-br from-pink-50 to-rose-50',
    border: 'border-pink-200/60',
    avatar: 'bg-gradient-to-br from-pink-200 to-rose-200 text-pink-700'
  }
};

const MessageCard = memo(({ message, index, isLong }) => {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.2 });
  const colors = colorVariants[message.color] || colorVariants.rose;
  const isEmoji = message.avatar.length <= 2 && /\p{Emoji}/u.test(message.avatar);

  return (
    <article
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${isLong ? 'md:col-span-2 lg:col-span-3' : ''}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className={`h-full ${colors.bg} ${colors.border} border rounded-2xl p-6 md:p-8 shadow-md card-hover relative overflow-hidden`}>
        {/* Subtle corner accent */}
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/30 rounded-full blur-2xl"></div>
        
        {/* Top Flourish */}
        <div className="absolute top-4 right-4">
          <Flower2 className="w-4 h-4 text-pink-400 opacity-40" />
        </div>

        {/* Avatar & Name */}
        <div className="flex items-center gap-4 mb-5">
          <div className={`w-12 h-12 rounded-full ${isEmoji ? 'bg-white/60' : colors.avatar} flex items-center justify-center font-display font-semibold shadow-sm ${isEmoji ? 'text-2xl' : 'text-sm'}`}>
            {message.avatar}
          </div>
          <h3 className="font-display text-xl text-stone-800">
            {message.name}
          </h3>
        </div>

        {/* Message - whitespace-pre-line preserves line breaks */}
        <p className={`font-body text-stone-600 leading-relaxed italic whitespace-pre-line ${isLong ? 'md:columns-2 md:gap-8' : ''}`}>
          "{message.message}"
        </p>

        {/* Bottom Heart */}
        <div className="flex justify-end mt-5">
          <Heart className="w-4 h-4 text-pink-400 opacity-60" fill="currentColor" />
        </div>
      </div>
    </article>
  );
});

const MessagesSection = memo(() => {
  // Messages longer than 400 characters get full-width treatment
  const LONG_MESSAGE_THRESHOLD = 400;
  
  return (
    <section className="py-20 md:py-28 lg:py-36 bg-gradient-to-b from-white to-rose-50/30" id="messages">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeader 
          icon={MessageCircle}
          title={MESSAGES_SECTION.title}
          subtitle={MESSAGES_SECTION.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {MESSAGES.map((message, index) => (
            <MessageCard 
              key={message.id} 
              message={message} 
              index={index} 
              isLong={message.message.length > LONG_MESSAGE_THRESHOLD}
            />
          ))}
        </div>
      </div>
    </section>
  );
});

// ============================================
// CLOSING SECTION
// ============================================

const ClosingSection = memo(() => {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="py-24 md:py-32 lg:py-40 relative overflow-hidden" id="closing">
      {/* Layered Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-pink-100 via-purple-50/80 to-rose-50"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-white/40"></div>
      
      {/* Floating Elements */}
      <FloatingHeart className="top-[10%] left-[8%]" size={28} delay={0} />
      <FloatingFlower className="top-[20%] right-[12%]" size={22} delay={600} />
      <FloatingHeart className="top-[35%] left-[5%]" size={20} delay={1200} />
      <FloatingSparkle className="top-[15%] right-[25%]" size={18} delay={400} />
      <FloatingHeart className="bottom-[25%] right-[10%]" size={24} delay={800} />
      <FloatingFlower className="bottom-[15%] left-[15%]" size={20} delay={1400} />
      <FloatingSparkle className="bottom-[35%] right-[20%]" size={16} delay={1000} />

      <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-8 text-center">
        <div 
          ref={ref}
          className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        >
          {/* Decorative Heart Icon */}
          <div className="flex justify-center mb-10">
            <div className="relative">
              <div className="absolute inset-0 bg-pink-200 rounded-full blur-xl opacity-40 animate-pulseGlow"></div>
              <Heart className="relative w-16 h-16 md:w-20 md:h-20 text-pink-500 animate-heartbeat" fill="currentColor" />
              <Sparkles className="absolute -top-1 -right-1 w-6 h-6 text-purple-400 animate-twinkle" />
              <Flower2 className="absolute -bottom-1 -left-1 w-5 h-5 text-rose-400 opacity-70" />
            </div>
          </div>

          {/* Personal Love Letter */}
          <p className="font-display text-xl md:text-2xl lg:text-3xl text-stone-700 leading-relaxed mb-12 whitespace-pre-line">
            {CLOSING.message}
          </p>

          {/* Elegant Signature Divider */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-pink-300"></div>
            <Heart className="w-3 h-3 text-pink-400" fill="currentColor" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-pink-300"></div>
          </div>

          {/* Signature */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="font-body text-stone-500 text-lg mb-3 italic">
              {FROM.signOff}
            </p>
            <p className="font-script text-4xl md:text-5xl text-pink-600">
              {FROM.name}
            </p>
          </div>

          {/* Final Hearts - cascade effect */}
          <div className={`flex justify-center items-end gap-2 mt-12 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
            <Heart className="w-3 h-3 text-pink-300" fill="currentColor" />
            <Heart className="w-4 h-4 text-pink-400" fill="currentColor" />
            <Heart className="w-6 h-6 text-pink-500" fill="currentColor" />
            <Heart className="w-8 h-8 text-pink-500 animate-heartbeat" fill="currentColor" />
            <Heart className="w-6 h-6 text-pink-500" fill="currentColor" />
            <Heart className="w-4 h-4 text-pink-400" fill="currentColor" />
            <Heart className="w-3 h-3 text-pink-300" fill="currentColor" />
          </div>
        </div>
      </div>
    </section>
  );
});

// ============================================
// FOOTER
// ============================================

const Footer = memo(() => (
  <footer className="py-10 bg-gradient-to-b from-stone-800 to-stone-900 text-center">
    <div className="flex items-center justify-center gap-2 text-stone-400 mb-3">
      <span className="font-body text-sm">Hecho con</span>
      <Heart className="w-4 h-4 text-pink-500 animate-heartbeat" fill="currentColor" />
      <span className="font-body text-sm">para {BIRTHDAY_PERSON.name}</span>
    </div>
    <p className="font-body text-stone-500 text-xs tracking-wide">
      {BIRTHDAY_PERSON.date}
    </p>
  </footer>
));

// ============================================
// MAIN APP
// ============================================

function App() {
  return (
    <div className="min-h-screen bg-[#FFFBF8]">
      <HeroSection />
      <OrnateDivider />
      <PhotoGallery />
      <OrnateDivider />
      <MusicPlayer />
      <OrnateDivider />
      <MessagesSection />
      <OrnateDivider />
      <ClosingSection />
      <Footer />
    </div>
  );
}

export default App;