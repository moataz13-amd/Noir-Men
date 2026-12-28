import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { Button, EmptyState, Breadcrumb } from '../../components/ui/UI';
import { IconHeart } from '../../components/ui/Icons';
import { money } from '../../utils/helpers';
import { WishlistButton } from '../../components/product/ProductBits';

export default function WishlistPage() {
  const { wishlistProducts, addToCart } = useStore();

  if (!wishlistProducts.length) {
    return (
      <EmptyState
        icon={<IconHeart size={36} />}
        title="No saved pieces yet"
        sub="Tap the heart on any garment to curate your private wishlist."
        action={
          <Button to="/shop" variant="primary">
            Discover collection
          </Button>
        }
      />
    );
  }

  return (
    <div className="container">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />
      <div className="page-head" style={{ paddingTop: 8 }}>
        <h1 className="page-title">Wishlist</h1>
        <p className="page-sub">
          {wishlistProducts.length} saved {wishlistProducts.length === 1 ? 'piece' : 'pieces'}
        </p>
      </div>
      <section className="section-tight" style={{ paddingTop: 8 }}>
        {wishlistProducts.map((p) => (
          <div className="wish-row" key={p.slug}>
            <Link to={`/product/${p.slug}`}>
              <img className="wish-img" src={p.img} alt={p.name} />
            </Link>
            <div>
              <Link to={`/product/${p.slug}`} className="cart-name">
                {p.name}
              </Link>
              <div className="cart-var">
                {p.category} · {p.fabric}
              </div>
              <div className="pcard-price">
                <span className={p.isSale ? 'sale' : ''}>{money(p.price)}</span>
                {p.compareAt > 0 && <span className="cmp">{money(p.compareAt)}</span>}
              </div>
            </div>
            <Button
              variant="ghost"
              className="btn-sm"
              onClick={() => addToCart(p.slug, p.colors[0], p.sizes[0], 1)}
              disabled={p.stock === 0}
            >
              {p.stock === 0 ? 'Sold out' : 'Add to bag'}
            </Button>
            <WishlistButton slug={p.slug} />
          </div>
        ))}
      </section>
    </div>
  );
}
