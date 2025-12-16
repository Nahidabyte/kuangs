import { X, MapPin, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function VerifikasiPembayaran({
  name = "",
  price = "",
  image = "",
  description = "",
  isMenuOpen,
  setIsMenuOpen,
}: {
  name: string;
  price: string;
  image: string;
  description: string;
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
}) {
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState("");

  // Reset quantity ketika modal dibuka/produk berubah
  useEffect(() => {
    if (isMenuOpen) {
      setQuantity(1);
    }
  }, [isMenuOpen, name]);

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  // Mencegah error jika price kosong
  const numericPrice = price ? Number(price.toString().replace(/[^0-9]/g, "")) : 0;
  const total = numericPrice * quantity;

  const handleDecrease = () => setQuantity((prev) => Math.max(1, prev - 1));
  const handleIncrease = () => setQuantity((prev) => prev + 1);

  const handleWhatsAppClick = () => {
    if (!address.trim()) {
      alert("Mohon isi alamat pengiriman terlebih dahulu.");
      return;
    }

    const text = `
Halo Admin,

Saya ingin mengonfirmasi pesanan:

📦 *Detail Produk*
Nama: ${name}
Harga: ${formatRupiah(numericPrice)}
Jumlah: ${quantity} pcs
Total: *${formatRupiah(total)}*

📍 *Alamat Pengiriman*
${address}

📝 *Catatan Tambahan*
${description ? description : "-"}

Mohon diproses, terima kasih!
    `.trim();

    const phoneNumber = "6282231334311"; 
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center z-50 px-4 transition-all duration-300 h-auto ${
        isMenuOpen ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
           isMenuOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Modal Content */}
      <div
        className={`bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden relative transform transition-all duration-300 h-auto ${
          isMenuOpen ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <ShoppingBag size={20} className="text-green-600" />
            Konfirmasi Pesanan
          </h2>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="p-1 rounded-full hover:bg-gray-200 text-gray-400 hover:text-red-500 transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        <div className="p-6 max-h-[75vh] overflow-y-auto">
          <div className="flex gap-4 mb-6">
            <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-gray-100">
              {/* PERBAIKAN DI SINI: Render Kondisional */}
              {image ? (
                <Image
                  src={image}
                  alt={name || "Product Image"}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs text-center p-1">
                  No Image
                </div>
              )}
            </div>
            
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <h3 className="font-semibold text-gray-900 text-lg leading-tight truncate">
                {name || "Nama Produk"}
              </h3>
              <p className="text-green-600 font-bold mt-1">
                {formatRupiah(numericPrice)}
              </p>
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                {description}
              </p>
            </div>
          </div>

          <hr className="border-dashed border-gray-200 mb-6" />

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jumlah Pesanan
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden shadow-sm">
                  <button
                    onClick={handleDecrease}
                    className="p-3 hover:bg-gray-100 active:bg-gray-200 transition text-gray-600 disabled:opacity-50"
                    disabled={quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <div className="w-12 text-center font-semibold text-gray-900 select-none">
                    {quantity}
                  </div>
                  <button
                    onClick={handleIncrease}
                    className="p-3 hover:bg-gray-100 active:bg-gray-200 transition text-gray-600"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <div className="text-sm text-gray-500">
                  Total barang: {quantity} pcs
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
                <MapPin size={14} /> Alamat Pengiriman
              </label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Masukkan alamat lengkap (Jalan, RT/RW, Kelurahan, Kecamatan, Kota, Kode Pos)..."
                className="w-full min-h-[100px] p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-sm resize-none shadow-sm transition-all"
              />
            </div>
          </div>
        </div>

        <div className="bg-gray-50 px-6 py-5 border-t border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600">Total Pembayaran</span>
            <span className="text-xl font-bold text-gray-900">
              {formatRupiah(total)}
            </span>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setIsMenuOpen(false)}
              className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition w-1/3"
            >
              Batal
            </button>
            <button
              onClick={handleWhatsAppClick}
              className="flex-1 flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 active:bg-green-800 transition shadow-md hover:shadow-lg"
            >
              <Image 
                src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" 
                alt="WA" 
                width={20} 
                height={20} 
                className="brightness-0 invert" 
              />
              Beli via WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}