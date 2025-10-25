import { Instagram, CheckCircle2 } from 'lucide-react';
import { useEffect, useRef } from 'react';

function App() {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    let scrollAmount = 0;
    const scrollStep = 1;
    const scrollInterval = 30;

    const scroll = () => {
      scrollAmount += scrollStep;
      carousel.scrollLeft = scrollAmount;

      if (scrollAmount >= carousel.scrollWidth / 2) {
        scrollAmount = 0;
        carousel.scrollLeft = 0;
      }
    };

    const interval = setInterval(scroll, scrollInterval);

    return () => clearInterval(interval);
  }, []);

  const images = [
    'https://media.discordapp.net/attachments/1188518260254191626/1428960994847359096/photo.jpg?ex=68f46721&is=68f315a1&hm=0b780e3c431ff08bbf0410f47af14088f990876b2a467f9e91c2c1e27ae51295&=&format=webp&width=568&height=568',
    'https://media.discordapp.net/attachments/1188518260254191626/1428961158815027260/photo3.jpg?ex=68f46749&is=68f315c9&hm=b54197448ec5f5ab76d989670ae44f48bf75b3420588dedab5ff7afc1b44e67d&=&format=webp&width=568&height=568',
    'https://media.discordapp.net/attachments/1188518260254191626/1428961258555838596/photo6.jpg?ex=68f46760&is=68f315e0&hm=85cf7c3c5a6248311a0548fb8d797032ebe0fa501216ce4e2663d1314f389808&=&format=webp&width=568&height=568',
    'https://media.discordapp.net/attachments/1188518260254191626/1428961458967810090/photo4.jpg?ex=68f46790&is=68f31610&hm=39f2fd6c2f1981cb14911312940e4b1534a5fc378397806fd6b0ba4b48c1daa5&=&format=webp&width=568&height=568',
    'https://media.discordapp.net/attachments/1188518260254191626/1428961651310330027/photo5.jpg?ex=68f467be&is=68f3163e&hm=32ea25fe1fccc5a0bc3a53e1a617444e5d2f9bd43693a72aadb0cbbd3a4e40a6&=&format=webp&width=568&height=568',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex items-center justify-center p-4">
      <div className="fixed top-0 left-0 w-96 h-96 bg-yellow-600/10 rounded-full filter blur-3xl animate-pulse"></div>
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 w-full max-w-2xl bg-black/80 backdrop-blur-xl rounded-3xl border-2 border-yellow-600/30 shadow-2xl shadow-yellow-600/20 overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-transparent via-yellow-600 to-transparent"></div>

        <div className="p-8 md:p-12">
          <div className="mb-8 animate-fadeIn">
            <img
              src="/imp.jpeg"
              alt="Imperium Multimarcas SC"
              className="w-48 h-48 object-contain mx-auto drop-shadow-2xl"
            />
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-center mb-3 gold-gradient tracking-wide">
            IMPERIUM MULTIMARCAS
          </h1>

          <div className="text-center mb-8 space-y-3">
            <p className="text-lg md:text-xl text-gray-300 font-light">
              O ESTILO DO STREETWEAR
            </p>
            <div className="text-sm md:text-base text-gray-300 space-y-2">
              <p className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                Roupas exclusivas pra quem lidera
              </p>
              <p className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                Entregamos para todo Brasil
              </p>
            </div>
          </div>

          <div className="mb-8 overflow-hidden">
            <div
              ref={carouselRef}
              className="flex gap-4 overflow-x-hidden scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {[...images, ...images].map((img, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-32 h-32 rounded-xl overflow-hidden border-2 border-yellow-600/30 shadow-lg"
                >
                  <img
                    src={img}
                    alt={`Produto ${(index % images.length) + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 mb-8">
            <a
              href="https://wa.me/5521991021631"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 rounded-full text-white font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-green-500/50"
            >
              <svg className="w-7 h-7 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>WhatsApp</span>
            </a>

            <a
              href="https://www.instagram.com/imperium_multimarcassc"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 rounded-full text-white font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/50"
            >
              <Instagram className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              <span>Instagram</span>
            </a>
          </div>

          <div className="flex items-center justify-center gap-3 my-8">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-yellow-600"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-600"></div>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-yellow-600"></div>
          </div>

          <div className="text-center text-gray-500 text-xs">
            <p>© 2025 Imperium Multimarcas SC</p>
          </div>
        </div>

        <div className="h-1 bg-gradient-to-r from-transparent via-yellow-600 to-transparent"></div>
      </div>
    </div>
  );
}

export default App;
