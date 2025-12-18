import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FileText, Shield, AlertCircle, CheckCircle, Scale, Clock } from "lucide-react";
import Link from "next/link";

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-4">
              <img
                src="/company-logo.png"
                alt="CV LAHMINAJIH BEEF"
                className="w-10 h-10 object-contain"
              />
              <div>
                <h1 className="text-lg font-bold text-slate-900">CV LAHMINAJIH BEEF</h1>
                <p className="text-xs text-slate-600">Perdagangan Besar Daging & Daging Olahan</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-slate-700 hover:text-red-700 font-medium transition-colors">
                Beranda
              </Link>
              <Link href="/privacy" className="text-slate-700 hover:text-red-700 font-medium transition-colors">
                Kebijakan Privasi
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-red-700" />
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Syarat & Ketentuan
          </h1>
          <p className="text-lg text-slate-600">
            Syarat & Ketentuan CV LAHMINAJIH BEEF terakhir diperbarui pada Desember 2024
          </p>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2 text-red-700" />
                Pendahuluan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-700">
              <p>
                Selamat datang di CV LAHMINAJIH BEEF. Syarat & Ketentuan ini mengatur penggunaan layanan kami, pembelian produk, dan interaksi Anda dengan perusahaan kami. Dengan menggunakan layanan kami, Anda menyetujui syarat dan ketentuan yang berlaku.
              </p>
              <p>
                CV LAHMINAJIH BEEF adalah perusahaan perdagangan besar daging dan daging olahan yang berlokasi di Pringsewu, Lampung. Kami berkomitmen untuk menyediakan produk berkualitas tinggi dengan layanan terbaik.
              </p>
            </CardContent>
          </Card>

          {/* Product Information */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2 text-red-700" />
                Informasi Produk
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="font-semibold text-slate-900">Kualitas dan Ketersediaan Produk:</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Kualitas Terjamin:</strong> Semua produk daging yang kami jual telah melalui proses quality control dan bersertifikat halal.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Ketersediaan Stok:</strong> Ketersediaan produk dapat berubah sewaktu-waktu tergantung pasokan dari supplier.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Deskripsi Produk:</strong> Kami berusaha menyajikan informasi produk yang akurat, namun dapat terjadi perbedaan kecil.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Harga:</strong> Harga dapat berubah sewaktu-waktu tanpa pemberitahuan terlebih dahulu.
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Ordering Process */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="w-5 h-5 mr-2 text-red-700" />
                Proses Pemesanan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="font-semibold text-slate-900">Tata Cara Pemesanan:</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Pemesanan:</strong> Pemesanan dapat dilakukan melalui telepon, WhatsApp, atau datang langsung ke lokasi kami.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Konfirmasi:</strong> Setiap pemesanan akan dikonfirmasi oleh tim kami sebelum diproses.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Pembayaran:</strong> Pembayaran dapat dilakukan secara tunai atau transfer sebelum pengiriman.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Pengiriman:</strong> Pengiriman akan dilakukan setelah pembayaran dikonfirmasi.
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Payment Terms */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Scale className="w-5 h-5 mr-2 text-red-700" />
                Syarat Pembayaran
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="font-semibold text-slate-900">Metode dan Ketentuan Pembayaran:</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Pembayaran Tunai:</strong> Diterima untuk pembelian langsung di lokasi kami.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Transfer Bank:</strong> Pembayaran melalui transfer ke rekening perusahaan kami.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Pembayaran Tempo:</strong> Tersedia untuk pelanggan bisnis dengan syarat dan ketentuan khusus.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Konfirmasi Pembayaran:</strong> Pelanggan wajib mengirimkan bukti pembayaran untuk konfirmasi.
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Delivery Terms */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="w-5 h-5 mr-2 text-red-700" />
                Syarat Pengiriman
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="font-semibold text-slate-900">Kebijakan Pengiriman:</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Area Pengiriman:</strong> Kami melayani pengiriman di wilayah Pringsewu dan sekitarnya.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Waktu Pengiriman:</strong> Pengiriman dilakukan pada hari yang sama jika pesanan dilakukan sebelum pukul 12:00 WIB.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Biaya Pengiriman:</strong> Biaya pengiriman disesuaikan dengan jarak dan berat pesanan.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Penerimaan Barang:</strong> Pelanggan wajib memeriksa kondisi barang saat diterima.
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Returns and Refunds */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="w-5 h-5 mr-2 text-red-700" />
                Kebijakan Pengembalian
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="font-semibold text-slate-900">Syarat Pengembalian Produk:</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Kerusakan Produk:</strong> Pengembalian dapat dilakukan jika produk rusak saat diterima.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Kesalahan Pesanan:</strong> Jika produk yang diterima tidak sesuai dengan pesanan.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Batas Waktu:</strong> Pengembalian harus dilakukan maksimal 24 jam setelah penerimaan.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Kondisi Produk:</strong> Produk yang dikembalikan harus dalam kondisi utuh.
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Limitation of Liability */}
          <Card className="border-0 shadow-lg bg-red-50">
            <CardHeader>
              <CardTitle className="text-red-800">Batasan Tanggung Jawab</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-700">
              <p>
                CV LAHMINAJIH BEEF tidak bertanggung jawab atas:
              </p>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    Kerugian yang disebabkan oleh penggunaan produk yang tidak sesuai dengan anjuran.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    Keterlambatan pengiriman yang disebabkan oleh faktor di luar kendali kami.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    Kerusakan produk akibat penanganan yang salah oleh pelanggan.
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-red-800">Hubungi Kami</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-700">
              <p>
                Jika Anda memiliki pertanyaan tentang Syarat & Ketentuan kami, silakan hubungi kami:
              </p>
              <div className="space-y-2">
                <p><strong>Email:</strong> info@lahminajihbeef.com</p>
                <p><strong>Telepon:</strong> 0852-8570-3515</p>
                <p><strong>Alamat:</strong> Fajaresuk, Desa/Kelurahan Fajaresuk, Kec. Pringsewu, Kab. Pringsewu, Provinsi Lampung</p>
              </div>
            </CardContent>
          </Card>

          {/* Last Updated */}
          <div className="text-center text-slate-600 text-sm">
            <p>Syarat & Ketentuan ini terakhir diperbarui pada: 15 Desember 2024</p>
            <p className="mt-2">CV LAHMINAJIH BEEF berhak mengubah syarat dan ketentuan ini kapan saja dengan memberitahukan perubahan melalui website atau komunikasi langsung.</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p>&copy; 2024 CV LAHMINAJIH BEEF. Semua hak dilindungi.</p>
            <div className="mt-4 space-x-4">
              <Link href="/" className="text-slate-400 hover:text-white transition-colors">
                Beranda
              </Link>
              <Link href="/privacy" className="text-slate-400 hover:text-white transition-colors">
                Kebijakan Privasi
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}