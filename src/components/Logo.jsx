// Official logo: drop your file into src/assets/ named  logo.png | logo.svg | logo.webp | logo.jpg
// It is used as-is (no recolouring, original proportions). Until then, a plain text wordmark shows.
const found = import.meta.glob('../assets/logo.{png,svg,webp,jpg,jpeg}', { eager: true, import: 'default' })
const logoSrc = Object.values(found)[0]

export default function Logo({ className = 'h-11' }) {
  if (logoSrc) {
    return <img src={logoSrc} alt="Katha & Compass" className={`${className} w-auto object-contain`} />
  }
  return (
    <span className="font-serif text-2xl font-semibold leading-none tracking-wide text-forest">
      Katha <em className="font-normal text-terracotta">&amp;</em> Compass
    </span>
  )
}
