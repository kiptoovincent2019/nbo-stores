import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
  Phone,
  MessageCircle,
  Camera,
  MapPin,
  Sparkles,
} from 'lucide-react'

type Category = 'All' | 'Dolly Shoes' | 'Heels' | 'Sandals' | 'Flats'

type Product = {
  id: number
  name: string
  category: Exclude<Category, 'All'>
  image: string
  description: string
  featured?: boolean
}

const BUSINESS_WHATSAPP = '254717452095'
const BUSINESS_PHONE = '+254700000000'

const products: Product[] = [
  {
    id: 1,
    name: 'Classic Dolly Shoes',
    category: 'Dolly Shoes',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=85',
    description: 'An elegant everyday footwear style.',
    featured: true,
  },
  {
    id: 2,
    name: 'Elegant Heels',
    category: 'Heels',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=85',
    description: 'A sophisticated look for special occasions.',
  },
  {
    id: 3,
    name: 'Everyday Sandals',
    category: 'Sandals',
    image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&q=85',
    description: 'A relaxed style for everyday wear.',
  },
  {
    id: 4,
    name: 'Ladies Flats',
    category: 'Flats',
    image: 'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?w=800&q=85',
    description: 'Simple styling with everyday versatility.',
  },
  {
    id: 5,
    name: 'Fashion Collection',
    category: 'Heels',
    image: 'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=800&q=85',
    description: 'A fashionable addition to your wardrobe.',
  },
  {
    id: 6,
    name: 'Casual Footwear',
    category: 'Sandals',
    image: 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=800&q=85',
    description: 'A versatile look for relaxed occasions.',
  },
  {
    id: 7,
    name: 'Chic Dolly Style',
    category: 'Dolly Shoes',
    image: 'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=800&q=85',
    description: 'A chic footwear inspiration.',
  },
  {
    id: 8,
    name: 'Minimalist Flats',
    category: 'Flats',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=85',
    description: 'A timeless minimalist style.',
  },
]

const categories: Category[] = [
  'All',
  'Dolly Shoes',
  'Heels',
  'Sandals',
  'Flats',
]

function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' || product.category === activeCategory

      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

  const whatsappLink = (productName?: string) => {
    const message = productName
      ? `Hello I ❤️ NBO STORES, I am interested in ${productName}. Please share its availability, sizes and price.`
      : 'Hello I ❤️ NBO STORES, I would like to know more about your footwear collection.'

    if (!BUSINESS_WHATSAPP) return '#contact'

    return `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`
  }

  const phoneLink = BUSINESS_PHONE ? `tel:${BUSINESS_PHONE}` : '#contact'

  const scrollToShop = () => {
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-transparent text-[#29231f]">
      <div className="bg-[#30251f] px-4 py-3 text-center text-[10px] font-medium tracking-[0.16em] text-white sm:text-xs">
  ✨ MERRY CHRISTMAS FROM I ❤️ NBO STORES ✨
  <span className="ml-2 hidden text-[#e4c69a] sm:inline">
    CELEBRATE THE SEASON IN STYLE
  </span>
  </div>

      <header className="sticky top-0 z-50 border-b border-[#eae5df] bg-[#faf8f5]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          <a href="#" className="text-xl font-bold tracking-tight sm:text-2xl">
            I <span className="text-[#ad6750]">❤️</span> NBO
            <span className="ml-1 font-light tracking-[0.15em]">STORES</span>
          </a>

          <nav className="hidden items-center gap-9 text-[11px] font-semibold uppercase tracking-[0.16em] md:flex">
            <a href="#" className="transition hover:text-[#ad6750]">Home</a>
            <a href="#shop" className="transition hover:text-[#ad6750]">Shop</a>
            <a href="#categories" className="transition hover:text-[#ad6750]">Collections</a>
            <a href="#about" className="transition hover:text-[#ad6750]">Our Story</a>
            <a href="#contact" className="transition hover:text-[#ad6750]">Contact</a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              aria-label="Search products"
              onClick={scrollToShop}
              className="hidden sm:block"
            >
              <Search size={19} strokeWidth={1.5} />
            </button>
            <a href="#shop" aria-label="Shop collection">
              <ShoppingBag size={20} strokeWidth={1.5} />
            </a>
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="flex flex-col gap-5 border-t border-[#eae5df] bg-[#faf8f5] px-6 py-6 text-sm md:hidden">
            {['Home', 'Shop', 'Collections', 'Our Story', 'Contact'].map(
              (item) => (
                <a
                  key={item}
                  href={item === 'Home' ? '#' : `#${item === 'Our Story' ? 'about' : item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ),
            )}
          </nav>
        )}
      </header>

      <main>
        <section className="relative mx-auto grid max-w-[1440px] overflow-hidden bg-[#eee7de] md:min-h-[610px] md:grid-cols-2">
          <div className="flex flex-col justify-center px-7 py-16 sm:px-14 md:px-16 lg:px-24 lg:py-24">
            <div className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9b6956]">
              <span className="h-px w-9 bg-[#9b6956]" />
              MERRY CHRISTMAS • SEASON OF GIVING
            </div>

            <h1 className="max-w-xl font-serif text-5xl leading-[1.12] tracking-tight sm:text-6xl lg:text-[76px]">
              Celebrate
              <br />
            <span className="font-normal italic text-[#a76851]">
              Christmas in style.
            </span>
            </h1>

            <p className="mt-7 max-w-md text-sm leading-7 text-[#62564d] sm:text-base">
              Make this festive season special with beautiful Dolly shoes and
              women's footwear styles. Discover something lovely for yourself
              or someone you care about.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                onClick={scrollToShop}
                className="flex items-center gap-4 bg-[#30251f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#a76851]"
              >
                Explore collection <ArrowRight size={16} />
              </button>
              <a href="#about" className="text-xs font-medium underline underline-offset-4">
                Discover our store
              </a>
            </div>

            <div className="mt-14 flex items-center gap-3 text-[10px] uppercase tracking-[0.16em] text-[#82756b]">
              <MapPin size={14} /> Nairobi, Kenya
            </div>
          </div>

          <div className="relative min-h-[360px] overflow-hidden md:min-h-full">
            <img
              src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=1200&q=90"
              alt="Women's fashion footwear inspiration"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute bottom-7 left-7 bg-[#faf6ef]/95 px-6 py-5 shadow-sm backdrop-blur-sm sm:bottom-10 sm:left-10">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a76851]">
            ✨ CHRISTMAS COLLECTION ✨
            </p>
            <p className="mt-2 font-serif text-2xl italic text-[#30251f]">
             Made for your festive moments.
            </p>
            <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-[#9b6956]">
            WITH LOVE FROM I ❤️ NBO STORES
            </p>
          </div>
          </div>
        </section>

        <section id="categories" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14">
          <div className="mb-10 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a76851]">
              FIND YOUR FAVOURITE
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Shop by category</h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#62564d]">
              Explore footwear styles for different moods, moments and occasions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                name: 'Dolly Shoes',
                image: products[0].image,
                category: 'Dolly Shoes' as Category,
              },
              {
                name: 'Heels',
                image: products[1].image,
                category: 'Heels' as Category,
              },
              {
                name: 'Sandals',
                image: products[2].image,
                category: 'Sandals' as Category,
              },
              {
                name: 'Flats',
                image: products[3].image,
                category: 'Flats' as Category,
              },
            ].map((category) => (
              <button
                key={category.name}
                onClick={() => {
                  setActiveCategory(category.category)
                  scrollToShop()
                }}
                className="group text-left"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#eee7de]">
                  <img
                    src={category.image}
                    alt={`${category.name} footwear`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white transition group-hover:bg-[#30251f] group-hover:text-white">
                    <ArrowRight size={17} />
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-xl">{category.name}</h3>
                <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-[#9b6956]">
                  Explore collection
                </p>
              </button>
            ))}
          </div>
        </section>

        <section id="shop" className="bg-[#f0ece6]/90 backdrop-blur-sm py-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a76851]">
                  EXPLORE OUR COLLECTION
                </p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl">The footwear edit</h2>
                <p className="mt-3 text-sm text-[#62564d]">
                  Find a style that speaks to you.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#62564d]">
                <Sparkles size={15} /> Discover something beautiful
              </div>
            </div>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.1em] transition ${
                      activeCategory === category
                        ? 'bg-[#30251f] text-white'
                        : 'border border-[#ded5cb] bg-transparent text-[#6f6258] hover:border-[#30251f]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="flex items-center border-b border-[#c9beb2] py-2">
                <Search size={16} className="text-[#62564d]" />
                <input
                  type="search"
                  placeholder="Find a style..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  className="w-full bg-transparent px-3 text-sm outline-none placeholder:text-[#71645a] sm:w-48"
                  aria-label="Search footwear"
                />
              </div>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <article key={product.id} className="group">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e1d8]">
                    <img
                      src={product.image}
                      alt={`${product.name} illustrative footwear photograph`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    {product.featured && (
                      <span className="absolute left-3 top-3 bg-white px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.15em]">
                        Featured style
                      </span>
                    )}
                    <button
                      aria-label={`Enquire about ${product.name}`}
                      onClick={() => window.location.href = whatsappLink(product.name)}
                      className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white transition hover:bg-[#30251f] hover:text-white"
                    >
                      <Heart size={17} strokeWidth={1.5} />
                    </button>
                  </div>
                  <div className="pt-4">
                    <p className="text-[9px] uppercase tracking-[0.17em] text-[#a76851]">
                      {product.category}
                    </p>
                    <h3 className="mt-2 font-serif text-lg sm:text-xl">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#62564d]">
                      {product.description}
                    </p>
                    <p className="mt-3 text-xs font-semibold text-[#30251f]">
                      Enquire for price
                    </p>
                    <a
                      href={whatsappLink(product.name)}
                      className="mt-4 flex items-center justify-center gap-2 border border-[#30251f] px-3 py-3 text-[9px] font-semibold uppercase tracking-[0.12em] transition hover:bg-[#30251f] hover:text-white"
                    >
                      <MessageCircle size={14} /> Enquire on WhatsApp
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="py-20 text-center">
                <p className="font-serif text-2xl">No styles found.</p>
                <button
                  onClick={() => {
                    setActiveCategory('All')
                    setSearchQuery('')
                  }}
                  className="mt-4 text-sm underline underline-offset-4"
                >
                  View all products
                </button>
              </div>
            )}

            <p className="mt-12 text-center text-[10px] leading-5 text-[#62564d]">
              Product photographs are illustrative. Please contact the store to
              confirm actual products, available sizes and prices.
            </p>
          </div>
        </section>

        <section id="about" className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-24 sm:px-8 md:grid-cols-2 lg:px-20">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&q=85"
              alt="Fashion and personal style inspiration"
              loading="lazy"
              className="aspect-[5/4] w-full object-cover"
            />
          </div>
          <div className="max-w-lg">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a76851]">
              A LITTLE ABOUT US
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
              Your style deserves to shine.
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#62564d]">
              Welcome to I ❤️ NBO STORES, your women's footwear destination in
              Nairobi. We showcase Dolly shoes and a variety of women's footwear
              styles to help you discover something that complements your
              personal style.
            </p>
            <p className="mt-4 text-sm leading-8 text-[#62564d]">
              Browse our collection and contact us directly for product
              availability, sizes and pricing.
            </p>
            <a
              href="#shop"
              className="mt-8 inline-flex items-center gap-4 bg-[#30251f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#a76851]"
            >
              Explore our collection <ArrowRight size={15} />
            </a>
          </div>
        </section>

        <section className="bg-[#30251f] px-5 py-20 text-center text-white">
  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#d6a18c]">
    A SEASON OF STYLE, LOVE & GIVING
  </p>

  <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
  Share the joy of Christmas in style.
  </h2>

  <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#d0c3b9]">
  This Christmas, celebrate yourself and the people you love with
  beautiful footwear. Whether you're an individual customer, retailer
  or boutique owner, you're welcome to explore our collection and
  enquire about available styles, sizes and prices.
  </p>

  <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
    <a
      href={whatsappLink()}
      className="inline-flex items-center justify-center gap-3 bg-[#f5eee6] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#30251f] transition hover:bg-[#d6a18c]"
    >
      <MessageCircle size={17} />
      Tap to order
    </a>

    <a
      href={phoneLink}
      className="inline-flex items-center justify-center gap-3 border border-[#f5eee6] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#f5eee6] hover:text-[#30251f]"
    >
      <Phone size={17} />
      Call to order
    </a>
  </div>

  <p className="mt-6 text-[10px] tracking-wide text-[#d0c3b9]">
    PERSONAL ORDERS • RETAIL ENQUIRIES • BUSINESS CUSTOMERS
  </p>
  </section>
      </main>

      <footer id="contact" className="bg-[#f0ece6]/90 backdrop-blur-sm">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-3 lg:px-14">
          <div>
            <a href="#" className="text-2xl font-bold tracking-tight">
              I <span className="text-[#ad6750]">❤️</span> NBO
              <span className="ml-1 font-light tracking-[0.12em]">STORES</span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-7 text-[#62564d]">
              Discover beautiful women's footwear and find a style that feels
              like you.
            </p>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em]">
              Explore
            </h3>
            <div className="mt-5 flex flex-col gap-4 text-sm text-[#62564d]">
              <a href="#shop" className="hover:text-[#a76851]">Shop collection</a>
              <a href="#categories" className="hover:text-[#a76851]">Categories</a>
              <a href="#about" className="hover:text-[#a76851]">About us</a>
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em]">
              Get in touch
            </h3>
            <div className="mt-5 flex flex-col gap-5 text-sm text-[#62564d]">
              <p className="flex items-center gap-3">
                <MapPin size={17} /> Nairobi, Kenya
              </p>
              <a href={whatsappLink()} className="flex items-center gap-3 hover:text-[#a76851]">
                <MessageCircle size={17} /> WhatsApp enquiries
              </a>
              <a href={phoneLink} className="flex items-center gap-3 hover:text-[#a76851]">
                <Phone size={17} /> Telephone enquiries
              </a>
              <a href="#contact" className="flex items-center gap-3">
                <Camera size={17} /> Social media details coming soon
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#ded6cd] px-5 py-6 text-center text-[10px] tracking-[0.1em] text-[#62564d]">
          © {new Date().getFullYear()} I ❤️ NBO STORES. ALL RIGHTS RESERVED.
          <span className="mt-2 block">Designed with care by VincentAutoTech.</span>
        </div>
      </footer>

      <a
        href={whatsappLink()}
        aria-label="Contact I Love NBO Stores"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#30251f] text-white shadow-xl transition hover:scale-105 hover:bg-[#a76851]"
      >
        <MessageCircle size={25} />
      </a>
    </div>
  )
}

export default App
