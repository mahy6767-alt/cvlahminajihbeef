"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Award, 
  Users, 
  Truck,
  Shield,
  Heart,
  Star,
  ChevronRight,
  Menu,
  X
} from "lucide-react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img
                src="/company-logo.png"
                alt="CV LAHMINAJIH BEEF"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h1 className="text-xl font-bold text-slate-900">CV LAHMINAJIH BEEF</h1>
                <p className="text-sm text-slate-600">Perdagangan Besar Daging & Daging Olahan</p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#beranda" className="text-slate-700 hover:text-red-700 font-medium transition-colors">Beranda</a>
              <a href="#tentang" className="text-slate-700 hover:text-red-700 font-medium transition-colors">Tentang</a>
              <a href="#produk" className="text-slate-700 hover:text-red-700 font-medium transition-colors">Produk</a>
              <a href="#kontak" className="text-slate-700 hover:text-red-700 font-medium transition-colors">Kontak</a>
              <Button className="bg-red-700 hover:bg-red-800 text-white">
                Hubungi Kami
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pt-4 border-t border-slate-200">
              <div className="flex flex-col space-y-3">
                <a href="#beranda" className="text-slate-700 hover:text-red-700 font-medium transition-colors">Beranda</a>
                <a href="#tentang" className="text-slate-700 hover:text-red-700 font-medium transition-colors">Tentang</a>
                <a href="#produk" className="text-slate-700 hover:text-red-700 font-medium transition-colors">Produk</a>
                <a href="#kontak" className="text-slate-700 hover:text-red-700 font-medium transition-colors">Kontak</a>
                <Button className="bg-red-700 hover:bg-red-800 text-white w-full">
                  Hubungi Kami
                </Button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="beranda" className="relative bg-gradient-to-br from-red-900 via-red-800 to-slate-900 text-white">
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-red-600 text-white mb-4">
                <Star className="w-4 h-4 mr-2" />
                Supplier Daging Terpercaya
              </Badge>
              <h2 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                Kualitas Terbaik Daging Sapi dan Olahan
              </h2>
              <p className="text-xl text-red-100 mb-8 leading-relaxed">
                CV LAHMINAJIH BEEF adalah perusahaan perdagangan besar daging dan daging olahan terpercaya di Pringsewu, Lampung. Menyediakan produk daging berkualitas tinggi dengan harga kompetitif.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-red-800 hover:bg-red-50 font-semibold">
                  <Phone className="w-5 h-5 mr-2" />
                  0852-8570-3515
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-800">
                  Lihat Produk
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">100%</div>
                    <div className="text-red-100 text-sm">Halal</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">24/7</div>
                    <div className="text-red-100 text-sm">Pengiriman</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">5+</div>
                    <div className="text-red-100 text-sm">Tahun Pengalaman</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-white">1000+</div>
                    <div className="text-red-100 text-sm">Pelanggan Puas</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-red-100 text-red-800 mb-4">Tentang Kami</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Mengapa Memilih CV LAHMINAJIH BEEF?
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Kami adalah mitra terpercaya untuk kebutuhan daging berkualitas tinggi di Pringsewu dan sekitarnya
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-red-700" />
                </div>
                <CardTitle className="text-xl">Kualitas Terjamin</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-600 leading-relaxed">
                  Produk daging kami berasal dari sumber terpercaya dengan proses quality control yang ketat untuk memastikan kualitas terbaik.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Truck className="w-6 h-6 text-red-700" />
                </div>
                <CardTitle className="text-xl">Pengiriman Cepat</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-600 leading-relaxed">
                  Layanan pengiriman yang cepat dan tepat waktu untuk memastikan produk daging segar sampai ke tangan Anda.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-red-700" />
                </div>
                <CardTitle className="text-xl">Pelayanan Terbaik</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-600 leading-relaxed">
                  Tim profesional kami siap memberikan pelayanan terbaik dan konsultasi untuk kebutuhan daging Anda.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="produk" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-red-100 text-red-800 mb-4">Produk Kami</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Produk Unggulan Kami
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Berbagai produk daging berkualitas tinggi untuk memenuhi kebutuhan Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                <div className="text-6xl">🥩</div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">Daging Sapi Segar</CardTitle>
                <CardDescription>Kualitas premium, segar dan halal</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                    Daging sapi pilihan
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                    Bersertifikat halal
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                    Harga kompetitif
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                <div className="text-6xl">🍖</div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">Daging Olahan</CardTitle>
                <CardDescription>Berbagai pilihan daging olahan siap saji</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                    Bakso berkualitas
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                    Sosis premium
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                    Nugget lezat
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                <div className="text-6xl">🥓</div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">Potongan Khusus</CardTitle>
                <CardDescription>Potongan daging sesuai kebutuhan</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                    Has dalam
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                    Sirloin
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                    Tenderloin
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontak" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-red-100 text-red-800 mb-4">Kontak Kami</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Hubungi Kami Sekarang
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Siap melayani kebutuhan daging berkualitas Anda
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div>
              <Card className="p-8 h-full">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-2xl text-slate-900 mb-2">
                    Informasi Kontak
                  </CardTitle>
                  <CardDescription className="text-lg">
                    CV LAHMINAJIH BEEF
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-0 pb-0">
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-red-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">Alamat</h4>
                        <p className="text-slate-600">
                          Fajaresuk, Desa/Kelurahan Fajaresuk, Kec. Pringsewu, Kab. Pringsewu, Provinsi Lampung
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-red-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">Telepon</h4>
                        <p className="text-slate-600">0852-8570-3515</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-red-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">Email</h4>
                        <p className="text-slate-600">info@lahminajihbeef.com</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-red-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 mb-1">Jam Operasional</h4>
                        <p className="text-slate-600">
                          Senin - Sabtu: 06:00 - 18:00<br />
                          Minggu: 06:00 - 12:00
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="p-8 h-full">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-2xl text-slate-900 mb-2">
                    Kirim Pesan
                  </CardTitle>
                  <CardDescription>
                    Isi form di bawah untuk menghubungi kami
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-0 pb-0">
                  <form className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="Masukkan nama Anda"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Nomor Telepon
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="Masukkan nomor telepon"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Pesan
                      </label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="Tuliskan pesan Anda"
                      />
                    </div>

                    <Button className="w-full bg-red-700 hover:bg-red-800 text-white font-semibold py-3">
                      Kirim Pesan
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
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
                <li><a href="#tentang" className="hover:text-white transition-colors">Tentang Kami</a></li>
                <li><a href="#produk" className="hover:text-white transition-colors">Produk</a></li>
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