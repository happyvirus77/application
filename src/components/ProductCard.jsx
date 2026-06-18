function ProductCard({
  product,
  isWishlisted,
  onAddToCart,
  onOpen,
  onToggleWishlist,
}) {
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onOpen(product)
    }
  }

  return (
    <article
      className="product-card"
      role="button"
      tabIndex="0"
      onClick={() => onOpen(product)}
      onKeyDown={handleKeyDown}
    >
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <span>{product.badge}</span>
        <button
          className={isWishlisted ? 'wishlist-button active' : 'wishlist-button'}
          type="button"
          aria-label={
            isWishlisted
              ? `${product.name} 찜 해제`
              : `${product.name} 찜하기`
          }
          onClick={(event) => {
            event.stopPropagation()
            onToggleWishlist(product.id)
          }}
        >
          ♥
        </button>
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="tag-list" aria-label={`${product.name} 태그`}>
          {product.tags.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
        <div className="product-meta">
          <strong>{product.price}</strong>
          <span>평점 {product.rating}</span>
        </div>
        <p className="review-count">
          리뷰 {product.reviewCount.toLocaleString()}개
        </p>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onAddToCart(product)
          }}
        >
          담기
        </button>
      </div>
    </article>
  )
}

export default ProductCard
