import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Building, 
  Users, 
  Award, 
  Target, 
  Heart, 
  Truck, 
  Shield, 
  Clock,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
  Star
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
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
              <Link href="/terms" className="text-slate-700 hover:text-red-700 font-medium transition-colors">
                Syarat & Ketentuan
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-900 via-red-800 to-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <Badge className="bg-red-600 text-white mb-4">Tentang Kami</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Tentang CV LAHMINAJIH BEEF
            </h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto">
              Perusahaan perdagangan besar daging dan daging olahan terpercaya di Pringsewu, Lampung
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Cerita Kami
              </h2>
              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  CV LAHMINAJIH BEEF didirikan dengan komitmen untuk menyediakan produk daging berkualitas tinggi bagi masyarakat Pringsewu dan sekitarnya. Sejak awal berdiri, kami telah berfokus pada kualitas, kehalalan, dan kepuasan pelanggan.
                </p>
                <p>
                  Berlokasi di Fajaresuk, Pringsewu, Lampung, kami telah menjadi salah satu supplier daging terpercaya yang melayani berbagai kebutuhan mulai dari rumah tangga hingga bisnis kuliner.
                </p>
                <p>
                  Dengan pengalaman lebih dari 5 tahun di industri perdagangan daging, kami terus berinovasi dan meningkatkan layanan untuk memberikan yang terbaik bagi pelanggan kami.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-red-100 to-red-200 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-800">5+</div>
                    <div className="text-slate-700 text-sm">Tahun Pengalaman</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-800">1000+</div>
                    <div className="text-slate-700 text-sm">Pelanggan Puas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-800">100%</div>
                    <div className="text-slate-700 text-sm">Produk Halal</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-800">24/7</div>
                    <div className="text-slate-700 text-sm">Layanan</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Visi & Misi
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Panduan kami dalam memberikan layanan terbaik
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-red-700" />
                </div>
                <CardTitle className="text-xl">Visi Kami</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 leading-relaxed">
                  Menjadi supplier daging terpercaya dan terkemuka di Pringsewu dan sekitarnya yang menyediakan produk berkualitas tinggi dengan harga kompetitif dan layanan terbaik.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-red-700" />
                </div>
                <CardTitle className="text-xl">Misi Kami</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-slate-700">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Menyediakan produk daging berkualitas tinggi dan halal</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Memberikan pelayanan terbaik dan memuaskan pelanggan</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Membangun hubungan jangka panjang dengan pelanggan</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Terus berinovasi dalam produk dan layanan</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Nilai-Nilai Inti
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Prinsip yang memandu setiap keputusan dan tindakan kami
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg text-center hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-red-700" />
                </div>
                <CardTitle className="text-lg">Integritas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Jujur dan transparan dalam setiap transaksi bisnis
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-red-700" />
                </div>
                <CardTitle className="text-lg">Kualitas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Selalu memberikan produk terbaik dan berkualitas tinggi
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-red-700" />
                </div>
                <CardTitle className="text-lg">Pelanggan</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Kepuasan pelanggan adalah prioritas utama kami
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-red-700" />
                </div>
                <CardTitle className="text-lg">Profesional</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Layanan profesional dan pengiriman tepat waktu
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Information */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Informasi Perusahaan
            </h2>
            <p className="text-lg text-slate-600">
              Hubungi kami untuk kebutuhan daging berkualitas
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building className="w-5 h-5 mr-2 text-red-700" />
                  Identitas Perusahaan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <span className="font-semibold text-slate-900">Nama Perusahaan:</span>
                    <p className="text-slate-700">CV LAHMINAJIH BEEF</p>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">Bidang Usaha:</span>
                    <p className="text-slate-700">Perdagangan Besar Daging dan Daging Olahan</p>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">Tahun Berdiri:</span>
                    <p className="text-slate-700">2019</p>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">NPWP:</span>
                    <p className="text-slate-700">[Tersedia pada request]</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-red-700" />
                  Alamat & Kontak
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <span className="font-semibold text-slate-900">Alamat:</span>
                    <p className="text-slate-700">
                      Fajaresuk, Desa/Kelurahan Fajaresuk<br />
                      Kec. Pringsewu, Kab. Pringsewu<br />
                      Provinsi Lampung
                    </p>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">Telepon:</span>
                    <p className="text-slate-700">0852-8570-3515</p>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">Email:</span>
                    <p className="text-slate-700">info@lahminajihbeef.com</p>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">Jam Operasional:</span>
                    <p className="text-slate-700">
                      Senin - Sabtu: 06:00 - 18:00<br />
                      Minggu: 06:00 - 12:00
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-700 to-red-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Siap Bekerja Sama dengan Kami?
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Hubungi kami sekarang untuk mendapatkan produk daging berkualitas tinggi dengan harga kompetitif
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:085285703515" 
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-red-700 font-semibold rounded-lg hover:bg-red-50 transition-colors"
            >
              <Phone className="w-5 h-5 mr-2" />
              Hubungi Kami
            </a>
            <a 
              href="mailto:info@lahminajihbeef.com" 
              className="inline-flex items-center justify-center px-8 py-3 bg-red-900 text-white font-semibold rounded-lg hover:bg-red-950 transition-colors"
            >
              <Mail className="w-5 h-5 mr-2" />
              Kirim Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src="/company-logo.png"
                  alt="CV LAHMINAJIH BEEF"
                  className="w-10 h-10 object-contain"
                />
                <h3 className="text-xl font-bold">CV LAHMINAJIH BEEF</h3>
              </div>
              <p className="text-slate-400">
                Perdagangan Besar Daging dan Daging Olahan Terpercaya di Pringsewu, Lampung
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Daging Sapi Segar</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Daging Olahan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Potongan Khusus</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pengiriman</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="/about" className="hover:text-white transition-colors">Tentang Kami</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Produk</a></li>
                <li><a href="/privacy" className="hover:text-white transition-colors">Kebijakan Privasi</a></li>
                <li><a href="/terms" className="hover:text-white transition-colors">Syarat & Ketentuan</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-slate-400">
                <li className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  0852-8570-3515
                </li>
                <li className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  info@lahminajihbeef.com
                </li>
                <li className="flex items-start">
                  <MapPin className="w-4 h-4 mr-2 mt-1" />
                  <span>Pringsewu, Lampung</span>
                </li>
              </ul>
            </div>
          </div>

          <Separator className="bg-slate-800 mb-8" />

          <div className="text-center text-slate-400">
            <p>&copy; 2024 CV LAHMINAJIH BEEF. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}