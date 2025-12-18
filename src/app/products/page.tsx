import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Star, 
  Truck, 
  Shield, 
  Clock, 
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Heart,
  Award,
  Scale,
  Package
} from "lucide-react";
import Link from "next/link";

export default function ProductsPage() {
  const products = [
    {
      id: 1,
      name: "Daging Sapi Segar",
      category: "Premium",
      price: "Rp 120.000/kg",
      description: "Daging sapi pilihan berkualitas premium, segar dan halal",
      features: ["100% Halal", "Bersertifikat", "Segar Setiap Hari", "Kualitas Terbaik"],
      icon: "🥩",
      rating: 4.9,
      popular: true
    },
    {
      id: 2,
      name: "Daging Sapi Giling",
      category: "Standard",
      price: "Rp 110.000/kg",
      description: "Daging sapi giling siap masak untuk berbagai hidangan",
      features: ["Tanpa Pengawet", "Hygienis", "Praktis", "Bervitamin"],
      icon: "🍖",
      rating: 4.8,
      popular: false
    },
    {
      id: 3,
      name: "Iga Sapi",
      category: "Premium",
      price: "Rp 135.000/kg",
      description: "Iga sapi pilihan dengan daging tebal dan empuk",
      features: ["Daging Tebal", "Empuk", "Rasa Enak", "Grade A"],
      icon: "🍖",
      rating: 4.9,
      popular: true
    },
    {
      id: 4,
      name: "Bakso Sapi Premium",
      category: "Olahan",
      price: "Rp 85.000/kg",
      description: "Bakso sapi premium dengan rasa autentik dan tekstur kenyal",
      features: ["Tanpa MSG", "Daging Asli", "Kenyal", "Rasa Gurih"],
      icon: "🍡",
      rating: 4.7,
      popular: false
    },
    {
      id: 5,
      name: "Sosis Sapi",
      category: "Olahan",
      price: "Rp 90.000/kg",
      description: "Sosis sapi berkualitas dengan daging pilihan",
      features: ["Halal", "Tanpa Pewarna", "Rasa Enak", "Praktis"],
      icon: "🌭",
      rating: 4.6,
      popular: false
    },
    {
      id: 6,
      name: "Has Dalam Sapi",
      category: "Premium",
      price: "Rp 180.000/kg",
      description: "Has dalam sapi premium dengan kualitas terbaik",
      features: ["Grade AAA", "Empuk", "Rasa Premium", "Kualitas Ekspor"],
      icon: "🥩",
      rating: 5.0,
      popular: true
    }
  ];

  const potonganKhusus = [
    {
      name: "Sirloin",
      description: "Bagian daging sapi yang empuk dan juicy",
      price: "Rp 160.000/kg"
    },
    {
      name: "Tenderloin",
      description: "Bagian paling empuk dari daging sapi",
      price: "Rp 200.000/kg"
    },
    {
      name: "Rib Eye",
      description: "Daging dengan marbling sempurna",
      price: "Rp 170.000/kg"
    },
    {
      name: "Brisket",
      description: "Bagian daging yang cocok untuk slow cooking",
      price: "Rp 95.000/kg"
    }
  ];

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
              <Link href="/about" className="text-slate-700 hover:text-red-700 font-medium transition-colors">
                Tentang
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
            <Badge className="bg-red-600 text-white mb-4">Produk Kami</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Produk Daging Berkualitas
            </h1>
            <p className="text-xl text-red-100 max-w-3xl mx-auto">
              Pilihan lengkap daging sapi segar dan olahan dengan kualitas terbaik dan harga bersaing
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-red-700" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">100% Halal</h3>
              <p className="text-slate-600 text-sm">Bersertifikat halal MUI</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-red-700" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Pengiriman Cepat</h3>
              <p className="text-slate-600 text-sm">Same day delivery</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Scale className="w-8 h-8 text-red-700" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Timbangan Akurat</h3>
              <p className="text-slate-600 text-sm">Tertimbang dengan presisi</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-red-700" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Kualitas Terjamin</h3>
              <p className="text-slate-600 text-sm">Quality control ketat</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Products */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Produk Unggulan
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Pilihan produk daging berkualitas tinggi untuk kebutuhan Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative">
                  <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                    <div className="text-6xl">{product.icon}</div>
                  </div>
                  {product.popular && (
                    <Badge className="absolute top-4 right-4 bg-red-600 text-white">
                      <Star className="w-3 h-3 mr-1" />
                      Populer
                    </Badge>
                  )}
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-red-100 text-red-800">
                      {product.category}
                    </Badge>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm text-slate-600 ml-1">{product.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl">{product.name}</CardTitle>
                  <CardDescription className="text-slate-600">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-2xl font-bold text-red-700">
                      {product.price}
                    </div>
                    <ul className="space-y-2">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-slate-600">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full bg-red-700 hover:bg-red-800 text-white">
                      <Phone className="w-4 h-4 mr-2" />
                      Pesan Sekarang
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Special Cuts */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Potongan Khusus
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Potongan daging premium untuk kebutuhan spesial Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {potonganKhusus.map((item, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Package className="w-8 h-8 text-red-700" />
                  </div>
                  <CardTitle className="text-lg">{item.name}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-xl font-bold text-red-700 mb-4">
                    {item.price}
                  </div>
                  <Button variant="outline" className="border-red-700 text-red-700 hover:bg-red-50">
                    Pesan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Order Process */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              Cara Pemesanan
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Mudah dan cepat, pesan produk daging berkualitas dalam beberapa langkah
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-700 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Pilih Produk</h3>
              <p className="text-slate-600 text-sm">Pilih produk daging yang Anda butuhkan</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-700 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Hubungi Kami</h3>
              <p className="text-slate-600 text-sm">Telepon atau WhatsApp untuk konfirmasi</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-700 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                3
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Pembayaran</h3>
              <p className="text-slate-600 text-sm">Lakukan pembayaran sesuai kesepakatan</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-700 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                4
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Pengiriman</h3>
              <p className="text-slate-600 text-sm">Produk dikirim ke lokasi Anda</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-700 to-red-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Butuh Bantuan Memilih Produk?
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Tim kami siap membantu Anda memilih produk yang tepat untuk kebutuhan Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:085285703515" 
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-red-700 font-semibold rounded-lg hover:bg-red-50 transition-colors"
            >
              <Phone className="w-5 h-5 mr-2" />
              Konsultasi Gratis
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
                <li><a href="/products" className="hover:text-white transition-colors">Produk</a></li>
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