import { useEffect, useMemo, useReducer } from 'react'
import { fetchProducts } from './api/products'
import CartSection from './components/CartSection'
import ProductCard from './components/ProductCard'
import RecentProductsSection from './components/RecentProductsSection'
import WishlistSection from './components/WishlistSection'
import './App.css'

const categories = [
  '전체',
  '전자기기',
  '패션',
  '생활용품',
  '식품',
]

const priceFilters = [
  { label: '전체 가격', min: 0, max: Infinity },
  { label: '1만원 이하', min: 0, max: 10000 },
  { label: '1만원~5만원', min: 10000, max: 50000 },
  { label: '5만원~10만원', min: 50000, max: 100000 },
  { label: '10만원 이상', min: 100000, max: Infinity },
]

const sortOptions = [
  { label: '추천순', value: 'recommended' },
  { label: '낮은 가격순', value: 'price-low' },
  { label: '높은 가격순', value: 'price-high' },
  { label: '평점순', value: 'rating' },
  { label: '리뷰 많은 순', value: 'reviews' },
]

const OPENAI_MODEL = 'gpt-4.1-mini'

const products = [
  {
    id: 1,
    name: '노이즈 캔슬링 헤드폰',
    category: '전자기기',
    price: '189,000원',
    priceValue: 189000,
    rating: '4.9',
    reviewCount: 1284,
    badge: 'AI 추천',
    description: '집중이 필요한 업무와 이동 중 음악 감상에 좋은 무선 헤드폰입니다.',
    tags: ['무선', '노이즈캔슬링', '재택근무'],
    reviews: [
      { author: '민준', text: '회의할 때 주변 소음이 확실히 줄어서 집중하기 좋았어요.' },
      { author: '서아', text: '착용감이 편하고 배터리도 오래가서 매일 쓰고 있습니다.' },
    ],
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    name: '프리미엄 데일리 스니커즈',
    category: '패션',
    price: '92,000원',
    priceValue: 92000,
    rating: '4.7',
    reviewCount: 842,
    badge: '인기',
    description: '가벼운 착화감과 산뜻한 컬러 포인트가 돋보이는 데일리 슈즈입니다.',
    tags: ['스니커즈', '데일리', '선물'],
    reviews: [
      { author: '지후', text: '가볍고 어디에나 잘 어울려서 손이 자주 가요.' },
      { author: '하린', text: '사이즈도 정사이즈고 쿠션감이 꽤 좋습니다.' },
    ],
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    name: '스마트 무드 조명',
    category: '생활용품',
    price: '54,900원',
    priceValue: 54900,
    rating: '4.8',
    reviewCount: 631,
    badge: '오늘 특가',
    description: '침실과 책상 분위기를 편안하게 바꿔주는 스마트 조명입니다.',
    tags: ['무드등', '인테리어', '스마트홈'],
    reviews: [
      { author: '도윤', text: '밝기 조절이 부드럽고 밤에 켜두기 부담 없습니다.' },
      { author: '유나', text: '책상 분위기가 깔끔해져서 만족스러워요.' },
    ],
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    name: '비건 수분 크림 세트',
    category: '생활용품',
    price: '38,000원',
    priceValue: 38000,
    rating: '4.6',
    reviewCount: 429,
    badge: '맞춤',
    description: '민감한 피부도 부담 없이 쓰기 좋은 촉촉한 비건 크림 세트입니다.',
    tags: ['비건', '수분', '스킨케어'],
    reviews: [
      { author: '나은', text: '끈적임이 적고 아침까지 촉촉함이 남아 있어요.' },
      { author: '서진', text: '향이 강하지 않아서 데일리로 쓰기 좋습니다.' },
    ],
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    name: '미니 에스프레소 머신',
    category: '생활용품',
    price: '128,000원',
    priceValue: 128000,
    rating: '4.9',
    reviewCount: 973,
    badge: '베스트',
    description: '작은 공간에서도 진한 커피를 즐길 수 있는 컴팩트 머신입니다.',
    tags: ['커피', '홈카페', '주방가전'],
    reviews: [
      { author: '현우', text: '크기가 작아서 주방 한쪽에 두기 딱 좋아요.' },
      { author: '채원', text: '추출이 빠르고 커피 맛도 기대보다 진합니다.' },
    ],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    name: '울 블렌드 니트 가디건',
    category: '패션',
    price: '76,000원',
    priceValue: 76000,
    rating: '4.5',
    reviewCount: 317,
    badge: '신상',
    description: '부드러운 울 블렌드 소재로 계절감 있게 입기 좋은 가디건입니다.',
    tags: ['니트', '가디건', '가을패션'],
    reviews: [
      { author: '수빈', text: '소재가 부드럽고 핏이 과하지 않아 출근룩에 좋아요.' },
      { author: '이준', text: '두께감이 적당해서 환절기에 자주 입게 됩니다.' },
    ],
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 7,
    name: '프로틴 그래놀라 박스',
    category: '식품',
    price: '24,900원',
    priceValue: 24900,
    rating: '4.7',
    reviewCount: 1168,
    badge: '재구매',
    description: '아침 식사와 운동 후 간식으로 챙기기 좋은 고단백 그래놀라입니다.',
    tags: ['프로틴', '간식', '건강식'],
    reviews: [
      { author: '다인', text: '우유랑 먹으면 든든하고 당도도 과하지 않아요.' },
      { author: '태오', text: '운동 후 간식으로 편해서 재구매했습니다.' },
    ],
    image: 'https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 8,
    name: '무선 충전 데스크 패드',
    category: '전자기기',
    price: '49,000원',
    priceValue: 49000,
    rating: '4.8',
    reviewCount: 754,
    badge: '추천',
    description: '책상 위를 깔끔하게 정리하면서 무선 충전까지 가능한 데스크 패드입니다.',
    tags: ['무선충전', '데스크테리어', '사무용품'],
    reviews: [
      { author: '은호', text: '충전 위치가 편하고 책상이 훨씬 정돈돼 보여요.' },
      { author: '소율', text: '마우스 움직임도 부드럽고 재질감이 괜찮습니다.' },
    ],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
  },
]

const initialState = {
  searchTerm: '',
  productList: products,
  isProductsLoading: false,
  productError: '',
  aiPreference: '',
  recommendationResults: [],
  isRecommendationLoading: false,
  recommendationError: '',
  reviewAnalysisResults: {},
  reviewAnalysisLoadingId: null,
  reviewAnalysisError: '',
  selectedCategory: '전체',
  selectedPriceFilter: priceFilters[0],
  selectedSort: sortOptions[0].value,
  selectedProduct: null,
  cartItems: [],
  wishlistIds: [],
  recentProductIds: [],
}

function getInitialState() {
  if (typeof window === 'undefined') {
    return initialState
  }

  try {
    const savedWishlistIds = JSON.parse(
      window.localStorage.getItem('pickly-wishlist') ?? '[]',
    )
    const savedRecentProductIds = JSON.parse(
      window.localStorage.getItem('pickly-recent-products') ?? '[]',
    )

    return {
      ...initialState,
      wishlistIds: Array.isArray(savedWishlistIds) ? savedWishlistIds : [],
      recentProductIds: Array.isArray(savedRecentProductIds)
        ? savedRecentProductIds.slice(0, 5)
        : [],
    }
  } catch {
    return initialState
  }
}

function shoppingReducer(state, action) {
  switch (action.type) {
    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload }

    case 'CLEAR_SEARCH_TERM':
      return { ...state, searchTerm: '' }

    case 'SET_PRODUCTS_LOADING':
      return {
        ...state,
        isProductsLoading: action.payload,
        productError: action.payload ? '' : state.productError,
      }

    case 'SET_PRODUCTS_RESULT':
      return {
        ...state,
        productList: action.payload,
        isProductsLoading: false,
        productError: '',
      }

    case 'SET_PRODUCTS_ERROR':
      return {
        ...state,
        productList: products,
        isProductsLoading: false,
        productError: action.payload,
      }

    case 'SET_AI_PREFERENCE':
      return { ...state, aiPreference: action.payload }

    case 'SET_RECOMMENDATION_LOADING':
      return {
        ...state,
        isRecommendationLoading: action.payload,
        recommendationError: action.payload ? '' : state.recommendationError,
      }

    case 'SET_RECOMMENDATION_RESULTS':
      return {
        ...state,
        recommendationResults: action.payload,
        isRecommendationLoading: false,
        recommendationError: '',
      }

    case 'SET_RECOMMENDATION_ERROR':
      return {
        ...state,
        recommendationError: action.payload,
        isRecommendationLoading: false,
      }

    case 'SET_REVIEW_ANALYSIS_LOADING':
      return {
        ...state,
        reviewAnalysisLoadingId: action.payload,
        reviewAnalysisError: '',
      }

    case 'SET_REVIEW_ANALYSIS_RESULT':
      return {
        ...state,
        reviewAnalysisLoadingId: null,
        reviewAnalysisError: '',
        reviewAnalysisResults: {
          ...state.reviewAnalysisResults,
          [action.payload.productId]: action.payload.analysis,
        },
      }

    case 'SET_REVIEW_ANALYSIS_ERROR':
      return {
        ...state,
        reviewAnalysisLoadingId: null,
        reviewAnalysisError: action.payload,
      }

    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.payload }

    case 'SET_PRICE_FILTER':
      return { ...state, selectedPriceFilter: action.payload }

    case 'SET_SORT':
      return { ...state, selectedSort: action.payload }

    case 'OPEN_PRODUCT_MODAL': {
      const nextRecentProductIds = [
        action.payload.id,
        ...state.recentProductIds.filter(
          (productId) => productId !== action.payload.id,
        ),
      ].slice(0, 5)

      return {
        ...state,
        selectedProduct: action.payload,
        recentProductIds: nextRecentProductIds,
      }
    }

    case 'CLOSE_PRODUCT_MODAL':
      return { ...state, selectedProduct: null }

    case 'ADD_TO_CART': {
      const existingItem = state.cartItems.find(
        (item) => item.id === action.payload.id,
      )

      if (existingItem) {
        return {
          ...state,
          cartItems: state.cartItems.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        }
      }

      return {
        ...state,
        cartItems: [...state.cartItems, { ...action.payload, quantity: 1 }],
      }
    }

    case 'INCREASE_CART_ITEM':
      return {
        ...state,
        cartItems: state.cartItems.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      }

    case 'DECREASE_CART_ITEM':
      return {
        ...state,
        cartItems: state.cartItems
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0),
      }

    case 'REMOVE_CART_ITEM':
      return {
        ...state,
        cartItems: state.cartItems.filter((item) => item.id !== action.payload),
      }

    case 'CLEAR_CART':
      return { ...state, cartItems: [] }

    case 'TOGGLE_WISHLIST': {
      const isWishlisted = state.wishlistIds.includes(action.payload)

      return {
        ...state,
        wishlistIds: isWishlisted
          ? state.wishlistIds.filter((productId) => productId !== action.payload)
          : [...state.wishlistIds, action.payload],
      }
    }

    default:
      return state
  }
}

const positiveSentimentKeywords = [
  '좋',
  '편하',
  '만족',
  '부드럽',
  '든든',
  '깔끔',
  '빠르',
  '진하',
  '오래',
]

const negativeSentimentKeywords = [
  '아쉽',
  '불편',
  '별로',
  '부담',
  '강하',
  '느리',
  '무겁',
  '문제',
]

const reviewKeywordStopWords = [
  '하고',
  '해서',
  '좋아',
  '좋습니다',
  '있어요',
  '입니다',
  '습니다',
  '매일',
]

function getReviewSentiment(review) {
  const positiveMatches = positiveSentimentKeywords.filter((keyword) =>
    review.text.includes(keyword),
  )
  const negativeMatches = negativeSentimentKeywords.filter((keyword) =>
    review.text.includes(keyword),
  )

  if (positiveMatches.length > negativeMatches.length) {
    return {
      ...review,
      sentiment: '긍정',
      matchedKeywords: positiveMatches,
    }
  }

  if (negativeMatches.length > positiveMatches.length) {
    return {
      ...review,
      sentiment: '부정',
      matchedKeywords: negativeMatches,
    }
  }

  return {
    ...review,
    sentiment: '중립',
    matchedKeywords: [],
  }
}

function analyzeReviews(product) {
  const reviews = product.reviews ?? []
  const sentenceAnalysis = reviews.map(getReviewSentiment)
  const positiveCount = sentenceAnalysis.filter(
    (review) => review.sentiment === '긍정',
  ).length
  const negativeCount = sentenceAnalysis.filter(
    (review) => review.sentiment === '부정',
  ).length
  const keywordCounts = reviews
    .flatMap((review) => review.text.match(/[가-힣A-Za-z0-9]+/g) ?? [])
    .filter((word) => word.length >= 2 && !reviewKeywordStopWords.includes(word))
    .reduce((counts, word) => {
      counts[word] = (counts[word] ?? 0) + 1
      return counts
    }, {})
  const keywords = Object.entries(keywordCounts)
    .sort(([, firstCount], [, secondCount]) => secondCount - firstCount)
    .slice(0, 5)
    .map(([keyword]) => keyword)
  const repeatedKeywords = Object.entries(keywordCounts)
    .filter(([, count]) => count > 1)
    .sort(([, firstCount], [, secondCount]) => secondCount - firstCount)
    .map(([keyword]) => keyword)
  const summary =
    reviews.length > 0
      ? `리뷰에서는 ${keywords.slice(0, 3).join(', ') || product.category} 관련 만족감이 주로 언급됩니다.`
      : '아직 분석할 리뷰가 없습니다.'
  const recommendation =
    positiveCount >= negativeCount
      ? `${product.name}은 긍정 반응이 우세해 구매를 추천할 만한 상품입니다.`
      : `${product.name}은 일부 아쉬운 반응이 있어 사용 목적을 확인한 뒤 구매하는 편이 좋습니다.`

  return {
    positiveCount,
    negativeCount,
    keywords: repeatedKeywords.length > 0 ? repeatedKeywords : keywords,
    summary,
    recommendation,
    sentenceAnalysis,
  }
}

function App() {
  const [state, dispatch] = useReducer(shoppingReducer, initialState, getInitialState)
  const {
    searchTerm,
    productList,
    isProductsLoading,
    productError,
    aiPreference,
    recommendationResults,
    isRecommendationLoading,
    recommendationError,
    reviewAnalysisResults,
    reviewAnalysisLoadingId,
    reviewAnalysisError,
    selectedCategory,
    selectedPriceFilter,
    selectedSort,
    selectedProduct,
    cartItems,
    wishlistIds,
    recentProductIds,
  } = state
  const normalizedSearchTerm = searchTerm.trim().toLowerCase()

  useEffect(() => {
    window.localStorage.setItem('pickly-wishlist', JSON.stringify(wishlistIds))
  }, [wishlistIds])

  useEffect(() => {
    window.localStorage.setItem(
      'pickly-recent-products',
      JSON.stringify(recentProductIds),
    )
  }, [recentProductIds])

  useEffect(() => {
    let ignore = false

    async function loadProducts() {
      dispatch({ type: 'SET_PRODUCTS_LOADING', payload: true })

      try {
        const fetchedProducts = await fetchProducts({
          searchTerm,
          category: selectedCategory,
          fallbackProducts: products,
        })

        if (!ignore) {
          dispatch({ type: 'SET_PRODUCTS_RESULT', payload: fetchedProducts })
        }
      } catch (error) {
        if (!ignore) {
          dispatch({
            type: 'SET_PRODUCTS_ERROR',
            payload:
              error instanceof Error
                ? `${error.message} 샘플 상품으로 표시합니다.`
                : '상품을 불러오지 못해 샘플 상품으로 표시합니다.',
          })
        }
      }
    }

    loadProducts()

    return () => {
      ignore = true
    }
  }, [searchTerm, selectedCategory])

  const extractResponseText = (responseData) => {
    if (responseData.output_text) {
      return responseData.output_text
    }

    return responseData.output
      ?.flatMap((outputItem) => outputItem.content ?? [])
      .find((contentItem) => contentItem.type === 'output_text')
      ?.text
  }

  const getAiRecommendations = async () => {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY
    const trimmedPreference = aiPreference.trim()

    if (!trimmedPreference) {
      dispatch({
        type: 'SET_RECOMMENDATION_ERROR',
        payload: '추천받고 싶은 상품 조건을 먼저 입력해주세요.',
      })
      return
    }

    if (!apiKey) {
      dispatch({
        type: 'SET_RECOMMENDATION_ERROR',
        payload: 'VITE_OPENAI_API_KEY 환경변수가 설정되어 있지 않습니다.',
      })
      return
    }

    dispatch({ type: 'SET_RECOMMENDATION_LOADING', payload: true })

    try {
      const productCatalog = productList.map((product) => ({
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        rating: product.rating,
        reviewCount: product.reviewCount,
        description: product.description,
        tags: product.tags,
      }))

      const response = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: OPENAI_MODEL,
          instructions:
            '너는 쇼핑 상품 추천 전문가다. 반드시 제공된 상품 목록 안에서만 추천하고, 사용자 선호 조건을 반영해 가장 적합한 상품 3개를 골라라. 응답은 지정된 JSON schema만 따라라.',
          input: JSON.stringify({
            userPreference: trimmedPreference,
            products: productCatalog,
          }),
          text: {
            format: {
              type: 'json_schema',
              name: 'shopping_recommendations',
              strict: true,
              schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                  recommendations: {
                    type: 'array',
                    minItems: 3,
                    maxItems: 3,
                    items: {
                      type: 'object',
                      additionalProperties: false,
                      properties: {
                        productId: {
                          type: 'number',
                          description: '추천 상품의 id',
                        },
                        reason: {
                          type: 'string',
                          description: '사용자 선호 조건과 상품 정보를 바탕으로 한 추천 이유',
                        },
                      },
                      required: ['productId', 'reason'],
                    },
                  },
                },
                required: ['recommendations'],
              },
            },
          },
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => null)
        throw new Error(
          errorData?.error?.message ||
            `OpenAI API 요청에 실패했습니다. (${response.status})`,
        )
      }

      const responseData = await response.json()
      const responseText = extractResponseText(responseData)

      if (!responseText) {
        throw new Error('추천 결과를 읽을 수 없습니다.')
      }

      const parsedResult = JSON.parse(responseText)
      const recommendations = parsedResult.recommendations
        .map((recommendation) => {
          const product = productList.find(
            (item) => item.id === recommendation.productId,
          )

          if (!product) {
            return null
          }

          return {
            ...product,
            recommendationReason: recommendation.reason,
          }
        })
        .filter(Boolean)

      if (recommendations.length === 0) {
        throw new Error('상품 목록과 일치하는 추천 결과가 없습니다.')
      }

      dispatch({
        type: 'SET_RECOMMENDATION_RESULTS',
        payload: recommendations.slice(0, 3),
      })
    } catch (error) {
      dispatch({
        type: 'SET_RECOMMENDATION_ERROR',
        payload:
          error instanceof Error
            ? error.message
            : '추천을 불러오는 중 문제가 발생했습니다.',
      })
    }
  }

  const getOpenAiReviewAnalysis = async (product) => {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY
    const reviews = product.reviews ?? []

    if (!apiKey) {
      dispatch({
        type: 'SET_REVIEW_ANALYSIS_ERROR',
        payload: 'VITE_OPENAI_API_KEY 환경변수가 설정되어 있지 않습니다.',
      })
      return
    }

    if (reviews.length === 0) {
      dispatch({
        type: 'SET_REVIEW_ANALYSIS_ERROR',
        payload: '분석할 리뷰 데이터가 없습니다.',
      })
      return
    }

    dispatch({ type: 'SET_REVIEW_ANALYSIS_LOADING', payload: product.id })

    try {
      const response = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: OPENAI_MODEL,
          instructions:
            '너는 이커머스 리뷰 분석가다. 선택한 상품의 리뷰 데이터만 근거로 분석하고, 지정된 JSON schema만 따라 한국어로 응답해라.',
          input: JSON.stringify({
            product: {
              id: product.id,
              name: product.name,
              category: product.category,
              price: product.price,
              rating: product.rating,
              reviews,
            },
          }),
          text: {
            format: {
              type: 'json_schema',
              name: 'product_review_analysis',
              strict: true,
              schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                  positiveSummary: {
                    type: 'string',
                    description: '긍정 리뷰에서 드러난 장점 요약',
                  },
                  negativeSummary: {
                    type: 'string',
                    description: '부정 리뷰나 아쉬운 점 요약. 뚜렷한 부정 리뷰가 없으면 그 사실을 설명',
                  },
                  keyKeywords: {
                    type: 'array',
                    minItems: 3,
                    maxItems: 6,
                    items: { type: 'string' },
                    description: '리뷰에서 핵심적으로 반복되거나 중요한 키워드',
                  },
                  purchaseRecommendation: {
                    type: 'string',
                    description: '구매 추천 여부와 짧은 근거',
                  },
                },
                required: [
                  'positiveSummary',
                  'negativeSummary',
                  'keyKeywords',
                  'purchaseRecommendation',
                ],
              },
            },
          },
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => null)
        throw new Error(
          errorData?.error?.message ||
            `OpenAI API 요청에 실패했습니다. (${response.status})`,
        )
      }

      const responseData = await response.json()
      const responseText = extractResponseText(responseData)

      if (!responseText) {
        throw new Error('리뷰 분석 결과를 읽을 수 없습니다.')
      }

      dispatch({
        type: 'SET_REVIEW_ANALYSIS_RESULT',
        payload: {
          productId: product.id,
          analysis: JSON.parse(responseText),
        },
      })
    } catch (error) {
      dispatch({
        type: 'SET_REVIEW_ANALYSIS_ERROR',
        payload:
          error instanceof Error
            ? error.message
            : '리뷰 분석 중 문제가 발생했습니다.',
      })
    }
  }

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product })
  }

  const increaseCartItem = (productId) => {
    dispatch({ type: 'INCREASE_CART_ITEM', payload: productId })
  }

  const decreaseCartItem = (productId) => {
    dispatch({ type: 'DECREASE_CART_ITEM', payload: productId })
  }

  const removeCartItem = (productId) => {
    dispatch({ type: 'REMOVE_CART_ITEM', payload: productId })
  }

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  const openProductModal = (product) => {
    dispatch({ type: 'OPEN_PRODUCT_MODAL', payload: product })
  }

  const closeProductModal = () => {
    dispatch({ type: 'CLOSE_PRODUCT_MODAL' })
  }

  const filteredProducts = useMemo(() => {
    const filtered = productList.filter((product) => {
      const matchesCategory =
        selectedCategory === '전체' || product.category === selectedCategory
      const matchesPrice =
        product.priceValue >= selectedPriceFilter.min &&
        product.priceValue <= selectedPriceFilter.max

      if (!matchesCategory || !matchesPrice) {
        return false
      }

      if (!normalizedSearchTerm) {
        return true
      }

      const searchableText = [
        product.name,
        product.description,
        ...product.tags,
      ]
        .join(' ')
        .toLowerCase()

      return searchableText.includes(normalizedSearchTerm)
    })

    return [...filtered].sort((firstProduct, secondProduct) => {
      if (selectedSort === 'price-low') {
        return firstProduct.priceValue - secondProduct.priceValue
      }

      if (selectedSort === 'price-high') {
        return secondProduct.priceValue - firstProduct.priceValue
      }

      if (selectedSort === 'rating') {
        return Number(secondProduct.rating) - Number(firstProduct.rating)
      }

      if (selectedSort === 'reviews') {
        return secondProduct.reviewCount - firstProduct.reviewCount
      }

      return firstProduct.id - secondProduct.id
    })
  }, [
    normalizedSearchTerm,
    productList,
    selectedCategory,
    selectedPriceFilter,
    selectedSort,
  ])

  const totalCartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  )
  const totalCartPrice = cartItems.reduce(
    (total, item) => total + item.priceValue * item.quantity,
    0,
  )
  const formattedTotalCartPrice = totalCartPrice.toLocaleString('ko-KR')
  const wishlistProducts = wishlistIds
    .map((productId) =>
      productList.find((product) => product.id === productId) ??
      products.find((product) => product.id === productId),
    )
    .filter(Boolean)
  const recentProducts = recentProductIds
    .map((productId) =>
      productList.find((product) => product.id === productId) ??
      products.find((product) => product.id === productId),
    )
    .filter(Boolean)
  const selectedProductReviewAnalysis = selectedProduct
    ? analyzeReviews(selectedProduct)
    : null
  const selectedProductOpenAiReviewAnalysis = selectedProduct
    ? reviewAnalysisResults[selectedProduct.id]
    : null

  return (
    <main className="shop-app">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Pickly home">
          <span className="brand-mark">P</span>
          <span>Pickly AI</span>
        </a>
        <nav className="nav-links" aria-label="주요 메뉴">
          <a href="#categories">카테고리</a>
          <a href="#products">추천상품</a>
          <a href="#deals">특가</a>
        </nav>
        <a className="cart-button" href="#cart">장바구니 {totalCartCount}</a>
      </header>

      <section className="search-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">AI Shopping Assistant</p>
          <h1 id="hero-title">취향에 딱 맞는 상품을 빠르게 추천해드려요</h1>
          <p className="hero-description">
            필요한 상품, 예산, 선호 스타일을 입력하면 Pickly AI가 지금 보기 좋은 쇼핑 리스트를 골라줍니다.
          </p>
        </div>
        <form className="search-box" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="product-search">상품 검색</label>
          <div className="search-row">
            <input
              id="product-search"
              type="search"
              value={searchTerm}
              onChange={(event) =>
                dispatch({
                  type: 'SET_SEARCH_TERM',
                  payload: event.target.value,
                })
              }
              placeholder="예: 재택근무용 무선 헤드폰"
            />
            <button
              type="button"
              onClick={() => dispatch({ type: 'CLEAR_SEARCH_TERM' })}
            >
              초기화
            </button>
          </div>
          <p className="search-summary">
            검색 결과 <strong>{filteredProducts.length}</strong>개
            <span> · {selectedCategory} · {selectedPriceFilter.label}</span>
          </p>
          <div className="quick-tags" aria-label="빠른 검색어">
            <button
              type="button"
              onClick={() =>
                dispatch({ type: 'SET_SEARCH_TERM', payload: '선물' })
              }
            >
              선물용
            </button>
            <button
              type="button"
              onClick={() =>
                dispatch({ type: 'SET_SEARCH_TERM', payload: '무선' })
              }
            >
              무선
            </button>
            <button
              type="button"
              onClick={() =>
                dispatch({ type: 'SET_SEARCH_TERM', payload: '홈' })
              }
            >
              홈
            </button>
          </div>
        </form>
      </section>

      <section className="ai-section" aria-labelledby="ai-title">
        <div className="section-heading ai-heading">
          <div>
            <p className="eyebrow">AI Recommender</p>
            <h2 id="ai-title">AI 추천 시스템</h2>
          </div>
          <p>원하는 상품 조건을 자연어로 입력하면 어울리는 상품과 추천 이유를 보여드립니다.</p>
        </div>
        <div className="ai-panel">
          <form
            className="ai-form"
            onSubmit={(event) => {
              event.preventDefault()
              getAiRecommendations()
            }}
          >
            <label htmlFor="ai-preference">사용자 선호 입력</label>
            <div className="ai-input-row">
              <input
                id="ai-preference"
                type="text"
                value={aiPreference}
                onChange={(event) =>
                  dispatch({
                    type: 'SET_AI_PREFERENCE',
                    payload: event.target.value,
                  })
                }
                placeholder="예: 가성비 좋은 노트북, 선물용 생활용품"
              />
              <button type="submit" disabled={isRecommendationLoading}>
                {isRecommendationLoading ? '추천 중...' : '추천 받기'}
              </button>
            </div>
            {recommendationError && (
              <p className="ai-error-message">{recommendationError}</p>
            )}
          </form>

          <div className="recommendation-area" aria-live="polite">
            {isRecommendationLoading ? (
              <div className="recommendation-empty">
                <strong>AI가 상품을 고르는 중입니다.</strong>
                <p>현재 상품 목록과 선호 조건을 함께 분석하고 있습니다.</p>
              </div>
            ) : recommendationResults.length > 0 ? (
              recommendationResults.map((product) => (
                <article className="recommendation-card" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <div>
                    <p className="product-category">{product.category}</p>
                    <h3>{product.name}</h3>
                    <div className="recommendation-meta">
                      <strong>{product.price}</strong>
                      <span>평점 {product.rating}</span>
                    </div>
                    <div className="tag-list">
                      {product.tags.map((tag) => (
                        <span key={tag}>#{tag}</span>
                      ))}
                    </div>
                    <div className="recommendation-reason">
                      <strong>추천 이유</strong>
                      <p>{product.recommendationReason}</p>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="recommendation-empty">
                <strong>추천 결과가 여기에 표시됩니다.</strong>
                <p>예시처럼 선호 조건을 입력한 뒤 추천 받기를 눌러보세요.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="categories" className="category-section" aria-labelledby="category-title">
        <div className="section-heading">
          <p className="eyebrow">Category</p>
          <h2 id="category-title">관심 카테고리</h2>
        </div>
        <div className="category-list">
          {categories.map((category) => (
            <button
              className={category === selectedCategory ? 'category-chip active' : 'category-chip'}
              type="button"
              key={category}
              onClick={() =>
                dispatch({ type: 'SET_CATEGORY', payload: category })
              }
              aria-pressed={category === selectedCategory}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="filter-group" aria-labelledby="price-filter-title">
          <h3 id="price-filter-title">가격 필터</h3>
          <div className="category-list">
            {priceFilters.map((priceFilter) => (
              <button
                className={
                  priceFilter.label === selectedPriceFilter.label
                    ? 'category-chip active'
                    : 'category-chip'
                }
                type="button"
                key={priceFilter.label}
                onClick={() =>
                  dispatch({ type: 'SET_PRICE_FILTER', payload: priceFilter })
                }
                aria-pressed={priceFilter.label === selectedPriceFilter.label}
              >
                {priceFilter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="product-section" aria-labelledby="product-title">
        <div className="section-heading product-heading">
          <div>
            <p className="eyebrow">Recommended</p>
            <h2 id="product-title">AI 추천 상품</h2>
          </div>
          <div className="product-controls">
            <p>
              {selectedCategory === '전체' && !normalizedSearchTerm
                ? `${selectedPriceFilter.label} 기준으로 ${filteredProducts.length}개 상품을 보여드립니다.`
                : `${selectedCategory} 카테고리와 ${selectedPriceFilter.label} 조건에서 ${filteredProducts.length}개 상품을 찾았습니다.`}
            </p>
            <label className="sort-select">
              <span>정렬</span>
              <select
                value={selectedSort}
                onChange={(event) =>
                  dispatch({ type: 'SET_SORT', payload: event.target.value })
                }
              >
                {sortOptions.map((option) => (
                  <option value={option.value} key={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {(isProductsLoading || productError) && (
          <div className={productError ? 'product-api-message error' : 'product-api-message'}>
            {isProductsLoading && <span>상품 목록을 불러오는 중입니다.</span>}
            {productError && <span>{productError}</span>}
          </div>
        )}

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                product={product}
                key={product.id}
                isWishlisted={wishlistIds.includes(product.id)}
                onAddToCart={addToCart}
                onOpen={openProductModal}
                onToggleWishlist={(productId) =>
                  dispatch({ type: 'TOGGLE_WISHLIST', payload: productId })
                }
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <strong>검색 결과가 없습니다.</strong>
            <p>다른 상품명, 설명, 태그로 다시 검색해보세요.</p>
          </div>
        )}
      </section>

      <WishlistSection
        products={wishlistProducts}
        onToggleWishlist={(productId) =>
          dispatch({ type: 'TOGGLE_WISHLIST', payload: productId })
        }
      />

      <RecentProductsSection
        products={recentProducts}
        onOpenProduct={openProductModal}
      />

      <CartSection
        items={cartItems}
        totalCount={totalCartCount}
        totalPrice={formattedTotalCartPrice}
        onClear={clearCart}
        onDecrease={decreaseCartItem}
        onIncrease={increaseCartItem}
        onRemove={removeCartItem}
      />

      {selectedProduct && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={closeProductModal}
        >
          <section
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-product-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              type="button"
              aria-label="상세 모달 닫기"
              onClick={closeProductModal}
            >
              ×
            </button>
            <div className="modal-image">
              <img src={selectedProduct.image} alt={selectedProduct.name} />
            </div>
            <div className="modal-content">
              <p className="product-category">{selectedProduct.category}</p>
              <h2 id="modal-product-title">{selectedProduct.name}</h2>
              <div className="modal-meta">
                <strong>{selectedProduct.price}</strong>
                <span>평점 {selectedProduct.rating}</span>
                <span>리뷰 {selectedProduct.reviewCount.toLocaleString()}개</span>
              </div>
              <p className="modal-description">{selectedProduct.description}</p>
              <div className="modal-section">
                <h3>태그</h3>
                <div className="tag-list">
                  {selectedProduct.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>
              </div>
              <div className="modal-section">
                <h3>리뷰</h3>
                <ul className="review-list">
                  {selectedProduct.reviews.map((review) => (
                    <li key={`${selectedProduct.id}-${review.author}`}>
                      <strong>{review.author}</strong>
                      <p>{review.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
              {selectedProductReviewAnalysis && (
                <div className="modal-section review-analysis">
                  <h3>리뷰 분석</h3>
                  <div className="review-score-grid">
                    <div>
                      <span>긍정 리뷰</span>
                      <strong>{selectedProductReviewAnalysis.positiveCount}개</strong>
                    </div>
                    <div>
                      <span>부정 리뷰</span>
                      <strong>{selectedProductReviewAnalysis.negativeCount}개</strong>
                    </div>
                  </div>
                  <div className="analysis-block">
                    <strong>주요 반복 키워드</strong>
                    <div className="tag-list">
                      {selectedProductReviewAnalysis.keywords.map((keyword) => (
                        <span key={keyword}>#{keyword}</span>
                      ))}
                    </div>
                  </div>
                  <div className="analysis-block">
                    <strong>문장별 감성 분석</strong>
                    <ul className="sentiment-list">
                      {selectedProductReviewAnalysis.sentenceAnalysis.map((review) => (
                        <li key={`${selectedProduct.id}-${review.author}-sentiment`}>
                          <span
                            className={`sentiment-badge sentiment-${review.sentiment}`}
                          >
                            {review.sentiment}
                          </span>
                          <p>{review.text}</p>
                          {review.matchedKeywords.length > 0 && (
                            <small>
                              매칭 키워드: {review.matchedKeywords.join(', ')}
                            </small>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="analysis-block">
                    <strong>리뷰 요약</strong>
                    <p>{selectedProductReviewAnalysis.summary}</p>
                  </div>
                  <div className="analysis-block recommendation-copy">
                    <strong>구매 추천 문구</strong>
                    <p>{selectedProductReviewAnalysis.recommendation}</p>
                  </div>
                  <div className="analysis-block openai-review-analysis">
                    <div className="openai-analysis-header">
                      <strong>OpenAI 리뷰 분석</strong>
                      <button
                        type="button"
                        onClick={() => getOpenAiReviewAnalysis(selectedProduct)}
                        disabled={reviewAnalysisLoadingId === selectedProduct.id}
                      >
                        {reviewAnalysisLoadingId === selectedProduct.id
                          ? '분석 중...'
                          : 'GPT로 분석'}
                      </button>
                    </div>
                    {reviewAnalysisError && (
                      <p className="ai-error-message">{reviewAnalysisError}</p>
                    )}
                    {reviewAnalysisLoadingId === selectedProduct.id ? (
                      <p className="openai-analysis-loading">
                        선택한 상품의 리뷰를 GPT가 분석하고 있습니다.
                      </p>
                    ) : selectedProductOpenAiReviewAnalysis ? (
                      <div className="openai-analysis-result">
                        <div>
                          <strong>긍정 요약</strong>
                          <p>{selectedProductOpenAiReviewAnalysis.positiveSummary}</p>
                        </div>
                        <div>
                          <strong>부정 요약</strong>
                          <p>{selectedProductOpenAiReviewAnalysis.negativeSummary}</p>
                        </div>
                        <div>
                          <strong>핵심 키워드</strong>
                          <div className="tag-list">
                            {selectedProductOpenAiReviewAnalysis.keyKeywords.map((keyword) => (
                              <span key={keyword}>#{keyword}</span>
                            ))}
                          </div>
                        </div>
                        <div className="recommendation-copy">
                          <strong>구매 추천 여부</strong>
                          <p>{selectedProductOpenAiReviewAnalysis.purchaseRecommendation}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="openai-analysis-loading">
                        버튼을 누르면 이 상품의 리뷰 데이터를 GPT에 보내 분석합니다.
                      </p>
                    )}
                  </div>
                </div>
              )}
              <button
                className="modal-cart-button"
                type="button"
                onClick={() => addToCart(selectedProduct)}
              >
                장바구니 담기
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
