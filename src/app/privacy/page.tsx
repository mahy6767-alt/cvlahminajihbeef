import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Shield, Eye, Lock, Database, UserCheck, FileText } from "lucide-react";
import Link from "next/link";

export default function PrivacyPolicy() {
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
              <Link href="/terms" className="text-slate-700 hover:text-red-700 font-medium transition-colors">
                Syarat & Ketentuan
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-red-700" />
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Kebijakan Privasi
          </h1>
          <p className="text-lg text-slate-600">
            Kebijakan Privasi CV LAHMINAJIH BEEF terakhir diperbarui pada Desember 2024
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
                Selamat datang di CV LAHMINAJIH BEEF. Kami sangat menghargai privasi Anda dan berkomitmen untuk melindungi data pribadi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda ketika Anda menggunakan layanan kami.
              </p>
              <p>
                Dengan menggunakan layanan kami, Anda menyetujui praktik yang dijelaskan dalam kebijakan ini.
              </p>
            </CardContent>
          </Card>

          {/* Data Collection */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="w-5 h-5 mr-2 text-red-700" />
                Pengumpulan Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="font-semibold text-slate-900">Informasi yang Kami Kumpulkan:</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Informasi Pribadi:</strong> Nama lengkap, nomor telepon, alamat email, alamat pengiriman
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Informasi Pesanan:</strong> Detail pesanan, riwayat pembelian, preferensi produk
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Informasi Teknis:</strong> Alamat IP, jenis browser, waktu akses, informasi perangkat
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Informasi Komunikasi:</strong> Konten pesan, feedback, dan interaksi dengan layanan pelanggan
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Usage */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Eye className="w-5 h-5 mr-2 text-red-700" />
                Penggunaan Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="font-semibold text-slate-900">Kami menggunakan data Anda untuk:</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Memproses Pesanan:</strong> Menangani pesanan, pengiriman, dan pembayaran
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Layanan Pelanggan:</strong> Merespons pertanyaan dan memberikan dukungan
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Personalisasi:</strong> Menyesuaikan pengalaman berbelanja Anda
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Peningkatan Layanan:</strong> Menganalisis data untuk meningkatkan produk dan layanan
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Komunikasi Pemasaran:</strong> Mengirim informasi produk dan penawaran khusus (dengan persetujuan)
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Protection */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lock className="w-5 h-5 mr-2 text-red-700" />
                Perlindungan Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-700">
              <p>
                Kami menerapkan langkah-langkah keamanan yang komprehensif untuk melindungi data pribadi Anda:
              </p>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Enkripsi:</strong> Data sensitif dienkripsi menggunakan teknologi SSL/TLS
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Akses Terbatas:</strong> Hanya personel yang berwenang yang dapat mengakses data pribadi
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Monitoring Keamanan:</strong> Sistem monitoring 24/7 untuk mendeteksi ancaman keamanan
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Backup Rutin:</strong> Data di-backup secara rutin untuk mencegah kehilangan data
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* User Rights */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserCheck className="w-5 h-5 mr-2 text-red-700" />
                Hak Pengguna
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="font-semibold text-slate-900">Hak Anda atas Data Pribadi:</h3>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Akses:</strong> Anda dapat meminta salinan data pribadi yang kami simpan
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Koreksi:</strong> Anda dapat memperbarui atau memperbaiki data yang tidak akurat
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Penghapusan:</strong> Anda dapat meminta penghapusan data pribadi Anda
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <div>
                    <strong>Penolakan:</strong> Anda dapat menolak penggunaan data untuk tujuan pemasaran
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="border-0 shadow-lg bg-red-50">
            <CardHeader>
              <CardTitle className="text-red-800">Hubungi Kami</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-700">
              <p>
                Jika Anda memiliki pertanyaan tentang Kebijakan Privasi kami atau ingin melaksanakan hak Anda, silakan hubungi kami:
              </p>
              <div className="space-y-2">
                <p><strong>Email:</strong> privacy@lahminajihbeef.com</p>
                <p><strong>Telepon:</strong> 0852-8570-3515</p>
                <p><strong>Alamat:</strong> Fajaresuk, Desa/Kelurahan Fajaresuk, Kec. Pringsewu, Kab. Pringsewu, Provinsi Lampung</p>
              </div>
            </CardContent>
          </Card>

          {/* Last Updated */}
          <div className="text-center text-slate-600 text-sm">
            <p>Kebijakan Privasi ini terakhir diperbarui pada: 15 Desember 2024</p>
            <p className="mt-2">CV LAHMINAJIH BEEF berhak mengubah kebijakan ini kapan saja dengan memberitahukan perubahan melalui website atau email.</p>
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
              <Link href="/terms" className="text-slate-400 hover:text-white transition-colors">
                Syarat & Ketentuan
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}