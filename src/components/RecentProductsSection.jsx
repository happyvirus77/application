function RecentProductsSection({ products, onOpenProduct }) {
  return (
    <section id="recent-products" className="recent-section" aria-labelledby="recent-title">
      <div className="section-heading wishlist-heading">
        <div>
          <p className="eyebrow">Recently Viewed</p>
          <h2 id="recent-title">최근 본 상품</h2>
        </div>
        <p>최대 5개까지 최신 순으로 저장됩니다.</p>
      </div>

      {products.length > 0 ? (
        <div className="recent-list">
          {products.map((product) => (
            <button
              className="recent-item"
              type="button"
              key={product.id}
              onClick={() => onOpenProduct(product)}
            >
              <img src={product.image} alt="" />
              <span>{product.category}</span>
              <strong>{product.name}</strong>
              <b>{product.price}</b>
            </button>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <strong>최근 본 상품이 없습니다.</strong>
          <p>상품 카드를 클릭해 상세 모달을 열면 여기에 저장됩니다.</p>
        </div>
      )}
    </section>
  )
}

export default RecentProductsSection
