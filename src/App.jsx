import React, { useEffect, useMemo, useState } from 'react';

const initialProducts = [
  { id: 1, name: 'Ayam Geprek Sambal Bawang', category: 'Makanan', price: 18000, stock: 24, rating: 4.9, tag: 'Best seller', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=85', desc: 'Ayam crispy renyah dengan sambal bawang segar dan nasi hangat.' },
  { id: 2, name: 'Nasi Goreng Spesial', category: 'Makanan', price: 20000, stock: 18, rating: 4.8, tag: 'Favorit', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=85', desc: 'Nasi goreng dengan telur, sayuran, dan bumbu racikan dapur.' },
  { id: 3, name: 'Mie Goreng Jawa', category: 'Makanan', price: 17000, stock: 15, rating: 4.7, tag: '', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85', desc: 'Mie goreng dengan bumbu khas, sayuran, dan taburan bawang goreng.' },
  { id: 4, name: 'Soto Ayam Kampung', category: 'Makanan', price: 19000, stock: 12, rating: 4.8, tag: 'Hangat', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', desc: 'Soto ayam hangat dengan kuah gurih, soun, dan koya.' },
  { id: 5, name: 'Es Teh Manis', category: 'Minuman', price: 5000, stock: 50, rating: 4.9, tag: '', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=85', desc: 'Teh pilihan yang disajikan dingin dan menyegarkan.' },
  { id: 6, name: 'Es Jeruk Segar', category: 'Minuman', price: 8000, stock: 30, rating: 4.8, tag: 'Segar', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=85', desc: 'Minuman jeruk segar dengan rasa manis dan asam seimbang.' },
  { id: 7, name: 'Pisang Goreng', category: 'Camilan', price: 10000, stock: 20, rating: 4.6, tag: '', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85', desc: 'Pisang goreng renyah untuk teman santai.' },
  { id: 8, name: 'Paket Hemat Berdua', category: 'Paket Hemat', price: 35000, stock: 10, rating: 5.0, tag: 'Hemat 15%', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85', desc: 'Paket makan berdua, dua menu utama dan dua minuman.' },
];
const money = n => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);
const read = (key, fallback) => { try { const x = localStorage.getItem(key); return x ? JSON.parse(x) : fallback; } catch { return fallback; } };

const Icon = ({ name, size = 20, className = '' }) => {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', className, 'aria-hidden': true };
  const paths = {
    user: <><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.5-4 2.8-6 7-6s6.5 2 7 6"/></>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></>,
    eyeOff: <><path d="m3 3 18 18"/><path d="M10.6 6.2A10.8 10.8 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3.1 3.6M6.2 6.3C3.5 8 2 12 2 12s3.5 6 10 6c1.2 0 2.3-.2 3.2-.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></>,
    mapPin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    utensils: <><path d="M3 3v7a3 3 0 0 0 6 0V3M6 3v18M17 3v18M17 3c3 2 4 5 4 8h-4"/></>,
    cup: <><path d="M5 8h12l-1 12H6L5 8Z"/><path d="M17 10h2a2 2 0 0 1 0 4h-2M8 4c-1 1 1 2 0 3M12 4c-1 1 1 2 0 3"/></>,
    package: <><path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/></>,
    home: <><path d="m3 10 9-7 9 7v10H3V10Z"/><path d="M9 20v-6h6v6"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    receipt: <><path d="M5 3h14v18l-3-2-4 2-4-2-3 2V3Z"/><path d="M8 8h8M8 12h8M8 16h5"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    bike: <><circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="m6 17 4-7h4l4 7M10 10l-2-3H5M13 10l2-3h3M10 10l-1 7h9"/></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
    heart: <path d="M20.8 8.8c0 5.2-8.8 10-8.8 10S3.2 14 3.2 8.8A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z"/>
  };
  return <svg {...common}>{paths[name] || paths.user}</svg>;
};

const icons = { Home: '⌂', Produk: '▦', Pesanan: '▤', Profil: '👤', Cart: '🛒', Bell: '🔔', Pin: '🗺️', Search: '⌕', Settings: '⚙', Logout: '↪', Plus: '+', Minus: '−', Edit: '✎', Check: '✓', Bike: '🚚' };

function App() {
  const [role, setRole] = useState(read('dk_role', ''));
  const [page, setPage] = useState('Home');
  const [products, setProducts] = useState(read('dk_products', initialProducts));
  const [orders, setOrders] = useState(read('dk_orders', []));
  const [cart, setCart] = useState(read('dk_cart', {}));
  const [profile, setProfile] = useState(read('dk_profile', { name: 'Richard Ornando', phone: '0812-3456-7890' }));
  const [location, setLocation] = useState(read('dk_location', null));
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState('');
  const [notificationPermission, setNotificationPermission] = useState(typeof Notification !== 'undefined' ? Notification.permission : 'unsupported');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modal, setModal] = useState('');
  const [editProduct, setEditProduct] = useState(null);
  const [toast, setToast] = useState('');
  const [loginRole, setLoginRole] = useState('Pelanggan');
  const [loginName, setLoginName] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [activeOrder, setActiveOrder] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [registerName, setRegisterName] = useState('');
  const [registerUsername, setRegisterUsername] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [accounts, setAccounts] = useState(read('dk_accounts', [{ username: 'pelanggan', password: 'pelanggan123', role: 'pelanggan', name: 'Pelanggan Demo' }]));
  const [couriers, setCouriers] = useState(read('dk_couriers', [{ id: 'KR-001', name: 'Budi Santoso', username: 'kurir', password: 'kurir123', phone: '081234567890', active: true }]));
  const [editCourier, setEditCourier] = useState(null);

  useEffect(() => localStorage.setItem('dk_products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('dk_orders', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('dk_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('dk_profile', JSON.stringify(profile)), [profile]);
  useEffect(() => localStorage.setItem('dk_accounts', JSON.stringify(accounts)), [accounts]);
  useEffect(() => localStorage.setItem('dk_couriers', JSON.stringify(couriers)), [couriers]);
  useEffect(() => { if (location) localStorage.setItem('dk_location', JSON.stringify(location)); }, [location]);
  useEffect(() => { if (role) localStorage.setItem('dk_role', role); else localStorage.removeItem('dk_role'); }, [role]);
  useEffect(() => { if (toast) { const t = setTimeout(() => setToast(''), 3000); return () => clearTimeout(t); } }, [toast]);
  const hasLocation = Boolean(location);
  useEffect(() => {
    if (role !== 'pelanggan' || !hasLocation || !navigator.geolocation) return;
    const watchId = navigator.geolocation.watchPosition(pos => {
      setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: Math.round(pos.coords.accuracy), updatedAt: new Date().toISOString() });
    }, () => {}, { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 });
    return () => navigator.geolocation.clearWatch(watchId);
  }, [role, hasLocation]);

  const userOrders = useMemo(() => orders.filter(o => o.customer === profile.name), [orders, profile.name]);
  const cartItems = useMemo(() => products.filter(p => (cart[p.id] || 0) > 0).map(p => ({ ...p, qty: cart[p.id] })), [products, cart]);
  const cartCount = cartItems.reduce((n, p) => n + p.qty, 0);
  const cartTotal = cartItems.reduce((n, p) => n + p.price * p.qty, 0);
  const filteredProducts = products.filter(p => (category === 'Semua' || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()));

  function notify(title, body) {
    setToast(body);
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') { try { new Notification(title, { body }); } catch {} }
  }
  function requestNotifications() {
    if (!('Notification' in window)) { setNotificationPermission('unsupported'); notify('Notifikasi', 'Browser ini tidak mendukung notifikasi sistem.'); return; }
    Notification.requestPermission().then(p => { setNotificationPermission(p); if (p === 'granted') { notify('MiRasa aktif', 'Notifikasi pesanan berhasil diaktifkan.'); setModal(''); } else { notify('Izin notifikasi belum aktif', 'Aktifkan izin notifikasi dari pengaturan browser.'); } });
  }
  function requestGPS() {
    setGpsError('');
    if (!navigator.geolocation) { setGpsError('Browser ini tidak mendukung GPS. Gunakan Chrome melalui localhost atau HTTPS.'); return; }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(pos => {
      setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: Math.round(pos.coords.accuracy), updatedAt: new Date().toISOString() });
      setGpsLoading(false); notify('Lokasi berhasil diaktifkan', 'Lokasi GPS kamu sudah tersimpan untuk pengantaran.');
    }, err => {
      setGpsLoading(false);
      const messages = { 1: 'Izin lokasi ditolak. Aktifkan izin Location untuk situs ini di pengaturan browser.', 2: 'Lokasi belum bisa ditemukan. Pastikan GPS perangkat aktif.', 3: 'Permintaan GPS terlalu lama. Coba lagi.' };
      setGpsError(messages[err.code] || 'Lokasi tidak dapat diakses.');
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
  }
  function login() {
    const username = loginName.trim().toLowerCase();
    const password = loginPassword;
    const demos = [
      { username: 'admin', password: 'admin123', role: 'admin', name: 'Admin MiRasa' },
      { username: 'kurir', password: 'kurir123', role: 'kurir', name: 'Budi Santoso' },
      { username: 'pelanggan', password: 'pelanggan123', role: 'pelanggan', name: 'Pelanggan Demo' },
    ];
    const account = [...demos, ...accounts, ...couriers.filter(c => c.active).map(c => ({ ...c, role: 'kurir' }))]
      .find(a => a.username.toLowerCase() === username && a.password === password);
    if (!account) { notify('Login gagal', 'Username atau password tidak sesuai. Periksa kembali data akunmu.'); return; }
    setRole(account.role);
    setPage('Home');
    if (account.role === 'pelanggan') {
      setProfile(p => ({ ...p, name: account.name || loginName.trim(), username: account.username }));
      requestNotifications();
      if (!location) setModal('gps');
    }
    localStorage.setItem('dk_role', account.role);
  }
  function registerAccount(e) {
    e.preventDefault();
    const username = registerUsername.trim().toLowerCase();
    if (username.length < 3 || registerPassword.length < 6) { notify('Data belum sesuai', 'Username minimal 3 karakter dan password minimal 6 karakter.'); return; }
    if ([...accounts, ...couriers, { username: 'admin' }, { username: 'pelanggan' }].some(a => a.username.toLowerCase() === username)) { notify('Username sudah digunakan', 'Gunakan username lain.'); return; }
    const account = { id: Date.now(), username, password: registerPassword, role: 'pelanggan', name: registerName.trim() };
    // Simpan akun dan langsung masuk sebagai pelanggan agar alur daftar tidak berakhir di layar kosong.
    const nextAccounts = [...accounts, account];
    setAccounts(nextAccounts);
    try { localStorage.setItem('dk_accounts', JSON.stringify(nextAccounts)); } catch (err) { console.error('Gagal menyimpan akun demo:', err); }
    setLoginName(username);
    setLoginPassword('');
    setProfile(p => ({ ...p, name: account.name, username: account.username }));
    setAuthMode('login');
    setPage('Home');
    setRole('pelanggan');
    try { localStorage.setItem('dk_role', 'pelanggan'); } catch (err) { console.error('Gagal menyimpan sesi demo:', err); }
    setModal('gps');
    notify('Pendaftaran berhasil', 'Akun berhasil dibuat. Selamat datang di MiRasa! Aktifkan lokasi untuk melanjutkan.');
  }
  function saveCourier(e) {
    e.preventDefault();
    const next = { ...editCourier, name: editCourier.name.trim(), username: editCourier.username.trim().toLowerCase(), phone: editCourier.phone.trim() };
    if (!next.name || !next.username || !next.password) return notify('Data belum lengkap', 'Nama, username, dan password wajib diisi.');
    if ([...accounts, { username: 'admin' }, { username: 'pelanggan' }].some(a => a.username.toLowerCase() === next.username) || couriers.some(c => c.username.toLowerCase() === next.username && c.id !== next.id)) return notify('Username sudah digunakan', 'Gunakan username kurir yang berbeda.');
    setCouriers(prev => next.id ? prev.map(c => c.id === next.id ? next : c) : [...prev, { ...next, id: `KR-${String(Date.now()).slice(-5)}`, active: true }]);
    setEditCourier(null); setModal(''); notify('Data kurir tersimpan', 'Akun kurir berhasil diperbarui.');
  }
  function logout() { setRole(''); setPage('Home'); setModal(''); setSelectedProduct(null); }
  function changeQty(id, delta) { setCart(c => { const next = { ...c, [id]: Math.max(0, (c[id] || 0) + delta) }; if (!next[id]) delete next[id]; return next; }); }
  function addToCart(p, qty = 1) { if (p.stock <= 0) return notify('Stok habis', 'Produk ini sedang tidak tersedia.'); setCart(c => ({ ...c, [p.id]: Math.min(p.stock, (c[p.id] || 0) + qty) })); setSelectedProduct(null); notify('Ditambahkan ke keranjang', `${p.name} masuk ke keranjang.`); }
  function checkout() {
    if (!location) { setModal('gps'); return notify('Lokasi diperlukan', 'Aktifkan GPS sebelum checkout.'); }
    if (typeof Notification !== 'undefined' && Notification.permission !== 'granted') { requestNotifications(); return notify('Notifikasi wajib aktif', 'Aktifkan izin notifikasi browser sebelum melanjutkan checkout.'); }
    if (!cartItems.length) return;
    const order = { id: `DK-${String(Date.now()).slice(-6)}`, customer: profile.name, phone: profile.phone, location, items: cartItems.map(p => ({ id: p.id, name: p.name, qty: p.qty, price: p.price, image: p.image })), total: cartTotal + 5000, deliveryFee: 5000, payment: 'COD', status: 'Menunggu konfirmasi', courier: null, createdAt: new Date().toISOString() };
    setOrders(o => [order, ...o]); setCart({}); setModal(''); setPage('Pesanan'); setActiveOrder(order.id); notify('Pesanan berhasil dibuat', `Pesanan ${order.id} menunggu konfirmasi rumah makan.`);
  }
  function updateOrder(id, patch) { setOrders(prev => prev.map(o => o.id === id ? { ...o, ...patch } : o)); }
  function saveProduct(e) { e.preventDefault(); const p = { ...editProduct, price: Number(editProduct.price), stock: Number(editProduct.stock) }; setProducts(prev => editProduct.id ? prev.map(x => x.id === p.id ? p : x) : [{ ...p, id: Date.now(), rating: 4.8, tag: '' }, ...prev]); setModal(''); setEditProduct(null); notify('Produk disimpan', 'Perubahan produk berhasil disimpan.'); }
  function startEdit(p = null) { setEditProduct(p ? { ...p } : { name: '', category: 'Makanan', price: 15000, stock: 10, image: '', desc: '' }); setModal('product'); }
  function acceptOrder(o) { updateOrder(o.id, { status: 'Diproses' }); notify('Pesanan diterima', `${o.id} sedang diproses.`); }
  function readyOrder(o) { updateOrder(o.id, { status: 'Siap diantar' }); notify('Pesanan siap diantar', `${o.id} tersedia untuk diambil kurir.`); }
  function takeOrder(o) { updateOrder(o.id, { status: 'Dalam pengantaran', courier: courierName, pickedAt: new Date().toISOString() }); setPage('Home'); notify('Pesanan diambil', `${o.id} masuk ke daftar dalam pengantaran.`); }
  function finishOrder(o) { updateOrder(o.id, { status: 'Selesai', completedAt: new Date().toISOString() }); setActiveOrder(null); notify('Pengantaran selesai', `${o.id} telah ditandai selesai. Konfirmasi pembayaran COD kepada pelanggan.`); }

  if (!role) return <LoginScreen mode={authMode} setMode={setAuthMode} name={loginName} setName={setLoginName} password={loginPassword} setPassword={setLoginPassword} registerName={registerName} setRegisterName={setRegisterName} registerUsername={registerUsername} setRegisterUsername={setRegisterUsername} registerPassword={registerPassword} setRegisterPassword={setRegisterPassword} onLogin={login} onRegister={registerAccount} />;

  const nav = role === 'admin' ? ['Home', 'Produk', 'Pesanan', 'Kurir', 'Profil'] : role === 'kurir' ? ['Home', 'Pesanan'] : ['Home', 'Pesanan', 'Profil'];
  const pending = orders.filter(o => ['Menunggu konfirmasi', 'Diproses', 'Siap diantar'].includes(o.status));
  const ready = orders.filter(o => o.status === 'Siap diantar');
  const currentCourier = couriers.find(c => c.username.toLowerCase() === loginName.trim().toLowerCase()) || couriers[0];
  const courierName = currentCourier?.name || 'Budi Santoso';
  const delivering = orders.filter(o => o.status === 'Dalam pengantaran' && o.courier === courierName);
  const delivered = orders.filter(o => o.status === 'Selesai' && o.courier === courierName);

  return <div className="app-shell">
    <header className="topbar"><button className="brand" onClick={() => setPage('Home')}><span className="brand-mark">MR</span><span><b>Mi<span>Rasa</span></b><small>Menikmati Rasa</small></span></button>
      <div className="top-actions">{role === 'pelanggan' && <button className="location-chip" onClick={() => setModal('gps')}><span className="location-pin-icon"><Icon name="mapPin" size={19}/></span><span><small>Lokasi pengantaran</small><b>{location ? 'GPS aktif' : 'Atur lokasi'}</b></span></button>}
        <button className="icon-btn" aria-label="Notifikasi" onClick={() => { setPage('Home'); notify('Notifikasi', role === 'pelanggan' ? 'Lihat pembaruan pesanan di beranda.' : 'Informasi pesanan terbaru.'); }}><Icon name="bell" size={20}/>{orders.some(o => o.status === 'Siap diantar') && <i/>}</button>
        <button className="avatar-btn" onClick={() => setPage('Profil')}>{(role === 'admin' ? 'A' : role === 'kurir' ? 'B' : (profile.name[0] || 'R')).toUpperCase()}</button>
      </div>
    </header>
    <main className="main-wrap">
      {role === 'pelanggan' && page === 'Home' && <>
        <section className="welcome-row"><div><p className="eyebrow">SELAMAT DATANG DI MIRASA</p><h1>Hai, {profile.name.split(' ')[0]} 👋<br/><span>Mau makan apa hari ini?</span></h1><p className="muted">Menu favoritmu, dibuat segar dan diantar ke lokasi kamu.</p></div><div className="open-pill"><span/> Dapur buka <b>08.00–22.00</b></div></section>
        <section className="hero-banner"><div className="hero-copy"><span className="hero-label">MENU PILIHAN HARI INI</span><h2>Enak di lidah,<br/>nyaman di hati.</h2><p>Diskon spesial untuk menu favoritmu. Pesan sekarang, bayar saat makanan tiba.</p><button className="btn btn-light" onClick={() => document.getElementById('menu-list')?.scrollIntoView({ behavior: 'smooth' })}>Jelajahi menu <span>→</span></button><div className="hero-dots"><i/><i/><i/></div></div><div className="hero-food"><img src={products[0]?.image} alt="Ayam geprek"/><span className="floating-rating">★ 4.9 <small>favorit pelanggan</small></span></div></section>
        <section className="feature-strip"><div><span className="feature-icon orange"><Icon name="utensils" size={19}/></span><span><b>Masak saat dipesan</b><small>Disiapkan dengan sepenuh hati</small></span></div><div><span className="feature-icon green"><Icon name="mapPin" size={19}/></span><span><b>Antar ke lokasimu</b><small>Titik pengantaran melalui GPS</small></span></div><div><span className="feature-icon purple">COD</span><span><b>Bayar saat tiba</b><small>Praktis dan transparan</small></span></div></section>
        <section className="menu-section" id="menu-list"><div className="section-head"><div><p className="eyebrow">DARI DAPUR KAMI</p><h2>Temukan menu favorit</h2></div><label className="search-box"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Cari makanan atau minuman..."/></label></div>
          <div className="category-row">{['Semua', 'Makanan', 'Minuman', 'Camilan', 'Paket Hemat'].map((c, i) => <button key={c} className={`category-pill ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}><span className="category-icon"><Icon name={['heart', 'utensils', 'cup', 'package', 'package'][i]} size={16}/></span>{c}</button>)}</div>
          <div className="product-grid">{filteredProducts.map(p => <ProductCard key={p.id} p={p} onOpen={() => setSelectedProduct(p)} onAdd={() => addToCart(p)} />)}</div>
          {!filteredProducts.length && <div className="empty-state"><span>⌕</span><h3>Menu tidak ditemukan</h3><p>Coba kata kunci atau kategori lain.</p></div>}
        </section>
        <section className="notification-banner"><span className="notif-art"><Icon name="bell" size={22}/></span><div><b>Jangan sampai ketinggalan pesananmu</b><p>Aktifkan notifikasi untuk tahu saat pesanan dikonfirmasi, disiapkan, dan diantar.</p></div><button className="btn btn-outline" onClick={requestNotifications}>{notificationPermission === 'granted' ? '✓ Aktif' : 'Aktifkan notifikasi'}</button></section>
      </>}
      {role === 'pelanggan' && page === 'Pesanan' && <CustomerOrders orders={userOrders} onTrack={o => { setActiveOrder(o.id); setModal('track'); }} />}
      {role === 'pelanggan' && page === 'Profil' && <ProfilePage profile={profile} setProfile={setProfile} location={location} requestGPS={requestGPS} notificationPermission={notificationPermission} requestNotifications={requestNotifications} onLogout={logout} orders={userOrders} />}

      {role === 'admin' && page === 'Home' && <AdminHome orders={orders} products={products} onPage={setPage} onOrder={o => { setActiveOrder(o.id); setModal('order-admin'); }} />}
      {role === 'admin' && page === 'Produk' && <AdminProducts products={products} onEdit={startEdit} onDelete={id => { if (confirm('Hapus produk ini?')) { setProducts(ps => ps.filter(p => p.id !== id)); notify('Produk dihapus', 'Produk berhasil dihapus.'); } }} />}
      {role === 'admin' && page === 'Pesanan' && <AdminOrders orders={orders} onAccept={acceptOrder} onReady={readyOrder} onDetail={o => { setActiveOrder(o.id); setModal('order-admin'); }} />}
      {role === 'admin' && page === 'Kurir' && <AdminCouriers couriers={couriers} onAdd={() => { setEditCourier({ name: '', username: '', password: '', phone: '', active: true }); setModal('courier'); }} onEdit={c => { setEditCourier({ ...c }); setModal('courier'); }} onDelete={id => { if (confirm('Hapus akun kurir ini?')) { setCouriers(prev => prev.filter(c => c.id !== id)); notify('Kurir dihapus', 'Akun kurir berhasil dihapus.'); } }} /> }
      {role === 'admin' && page === 'Profil' && <AdminProfile onLogout={logout} orders={orders} products={products} />}

      {role === 'kurir' && page === 'Home' && <CourierHome courierName={courierName} ready={ready} delivering={delivering} delivered={delivered} onTake={takeOrder} onFinish={finishOrder} onOrders={() => setPage('Pesanan')} onDetail={o => { setActiveOrder(o.id); setModal('courier-order'); }} />}
      {role === 'kurir' && page === 'Pesanan' && <CourierOrders ready={ready} delivering={delivering} onTake={takeOrder} onFinish={finishOrder} onDetail={o => { setActiveOrder(o.id); setModal('courier-order'); }} />}
      {role === 'kurir' && page === 'Profil' && <CourierProfile courierName={courierName} onLogout={logout} delivered={delivered} delivering={delivering} ready={ready} />}
    </main>

    {role === 'pelanggan' && <button className="floating-cart" onClick={() => setModal('cart')}><span className="cart-symbol">🛒</span><span className="cart-text">Keranjang <b>{cartCount} item</b></span><strong>{money(cartTotal)}</strong><span className="cart-badge">{cartCount}</span></button>}
    <nav className={`bottom-nav ${role === 'kurir' ? 'courier-nav' : ''}`}>{nav.map(n => <button key={n} onClick={() => setPage(n)} className={page === n ? 'selected' : ''}><span className="nav-icon"><Icon name={n === 'Home' ? 'home' : n === 'Produk' ? 'grid' : n === 'Pesanan' ? 'receipt' : n === 'Kurir' ? 'bike' : 'user'} size={22}/></span><span>{n}</span>{n === 'Pesanan' && role === 'pelanggan' && userOrders.some(o => o.status !== 'Selesai') && <i className="nav-dot"/>}</button>)}</nav>
    {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={addToCart} />}
    {modal === 'gps' && <Modal title="Aktifkan lokasi GPS" onClose={() => setModal(location ? '' : 'gps')}><div className="gps-modal"><div className="gps-illustration"><Icon name="mapPin" size={44}/></div><h3>Antar makanan tepat ke lokasimu</h3><p>MiRasa membutuhkan izin lokasi perangkat untuk menentukan titik pengantaran. Lokasi tidak diambil dari alamat ketikan.</p>{location && <div className="gps-success">✓ GPS aktif · akurasi sekitar {location.accuracy} meter</div>}{gpsError && <div className="error-text">{gpsError}</div>}<button className="btn btn-primary full" disabled={gpsLoading} onClick={requestGPS}>{gpsLoading ? 'Mencari lokasi GPS...' : location ? 'Perbarui lokasi GPS' : 'Izinkan akses GPS'}</button><small>Pastikan izin lokasi browser diatur ke Allow. Fitur ini bekerja pada localhost atau HTTPS.</small></div></Modal>}
    {modal === 'cart' && <Modal title={`Keranjang kamu (${cartCount})`} onClose={() => setModal('')}><CartContent items={cartItems} changeQty={changeQty} total={cartTotal} onCheckout={checkout} location={location} onGPS={() => setModal('gps')} /></Modal>}
    {modal === 'courier' && editCourier && <Modal title={editCourier.id ? 'Ubah akun kurir' : 'Tambah akun kurir'} onClose={() => { setModal(''); setEditCourier(null); }}><form className="product-form" onSubmit={saveCourier}><label>Nama lengkap<input required value={editCourier.name} onChange={e => setEditCourier({ ...editCourier, name: e.target.value })}/></label><label>Username login<input required value={editCourier.username} onChange={e => setEditCourier({ ...editCourier, username: e.target.value })}/></label><label>Password {editCourier.id && <small>(isi password baru jika ingin mengganti)</small>}<input required value={editCourier.password} onChange={e => setEditCourier({ ...editCourier, password: e.target.value })}/></label><label>Nomor telepon<input value={editCourier.phone} onChange={e => setEditCourier({ ...editCourier, phone: e.target.value })}/></label><button className="btn btn-primary full">Simpan akun kurir</button></form></Modal>}
    {modal === 'product' && editProduct && <Modal title={editProduct.id ? 'Edit produk' : 'Tambah produk'} onClose={() => { setModal(''); setEditProduct(null); }}><form className="product-form" onSubmit={saveProduct}><label>Nama produk<input required value={editProduct.name} onChange={e => setEditProduct({ ...editProduct, name: e.target.value })}/></label><label>Kategori<select value={editProduct.category} onChange={e => setEditProduct({ ...editProduct, category: e.target.value })}>{['Makanan','Minuman','Camilan','Paket Hemat'].map(c => <option key={c}>{c}</option>)}</select></label><div className="form-two"><label>Harga (Rp)<input type="number" min="0" required value={editProduct.price} onChange={e => setEditProduct({ ...editProduct, price: e.target.value })}/></label><label>Stok<input type="number" min="0" required value={editProduct.stock} onChange={e => setEditProduct({ ...editProduct, stock: e.target.value })}/></label></div><label>URL gambar<input value={editProduct.image} onChange={e => setEditProduct({ ...editProduct, image: e.target.value })} placeholder="https://..."/></label><label>Deskripsi<textarea rows="3" value={editProduct.desc} onChange={e => setEditProduct({ ...editProduct, desc: e.target.value })}/></label><button className="btn btn-primary full">Simpan produk</button></form></Modal>}
    {modal === 'order-admin' && <Modal title="Detail pesanan" onClose={() => setModal('')}><OrderDetail order={orders.find(o => o.id === activeOrder)} admin onAccept={acceptOrder} onReady={readyOrder} /></Modal>}
    {modal === 'courier-order' && <Modal title="Detail pengantaran" onClose={() => setModal('')}><OrderDetail order={orders.find(o => o.id === activeOrder)} courier onTake={takeOrder} onFinish={finishOrder} /></Modal>}
    {modal === 'track' && <Modal title="Lacak pesanan" onClose={() => setModal('')}><Tracking order={userOrders.find(o => o.id === activeOrder)} /></Modal>}
    {toast && <div className="toast"><span>✓</span>{toast}</div>}
  </div>;
}

function LoginScreen({ mode, setMode, name, setName, password, setPassword, registerName, setRegisterName, registerUsername, setRegisterUsername, registerPassword, setRegisterPassword, onLogin, onRegister }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  return <div className="login-page"><div className="login-visual"><div className="login-brand"><span className="brand-mark big">MR</span><span><b>Mi<span>Rasa</span></b><small>Menikmati Rasa</small></span></div><div className="login-visual-copy"><span className="eyebrow light">SELAMAT DATANG DI MIRASA</span><h1>Hangatnya masakan rumah,<br/><em>dekat dalam satu sentuhan.</em></h1><p>Pesan makanan favorit, kelola pesanan, atau antar langsung ke pelanggan dengan lebih mudah.</p><div className="login-food-collage"><img src={initialProducts[0].image} alt="Ayam geprek"/><img src={initialProducts[1].image} alt="Nasi goreng"/><img src={initialProducts[4].image} alt="Minuman"/></div></div></div><div className="login-panel"><div className="login-panel-inner"><div className="mobile-login-brand"><span className="brand-mark">MR</span><b>Mi<span>Rasa</span></b></div><p className="eyebrow">MENIKMATI RASA, SETIAP HARI</p><h2>{mode === 'register' ? 'Buat akun pelanggan' : 'Selamat datang kembali!'}</h2><p className="muted">{mode === 'register' ? 'Daftar dulu untuk mulai memesan menu favorit.' : 'Masuk untuk melanjutkan ke MiRasa.'}</p>
  {mode === 'register' ? <form className="login-form register-form" onSubmit={onRegister}><label>Nama lengkap<div className="input-with-icon"><span className="field-icon"><Icon name="user" size={17}/></span><input value={registerName} onChange={e => setRegisterName(e.target.value)} placeholder="Nama lengkap kamu" required/></div></label><label>Username<div className="input-with-icon"><span className="field-icon"><Icon name="user" size={17}/></span><input value={registerUsername} onChange={e => setRegisterUsername(e.target.value)} placeholder="Buat username" required minLength={3}/></div></label><label>Password<div className="input-with-icon"><button className="password-toggle password-toggle-left" type="button" aria-label={showRegisterPassword ? "Sembunyikan password" : "Lihat password"} onClick={() => setShowRegisterPassword(v => !v)}><Icon name={showRegisterPassword ? "eyeOff" : "eye"} size={18}/></button><input type={showRegisterPassword ? "text" : "password"} value={registerPassword} onChange={e => setRegisterPassword(e.target.value)} placeholder="Minimal 6 karakter" required minLength={6}/></div></label><button className="btn btn-primary full" type="submit">Daftar akun <span>→</span></button><p className="auth-switch">Sudah punya akun? <button type="button" onClick={() => setMode('login')}>Masuk</button></p></form> : <form onSubmit={e => { e.preventDefault(); onLogin(); }} className="login-form"><label>Username<div className="input-with-icon"><span className="field-icon"><Icon name="user" size={17}/></span><input autoComplete="username" value={name} onChange={e => setName(e.target.value)} placeholder="Masukkan username" required/></div></label><label>Password<div className="input-with-icon"><button className="password-toggle password-toggle-left" type="button" aria-label={showPassword ? "Sembunyikan password" : "Lihat password"} onClick={() => setShowPassword(v => !v)}><Icon name={showPassword ? "eyeOff" : "eye"} size={18}/></button><input autoComplete="current-password" type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Masukkan password" required/></div></label><button className="btn btn-primary full" type="submit">Masuk <span>→</span></button><p className="auth-switch">Belum punya akun? <button type="button" onClick={() => setMode('register')}>Daftar sekarang</button></p></form>}
  <div className="login-assurance"><span><Icon name="bell" size={14}/></span> Pembayaran COD <span>·</span> GPS untuk pengantaran</div></div></div></div>;
}

function AdminCouriers({ couriers, onAdd, onEdit, onDelete }) {
  return <section className="page-section"><div className="page-title-row"><div><p className="eyebrow">MANAJEMEN PENGANTAR</p><h1>Kelola kurir</h1><p className="muted">Tambah akun kurir, ubah data login, atau hapus akses kurir yang sudah tidak bertugas.</p></div><button className="btn btn-primary" onClick={onAdd}>＋ Tambah kurir</button></div><div className="stats-grid"><Stat icon={<Icon name="user" size={19}/>} label="Total kurir" value={couriers.length} color="orange"/><Stat icon="✓" label="Akun aktif" value={couriers.filter(c => c.active).length} color="green"/></div><div className="admin-product-list">{couriers.map(c => <article className="admin-product-row courier-admin-row" key={c.id}><div className="profile-avatar courier-avatar">{c.name[0]?.toUpperCase() || 'K'}</div><div className="admin-product-info"><b>{c.name}</b><small>{c.id} · @{c.username}</small><small>{c.phone || 'Nomor telepon belum diisi'}</small></div><span className={`stock-pill ${c.active ? '' : 'low'}`}>{c.active ? 'Aktif' : 'Nonaktif'}</span><button className="edit-icon" onClick={() => onEdit(c)} title="Ubah kurir">✎</button><button className="delete-icon" onClick={() => onDelete(c.id)} title="Hapus kurir">×</button></article>)}{!couriers.length && <div className="empty-state"><span><Icon name="user" size={22}/></span><h3>Belum ada akun kurir</h3><p>Tambahkan kurir agar pesanan siap diantar dapat ditugaskan.</p></div>}</div></section>;
}

function Modal({ title, onClose, children }) { return <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}><section className="modal-card"><header><h3>{title}</h3><button className="close-btn" onClick={onClose}>×</button></header><div className="modal-body">{children}</div></section></div>; }

function ProductCard({ p, onOpen, onAdd }) {
  return <article className="product-card">
    <button type="button" className="product-image" onClick={onOpen} aria-label={`Lihat detail ${p.name}`}>
      <img src={p.image} alt={p.name} loading="lazy" onError={e => { e.currentTarget.style.opacity = '.25'; }} />
      {p.tag && <span className="product-tag">{p.tag}</span>}
      <span className="product-heart" aria-hidden="true">♡</span>
    </button>
    <div className="product-info">
      <span className="product-category">{p.category}</span>
      <button type="button" className="product-name" onClick={onOpen}>{p.name}</button>
      <div className="product-rating"><span>★</span> {p.rating || '4.8'} <small>· Stok {p.stock}</small></div>
      <div className="product-bottom">
        <b>{money(p.price)}</b>
        <button type="button" className="add-btn" onClick={onAdd} disabled={p.stock <= 0} aria-label={`Tambah ${p.name} ke keranjang`} title={p.stock <= 0 ? 'Stok habis' : 'Tambah ke keranjang'}>{p.stock <= 0 ? '−' : '+'}</button>
      </div>
    </div>
  </article>;
}

function ProductModal({ product, onClose, onAdd }) { const [qty, setQty] = useState(1); return <Modal title="Detail menu" onClose={onClose}><div className="product-detail"><img src={product.image} alt={product.name}/><div className="product-category">{product.category}</div><h2>{product.name}</h2><div className="product-rating"><span>★</span> {product.rating} <small>· Stok tersedia {product.stock}</small></div><b className="detail-price">{money(product.price)}</b><p>{product.desc}</p><div className="qty-row"><span>Jumlah pesanan</span><div className="qty-control"><button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button><b>{qty}</b><button onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button></div></div><button className="btn btn-primary full" onClick={() => onAdd(product, qty)}>Tambah · {money(product.price * qty)}</button></div></Modal>; }
function CartContent({ items, changeQty, total, onCheckout, location, onGPS }) { return <div className="cart-content">{!items.length ? <div className="empty-state"><span>🛒</span><h3>Keranjang masih kosong</h3><p>Pilih menu yang kamu suka, lalu tambahkan ke keranjang.</p></div> : <>{items.map(p => <div className="cart-item" key={p.id}><img src={p.image} alt=""/><div className="cart-item-info"><b>{p.name}</b><small>{money(p.price)}</small><div className="qty-control"><button onClick={() => changeQty(p.id, -1)}>−</button><b>{p.qty}</b><button onClick={() => changeQty(p.id, 1)}>+</button></div></div><strong>{money(p.price * p.qty)}</strong></div>)}<div className="cart-summary"><div><span>Subtotal</span><b>{money(total)}</b></div><div><span>Ongkos kirim</span><b>{money(5000)}</b></div><div className="total-line"><span>Total</span><b>{money(total + 5000)}</b></div><div className="cod-note">💵 Pembayaran Cash on Delivery (COD)</div>{!location && <div className="error-text">Aktifkan GPS sebelum checkout.</div>}<button className="btn btn-primary full" onClick={onCheckout}>Pesan sekarang · {money(total + 5000)}</button>{!location && <button className="btn btn-outline full" onClick={onGPS}>Aktifkan GPS</button>}</div></>}</div>; }
function StatusPill({ status }) { const cls = status === 'Selesai' ? 'done' : status === 'Dalam pengantaran' ? 'blue' : status === 'Siap diantar' ? 'green' : status === 'Diproses' ? 'purple' : 'orange'; return <span className={`status-pill ${cls}`}><i/>{status}</span>; }
function CustomerOrders({ orders, onTrack }) { return <section className="page-section"><div className="page-title-row"><div><p className="eyebrow">RIWAYAT & STATUS</p><h1>Pesanan saya</h1><p className="muted">Pantau perjalanan makananmu sampai tiba.</p></div><span className="count-bubble">{orders.length} pesanan</span></div>{!orders.length ? <div className="empty-state large"><span>▤</span><h3>Belum ada pesanan</h3><p>Pesanan yang kamu buat akan tampil di sini.</p></div> : <div className="order-list">{orders.map(o => <article className="order-card" key={o.id}><div className="order-card-head"><div><small>Nomor pesanan</small><b>{o.id}</b></div><StatusPill status={o.status}/></div><div className="order-items-preview">{o.items.slice(0, 3).map(i => <div key={i.id}><img src={i.image} alt=""/><span>{i.name} <small>× {i.qty}</small></span><b>{money(i.price * i.qty)}</b></div>)}</div><div className="order-card-foot"><div><small>Total · {o.payment}</small><b>{money(o.total)}</b></div><button className="btn btn-outline" onClick={() => onTrack(o)}>Lacak pesanan →</button></div></article>)}</div>}</section>; }
function AdminHome({ orders, products, onPage, onOrder }) { const today = orders.filter(o => new Date(o.createdAt).toDateString() === new Date().toDateString()); const sales = orders.filter(o => o.status === 'Selesai').reduce((n, o) => n + o.total, 0); return <section className="page-section"><div className="page-title-row"><div><p className="eyebrow">RINGKASAN RUMAH MAKAN</p><h1>Dashboard admin</h1><p className="muted">Pantau operasional MiRasa hari ini.</p></div><span className="admin-badge">● Admin aktif</span></div><div className="stats-grid"><Stat icon="▤" label="Pesanan hari ini" value={today.length} color="orange"/><Stat icon="▦" label="Total produk" value={products.length} color="purple"/><Stat icon="✓" label="Penjualan selesai" value={money(sales)} color="green"/><Stat icon="◷" label="Perlu diproses" value={orders.filter(o => ['Menunggu konfirmasi','Diproses'].includes(o.status)).length} color="blue"/></div><div className="section-head compact"><div><p className="eyebrow">BUTUH TINDAKAN</p><h2>Pesanan terbaru</h2></div><button className="text-btn" onClick={() => onPage('Pesanan')}>Lihat semua →</button></div><div className="admin-order-list">{orders.slice(0, 4).map(o => <div className="admin-order-row" key={o.id}><div className="mini-food">{o.items[0]?.image && <img src={o.items[0].image} alt=""/>}</div><div className="admin-order-main"><b>{o.id} <span>· {o.customer}</span></b><small>{o.items.reduce((n, i) => n + i.qty, 0)} item · {o.payment}</small></div><StatusPill status={o.status}/><strong>{money(o.total)}</strong><button className="small-action" onClick={() => onOrder(o)}>Detail</button></div>)}{!orders.length && <div className="empty-inline">Belum ada pesanan masuk.</div>}</div><div className="quick-actions"><button onClick={() => onPage('Produk')}><span>＋</span><b>Tambah produk</b><small>Atur menu dan harga</small></button><button onClick={() => onPage('Pesanan')}><span>▤</span><b>Kelola pesanan</b><small>Konfirmasi pesanan masuk</small></button></div></section>; }
function Stat({ icon, label, value, color }) { return <div className="stat-card"><span className={`stat-icon ${color}`}>{icon}</span><div><small>{label}</small><b>{value}</b></div></div>; }
function AdminProducts({ products, onEdit, onDelete }) { const [search, setSearch] = useState(''); const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase())); return <section className="page-section"><div className="page-title-row"><div><p className="eyebrow">KATALOG MENU</p><h1>Kelola produk</h1><p className="muted">Ubah nama, harga, stok, dan ketersediaan menu.</p></div><button className="btn btn-primary" onClick={() => onEdit(null)}>＋ Tambah produk</button></div><label className="search-box admin-search"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari produk..."/></label><div className="admin-product-list">{filtered.map(p => <article className="admin-product-row" key={p.id}><img src={p.image} alt=""/><div className="admin-product-info"><b>{p.name}</b><small>{p.category} · Stok {p.stock}</small><strong>{money(p.price)}</strong></div><span className={`stock-pill ${p.stock < 5 ? 'low' : ''}`}>{p.stock > 0 ? 'Tersedia' : 'Habis'}</span><button className="edit-icon" onClick={() => onEdit(p)} title="Edit">✎</button><button className="delete-icon" onClick={() => onDelete(p.id)} title="Hapus">×</button></article>)}</div></section>; }
function AdminOrders({ orders, onAccept, onReady, onDetail }) { const [filter, setFilter] = useState('Semua'); const statuses = ['Semua', 'Menunggu konfirmasi', 'Diproses', 'Siap diantar', 'Selesai']; const list = orders.filter(o => filter === 'Semua' || o.status === filter); return <section className="page-section"><div className="page-title-row"><div><p className="eyebrow">PUSAT PESANAN</p><h1>Pesanan masuk</h1><p className="muted">Konfirmasi dan siapkan pesanan untuk kurir.</p></div><span className="count-bubble">{orders.length} total</span></div><div className="filter-row">{statuses.map(s => <button key={s} className={filter === s ? 'active' : ''} onClick={() => setFilter(s)}>{s === 'Menunggu konfirmasi' ? 'Menunggu' : s === 'Siap diantar' ? 'Siap diantar' : s}</button>)}</div><div className="admin-order-list">{list.map(o => <div className="admin-order-card" key={o.id}><div className="admin-order-row"><div className="mini-food">{o.items[0]?.image && <img src={o.items[0].image} alt=""/>}</div><div className="admin-order-main"><b>{o.id}</b><small>{o.customer} · {o.items.reduce((n, i) => n + i.qty, 0)} item</small><small>Bayar di tempat (COD)</small></div><StatusPill status={o.status}/><strong>{money(o.total)}</strong></div><div className="admin-card-actions"><button className="text-btn" onClick={() => onDetail(o)}>Detail pesanan</button>{o.status === 'Menunggu konfirmasi' && <button className="btn btn-primary" onClick={() => onAccept(o)}>Terima pesanan</button>}{o.status === 'Diproses' && <button className="btn btn-primary" onClick={() => onReady(o)}>Siap diantar</button>}</div></div>)}{!list.length && <div className="empty-state"><span>▤</span><h3>Tidak ada pesanan di kategori ini</h3></div>}</div></section>; }
function OrderDetail({ order, admin, courier, onAccept, onReady, onTake, onFinish }) { if (!order) return <p>Pesanan tidak ditemukan.</p>; return <div className="order-detail"><div className="detail-order-top"><div><small>Nomor pesanan</small><h2>{order.id}</h2></div><StatusPill status={order.status}/></div><div className="detail-info-grid"><div><small>Pelanggan</small><b>{order.customer}</b></div><div><small>Pembayaran</small><b>💵 COD</b></div><div><small>Lokasi GPS</small><b>{order.location ? `${order.location.lat.toFixed(5)}, ${order.location.lng.toFixed(5)}` : 'Belum tersedia'}</b></div><div><small>Kontak</small><b>{order.phone || '—'}</b></div></div><div className="detail-items">{order.items.map(i => <div key={i.id}><img src={i.image} alt=""/><span>{i.name}<small>× {i.qty}</small></span><b>{money(i.price * i.qty)}</b></div>)}</div><div className="cart-summary"><div><span>Ongkos kirim</span><b>{money(order.deliveryFee)}</b></div><div className="total-line"><span>Total COD</span><b>{money(order.total)}</b></div></div>{order.location && <a className="btn btn-outline full map-link" href={`https://www.google.com/maps?q=${order.location.lat},${order.location.lng}`} target="_blank" rel="noreferrer"><Icon name="mapPin" size={17}/> Buka lokasi di Google Maps</a>}{admin && <div className="detail-actions">{order.status === 'Menunggu konfirmasi' && <button className="btn btn-primary full" onClick={() => onAccept(order)}>Terima pesanan</button>}{order.status === 'Diproses' && <button className="btn btn-primary full" onClick={() => onReady(order)}>Tandai siap diantar</button>}</div>}{courier && <div className="detail-actions">{order.status === 'Siap diantar' && <button className="btn btn-primary full" onClick={() => onTake(order)}>Ambil pesanan</button>}{order.status === 'Dalam pengantaran' && <button className="btn btn-primary full" onClick={() => onFinish(order)}>✓ Tandai sampai & selesai</button>}</div>}</div>; }
function CourierHome({ courierName = 'Budi Santoso', ready, delivering, delivered, onTake, onFinish, onOrders, onDetail }) { return <section className="page-section courier-page"><div className="courier-welcome"><div><p className="eyebrow light">PUSAT PENGANTARAN</p><h1>Halo, {courierName.split(' ')[0]}!<br/><span>Pesanan siap menuju tujuan.</span></h1><p>Periksa detail pesanan dan titik peta sebelum memulai pengantaran.</p></div></div><div className="courier-stats"><div><span className="courier-stat-icon orange"><Icon name="package" size={17}/></span><b>{ready.length}</b><small>Siap diantar</small></div><div><span className="courier-stat-icon blue"><Icon name="mapPin" size={17}/></span><b>{delivering.length}</b><small>Dalam pengantaran</small></div><div><span className="courier-stat-icon green"><Icon name="receipt" size={17}/></span><b>{delivered.length}</b><small>Selesai hari ini</small></div></div><div className="section-head compact"><div><p className="eyebrow">BUTUH DIANTAR</p><h2>Pesanan siap diantar</h2></div><button className="text-btn" onClick={onOrders}>Lihat semua →</button></div>{ready.length ? <div className="courier-order-list">{ready.slice(0, 3).map(o => <CourierOrderCard key={o.id} order={o} onTake={onTake} onDetail={onDetail}/>)}</div> : <div className="empty-inline">Belum ada pesanan siap diantar. Pesanan dari admin akan muncul di sini.</div>}<div className="section-head compact"><div><p className="eyebrow">SEDANG BERJALAN</p><h2>Dalam pengantaran</h2></div></div>{delivering.length ? <div className="courier-order-list">{delivering.map(o => <CourierOrderCard key={o.id} order={o} onFinish={onFinish} onDetail={onDetail}/>)}</div> : <div className="empty-inline">Tidak ada pengantaran aktif saat ini.</div>}</section>; }
function CourierOrderCard({ order, onTake, onFinish, onDetail }) { return <article className="courier-order-card"><div className="courier-order-head"><div><small>{order.id}</small><StatusPill status={order.status}/></div><b>{money(order.total)}</b></div><div className="courier-customer"><span className="customer-avatar">{order.customer[0]}</span><div><b>{order.customer}</b><small>{order.items.length} jenis menu · COD</small></div></div><div className="courier-location"><span><Icon name="mapPin" size={18}/></span><div><b>Lokasi pelanggan</b><small>{order.location ? `${order.location.lat.toFixed(5)}, ${order.location.lng.toFixed(5)}` : 'Lokasi GPS tidak tersedia'}</small></div><a href={order.location ? `https://www.google.com/maps?q=${order.location.lat},${order.location.lng}` : '#'} target="_blank" rel="noreferrer">Peta ↗</a></div><div className="courier-items-line">{order.items.map(i => `${i.name} ×${i.qty}`).join(' · ')}</div><div className="courier-card-actions"><button className="btn btn-outline" onClick={() => onDetail(order)}>Detail</button>{order.status === 'Siap diantar' && <button className="btn btn-primary" onClick={() => onTake(order)}>Ambil pesanan →</button>}{order.status === 'Dalam pengantaran' && <button className="btn btn-primary" onClick={() => onFinish(order)}>Selesaikan</button>}</div></article>; }
function CourierOrders({ ready, delivering, onTake, onFinish, onDetail }) { const [filter, setFilter] = useState('Siap diantar'); const list = filter === 'Siap diantar' ? ready : delivering; return <section className="page-section"><div className="page-title-row"><div><p className="eyebrow">DAFTAR TUGAS</p><h1>Pesanan kurir</h1><p className="muted">Pilih pesanan untuk mulai mengantar.</p></div></div><div className="filter-row"><button className={filter === 'Siap diantar' ? 'active' : ''} onClick={() => setFilter('Siap diantar')}>Siap diantar ({ready.length})</button><button className={filter === 'Dalam pengantaran' ? 'active' : ''} onClick={() => setFilter('Dalam pengantaran')}>Dalam pengantaran ({delivering.length})</button></div><div className="courier-order-list">{list.map(o => <CourierOrderCard key={o.id} order={o} onTake={onTake} onFinish={onFinish} onDetail={onDetail}/>)}{!list.length && <div className="empty-state"><span><Icon name="bike" size={22}/></span><h3>Belum ada pesanan</h3><p>Pesanan yang sesuai status akan tampil di sini.</p></div>}</div></section>; }
function ProfilePage({ profile, setProfile, location, requestGPS, notificationPermission, requestNotifications, onLogout, orders }) { const [name, setName] = useState(profile.name); const [phone, setPhone] = useState(profile.phone); return <section className="page-section profile-page"><div className="page-title-row"><div><p className="eyebrow">AKUN KAMU</p><h1>Profil pelanggan</h1><p className="muted">Atur informasi akun dan preferensi pengantaran.</p></div></div><div className="profile-hero"><div className="profile-avatar">{profile.name[0]?.toUpperCase() || 'R'}</div><div><h2>{profile.name}</h2><p>{profile.phone}</p><span className="member-pill">✦ Member MiRasa</span></div></div><div className="profile-content-grid"><form className="profile-card" onSubmit={e => { e.preventDefault(); setProfile({ ...profile, name, phone }); }}><h3>Informasi pribadi</h3><label>Nama lengkap<input value={name} onChange={e => setName(e.target.value)} required/></label><label>Nomor telepon<input value={phone} onChange={e => setPhone(e.target.value)}/></label><button className="btn btn-primary">Simpan perubahan</button></form><div className="profile-card"><h3>Pengaturan aplikasi</h3><div className="setting-row"><span className="setting-icon green"><Icon name="mapPin" size={19}/></span><div><b>Lokasi GPS</b><small>{location ? 'Lokasi perangkat aktif' : 'Belum diaktifkan'}</small></div><button className="text-btn" onClick={requestGPS}>{location ? 'Perbarui' : 'Aktifkan'}</button></div><div className="setting-row"><span className="setting-icon orange"><Icon name="bell" size={19}/></span><div><b>Notifikasi pesanan</b><small>{notificationPermission === 'granted' ? 'Sudah aktif' : 'Belum aktif'}</small></div><button className="text-btn" onClick={requestNotifications}>{notificationPermission === 'granted' ? 'Aktif ✓' : 'Aktifkan'}</button></div><div className="setting-row"><span className="setting-icon purple">▤</span><div><b>Riwayat pesanan</b><small>{orders.length} pesanan tercatat</small></div></div><button className="btn btn-outline full" onClick={onLogout}>Keluar dari akun</button></div></div></section>; }
function AdminProfile({ onLogout, orders, products }) { return <section className="page-section"><div className="page-title-row"><div><p className="eyebrow">PENGATURAN</p><h1>Profil admin</h1><p className="muted">Informasi akun dan ringkasan operasional.</p></div></div><div className="profile-hero"><div className="profile-avatar admin-avatar">A</div><div><h2>Admin MiRasa</h2><p>admin@mirasa.local</p><span className="member-pill">Administrator</span></div></div><div className="stats-grid"><Stat icon="▤" label="Total pesanan" value={orders.length} color="orange"/><Stat icon="▦" label="Produk aktif" value={products.length} color="purple"/></div><div className="profile-card logout-card"><h3>Pengaturan akun</h3><div className="setting-row"><span className="setting-icon orange"><Icon name="user" size={19}/></span><div><b>Pengaturan toko</b><small>MiRasa · COD aktif</small></div></div><button className="btn btn-outline full" onClick={onLogout}>Keluar dari akun</button></div></section>; }
function CourierProfile({ courierName = 'Budi Santoso', onLogout, delivered, delivering, ready }) { return <section className="page-section"><div className="page-title-row"><div><p className="eyebrow">AKUN PENGANTAR</p><h1>Profil kurir</h1><p className="muted">Ringkasan aktivitas dan riwayat pengiriman.</p></div></div><div className="profile-hero"><div className="profile-avatar courier-avatar">B</div><div><h2>{courierName}</h2><p>Kurir MiRasa</p><span className="member-pill">● Akun aktif</span></div></div><div className="courier-stats profile-courier-stats"><div><span className="courier-stat-icon orange"><Icon name="package" size={17}/></span><b>{delivered.length + delivering.length + ready.length}</b><small>Total tugas</small></div><div><span className="courier-stat-icon blue"><Icon name="mapPin" size={17}/></span><b>{delivering.length}</b><small>Dalam pengantaran</small></div><div><span className="courier-stat-icon green"><Icon name="receipt" size={17}/></span><b>{delivered.length}</b><small>Selesai</small></div></div><div className="profile-card"><h3>Pengaturan akun</h3><div className="setting-row"><span className="setting-icon green">▤</span><div><b>Riwayat pengiriman</b><small>{delivered.length} pengiriman selesai</small></div></div><div className="setting-row"><span className="setting-icon orange"><Icon name="bell" size={19}/></span><div><b>Status kurir</b><small>Siap menerima tugas pengantaran</small></div></div><button className="btn btn-outline full" onClick={onLogout}>Keluar dari akun</button></div></section>; }

function Tracking({ order }) { if (!order) return <p>Pesanan tidak ditemukan.</p>; const steps = ['Menunggu konfirmasi', 'Diproses', 'Siap diantar', 'Dalam pengantaran', 'Selesai']; const idx = steps.indexOf(order.status); return <div className="tracking-view"><div className="tracking-summary"><span className="tracking-icon"><Icon name="bike" size={28}/></span><div><small>Nomor pesanan</small><h2>{order.id}</h2><StatusPill status={order.status}/></div></div><div className="tracking-steps">{steps.map((s, i) => <div className={`tracking-step ${i <= idx ? 'complete' : ''}`} key={s}><span>{i <= idx ? '✓' : i + 1}</span><div><b>{s}</b><small>{i === 0 ? 'Pesanan diterima sistem' : i === 1 ? 'Rumah makan menyiapkan makanan' : i === 2 ? 'Kurir dapat mengambil pesanan' : i === 3 ? 'Kurir menuju lokasi GPS kamu' : 'Pesanan sudah selesai'}</small></div></div>)}</div><div className="cod-note">💵 Siapkan pembayaran COD sebesar <b>{money(order.total)}</b></div>{order.location && <a className="btn btn-outline full map-link" href={`https://www.google.com/maps?q=${order.location.lat},${order.location.lng}`} target="_blank" rel="noreferrer"><Icon name="mapPin" size={17}/> Lihat lokasi pengantaran</a>}</div>; }

export default App;
