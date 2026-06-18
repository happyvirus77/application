function CartSection({
  items,
  totalCount,
  totalPrice,
  onClear,
  onDecrease,
  onIncrease,
  onRemove,
}) {
  return (
    <section id="cart" className="cart-section" aria-labelledby="cart-title">
      <div className="section-heading cart-heading">
        <div>
          <p className="eyebrow">Cart</p>
          <h2 id="cart-title">장바구니</h2>
        </div>
        <div className="cart-summary">
          <span>총 상품 {totalCount}개</span>
          <strong>총 금액 {totalPrice}원</strong>
          <button
            className="clear-cart-button"
            type="button"
            onClick={onClear}
            disabled={items.length === 0}
          >
            전체 비우기
          </button>
        </div>
      </div>

      {items.length > 0 ? (
        <div className="cart-list">
          {items.map((item) => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <p>{item.category}</p>
                <h3>{item.name}</h3>
                <span>{item.price}</span>
              </div>
              <div className="quantity-control" aria-label={`${item.name} 수량 조절`}>
                <button
                  type="button"
                  onClick={() => onDecrease(item.id)}
                  aria-label={`${item.name} 수량 감소`}
                >
                  -
                </button>
                <strong>{item.quantity}</strong>
                <button
                  type="button"
                  onClick={() => onIncrease(item.id)}
                  aria-label={`${item.name} 수량 증가`}
                >
                  +
                </button>
              </div>
              <b>{(item.priceValue * item.quantity).toLocaleString('ko-KR')}원</b>
              <button
                className="remove-cart-button"
                type="button"
                onClick={() => onRemove(item.id)}
              >
                삭제
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <strong>장바구니가 비어 있습니다.</strong>
          <p>상품 카드나 상세 모달에서 원하는 상품을 담아보세요.</p>
        </div>
      )}
    </section>
  )
}

export default CartSection
