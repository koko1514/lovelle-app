import React, { createContext, useContext, useState, ReactNode } from "react";

type Language = "English" | "Bahasa Indonesia" | string;

interface Translations {
  [key: string]: {
    [key in Language]: string;
  };
}

const translations: Translations = {
  // Common
  welcome_to: {
    English: "Welcome to",
    "Bahasa Indonesia": "Selamat Datang di",
  },
  welcome_subtitle: {
    English: "You Deserve To Be Elegant and Princessy Whenever You Want",
    "Bahasa Indonesia":
      "Anda Berhak Tampil Elegan dan Menawan Kapanpun Anda Inginkan",
  },
  next: { English: "Next", "Bahasa Indonesia": "Lanjut" },
  total: { English: "Total", "Bahasa Indonesia": "Total" },
  back: { English: "Back", "Bahasa Indonesia": "Kembali" },
  and: { English: "and", "Bahasa Indonesia": "dan" },
  apply: { English: "Apply", "Bahasa Indonesia": "Terapkan" },
  apply_filters: {
    English: "Apply Filters",
    "Bahasa Indonesia": "Terapkan Filter",
  },
  clear_all: { English: "Clear All", "Bahasa Indonesia": "Hapus Semua" },
  edit: { English: "Edit", "Bahasa Indonesia": "Edit" },
  continue: { English: "Continue", "Bahasa Indonesia": "Lanjutkan" },
  submit: { English: "Submit", "Bahasa Indonesia": "Kirim" },
  save: { English: "Save", "Bahasa Indonesia": "Simpan" },
  shop_now: { English: "Shop Now", "Bahasa Indonesia": "Beli Sekarang" },
  see_more: { English: "See More", "Bahasa Indonesia": "Lihat Semua" },
  sign_in: { English: "Sign In", "Bahasa Indonesia": "Masuk" },
  sign_up: { English: "Sign Up", "Bahasa Indonesia": "Daftar" },
  email_placeholder: {
    English: "Email Address",
    "Bahasa Indonesia": "Alamat Email",
  },
  password_placeholder: {
    English: "Password",
    "Bahasa Indonesia": "Kata Sandi",
  },
  remember_me: { English: "Remember Me", "Bahasa Indonesia": "Ingat Saya" },
  forgot_password_q: {
    English: "Forgot Password?",
    "Bahasa Indonesia": "Lupa Kata Sandi?",
  },
  dont_have_account: {
    English: "Don't have an account?",
    "Bahasa Indonesia": "Belum punya akun?",
  },
  already_have_account: {
    English: "Already have an account?",
    "Bahasa Indonesia": "Sudah punya akun?",
  },
  or_continue_with: {
    English: "Or continue with",
    "Bahasa Indonesia": "Atau lanjut dengan",
  },
  confirm_password: {
    English: "Confirm Password",
    "Bahasa Indonesia": "Konfirmasi Kata Sandi",
  },
  agree_to_terms: {
    English: "I agree to the",
    "Bahasa Indonesia": "Saya setuju dengan",
  },
  terms: { English: "Terms", "Bahasa Indonesia": "Syarat & Ketentuan" },
  privacy_policy: {
    English: "Privacy Policy",
    "Bahasa Indonesia": "Kebijakan Privasi",
  },
  weak: { English: "Weak", "Bahasa Indonesia": "Lemah" },
  fair: { English: "Fair", "Bahasa Indonesia": "Lumayan" },
  strong: { English: "Strong", "Bahasa Indonesia": "Kuat" },
  passwords_not_match: {
    English: "Passwords do not match",
    "Bahasa Indonesia": "Kata sandi tidak cocok",
  },
  invalid_email: {
    English: "Please enter a valid email address",
    "Bahasa Indonesia": "Masukkan alamat email yang valid",
  },

  // Forgot Password & Reset
  forgot_password: {
    English: "Forgot Password",
    "Bahasa Indonesia": "Lupa Kata Sandi",
  },
  forgot_password_subtitle: {
    English: "Enter your email address and we'll send you a reset link",
    "Bahasa Indonesia":
      "Masukkan alamat email Anda dan kami akan mengirimkan tautan reset",
  },
  verify_otp: {
    English: "Verify Your OTP",
    "Bahasa Indonesia": "Verifikasi OTP Anda",
  },
  verify_otp_subtitle: {
    English: "Enter the verification code sent to your email",
    "Bahasa Indonesia": "Masukkan kode verifikasi yang dikirim ke email Anda",
  },
  send_again: { English: "Send Again", "Bahasa Indonesia": "Kirim Ulang" },
  account_verified: {
    English: "Your account has been\nverified",
    "Bahasa Indonesia": "Akun Anda telah\ndiverifikasi",
  },
  password_updated: {
    English: "Your password has been\nsuccessfully updated",
    "Bahasa Indonesia": "Kata sandi Anda telah\nberhasil diperbarui",
  },
  new_password: {
    English: "New Password",
    "Bahasa Indonesia": "Kata Sandi Baru",
  },
  new_password_subtitle: {
    English: "Create a new password to secure your Lovelle account",
    "Bahasa Indonesia":
      "Buat kata sandi baru untuk mengamankan akun Lovelle Anda",
  },

  // Onboarding
  onboarding_1_title: {
    English: "Brand Values",
    "Bahasa Indonesia": "Nilai Merek",
  },
  onboarding_1_desc: {
    English:
      "Lovelle creates elegant and timeless fashion to empower women to feel confident and beautiful every day.",
    "Bahasa Indonesia":
      "Lovelle menciptakan fesyen elegan dan abadi untuk memberdayakan wanita agar merasa percaya diri dan cantik setiap hari.",
  },
  onboarding_2_title: {
    English: "Premium Sustainable",
    "Bahasa Indonesia": "Premium & Berkelanjutan",
  },
  onboarding_2_desc: {
    English:
      "We use premium materials, focus on comfort, and apply made-to-order production to reduce textile waste.",
    "Bahasa Indonesia":
      "Kami menggunakan bahan premium, fokus pada kenyamanan, dan menerapkan produksi sesuai pesanan untuk mengurangi limbah tekstil.",
  },
  onboarding_3_title: {
    English: "Personal Global",
    "Bahasa Indonesia": "Personal & Global",
  },
  onboarding_3_desc: {
    English:
      "Lovelle offers custom sizing, builds an inspiring fashion community, and delivers products worldwide.",
    "Bahasa Indonesia":
      "Lovelle menawarkan ukuran khusus, membangun komunitas fesyen yang menginspirasi, dan mengirimkan produk ke seluruh dunia.",
  },

  // Profile
  my_profile: { English: "My Profile", "Bahasa Indonesia": "Profil Saya" },
  edit_profile: { English: "Edit Profile", "Bahasa Indonesia": "Edit Profil" },
  my_orders: { English: "My Orders", "Bahasa Indonesia": "Pesanan Saya" },
  my_addresses: { English: "My Addresses", "Bahasa Indonesia": "Alamat Saya" },
  settings: { English: "Settings", "Bahasa Indonesia": "Pengaturan" },
  notifications: { English: "Notifications", "Bahasa Indonesia": "Notifikasi" },
  support: { English: "Support", "Bahasa Indonesia": "Bantuan" },
  logout: { English: "Logout", "Bahasa Indonesia": "Keluar" },
  logout_confirmation: {
    English: "Are you sure want to logout your account?",
    "Bahasa Indonesia": "Apakah Anda yakin ingin keluar dari akun Anda?",
  },
  cancel: { English: "Cancel", "Bahasa Indonesia": "Batal" },

  // Cart
  your_cart: { English: "Your Cart", "Bahasa Indonesia": "Keranjang Anda" },
  cart_empty: {
    English: "Your cart is currently empty",
    "Bahasa Indonesia": "Keranjang Anda masih kosong",
  },
  remove: { English: "Remove", "Bahasa Indonesia": "Hapus" },

  // Checkout
  checkout: { English: "Checkout", "Bahasa Indonesia": "Pembayaran" },
  details: { English: "Details", "Bahasa Indonesia": "Detail" },
  payment: { English: "Payment", "Bahasa Indonesia": "Pembayaran" },
  complete: { English: "Complete", "Bahasa Indonesia": "Selesai" },
  address: { English: "Address", "Bahasa Indonesia": "Alamat" },
  addresses: { English: "Addresses", "Bahasa Indonesia": "Daftar Alamat" },
  add_address: { English: "Add Address", "Bahasa Indonesia": "Tambah Alamat" },
  edit_address: { English: "Edit Address", "Bahasa Indonesia": "Ubah Alamat" },
  no_saved_addresses: {
    English: "No saved addresses",
    "Bahasa Indonesia": "Belum ada alamat tersimpan",
  },
  payment_method: {
    English: "Payment Method",
    "Bahasa Indonesia": "Metode Pembayaran",
  },
  shopping_bill: {
    English: "Shopping Bill",
    "Bahasa Indonesia": "Tagihan Belanja",
  },
  shipping_fee: { English: "Shipping Fee", "Bahasa Indonesia": "Ongkos Kirim" },
  price_total: { English: "Price Total", "Bahasa Indonesia": "Total Harga" },
  place_order: { English: "Place Order", "Bahasa Indonesia": "Buat Pesanan" },
  discount_placeholder: {
    English: "Discount code or gift card",
    "Bahasa Indonesia": "Kode diskon atau kartu hadiah",
  },
  estimated_arrival: {
    English: "Estimated Arrival",
    "Bahasa Indonesia": "Estimasi Tiba",
  },
  processing_order: {
    English: "Processing Order...",
    "Bahasa Indonesia": "Memproses Pesanan...",
  },
  order_confirmed: {
    English: "Your order has been confirmed",
    "Bahasa Indonesia": "Pesanan Anda telah dikonfirmasi",
  },
  home_label: { English: "Home", "Bahasa Indonesia": "Rumah" },
  work_label: { English: "Work", "Bahasa Indonesia": "Kantor" },
  hello_lovely: {
    English: "Hello Lovely,",
    "Bahasa Indonesia": "Halo Cantik,",
  },
  search_placeholder: {
    English: "Search products here..",
    "Bahasa Indonesia": "Cari produk di sini..",
  },
  discover_dresses: {
    English: "Discover Dresses",
    "Bahasa Indonesia": "Temukan Gaun",
  },
  all_dresses: { English: "All Dresses", "Bahasa Indonesia": "Semua Gaun" },
  filtered_results: {
    English: "Filtered Results",
    "Bahasa Indonesia": "Hasil Filter",
  },
  popular_searches: {
    English: "Popular Searches",
    "Bahasa Indonesia": "Pencarian Populer",
  },
  search_results: {
    English: "Search Results",
    "Bahasa Indonesia": "Hasil Pencarian",
  },
  no_search_results: {
    English: "No dresses found. Try another word.",
    "Bahasa Indonesia": "Gaun tidak ditemukan. Coba kata lain.",
  },
  search_suggestions: {
    English: "Search Suggestions",
    "Bahasa Indonesia": "Saran Pencarian",
  },
  filters_label: { English: "FILTERS", "Bahasa Indonesia": "FILTER" },
  sort_by: { English: "SORT BY", "Bahasa Indonesia": "URUTKAN" },
  default_sort: { English: "Default", "Bahasa Indonesia": "Default" },
  model_view: { English: "MODEL", "Bahasa Indonesia": "MODEL" },
  product_view: { English: "PRODUCT", "Bahasa Indonesia": "PRODUK" },
  price_label: { English: "Price", "Bahasa Indonesia": "Harga" },
  color_label: { English: "Color", "Bahasa Indonesia": "Warna" },
  length_label: { English: "Length", "Bahasa Indonesia": "Panjang" },
  product_type: { English: "Product Type", "Bahasa Indonesia": "Tipe Produk" },
  material: { English: "Material", "Bahasa Indonesia": "Bahan" },
  best_selling: { English: "Best Selling", "Bahasa Indonesia": "Terlaris" },
  sort_date_old_new: {
    English: "Sort by Date : Old to New",
    "Bahasa Indonesia": "Tanggal: Lama ke Baru",
  },
  sort_date_new_old: {
    English: "Sort by Date : New to Old",
    "Bahasa Indonesia": "Tanggal: Baru ke Lama",
  },
  sort_price_high_low: {
    English: "Sort by Price : High to Low",
    "Bahasa Indonesia": "Harga: Tinggi ke Rendah",
  },
  sort_price_low_high: {
    English: "Sort by Price : Low to High",
    "Bahasa Indonesia": "Harga: Rendah ke Tinggi",
  },
  filter_all: { English: "All", "Bahasa Indonesia": "Semua" },
  filter_new: { English: "New", "Bahasa Indonesia": "Terbaru" },
  filter_popular: { English: "Popular", "Bahasa Indonesia": "Populer" },
  filter_sale: { English: "Sale", "Bahasa Indonesia": "Promo" },
  set_as_default: {
    English: "Set as Default Address",
    "Bahasa Indonesia": "Atur sebagai Alamat Utama",
  },
  label_as: { English: "Label As:", "Bahasa Indonesia": "Label Sebagai:" },
  full_name: { English: "Full Name", "Bahasa Indonesia": "Nama Lengkap" },
  phone_number: {
    English: "Phone Number",
    "Bahasa Indonesia": "Nomor Telepon",
  },
  street_building: {
    English: "Street Name, Building, House No",
    "Bahasa Indonesia": "Nama Jalan, Gedung, No. Rumah",
  },
  district_label: { English: "District", "Bahasa Indonesia": "Kecamatan" },
  city_label: { English: "City", "Bahasa Indonesia": "Kota" },
  province_label: { English: "Province", "Bahasa Indonesia": "Provinsi" },
  postal_code_label: { English: "Postal Code", "Bahasa Indonesia": "Kode Pos" },
  state_label: { English: "State", "Bahasa Indonesia": "Negara Bagian" },
  days: { English: "Days", "Bahasa Indonesia": "Hari" },

  // Orders
  ongoing: { English: "Ongoing", "Bahasa Indonesia": "Sedang Berjalan" },
  history: { English: "History", "Bahasa Indonesia": "Riwayat" },
  tracking: { English: "Tracking", "Bahasa Indonesia": "Lacak" },
  buy_again: { English: "Buy Again", "Bahasa Indonesia": "Beli Lagi" },
  total_amount: {
    English: "Total Amount",
    "Bahasa Indonesia": "Total Pembayaran",
  },

  // Settings
  notification_settings: {
    English: "Notification Settings",
    "Bahasa Indonesia": "Pengaturan Notifikasi",
  },
  push_notifications: {
    English: "Push Notifications",
    "Bahasa Indonesia": "Notifikasi di Aplikasi",
  },
  email_notifications: {
    English: "Email Notifications",
    "Bahasa Indonesia": "Notifikasi Email",
  },
  sms_notifications: {
    English: "SMS Notifications",
    "Bahasa Indonesia": "Notifikasi SMS",
  },
  whatsapp_notifications: {
    English: "WhatsApp Notifications",
    "Bahasa Indonesia": "Notifikasi WhatsApp",
  },
  language: { English: "Language", "Bahasa Indonesia": "Bahasa" },
  other_languages: {
    English: "Other Languages",
    "Bahasa Indonesia": "Bahasa Lainnya",
  },
  security: { English: "Security", "Bahasa Indonesia": "Keamanan" },
  change_password: {
    English: "Change Password",
    "Bahasa Indonesia": "Ubah Password",
  },
  favorites: { English: "My Wishlist", "Bahasa Indonesia": "Wishlist Saya" },
  messages: { English: "Messages", "Bahasa Indonesia": "Pesan" },
  notification_1_title: {
    English: "Picked just for you 🖤",
    "Bahasa Indonesia": "Dipilih khusus untukmu 🖤",
  },
  notification_1_desc: {
    English:
      "A look that matches your style — the Parisienne Set, featuring a structured corset and elegant skirt made to stand out ✨",
    "Bahasa Indonesia":
      "Tampilan yang sesuai dengan gayamu — Parisienne Set, menampilkan korset terstruktur dan rok elegan yang dirancang untuk tampil menonjol ✨",
  },
  notification_2_title: {
    English: "Lovelle Member 🎉",
    "Bahasa Indonesia": "Anggota Lovelle 🎉",
  },
  notification_2_desc: {
    English:
      "You’re now part of something truly special. Enjoy your welcome reward and find your new favorites 💖",
    "Bahasa Indonesia":
      "Anda sekarang bagian dari sesuatu yang benar-benar istimewa. Nikmati hadiah sambutan Anda dan temukan favorit baru Anda 💖",
  },
  one_day_ago: { English: "1 day ago", "Bahasa Indonesia": "1 hari yang lalu" },
  one_week_ago: {
    English: "1 week ago",
    "Bahasa Indonesia": "1 minggu yang lalu",
  },
  customer_support: {
    English: "Customer Support",
    "Bahasa Indonesia": "Layanan Pelanggan",
  },
  customer_support_subtitle: {
    English: "Styling, orders, or inquiries",
    "Bahasa Indonesia": "Gaya, pesanan, atau pertanyaan",
  },
  return_exchanges: {
    English: "Return & Exchanges",
    "Bahasa Indonesia": "Pengembalian & Penukaran",
  },
  return_exchanges_subtitle: {
    English: "Return or exchange an item",
    "Bahasa Indonesia": "Kembalikan atau tukar barang",
  },
  done: { English: "DONE", "Bahasa Indonesia": "SELESAI" },
  unlike: { English: "Unlike", "Bahasa Indonesia": "Hapus" },
  selected: { English: "Selected", "Bahasa Indonesia": "Terpilih" },
  unlike_confirm: {
    English: "Do you want to unlike the selected items?",
    "Bahasa Indonesia": "Apakah Anda ingin menghapus item yang dipilih?",
  },
  no: { English: "No", "Bahasa Indonesia": "Tidak" },
  yes: { English: "Yes", "Bahasa Indonesia": "Ya" },
  wishlist_empty: {
    English: "Your wish list will live here",
    "Bahasa Indonesia": "Daftar keinginan Anda akan muncul di sini",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  hideBottomNav: boolean;
  setHideBottomNav: (hide: boolean) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("English");
  const [hideBottomNav, setHideBottomNav] = useState(false);

  const t = (key: string) => {
    if (!translations[key]) return key;
    return translations[key][language as Language] || translations[key]["English"] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, hideBottomNav, setHideBottomNav }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
