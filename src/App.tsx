import { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  Star,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Sparkles,
  Heart,
  Shield,
  Award,
  Users,
  Calendar,
  Timer,
  Scissors,
  Building2,
  Stethoscope,
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeBeforeAfter, setActiveBeforeAfter] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const stats = [
    { value: '50%', label: 'delle persone affronta il problema della perdita dei capelli' },
    { value: '5.000+', label: 'pazienti trattati con successo' },
    { value: '13+ anni', label: "di esperienza nel trapianto di capelli" },
  ];

  const treatmentFeatures = [
    { icon: Timer, text: 'Solo circa 5 ore di intervento' },
    { icon: Sparkles, text: 'Fino a 5.000 capelli trattati in una singola sessione' },
    { icon: Building2, text: 'Procedura eseguita in clinica' },
    { icon: Stethoscope, text: 'Assistenza professionale durante tutto il percorso' },
  ];

  const doctorChecklist = [
    'Situazione attuale dei capelli',
    'Obiettivi estetici',
    'Densità disponibile',
    'Naturalezza del risultato finale',
  ];

  const beforeAfterCases = [
    {
      title: 'Recupero della linea frontale',
      description: 'Restaurazione completa dell\'attaccatura dei capelli per un aspetto giovanile.',
    },
  ];

  const contactInfo = [
    { icon: Phone, label: '+39 333 3748264', href: 'tel:+393333748264' },
    { icon: Mail, label: 'info@trapiantame.it', href: 'mailto:info@trapiantame.it' },
    { icon: MapPin, label: 'Via Roma 17, RM', href: '#' },
    { icon: Clock, label: 'Lunedì–Venerdì | 09:00–18:00', href: '#' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                <Scissors className="w-6 h-6 text-white" />
              </div>
              <span className={`text-2xl font-bold transition-colors duration-300 ${
                isScrolled ? 'text-neutral-900' : 'text-white'
              }`}>
                Trapianta<span className="text-primary-500">Me</span>
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['Chi Siamo', 'Trattamento', 'Risultati', 'Il Medico', 'Contatti'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                  className={`text-sm font-medium transition-colors duration-300 hover:text-primary-500 ${
                    isScrolled ? 'text-neutral-700' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('prenota')}
                className="btn-primary text-sm px-6 py-2.5"
              >
                Prenota Consulto
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? 'text-neutral-900' : 'text-white'
              }`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white rounded-2xl shadow-xl p-6 mt-2 animate-scale-in">
              <div className="flex flex-col space-y-4">
                {['Chi Siamo', 'Trattamento', 'Risultati', 'Il Medico', 'Contatti'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                    className="text-left text-neutral-700 font-medium hover:text-primary-500 transition-colors py-2"
                  >
                    {item}
                  </button>
                ))}
                <button
                  onClick={() => scrollToSection('prenota')}
                  className="btn-primary text-center text-sm"
                >
                  Prenota Consulto
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-primary-900 to-neutral-900">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full filter blur-3xl animate-float"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-500 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
          </div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40"></div>
        </div>

        <div className="relative container-custom py-32 lg:py-40">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-sm font-medium mb-8 animate-fade-in">
              <Award className="w-4 h-4 mr-2 text-accent-400" />
              Oltre 13 anni di esperienza
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 animate-slide-up">
              Ritrova i tuoi capelli.
              <br />
              <span className="bg-gradient-to-r from-primary-300 via-secondary-300 to-accent-300 bg-clip-text text-transparent">
                Ritrova la tua immagine.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto animate-slide-up animate-delay-200">
              Trapianto di capelli a Roma con risultati naturali e un percorso seguito da specialisti esperti.
            </p>

            <p className="text-base md:text-lg text-white/70 mb-10 max-w-3xl mx-auto animate-slide-up animate-delay-300">
              Da oltre 13 anni, aiutiamo uomini e donne a ritrovare sicurezza e naturalezza attraverso trattamenti avanzati di trapianto di capelli.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slide-up animate-delay-400">
              <button
                onClick={() => scrollToSection('prenota')}
                className="btn-primary group"
              >
                Prenota il consulto gratuito
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Contact Info Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto animate-slide-up animate-delay-500">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center justify-center md:justify-start space-x-2 text-white/80 hover:text-white transition-colors group"
                >
                  <item.icon className="w-4 h-4 text-primary-300 group-hover:text-primary-200 transition-colors" />
                  <span className="text-sm">{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
            <span className="text-white/60 text-sm mb-2">Scopri di più</span>
            <ChevronDown className="w-5 h-5 text-white/60" />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="chi-siamo" className="section-padding bg-gradient-to-b from-neutral-50 to-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
              UNA REALTÀ CHE RIGUARDA MILIONI DI PERSONE
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 mb-6">
              La perdita dei capelli è più comune di quanto si pensi
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              Quasi il 50% delle persone sperimenta una forma di diradamento o perdita dei capelli nel corso della vita. Molti convivono con questo disagio per anni, rinunciando a sentirsi pienamente a proprio agio con la propria immagine.
            </p>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto mt-4">
              Con TrapiantaMe, oltre <strong className="text-primary-600">5.000 persone</strong> hanno già scelto di intervenire e tornare a guardarsi allo specchio con maggiore serenità.
            </p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="relative group"
              >
                <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-neutral-100 text-center transform hover:-translate-y-2">
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent mb-3">
                    {stat.value}
                  </div>
                  <p className="text-neutral-600">{stat.label}</p>

                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-12 h-12 bg-primary-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 bg-secondary-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Section */}
      <section id="trattamento" className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-secondary-100 text-secondary-700 rounded-full text-sm font-semibold mb-4">
                IL TRATTAMENTO
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 mb-6">
                Rapido, Preciso, Naturale
              </h2>
              <p className="text-xl text-neutral-700 mb-4">
                Un intervento che può cambiare il tuo aspetto in una sola giornata
              </p>
              <p className="text-neutral-600 mb-8">
                Presso TrapiantaMe utilizziamo tecniche moderne pensate per offrire un risultato naturale e un recupero gestibile.
              </p>

              <div className="space-y-4 mb-8">
                {treatmentFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-4 bg-neutral-50 rounded-xl hover:bg-primary-50 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-neutral-700 font-medium">{feature.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-neutral-600 italic border-l-4 border-primary-500 pl-4 mb-8">
                Il nostro obiettivo non è solo far ricrescere i capelli, ma ottenere un risultato armonioso e coerente con il tuo volto.
              </p>

              <button
                onClick={() => scrollToSection('prenota')}
                className="btn-primary"
              >
                Scopri se sei idoneo al trattamento
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </div>

            <div className="relative">
              <div className="relative bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl p-8 lg:p-12">
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary-500 rounded-2xl opacity-20 blur-xl"></div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary-500 rounded-2xl opacity-20 blur-xl"></div>

                <div className="relative bg-white rounded-2xl shadow-xl p-6 lg:p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center">
                      <Shield className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-neutral-900">Trattamento Sicuro</h3>
                      <p className="text-neutral-500">Procedura clinicamente testata</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl">
                      <span className="text-neutral-700">Durata intervento</span>
                      <span className="font-bold text-primary-600">~5 ore</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl">
                      <span className="text-neutral-700">Capelli trattati</span>
                      <span className="font-bold text-primary-600">Fino a 5.000</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl">
                      <span className="text-neutral-700">Recupero</span>
                      <span className="font-bold text-primary-600">7-14 giorni</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl">
                      <span className="text-neutral-700">Risultato finale</span>
                      <span className="font-bold text-primary-600">6-12 mesi</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <section id="risultati" className="section-padding bg-gradient-to-b from-neutral-50 to-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-semibold mb-4">
              CASI DI SUCCESSO
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 mb-6">
              Risultati reali. Persone reali.
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              Guarda l'evoluzione dei nostri pazienti e scopri come il trapianto abbia migliorato il loro aspetto e la loro sicurezza.
            </p>
          </div>

          {/* Before/After Gallery */}
          <div className="max-w-md mx-auto mb-12">
            {beforeAfterCases.map((item, index) => (
              <div
                key={index}
                className="relative group rounded-2xl overflow-hidden shadow-xl"
              >
                <div className="aspect-[4/5] bg-gradient-to-br from-neutral-200 to-neutral-300 relative">
                  {/* Actual Before/After Image */}
                  <img 
                    src="/images/immagine%20trapianto%20prima%20e%20dopo.jpeg" 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neutral-900/90 to-transparent p-6">
                    <h3 className="text-white font-bold text-xl">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Active Case Description */}
          <div className="text-center mb-8">
            <p className="text-neutral-600 max-w-2xl mx-auto">
              {beforeAfterCases[activeBeforeAfter].description}
            </p>
          </div>

          <div className="text-center">
            <button
              onClick={() => scrollToSection('prenota')}
              className="btn-secondary"
            >
              Visualizza tutti i casi
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Doctor Section */}
      <section id="il-medico" className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
                IL MEDICO
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-900 mb-6">
                Dott. Simone Rizzo
              </h2>
              <p className="text-neutral-600 mb-6">
                Il percorso clinico è seguito dal Dott. Simone Rizzo, specializzato nel trapianto di capelli e impegnato da anni nell'accompagnare ogni paziente verso una soluzione personalizzata.
              </p>
              <p className="text-neutral-600 mb-8">
                Ogni trattamento viene progettato valutando:
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {doctorChecklist.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 bg-neutral-50 rounded-xl"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary-500 flex-shrink-0" />
                    <span className="text-neutral-700">{item}</span>
                  </div>
                ))}
              </div>

              <p className="text-neutral-600 italic border-l-4 border-secondary-500 pl-4">
                Con un approccio attento e orientato alla persona, il consulto serve prima di tutto a capire quale sia il percorso più adatto.
              </p>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary-200 to-secondary-200 rounded-3xl opacity-50 blur-xl"></div>
                <div className="relative bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl overflow-hidden">
                  <div className="aspect-[4/5] flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-32 h-32 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full mx-auto mb-6 flex items-center justify-center">
                        <Stethoscope className="w-16 h-16 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-neutral-900 mb-2">Dott. Simone Rizzo</h3>
                      <p className="text-neutral-600">Specialista in Trapianto di Capelli</p>
                      <div className="flex items-center justify-center space-x-1 mt-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-accent-400 fill-accent-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="prenota" className="section-padding bg-gradient-to-br from-neutral-900 via-primary-900 to-neutral-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500 rounded-full filter blur-3xl animate-float"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary-500 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-sm font-medium mb-8">
              <Calendar className="w-4 h-4 mr-2 text-accent-400" />
              PRENOTA IL TUO CONSULTO GRATUITO
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Il momento migliore per iniziare è quando decidi di informarti.
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              Una consulenza non ti obbliga a fare il trattamento, ma ti permette di capire in modo chiaro quali risultati puoi ottenere e quale percorso è più adatto a te.
            </p>
            <p className="text-lg text-white/90 font-semibold mb-10">
              Contattaci oggi e ricevi una valutazione iniziale gratuita.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex flex-col items-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all group"
                >
                  <item.icon className="w-8 h-8 text-primary-300 group-hover:text-primary-200 transition-colors mb-3" />
                  <span className="text-white font-medium">{item.label}</span>
                </a>
              ))}
            </div>

            <button
              onClick={() => window.open('tel:+393333748264', '_self')}
              className="inline-flex items-center justify-center px-10 py-5 text-lg font-semibold text-neutral-900 bg-white rounded-full shadow-2xl hover:shadow-white/20 hover:bg-neutral-100 transform hover:-translate-y-1 transition-all duration-300"
            >
              <Phone className="mr-3 w-6 h-6" />
              PRENOTA ORA IL CONSULTO GRATUITO
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-12">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                  <Scissors className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">
                  Trapianta<span className="text-primary-400">Me</span>
                </span>
              </div>
              <p className="text-neutral-400 max-w-md">
                Da oltre 13 anni, aiutiamo uomini e donne a ritrovare sicurezza e naturalezza attraverso trattamenti avanzati di trapianto di capelli.
              </p>
              <div className="flex items-center space-x-2 mt-4">
                <Heart className="w-4 h-4 text-accent-500" />
                <span className="text-neutral-400 text-sm">5.000+ pazienti soddisfatti</span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contatti</h4>
              <div className="space-y-3 text-neutral-400">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>+39 333 3748264</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>info@trapiantame.it</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>Via Roma 17, RM</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Orari</h4>
              <div className="space-y-3 text-neutral-400">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>Lun - Ven: 09:00 - 18:00</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>Solo su appuntamento</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-neutral-500 text-sm">
              &copy; {new Date().getFullYear()} TrapiantaMe. Tutti i diritti riservati.
            </p>
            <div className="flex items-center space-x-1 mt-4 md:mt-0">
              <Shield className="w-4 h-4 text-primary-400" />
              <span className="text-neutral-500 text-sm">Privacy Policy</span>
              <span className="text-neutral-600 mx-2">|</span>
              <span className="text-neutral-500 text-sm">Termini di Servizio</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
