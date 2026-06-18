function WishlistSection({ products, onToggleWishlist }) {
  return (
    <section id="wishlist" className="wishlist-section" aria-labelledby="wishlist-title">
      <div className="section-heading wishlist-heading">
        <div>
          <p className="eyebrow">Wishlist</p>
          <h2 id="wishlist-title">찜한 상품</h2>
        </div>
        <p>총 {products.length}개 상품을 찜했습니다.</p>
      </div>

      {products.length > 0 ? (
        <div className="wishlist-grid">
          {products.map((product) => (
            <article className="wishlist-item" key={product.id}>
              <img src={product.image} alt={product.name} />
              <div>
                <p>{product.category}</p>
                <h3>{product.name}</h3>
                <span>{product.price}</span>
              </div>
              <button type="button" onClick={() => onToggleWishlist(product.id)}>
                찜 해제
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <strong>찜한 상품이 없습니다.</strong>
          <p>상품 카드의 하트 버튼을 눌러 관심 상품을 저장해보세요.</p>
        </div>
      )}
    </section>
  )
}

export default WishlistSection
