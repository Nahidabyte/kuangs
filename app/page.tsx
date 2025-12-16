'use client'

import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Check, Award, Heart, Leaf, Star, Facebook, Instagram, Phone } from 'lucide-react';
import Image from 'next/image';
import VerifikasiPembayaran from '../components/verivikasipembayaran';
import { products } from '../components/product';

interface ProductType {
  id: number | string;
  name: string;
  price: string;
  img: string;
  desc: string;
  weight?: string;
  badge?: string | null;
  color?: string;
  imgAlt?: string;
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);

  return (
    <div className="font-sans text-gray-800 bg-white">
      <nav className="fixed w-full z-40 bg-white/95 backdrop-blur-sm border-b border-orange-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                K
              </div>
              <span className="font-bold text-2xl text-red-600 tracking-tight">Kuangs</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-600 hover:text-red-600 font-medium transition">Beranda</a>
              <a href="#about" className="text-gray-600 hover:text-red-600 font-medium transition">Tentang Kami</a>
              <a href="#products" className="text-gray-600 hover:text-red-600 font-medium transition">Produk</a>
              <a href="#contact" className="text-gray-600 hover:text-red-600 font-medium transition">Kontak</a>
              <button 
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-red-600 text-white px-5 py-2 rounded-full hover:bg-red-700 transition flex items-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                <ShoppingCart size={18} />
                Belanja
              </button>
            </div>

            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 p-2">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#home" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-orange-50 hover:text-red-600 rounded-md">Beranda</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-orange-50 hover:text-red-600 rounded-md">Tentang Kami</a>
              <a href="#products" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-orange-50 hover:text-red-600 rounded-md">Produk</a>
              <button className="w-full mt-4 bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700 transition font-medium" onClick={() => window.location.href = "#products"}>
                Belanja Sekarang
              </button>
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="pt-28 pb-16 lg:pt-36 lg:pb-24 bg-gradient-to-br from-orange-50 via-white to-orange-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 z-10">
              <div className="inline-block bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase mb-2">
                #SolusiPraktisDiSaatKritis
              </div>
              <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                Solusi Makan Sehat <br/>
                <span className="text-red-600">Buat Ibu & Anak!</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                Produk pendamping makan praktis berbahan alami pilihan. Diolah secara higienis, rendah minyak (oven process), dan aman dikonsumsi semua usia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#products" className="bg-red-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-red-700 transition shadow-lg hover:shadow-xl text-center">
                  Lihat Produk
                </a>
                <a href="#about" className="bg-white text-red-600 border-2 border-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-red-50 transition text-center">
                  Tentang Kami
                </a>
              </div>
              <div className="flex items-center gap-6 pt-4 text-sm font-medium text-gray-500">
                <div className="flex items-center gap-1"><Check className="text-green-500" size={16} /> Halal Certified</div>
                <div className="flex items-center gap-1"><Check className="text-green-500" size={16} /> PIRT Licensed</div>
                <div className="flex items-center gap-1"><Check className="text-green-500" size={16} /> Natural Ingredients</div>
              </div>
            </div>
            
            <div className="relative lg:h-[500px] flex items-center justify-center">
               <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
               <div className="absolute -bottom-8 left-10 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
               <div className="relative z-10 w-full max-w-md bg-white p-6 rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition duration-500 border border-gray-100">
                  <div className="aspect-[4/5] bg-gray-200 rounded-xl overflow-hidden relative">
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                      <Image 
                        src="/cheff.png" 
                        alt="Kuangs Mascot Chef" 
                        width={400} 
                        height={500}
                        className="object-cover w-full h-full opacity-80" 
                      />
                      <div className="absolute bottom-4 left-4 bg-white/90 px-4 py-2 rounded-lg shadow-sm">
                        <p className="font-bold text-gray-800">Chef Kuangs</p>
                        <p className="text-xs text-gray-500">Siap Melayani</p>
                      </div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-green-50 p-8 rounded-2xl text-center hover:-translate-y-2 transition duration-300">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">From Nature to Table</h3>
              <p className="text-gray-600">
                Bekerjasama dengan nelayan dan petani lokal Indonesia demi menghadirkan rasa terbaik.
              </p>
            </div>
            <div className="bg-orange-50 p-8 rounded-2xl text-center hover:-translate-y-2 transition duration-300">
              <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Sehat & Higienis</h3>
              <p className="text-gray-600">
                Proses oven & spinner minyak (Low Oil), tanpa pengawet berbahaya, aman untuk anak-anak.
              </p>
            </div>
            <div className="bg-blue-50 p-8 rounded-2xl text-center hover:-translate-y-2 transition duration-300">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Terjamin Kualitasnya</h3>
              <p className="text-gray-600">
                Tersertifikasi Halal Indonesia dan dokumen PIRT lengkap. Kualitas terjaga di setiap sachet.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-red-100 h-48 rounded-2xl w-full"></div>
                  <div className="bg-yellow-100 h-48 rounded-2xl mt-8 w-full"></div>
               </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Tentang <span className="text-red-600">Kuangs</span></h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Berdiri sejak 2021, Kuangs adalah UMKM Lokal yang bergerak di bidang produk pendamping makan. Terinspirasi dari kebutuhan masyarakat akan lauk pendamping yang praktis namun tetap sehat.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Kuangs hadir dengan rangkaian produk berbahan alami pilihan, diolah secara higienis, dan aman dikonsumsi semua usia. Kami berkomitmen menjadi bagian dari santapan keluarga Indonesia.
              </p>
              
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    <h4 className="font-bold text-gray-800 flex items-center gap-2">
                        <Star className="text-yellow-400 fill-current" size={20} /> Visi Kami
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">Menjadi pilihan pendamping makan praktis dan terpercaya bagi keluarga Indonesia.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Pilihan Produk <span className="text-red-600">Terbaik</span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Beragam pilihan lauk pendamping yang praktis dalam kemasan sachet yang mudah dibawa kemana saja.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product: ProductType) => (
              <div key={product.id} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                <div className={`h-64 ${product.color || 'bg-gray-100'} relative flex items-center justify-center p-6 group-hover:scale-105 transition duration-500`}>
                  {product.badge && (
                    <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md z-10">
                      {product.badge}
                    </span>
                  )}
                  <div className="w-40 h-56 bg-white/40 backdrop-blur-sm rounded-lg shadow-inner flex items-center justify-center text-center p-2 border border-white/50 overflow-hidden">
                    <Image
                      src={product.img || '/api/placeholder/200/200'}
                      alt={product.imgAlt || product.name}
                      width={160}
                      height={224}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-red-600 transition">{product.name}</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">{product.weight}</p>
                  <p className="text-gray-600 text-sm mb-6 line-clamp-2">{product.desc}</p>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-xl font-bold text-red-600">{product.price}</span>
                    <button 
                        onClick={() => setSelectedProduct(product)}
                        className="bg-gray-900 text-white p-2.5 rounded-full hover:bg-red-600 transition shadow-lg cursor-pointer"
                    >
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-red-600 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/food.png')]"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Siap Menyajikan Yang Terbaik?</h2>
          <p className="text-red-100 text-lg mb-10 max-w-2xl mx-auto">
            Dapatkan produk Kuangs di Supermarket & Marketplace kesayangan Anda sekarang juga. Solusi praktis, sehat, dan lezat!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-lg">
              Hubungi Kami
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition">
              Lihat Katalog
            </button>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-gray-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center font-bold text-sm">K</div>
                <span className="text-2xl font-bold">Kuangs</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                UMKM Lokal yang menghadirkan produk pendamping makan praktis, sehat, dan berkualitas untuk keluarga Indonesia.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition"><Instagram size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white transition"><Facebook size={20} /></a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Tautan Cepat</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#home" className="hover:text-red-500 transition">Beranda</a></li>
                <li><a href="#about" className="hover:text-red-500 transition">Tentang Kami</a></li>
                <li><a href="#products" className="hover:text-red-500 transition">Produk</a></li>
                <li><a href="#" className="hover:text-red-500 transition">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Produk Unggulan</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-red-500 transition">Teri Oven Crispy</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Keripik Ikan Tenggiri</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Bawang Goreng</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Abon Premium</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Hubungi Kami</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li className="flex items-start gap-3">
                    <Phone size={18} className="text-red-500 mt-0.5" />
                    <span>0812-3456-7890 (WhatsApp)</span>
                </li>
                <li className="flex items-start gap-3">
                    <Star size={18} className="text-red-500 mt-0.5" />
                    <span>Available at: Supermarket & Marketplace Kesayangan</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Kuangs Indonesia. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <VerifikasiPembayaran
        name={selectedProduct?.name || ""}
        price={selectedProduct?.price || ""}
        image={selectedProduct?.img || ""}
        description={selectedProduct?.desc || ""}
        isMenuOpen={!!selectedProduct}
        setIsMenuOpen={(isOpen) => !isOpen && setSelectedProduct(null)}
      />
      
    </div>
  );
}