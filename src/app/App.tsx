export default function App() {
  const menuItems = [
    {
      name: 'Chicken Tikka',
      price: '₹440',
      image:
        'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1200&auto=format&fit=crop',
      category: 'Tandoori Special',
    },
    {
      name: 'Murgh Makhani',
      price: '₹465',
      image:
        'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200&auto=format&fit=crop',
      category: 'Main Course',
    },
    {
      name: 'Chicken Biryani',
      price: '₹375',
      image:
        'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=1200&auto=format&fit=crop',
      category: 'Biryani',
    },
    {
      name: 'Honey Chilli Potato',
      price: '₹340',
      image:
        'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=1200&auto=format&fit=crop',
      category: 'Starters',
    },
    {
      name: 'Signature Cocktail',
      price: '₹349',
      image:
        'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200&auto=format&fit=crop',
      category: 'Bar Menu',
    },
    {
      name: 'Revolve Special Platter',
      price: '₹875',
      image:
        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop',
      category: 'Chef Special',
    },
  ]

  const gallery = [
    'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=1200&auto=format&fit=crop',
  ]

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-yellow-400 selection:text-black">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-widest text-yellow-400">
            REVOLVE
          </h1>

          <nav className="hidden md:flex gap-8 text-sm uppercase tracking-wide text-gray-300">
            <a href="#home" className="hover:text-yellow-400 transition">
              Home
            </a>
            <a href="#menu" className="hover:text-yellow-400 transition">
              Menu
            </a>
            <a href="#gallery" className="hover:text-yellow-400 transition">
              Gallery
            </a>
            <a href="#contact" className="hover:text-yellow-400 transition">
              Contact
            </a>
          </nav>

          <button className="bg-yellow-400 text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition">
            Book Table
          </button>
        </div>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center text-center overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black"
      >
        <img
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2000&auto=format&fit=crop"
          alt="Restaurant ambience"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="relative z-10 px-6 max-w-4xl">
          <p className="uppercase tracking-[0.4em] text-yellow-400 mb-6 text-sm">
            Luxury Rooftop Dining • Cocktails • Live Vibes
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            Revolve
            <span className="block text-yellow-400">Bar & Kitchen</span>
          </h2>

          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Experience handcrafted cocktails, chef-curated dishes, rooftop ambience, and unforgettable nights in the heart of Dharamshala.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-yellow-400 text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition">
              Explore Menu
            </button>

            <button className="border border-white/30 px-8 py-4 rounded-full hover:bg-white/10 transition">
              View Gallery
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-yellow-400 uppercase tracking-[0.3em] mb-4 text-sm">
              About Us
            </p>

            <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Where Food,
              <span className="text-yellow-400"> Music & Nights</span> Meet.
            </h3>

            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Revolve Bar & Kitchen offers a premium dining and nightlife experience in the heart of Dharamshala.
              Enjoy signature cocktails, rooftop vibes, live music, and curated food experiences.
            </p>

            <button className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
              Learn More
            </button>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop"
              alt="Cocktail"
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-yellow-400 uppercase tracking-[0.3em] mb-4 text-sm">
              Signature Menu
            </p>

            <h3 className="text-4xl md:text-5xl font-bold">
              Signature Menu & Cocktails
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 hover:-translate-y-2 transition duration-300"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-72 object-cover"
                />

                <div className="p-6">
                  <div className="mb-3">
                    <p className="text-yellow-400 uppercase tracking-[0.2em] text-xs mb-2">
                      {item.category}
                    </p>

                    <div className="flex items-center justify-between gap-4 mb-4">
                      <h4 className="text-2xl font-bold">{item.name}</h4>

                      <span className="text-yellow-400 font-bold text-lg">
                        {item.price}
                      </span>
                    </div>

                    <p className="text-gray-400 leading-relaxed">
                      Inspired by the actual Revolve menu with premium presentation and elevated dining aesthetics.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-yellow-400 uppercase tracking-[0.3em] mb-4 text-sm">
              Gallery
            </p>

            <h3 className="text-4xl md:text-5xl font-bold">
              Atmosphere & Experiences
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gallery.map((img, index) => (
              <div key={index} className="overflow-hidden rounded-3xl group">
                <img
                  src={img}
                  alt="Gallery"
                  className="w-full h-[350px] object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-yellow-400 uppercase tracking-[0.3em] mb-4 text-sm">
            Reviews
          </p>

          <h3 className="text-4xl md:text-5xl font-bold mb-12">
            Dharamshala Nightlife Experience
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-zinc-900 border border-white/10 rounded-3xl p-8"
              >
                <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>

                <p className="text-gray-300 leading-relaxed mb-6">
                  A perfect combination of rooftop vibes, delicious food, live music, and premium cocktail experience.
                </p>

                <h4 className="font-bold">Guest Review</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-yellow-400 uppercase tracking-[0.3em] mb-4 text-sm">
              Contact
            </p>

            <h3 className="text-4xl md:text-5xl font-bold mb-6">
              Visit Revolve Tonight
            </h3>

            <div className="space-y-6 text-gray-300 text-lg">
              <div>
                <p className="text-white font-semibold mb-1">Address</p>
                <p>
                  2nd Floor, above Royal Enfield Showroom, Sidhpur,
                  Dharamshala, Himachal Pradesh
                </p>
              </div>

              <div>
                <p className="text-white font-semibold mb-1">Phone</p>
                <p>+91 98168 75428</p>
              </div>

              <div>
                <p className="text-white font-semibold mb-1">Opening Hours</p>
                <p>12:00 PM – 11:00 PM</p>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
                Call Now
              </button>

              <button className="border border-white/20 px-6 py-3 rounded-full hover:bg-white/10 transition">
                Instagram
              </button>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-white/10 h-[400px]">
            <iframe
              title="Google Map"
              src="https://www.google.com/maps?q=32.1916348,76.3507062&z=15&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-6 text-center text-gray-500">
        <p>© 2026 Revolve Bar & Kitchen — Luxury rooftop dining experience in Dharamshala.</p>
      </footer>
    </div>
  )
}