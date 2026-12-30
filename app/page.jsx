import Image from "next/image";

const store = "https://shopee.co.id/angboo.kids";

const products = [
  {
    id: "hair-oil",
    name: "Hair Oil",
    tagline: "Dari helai rambut pertama",
    description: "Angboo Hair Oil membantu menutrisi rambut dan merawat kulit kepala si kecil. Bunda bisa melanjutkan rutinitas ini saat rambutnya sudah tumbuh lebat dan panjang.",
    image: "/images/hair-oil.webp",
    details: [["Bahan pilihan", "Minyak kemiri dan jojoba"], ["Aroma", "Lavender"], ["Kemasan", "Botol 60 ml"]],
  },
  {
    id: "faver-balm",
    name: "Faver Balm",
    tagline: "Hangat sebelum tidur",
    description: "Angboo Faver Balm memberi sensasi hangat yang lembut saat si kecil bersiap untuk tidur. Bunda bisa menikmati momen mengusap punggungnya tanpa perlu menyiapkan baluran sendiri.",
    image: "/images/faver-balm.webp",
    details: [["Bahan pilihan", "Ekstrak bawang merah dan serai"], ["Aroma", "Serai"], ["Kemasan", "Tube 20 g"]],
  },
];

function Arrow({ diagonal = false }) {
  return diagonal
    ? <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" /></svg>
    : <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>;
}

function Heart() {
  return <svg viewBox="0 0 48 46" fill="none" aria-hidden="true"><path d="M24 41C19 36 3 25 3 14 3 3 17 1 24 13 31 1 45 3 45 14c0 11-16 22-21 27Z" /></svg>;
}

function Brand() {
  return <Image className="brand-image" src="/images/logo.webp" alt="Angboo" width={910} height={403} unoptimized />;
}

function StoreLink({ children, light = false }) {
  return <a className={light ? "button button-light" : "button"} href={store} target="_blank" rel="noopener noreferrer">{children}<Arrow diagonal /></a>;
}

function ProductSection({ product, index }) {
  return (
    <section className={`product-section ${index % 2 ? "product-reverse" : ""}`} id={product.id}>
      <div className="container product-grid">
        <div className="product-photo">
          <Image src={product.image} alt={`Kemasan Angboo ${product.name}`} fill unoptimized />
        </div>
        <div className="product-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> Produk 0{index + 1}</div>
          <h2>{product.name}</h2>
          <h3>{product.tagline}</h3>
          <p>{product.description}</p>
          <dl className="details">
            {product.details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <StoreLink>Lihat {product.name} di Shopee</StoreLink>
          <small>Ikuti petunjuk penggunaan dan anjuran usia pada kemasan.</small>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#beranda" className="brand" aria-label="Angboo, kembali ke beranda"><Brand /></a>
          <nav aria-label="Navigasi utama">
            <a href="#tentang">Tentang</a>
            <a href="#hair-oil">Hair Oil</a>
            <a href="#faver-balm">Faver Balm</a>
          </nav>
          <StoreLink>Official Store</StoreLink>
        </div>
      </header>
      <main>
        <section className="hero" id="beranda">
          <div className="hero-visual">
            <Image className="hero-image" src="/images/hero.webp" alt="Bunda memeluk si kecil" fill priority unoptimized />
            <svg className="hero-wave" viewBox="0 0 1440 52" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12C190 64 315 -5 517 15S812 55 1040 19 1310 1 1440 13V52H0Z" /></svg>
          </div>
          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> Profil Angboo</div>
              <h1>Tumboo with<br /><span>Angboo</span></h1>
              <div className="hero-underline" aria-hidden="true" />
              <p>Perawatan bayi dan anak, dari helai rambut pertama hingga pelukan hangat sebelum tidur.</p>
              <a className="button" href="#produk">Jelajahi produk <Arrow /></a>
            </div>
          </div>
        </section>
        <section className="about section-pad" id="tentang">
          <div className="container about-grid">
            <div className="about-photo">
              <Image src="/images/collection.webp" alt="Angboo Hair Oil dan Faver Balm dengan bahan pilihannya" fill unoptimized />
            </div>
            <div className="about-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> Tentang kami</div>
              <h2>Apa itu <span>Angboo?</span></h2>
              <p>Angboo adalah merek perawatan bayi dan anak yang terinspirasi dari kebiasaan keluarga Indonesia merawat si kecil di rumah.</p>
              <p>Dulu, keluarga mengolah kemiri untuk merawat rambut dan menyiapkan baluran bawang merah untuk memberi rasa hangat. Angboo membawa dua kebiasaan ini ke dalam rutinitas Bunda lewat Hair Oil dan Faver Balm.</p>
              <div className="family-note">
                <div className="heart-icon"><Heart /></div>
                <div><h3>Dekat dengan keluarga</h3><p>Melalui Shopee dan TikTok Shop, Angboo bekerja sama dengan kreator dan host live untuk memperkenalkan bahan, kegunaan, dan cara memilih produk sesuai kebutuhan si kecil.</p></div>
              </div>
            </div>
          </div>
        </section>
        <div id="produk">
          <div className="container products-heading">
            <div className="eyebrow"><span className="eyebrow-line" /> Koleksi Angboo <span className="eyebrow-line" /></div>
            <h2>Kenali produk kami</h2>
          </div>
          {products.map((product, index) => <ProductSection key={product.id} product={product} index={index} />)}
        </div>
        <section className="store-section">
          <div className="container store-inner">
            <div><div className="eyebrow">Angboo Official Store</div><h2>Temukan Angboo di Shopee</h2></div>
            <StoreLink light>Kunjungi Official Store</StoreLink>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner"><a href="#beranda" className="brand"><Brand /></a><span>Perawatan bayi dan anak</span><a href={store} target="_blank" rel="noopener noreferrer">shopee.co.id/angboo.kids</a></div>
      </footer>
    </>
  );
}
