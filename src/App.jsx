import { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Heart, Star, Filter, ChevronDown, ChevronUp, User, LogOut, CreditCard, Truck, CheckCircle, Lock, Share2 } from 'lucide-react';

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filters, setFilters] = useState({
    size: [],
    color: [],
    priceRange: [0, 500],
    showFilters: false
  });
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [orderComplete, setOrderComplete] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showProducts, setShowProducts] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [selectedProductForShare, setSelectedProductForShare] = useState(null);

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'women', name: 'Women' },
    { id: 'men', name: 'Men' },
    { id: 'accessories', name: 'Accessories' },
    { id: 'shoes', name: 'Shoes' },
    { id: 'stationery', name: 'Stationery' }
  ];

  const allSizes = ['XS', 'S', 'M', 'L', 'XL', '7', '8', '9', '10', '11', 'One Size'];
  const allColors = ['Black', 'White', 'Beige', 'Navy', 'Blue', 'Brown'];

  const products = [
    {
      id: 1,
      name: 'Minimalist Blazer',
      price: 299,
      category: 'women',
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop'
      ],
      websiteUrl: 'https://www.zara.com',
      rating: 4.8,
      colors: ['Black', 'Beige', 'White'],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      description: 'A timeless blazer crafted from premium wool blend. Features a tailored fit with a single-button closure and flap pockets. Perfect for both professional and casual occasions.',
      details: {
        material: 'Wool Blend',
        care: 'Dry Clean Only',
        fit: 'Regular Fit',
        closure: 'Single Button'
      },
      reviews: [
        { id: 1, user: 'Sarah M.', rating: 5, comment: 'Perfect fit and excellent quality. Highly recommend!', date: '2024-01-15' },
        { id: 2, user: 'Emma L.', rating: 4, comment: 'Great blazer, very professional look.', date: '2024-01-10' }
      ]
    },
    {
      id: 2,
      name: 'Premium Cotton Tee',
      price: 89,
      category: 'men',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&h=500&fit=crop'
      ],
      websiteUrl: 'https://www.hm.com',
      rating: 4.6,
      colors: ['White', 'Black', 'Navy'],
      sizes: ['S', 'M', 'L', 'XL'],
      description: 'Ultra-soft premium cotton t-shirt with a modern fit. Features a ribbed crew neck and reinforced stitching for durability. Perfect for everyday wear.',
      details: {
        material: '100% Cotton',
        care: 'Machine Wash Cold',
        fit: 'Regular Fit',
        neckline: 'Crew Neck'
      },
      reviews: [
        { id: 3, user: 'Mike R.', rating: 5, comment: 'Super comfortable and great quality fabric.', date: '2024-01-12' },
        { id: 4, user: 'David K.', rating: 4, comment: 'Perfect fit, exactly what I was looking for.', date: '2024-01-08' }
      ]
    },
    {
      id: 3,
      name: 'Elegant Dress',
      price: 199,
      category: 'women',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop&crop=entropy'
      ],
      websiteUrl: 'https://www.cos.com',
      rating: 4.9,
      colors: ['Black', 'Beige'],
      sizes: ['XS', 'S', 'M', 'L'],
      description: 'An elegant midi dress with a flattering silhouette. Features a v-neck design and side slit for a sophisticated look. Perfect for evening events.',
      details: {
        material: 'Polyester Blend',
        care: 'Dry Clean Only',
        fit: 'Regular Fit',
        length: 'Midi'
      },
      reviews: [
        { id: 5, user: 'Jessica T.', rating: 5, comment: 'Absolutely stunning dress! Received many compliments.', date: '2024-01-14' },
        { id: 6, user: 'Amanda P.', rating: 5, comment: 'Perfect for special occasions, excellent quality.', date: '2024-01-09' }
      ]
    },
    {
      id: 4,
      name: 'Classic Denim Jacket',
      price: 159,
      category: 'men',
      image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=500&fit=crop&crop=entropy'
      ],
      websiteUrl: 'https://www.levi.com',
      rating: 4.7,
      colors: ['Blue', 'Black'],
      sizes: ['S', 'M', 'L', 'XL'],
      description: 'A classic denim jacket with a modern twist. Features a comfortable fit with adjustable waist and chest pockets. Versatile for any casual occasion.',
      details: {
        material: '100% Cotton Denim',
        care: 'Machine Wash Cold',
        fit: 'Regular Fit',
        pockets: 'Chest Pockets'
      },
      reviews: [
        { id: 7, user: 'Tom B.', rating: 4, comment: 'Great fit and comfortable to wear.', date: '2024-01-11' },
        { id: 8, user: 'Chris M.', rating: 5, comment: 'Perfect denim jacket, exactly as described.', date: '2024-01-07' }
      ]
    },
    {
      id: 5,
      name: 'Leather Handbag',
      price: 399,
      category: 'accessories',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop&crop=entropy'
      ],
      websiteUrl: 'https://www.michaelkors.com',
      rating: 4.9,
      colors: ['Brown', 'Black'],
      sizes: ['One Size'],
      description: 'Handcrafted leather handbag with premium hardware. Features multiple compartments and a detachable shoulder strap. Perfect for everyday use.',
      details: {
        material: 'Genuine Leather',
        care: 'Leather Cleaner',
        closure: 'Magnetic Snap',
        strap: 'Detachable'
      },
      reviews: [
        { id: 9, user: 'Lisa K.', rating: 5, comment: 'Beautiful leather quality and perfect size.', date: '2024-01-13' },
        { id: 10, user: 'Rachel S.', rating: 5, comment: 'Excellent craftsmanship, worth every penny.', date: '2024-01-06' }
      ]
    },
    {
      id: 6,
      name: 'Minimalist Sneakers',
      price: 129,
      category: 'shoes',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop&crop=entropy'
      ],
      websiteUrl: 'https://www.commonprojects.com',
      rating: 4.5,
      colors: ['White', 'Black'],
      sizes: ['7', '8', '9', '10', '11'],
      description: 'Minimalist sneakers with a clean design. Features a comfortable insole and durable outsole. Perfect for casual and athletic wear.',
      details: {
        material: 'Canvas Upper',
        care: 'Spot Clean',
        sole: 'Rubber Outsole',
        closure: 'Lace-up'
      },
      reviews: [
        { id: 11, user: 'Alex J.', rating: 4, comment: 'Comfortable and stylish, great for everyday wear.', date: '2024-01-12' },
        { id: 12, user: 'Ryan L.', rating: 5, comment: 'Perfect fit and very comfortable.', date: '2024-01-05' }
      ]
    },
    {
      id: 7,
      name: 'Premium Fountain Pen',
      price: 89,
      category: 'stationery',
      image: 'https://images.unsplash.com/photo-1583485088034-697b5bc36b12?w=400&h=500&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1583485088034-697b5bc36b12?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1583485088034-697b5bc36b12?w=400&h=500&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1583485088034-697b5bc36b12?w=400&h=500&fit=crop&crop=entropy'
      ],
      websiteUrl: 'https://www.montblanc.com',
      rating: 4.8,
      colors: ['Black', 'Silver', 'Gold'],
      sizes: ['One Size'],
      description: 'Elegant fountain pen crafted from premium materials. Features a smooth writing experience and sophisticated design. Perfect for professionals and writing enthusiasts.',
      details: {
        material: 'Precious Metal',
        care: 'Clean Regularly',
        nib: 'Medium Point',
        ink: 'Refillable'
      },
      reviews: [
        { id: 13, user: 'Sarah W.', rating: 5, comment: 'Exquisite writing experience, feels luxurious.', date: '2024-01-14' },
        { id: 14, user: 'Michael T.', rating: 4, comment: 'Beautiful pen, great for signatures.', date: '2024-01-08' }
      ]
    },
    {
      id: 8,
      name: 'Leather Journal',
      price: 45,
      category: 'stationery',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=500&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=500&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=500&fit=crop&crop=entropy'
      ],
      websiteUrl: 'https://www.moleskine.com',
      rating: 4.6,
      colors: ['Brown', 'Black', 'Tan'],
      sizes: ['A5', 'A6'],
      description: 'Handcrafted leather journal with premium paper. Features a classic design with elastic closure and ribbon bookmark. Perfect for writing, sketching, or planning.',
      details: {
        material: 'Genuine Leather',
        care: 'Leather Conditioner',
        pages: '240 Lined',
        closure: 'Elastic Band'
      },
      reviews: [
        { id: 15, user: 'Emma R.', rating: 5, comment: 'Beautiful journal, paper quality is excellent.', date: '2024-01-13' },
        { id: 16, user: 'David L.', rating: 4, comment: 'Great for daily journaling, very durable.', date: '2024-01-07' }
      ]
    },
    {
      id: 9,
      name: 'Designer Pencil Set',
      price: 32,
      category: 'stationery',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=500&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=500&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=500&fit=crop&crop=entropy'
      ],
      websiteUrl: 'https://www.pentel.com',
      rating: 4.4,
      colors: ['Assorted', 'Black', 'White'],
      sizes: ['HB', '2B', '4B'],
      description: 'Premium pencil set with ergonomic design. Features high-quality graphite and comfortable grip. Perfect for artists, students, and professionals.',
      details: {
        material: 'Cedar Wood',
        care: 'Keep Sharp',
        hardness: 'Multiple Grades',
        grip: 'Ergonomic'
      },
      reviews: [
        { id: 17, user: 'Lisa M.', rating: 4, comment: 'Great for sketching, smooth graphite.', date: '2024-01-11' },
        { id: 18, user: 'Tom K.', rating: 5, comment: 'Perfect weight and balance for drawing.', date: '2024-01-06' }
      ]
    },
    {
      id: 10,
      name: 'Minimalist Desk Organizer',
      price: 78,
      category: 'stationery',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=500&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=500&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=500&fit=crop&crop=entropy'
      ],
      websiteUrl: 'https://www.ikea.com',
      rating: 4.7,
      colors: ['White', 'Black', 'Walnut'],
      sizes: ['Small', 'Medium', 'Large'],
      description: 'Sleek desk organizer with multiple compartments. Features a clean, modern design that keeps your workspace organized and stylish.',
      details: {
        material: 'Bamboo Wood',
        care: 'Dust Regularly',
        compartments: '6 Sections',
        finish: 'Natural'
      },
      reviews: [
        { id: 19, user: 'Rachel S.', rating: 5, comment: 'Keeps my desk so organized, love the design.', date: '2024-01-12' },
        { id: 20, user: 'Chris P.', rating: 4, comment: 'Perfect size for my home office.', date: '2024-01-05' }
      ]
    },
    {
      id: 11,
      name: 'Premium Notebook Set',
      price: 28,
      category: 'stationery',
      image: 'https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=400&h=500&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=400&h=500&fit=crop',
        'https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=400&h=500&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=400&h=500&fit=crop&crop=entropy'
      ],
      websiteUrl: 'https://www.rhodia.com',
      rating: 4.5,
      colors: ['Black', 'Blue', 'Red'],
      sizes: ['A4', 'A5', 'Pocket'],
      description: 'High-quality notebook set with premium paper. Features smooth writing surface and durable covers. Perfect for note-taking and planning.',
      details: {
        material: 'Premium Paper',
        care: 'Keep Dry',
        pages: '80 Sheets',
        binding: 'Spiral'
      },
      reviews: [
        { id: 21, user: 'Anna B.', rating: 4, comment: 'Great paper quality, no ink bleeding.', date: '2024-01-10' },
        { id: 22, user: 'Mark D.', rating: 5, comment: 'Perfect for meetings and brainstorming.', date: '2024-01-04' }
      ]
    }
  ];

  const addToCart = (product) => {
    setCart([...cart, { ...product, quantity: 1 }]);
  };

  const toggleWishlist = (product) => {
    if (wishlist.find(item => item.id === product.id)) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const toggleFilter = (type, value) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter(item => item !== value)
        : [...prev[type], value]
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Simulate authentication
    if (email && password) {
      setUser({ email, name: email.split('@')[0] });
      setShowAuth(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleCheckout = () => {
    setShowCheckout(true);
    setCartOpen(false);
  };

  const completeOrder = () => {
    setOrderComplete(true);
    setCart([]);
    setTimeout(() => {
      setShowCheckout(false);
      setOrderComplete(false);
      setCheckoutStep(1);
    }, 3000);
  };

  const handleShare = (product, platform) => {
    const productUrl = product.websiteUrl;
    const productName = product.name;
    const productPrice = product.price;
    const shareText = `Check out this amazing ${productName} from DHYA for ₹${productPrice}!`;
    
    let shareUrl = '';
    
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}&quote=${encodeURIComponent(shareText)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(productUrl)}`;
        break;
      case 'instagram':
        // Instagram doesn't support direct sharing via URL, so we'll copy to clipboard
        navigator.clipboard.writeText(`${shareText} ${productUrl}`);
        alert('Product link copied to clipboard! You can now paste it in Instagram.');
        return;
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + productUrl)}`;
        break;
      case 'email':
        shareUrl = `mailto:?subject=${encodeURIComponent(`Check out this product from DHYA`)}&body=${encodeURIComponent(`${shareText}\n\n${productUrl}`)}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(`${shareText} ${productUrl}`);
        alert('Product link copied to clipboard!');
        setShowShare(false);
        return;
      default:
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
    
    setShowShare(false);
  };

  const filteredProducts = products
    .filter(product => selectedCategory === 'all' || product.category === selectedCategory)
    .filter(product => filters.size.length === 0 || product.sizes.some(size => filters.size.includes(size)))
    .filter(product => filters.color.length === 0 || product.colors.some(color => filters.color.includes(color)))
    .filter(product => product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1])
    .filter(product => 
      searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.colors.some(color => color.toLowerCase().includes(searchQuery.toLowerCase()))
    );

  const AuthModal = () => (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50" onClick={() => setShowAuth(false)}></div>
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg max-w-md w-full p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-light  mb-2  text-red-500">Welcome to DHYA</h2>
            <p className="text-gray-600">Sign in to your account</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                name="password"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="Enter your password"
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-gray-900 text-white py-3 font-medium hover:bg-gray-800 transition-colors rounded-lg"
            >
              Sign In
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button className="text-gray-900 font-medium hover:underline">
                Sign up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const SearchModal = () => (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50" onClick={() => setShowSearch(false)}></div>
      <div className="absolute inset-0 flex items-start justify-center p-4 pt-20">
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-light text-gray-900">Search Products</h2>
            <button
              onClick={() => setShowSearch(false)}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <div className="p-6">
            {/* Search Input */}
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products, categories, colors..."
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent text-lg"
                autoFocus
              />
            </div>

            {/* Search Results */}
            <div className="space-y-4">
              {searchQuery && (
                <div className="mb-4">
                  <p className="text-sm text-gray-600">
                    Found {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} for "{searchQuery}"
                  </p>
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.map((product) => (
                  <div 
                    key={product.id} 
                    className="group cursor-pointer border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
                    onClick={() => {
                      setSelectedProduct(product);
                      setShowSearch(false);
                      setSearchQuery('');
                    }}
                  >
                    <div className="flex space-x-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 group-hover:text-red-600 transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-sm text-gray-600 capitalize">{product.category}</p>
                        <p className="text-lg font-light text-gray-900">₹{product.price}</p>
                        <div className="flex items-center mt-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {searchQuery && filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                  <p className="text-gray-600">Try searching with different keywords or browse our categories</p>
                </div>
              )}

              {!searchQuery && (
                <div className="text-center py-12">
                  <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Search Products</h3>
                  <p className="text-gray-600">Search by product name, category, color, or description</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const FavoritesModal = () => (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50" onClick={() => setShowFavorites(false)}></div>
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <Heart className="h-6 w-6 text-red-500 fill-current" />
              <h2 className="text-2xl font-light text-gray-900">My Favorites</h2>
            </div>
            <button
              onClick={() => setShowFavorites(false)}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <div className="p-6">
            {wishlist.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">No favorites yet</h3>
                <p className="text-gray-600 mb-6">Start adding products to your favorites by clicking the heart icon</p>
                <button
                  onClick={() => {
                    setShowFavorites(false);
                    setShowProducts(true);
                  }}
                  className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Browse Products
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">
                    {wishlist.length} favorite{wishlist.length !== 1 ? 's' : ''}
                  </h3>
                  <button
                    onClick={() => setWishlist([])}
                    className="text-sm text-gray-500 hover:text-red-600 transition-colors"
                  >
                    Clear All
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlist.map((product) => (
                    <div key={product.id} className="group border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
                      <div className="relative mb-4">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-48 object-cover rounded-lg cursor-pointer"
                          onClick={() => {
                            setSelectedProduct(product);
                            setShowFavorites(false);
                          }}
                        />
                        <button
                          onClick={() => toggleWishlist(product)}
                          className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                        >
                          <Heart className="h-4 w-4 fill-current" />
                        </button>
                      </div>
                      
                      <div className="space-y-2">
                        <h3 
                          className="font-medium text-gray-900 cursor-pointer hover:text-red-600 transition-colors"
                          onClick={() => {
                            setSelectedProduct(product);
                            setShowFavorites(false);
                          }}
                        >
                          {product.name}
                        </h3>
                        <p className="text-sm text-gray-600 capitalize">{product.category}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-lg font-light text-gray-900">₹{product.price}</p>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          <button
                            onClick={() => addToCart(product)}
                            className="flex-1 bg-gray-900 text-white py-2 text-sm font-medium hover:bg-gray-800 transition-colors rounded"
                          >
                            Add to Cart
                          </button>
                          <a
                            href={product.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-2 border border-gray-300 text-gray-700 text-sm font-medium hover:border-gray-900 hover:text-gray-900 transition-colors rounded flex items-center justify-center"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const CheckoutModal = () => (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50" onClick={() => setShowCheckout(false)}></div>
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-light text-gray-900">Checkout</h2>
            <button
              onClick={() => setShowCheckout(false)}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <div className="p-6">
            {/* Progress Steps */}
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  checkoutStep >= 1 ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <div className={`w-16 h-0.5 mx-2 ${checkoutStep >= 2 ? 'bg-gray-900' : 'bg-gray-200'}`}></div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  checkoutStep >= 2 ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
                <div className={`w-16 h-0.5 mx-2 ${checkoutStep >= 3 ? 'bg-gray-900' : 'bg-gray-200'}`}></div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  checkoutStep >= 3 ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  3
                </div>
              </div>
            </div>

            {/* Step 1: Shipping Information */}
            {checkoutStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900">Shipping Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Address"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                <div className="grid grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="City"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="ZIP Code"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={() => setCheckoutStep(2)}
                  className="w-full bg-gray-900 text-white py-3 font-medium hover:bg-gray-800 transition-colors rounded-lg"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {/* Step 2: Payment Information */}
            {checkoutStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900">Payment Information</h3>
                <div className="flex items-center space-x-2 mb-4">
                  <CreditCard className="h-5 w-5 text-gray-600" />
                  <span className="text-sm text-gray-600">Secure payment powered by Stripe</span>
                </div>
                <input
                  type="text"
                  placeholder="Card Number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="CVC"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  />
                </div>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setCheckoutStep(1)}
                    className="flex-1 bg-gray-200 text-gray-900 py-3 font-medium hover:bg-gray-300 transition-colors rounded-lg"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setCheckoutStep(3)}
                    className="flex-1 bg-gray-900 text-white py-3 font-medium hover:bg-gray-800 transition-colors rounded-lg"
                  >
                    Continue to Review
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Order Review */}
            {checkoutStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900">Order Review</h3>
                <div className="space-y-4">
                  {cart.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{item.name}</h4>
                        <p className="text-gray-600">₹{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-lg font-medium">
                    <span>Total</span>
                    <span>₹{cart.reduce((sum, item) => sum + item.price, 0)}</span>
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <button
                    onClick={() => setCheckoutStep(2)}
                    className="flex-1 bg-gray-200 text-gray-900 py-3 font-medium hover:bg-gray-300 transition-colors rounded-lg"
                  >
                    Back
                  </button>
                  <button
                    onClick={completeOrder}
                    className="flex-1 bg-gray-900 text-white py-3 font-medium hover:bg-gray-800 transition-colors rounded-lg flex items-center justify-center space-x-2"
                  >
                    <Lock className="h-4 w-4" />
                    <span>Complete Order</span>
                  </button>
                </div>
              </div>
            )}

            {/* Order Complete */}
            {orderComplete && (
              <div className="text-center py-12">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-medium text-gray-900 mb-2">Order Complete!</h3>
                <p className="text-gray-600 mb-4">Thank you for your purchase. You will receive a confirmation email shortly.</p>
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                  <Truck className="h-4 w-4" />
                  <span>Estimated delivery: 3-5 business days</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const ProductDetail = ({ product, onClose }) => {
    const [selectedImage, setSelectedImage] = useState(0);

    return (
      <div className="fixed inset-0 z-50 overflow-hidden">
        <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-light text-gray-900">{product.name}</h2>
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  {/* Main Image */}
                  <div className="relative mb-4">
                    <img
                      src={product.images[selectedImage]}
                      alt={product.name}
                      className="w-full h-96 object-cover rounded-lg"
                    />
                    {/* External Link Overlay */}
                    <a
                      href={product.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg text-sm font-medium text-gray-900 hover:bg-white transition-all duration-200 flex items-center space-x-2"
                    >
                      <span>Visit Website</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                  
                  {/* Image Gallery */}
                  <div className="grid grid-cols-3 gap-2">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`relative overflow-hidden rounded-lg border-2 transition-all duration-200 ${
                          selectedImage === index ? 'border-gray-900' : 'border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${product.name} ${index + 1}`}
                          className="w-full h-20 object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-3xl font-light text-gray-900">₹{product.price}</p>
                      <div className="flex items-center">
                        <Star className="h-5 w-5 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                      </div>
                    </div>
                    <p className="text-gray-600">{product.description}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-3">Colors</h3>
                    <div className="flex space-x-3">
                      {product.colors.map((color) => (
                        <div
                          key={color}
                          className="w-8 h-8 rounded-full border-2 border-gray-300 cursor-pointer hover:border-gray-400"
                          style={{ backgroundColor: color.toLowerCase() }}
                        ></div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-3">Sizes</h3>
                    <div className="grid grid-cols-4 gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          className="py-2 px-3 border border-gray-300 rounded text-sm hover:border-gray-900 transition-colors"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-3">Product Details</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      {Object.entries(product.details).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="capitalize">{key}:</span>
                          <span>{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-gray-900 text-white py-3 font-medium hover:bg-gray-800 transition-colors"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => toggleWishlist(product)}
                      className={`p-3 border transition-colors ${
                        wishlist.find(item => item.id === product.id)
                          ? 'border-red-500 text-red-500'
                          : 'border-gray-300 text-gray-600 hover:border-gray-400'
                      }`}
                    >
                      <Heart className={`h-5 w-5 ${wishlist.find(item => item.id === product.id) ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={() => {
                        setSelectedProductForShare(product);
                        setShowShare(true);
                      }}
                      className="p-3 border border-gray-300 text-gray-600 hover:border-gray-400 transition-colors"
                    >
                      <Share2 className="h-5 w-5" />
                    </button>
                  </div>
                  
                  {/* External Website Link */}
                  <a
                    href={product.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-3 border-2 border-gray-900 text-gray-900 font-medium hover:bg-gray-900 hover:text-white transition-colors rounded-lg"
                  >
                    View on Official Website
                  </a>
                </div>
              </div>

              {/* Reviews Section */}
              <div className="mt-12 border-t border-gray-200 pt-8">
                <h3 className="text-xl font-medium text-gray-900 mb-6">Customer Reviews</h3>
                <div className="space-y-6">
                  {product.reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-100 pb-6">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900">{review.user}</span>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ShareModal = () => (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50" onClick={() => setShowShare(false)}></div>
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg max-w-md w-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <Share2 className="h-6 w-6 text-gray-600" />
              <h2 className="text-2xl font-light text-gray-900">Share Product</h2>
            </div>
            <button
              onClick={() => setShowShare(false)}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          
          {selectedProductForShare && (
            <div className="p-6">
              <div className="flex items-center space-x-4 mb-6">
                <img
                  src={selectedProductForShare.image}
                  alt={selectedProductForShare.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <h3 className="font-medium text-gray-900">{selectedProductForShare.name}</h3>
                  <p className="text-lg font-light text-gray-900">₹{selectedProductForShare.price}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={() => handleShare(selectedProductForShare, 'facebook')}
                  className="w-full flex items-center space-x-3 p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span>Share on Facebook</span>
                </button>
                
                <button
                  onClick={() => handleShare(selectedProductForShare, 'twitter')}
                  className="w-full flex items-center space-x-3 p-3 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                  <span>Share on Twitter</span>
                </button>
                
                <button
                  onClick={() => handleShare(selectedProductForShare, 'instagram')}
                  className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.807-.875-1.297-2.026-1.297-3.323s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323z"/>
                  </svg>
                  <span>Copy for Instagram</span>
                </button>
                
                <button
                  onClick={() => handleShare(selectedProductForShare, 'whatsapp')}
                  className="w-full flex items-center space-x-3 p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                  <span>Share on WhatsApp</span>
                </button>
                
                <button
                  onClick={() => handleShare(selectedProductForShare, 'email')}
                  className="w-full flex items-center space-x-3 p-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>Share via Email</span>
                </button>
                
                <button
                  onClick={() => handleShare(selectedProductForShare, 'copy')}
                  className="w-full flex items-center space-x-3 p-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>Copy Link</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav 
        className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100 cursor-pointer hover:bg-white/98 transition-colors"
        onClick={() => setShowProducts(true)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 
                className="text-4xl text-red-600 font-extrabold cursor-pointer hover:text-red-700 transition-colors"
                onClick={() => setShowProducts(true)}
              >
                DHYA
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCategory('all');
                  }}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    selectedCategory === 'all'
                      ? 'text-gray-900 border-b-2 border-gray-900'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCategory('women');
                  }}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    selectedCategory === 'women'
                      ? 'text-gray-900 border-b-2 border-gray-900'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Women
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCategory('men');
                  }}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    selectedCategory === 'men'
                      ? 'text-gray-900 border-b-2 border-gray-900'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Men
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCategory('accessories');
                  }}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    selectedCategory === 'accessories'
                      ? 'text-gray-900 border-b-2 border-gray-900'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Accessories
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCategory('shoes');
                  }}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    selectedCategory === 'shoes'
                      ? 'text-gray-900 border-b-2 border-gray-900'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Shoes
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCategory('stationery');
                  }}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    selectedCategory === 'stationery'
                      ? 'text-gray-900 border-b-2 border-gray-900'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Stationery
                </button>
              </div>
            </div>

            {/* Right side icons */}
            <div className="flex items-center space-x-4">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowSearch(true);
                }}
                className="p-2 text-gray-500 hover:text-gray-900 transition-colors"
              >
                <Search className="h-5 w-5" />
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowFavorites(true);
                }}
                className="p-2 text-gray-500 hover:text-gray-900 transition-colors relative"
              >
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>
              {user ? (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-700">{user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-gray-500 hover:text-gray-900 transition-colors"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowAuth(true);
                  }}
                  className="p-2 text-gray-500 hover:text-gray-900 transition-colors"
                >
                  <User className="h-5 w-5" />
                </button>
              )}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setCartOpen(true);
                }}
                className="p-2 text-gray-500 hover:text-gray-900 transition-colors relative"
              >
                <ShoppingBag className="h-5 w-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileMenuOpen(true);
                }}
                className="md:hidden p-2 text-gray-500 hover:text-gray-900 transition-colors"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-16">
        <div className="relative h-screen bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative h-full flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-6xl md:text-8xl font-light text-gray-900 mb-6 tracking-tight">
                Minimal
                <span className="block text-gray-500">Elegance</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Discover timeless pieces that define modern sophistication
              </p>
              <button 
                onClick={() => setShowProducts(true)}
                className="bg-gray-900 text-white px-8 py-4 text-lg font-medium hover:bg-gray-800 transition-colors duration-300"
              >
                Our Products
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Products Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Advanced Filters */}
          <div className="mb-8">
            <button
              onClick={() => setFilters(prev => ({ ...prev, showFilters: !prev.showFilters }))}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
              {filters.showFilters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>

            {filters.showFilters && (
              <div className="mt-4 p-6 bg-gray-50 rounded-lg">
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Size Filter */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-3">Size</h3>
                    <div className="space-y-2">
                      {allSizes.map((size) => (
                        <label key={size} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={filters.size.includes(size)}
                            onChange={() => toggleFilter('size', size)}
                            className="rounded border-gray-300 text-gray-900 focus:ring-gray-500"
                          />
                          <span className="ml-2 text-sm text-gray-700">{size}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Color Filter */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-3">Color</h3>
                    <div className="space-y-2">
                      {allColors.map((color) => (
                        <label key={color} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={filters.color.includes(color)}
                            onChange={() => toggleFilter('color', color)}
                            className="rounded border-gray-300 text-gray-900 focus:ring-gray-500"
                          />
                          <span className="ml-2 text-sm text-gray-700">{color}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-3">Price Range</h3>
                    <div className="space-y-2">
                      <input
                        type="range"
                        min="0"
                        max="500"
                        value={filters.priceRange[1]}
                        onChange={(e) => setFilters(prev => ({ ...prev, priceRange: [prev.priceRange[0], parseInt(e.target.value)] }))}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>${filters.priceRange[0]}</span>
                        <span>${filters.priceRange[1]}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group">
                <div className="relative overflow-hidden bg-gray-100 rounded-lg mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                    onClick={() => setSelectedProduct(product)}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                  
                  {/* External Website Link Overlay */}
                  <a
                    href={product.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg text-sm font-medium text-gray-900 hover:bg-white transition-all duration-200 opacity-0 group-hover:opacity-100 flex items-center space-x-2"
                  >
                    <span>Visit Site</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product);
                    }}
                    className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-300 ${
                      wishlist.find(item => item.id === product.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-white/80 text-gray-600 hover:bg-white'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${wishlist.find(item => item.id === product.id) ? 'fill-current' : ''}`} />
                  </button>
                  
                  {/* Share Button */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProductForShare(product);
                      setShowShare(true);
                    }}
                    className="absolute top-4 left-4 p-2 bg-white/80 text-gray-600 hover:bg-white rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                  
                  {/* Image Gallery Indicator */}
                  <div className="absolute bottom-4 left-4 bg-black/70 text-white px-2 py-1 rounded text-xs">
                    {product.images.length} photos
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 
                    className="text-lg font-medium text-gray-900 cursor-pointer hover:text-gray-600 transition-colors"
                    onClick={() => setSelectedProduct(product)}
                  >
                    {product.name}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                    </div>
                  </div>
                  <p className="text-2xl font-light text-gray-900">₹{product.price}</p>
                  <div className="flex items-center space-x-2">
                    {product.colors.map((color) => (
                      <div
                        key={color}
                        className="w-4 h-4 rounded-full border border-gray-300"
                        style={{
                          backgroundColor: color.toLowerCase()
                        }}
                      ></div>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      className="flex-1 bg-gray-900 text-white py-3 text-sm font-medium hover:bg-gray-800 transition-colors duration-300"
                    >
                      Add to Cart
                    </button>
                    <a
                      href={product.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 border border-gray-300 text-gray-700 text-sm font-medium hover:border-gray-900 hover:text-gray-900 transition-colors duration-300 flex items-center justify-center"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No products found matching your filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* Modals */}
      {showAuth && <AuthModal />}
      {showCheckout && <CheckoutModal />}
      {showSearch && <SearchModal />}
      {showFavorites && <FavoritesModal />}
      {showShare && <ShareModal />}
      {selectedProduct && (
        <ProductDetail product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
        {showProducts && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowProducts(false)}></div>
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                  <h2 className="text-2xl font-light text-gray-900">Our Products</h2>
                  <button
                    onClick={() => setShowProducts(false)}
                    className="p-2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Browse our collection</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                      <div
                        key={product.id}
                        className="group cursor-pointer border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
                        onClick={() => {
                          setSelectedProduct(product);
                          setShowProducts(false);
                        }}
                      >
                        <div className="flex space-x-4">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-20 h-20 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h3 className="font-medium text-gray-900 group-hover:text-red-600 transition-colors">
                              {product.name}
                            </h3>
                            <p className="text-sm text-gray-600 capitalize">{product.category}</p>
                            <p className="text-lg font-light text-gray-900">₹{product.price}</p>
                            <div className="flex items-center mt-1">
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      {/* Cart Sidebar */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setCartOpen(false)}></div>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Shopping Cart</h2>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Your cart is empty</p>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, index) => (
                    <div key={index} className="flex space-x-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="text-sm font-medium text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">₹{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <div className="border-t border-gray-200 p-6">
                <div className="flex justify-between text-lg font-medium">
                  <span>Total</span>
                  <span>${cart.reduce((sum, item) => sum + item.price, 0)}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-gray-900 text-white py-3 mt-4 font-medium hover:bg-gray-800 transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Menu</h2>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCategory('all');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 text-sm font-medium ${
                  selectedCategory === 'all'
                    ? 'text-gray-900'
                    : 'text-gray-500'
                }`}
              >
                All
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCategory('women');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 text-sm font-medium ${
                  selectedCategory === 'women'
                    ? 'text-gray-900'
                    : 'text-gray-500'
                }`}
              >
                Women
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCategory('men');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 text-sm font-medium ${
                  selectedCategory === 'men'
                    ? 'text-gray-900'
                    : 'text-gray-500'
                }`}
              >
                Men
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCategory('accessories');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 text-sm font-medium ${
                  selectedCategory === 'accessories'
                    ? 'text-gray-900'
                    : 'text-gray-500'
                }`}
              >
                Accessories
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCategory('shoes');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 text-sm font-medium ${
                  selectedCategory === 'shoes'
                    ? 'text-gray-900'
                    : 'text-gray-500'
                }`}
              >
                Shoes
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCategory('stationery');
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 text-sm font-medium ${
                  selectedCategory === 'stationery'
                    ? 'text-gray-900'
                    : 'text-gray-500'
                }`}
              >
                Stationery
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
