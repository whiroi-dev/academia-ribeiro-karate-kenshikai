import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Clock,
  Shield,
  Users,
  Award,
  Star,
  ChevronRight,
  ChevronLeft,
  Calendar,
  MessageCircle,
  Send,
  Sun,
  Moon,
  CheckCircle,
  HelpCircle,
} from "lucide-react";

// --- Componentes ---

// Novo Componente: Modal de Agendamento (Otimizado para Conversão)
const BookingModal = ({ isOpen, onClose }) => {
  const [name, setName] = useState("");
  const [shift, setShift] = useState("Noite"); // Padrão mais comum

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // CORREÇÃO: Usando .trim() para remover espaços extras que quebram o negrito do WhatsApp
    const cleanName = name.trim();

    // Formata a mensagem para o WhatsApp com mais detalhes para o Sensei
    const message = `Olá! Me chamo *${cleanName}*.\n\nGostaria de garantir minha vaga para uma *Aula Experimental Gratuita*.\nTenho preferência pelo horário da: *${shift}*.\n\nAguardo confirmação!`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/5567991593131?text=${encodedMessage}`;

    // Abre o WhatsApp e fecha o modal
    window.open(whatsappUrl, "_blank");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop com blur */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Conteúdo do Modal */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative z-10 overflow-hidden animate-fade-in-up transform transition-all scale-100 border-t-4 border-red-600">
        {/* Header Focado em Benefício */}
        <div className="bg-gray-50 p-6 border-b border-gray-100 text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-red-600 transition-colors"
          >
            <X size={24} />
          </button>

          <div className="flex justify-center mb-2">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  size={16}
                  className="text-yellow-400 fill-yellow-400"
                />
              ))}
            </div>
          </div>

          <h3 className="text-2xl font-extrabold text-gray-900 leading-tight">
            Aula Experimental <span className="text-red-700">100% Grátis</span>
          </h3>
          <p className="text-gray-500 text-sm mt-2">
            Sem compromisso. Comece sua jornada hoje.
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* Gatilho de Escassez */}
          <div className="bg-red-50 border border-red-100 rounded-lg p-3 flex items-start gap-3">
            <div className="bg-red-100 p-1 rounded-full text-red-600 mt-0.5">
              <Clock size={16} />
            </div>
            <div>
              <p className="text-sm font-bold text-red-800">
                Vagas limitadas para este mês.
              </p>
              <p className="text-xs text-red-600">
                Garanta a sua antes que a turma lote.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Qual seu nome?
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all font-medium text-gray-900 placeholder-gray-400"
                placeholder="Digite seu nome completo..."
              />
            </div>

            {/* Seleção de Turno (Engajamento) */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Preferência de Horário:
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setShift("Manhã/Tarde")}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center transition-all ${
                    shift === "Manhã/Tarde"
                      ? "border-red-600 bg-red-50 text-red-700 ring-1 ring-red-600"
                      : "border-gray-200 text-gray-500 hover:border-red-200"
                  }`}
                >
                  <Sun size={24} className="mb-1" />
                  <span className="text-sm font-bold">Dia</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShift("Noite")}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center transition-all ${
                    shift === "Noite"
                      ? "border-red-600 bg-red-50 text-red-700 ring-1 ring-red-600"
                      : "border-gray-200 text-gray-500 hover:border-red-200"
                  }`}
                >
                  <Moon size={24} className="mb-1" />
                  <span className="text-sm font-bold">Noite</span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-green-700/30 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 text-lg group"
            >
              <span>Garantir Minha Vaga</span>
              <ChevronRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </form>

          <div className="text-center">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">
              <Shield size={10} className="inline mr-1" /> Seus dados estão
              seguros
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Navbar = ({ onOpenModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#home" },
    { name: "História & Linhagem", href: "#history" },
    { name: "Benefícios", href: "#benefits" },
    { name: "Horários", href: "#schedule" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo Area */}
        <div className="flex items-center space-x-3">
          <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center overflow-hidden border-2 border-red-700">
            <img
              src="https://kenshikaidobrasil.web.app/assets/img/hero/hero-img-1.png"
              alt="Logo Kenshi-Kai"
            />
          </div>
          <span
            className={`font-bold text-xl md:text-2xl ${
              scrolled ? "text-gray-900" : "text-white drop-shadow-md"
            }`}
          >
            Academia Ribeiro
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`font-medium hover:text-red-600 transition-colors ${
                scrolled ? "text-gray-700" : "text-white drop-shadow-sm"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Button Desktop */}
        <div className="hidden md:block">
          <button
            onClick={onOpenModal}
            className="bg-red-700 hover:bg-red-800 text-white px-5 py-2 rounded-full font-bold transition-transform transform hover:scale-105 shadow-lg"
          >
            Agendar Aula
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gray-800 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X
              size={28}
              className={scrolled ? "text-gray-900" : "text-white"}
            />
          ) : (
            <Menu
              size={28}
              className={scrolled ? "text-gray-900" : "text-white"}
            />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-xl absolute top-full left-0 w-full flex flex-col py-4 px-6 space-y-4 animate-fade-in-down">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-800 font-medium hover:text-red-700 border-b border-gray-100 pb-2"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              onOpenModal();
            }}
            className="bg-red-700 text-white text-center py-3 rounded-lg font-bold w-full"
          >
            Agendar Aula Experimental
          </button>
        </div>
      )}
    </nav>
  );
};

const Hero = ({ onOpenModal }) => {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center bg-gray-900 overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555597673-b21d5c935865?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
          alt="Dojo Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30"></div>
      </div>

      <div className="container mx-auto px-4 z-10 text-center text-white mt-16">
        <div className="inline-block mb-4 px-3 py-1 border border-red-500 rounded-full text-red-400 text-sm tracking-widest uppercase font-semibold bg-black/50 backdrop-blur-sm">
          Kenshi-Kai do Brasil
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tight">
          Tradição, Disciplina <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">
            e Respeito
          </span>
        </h1>
        <p className="text-lg md:text-2xl mb-10 text-gray-300 max-w-2xl mx-auto font-light">
          Sob a liderança do Shihan Marcos Ribeiro. Formando campeões na vida e
          no tatame desde 1999.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={onOpenModal}
            className="bg-red-700 hover:bg-red-800 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-red-900/50 flex items-center justify-center gap-2"
          >
            Agendar Aula Grátis <ChevronRight size={20} />
          </button>
          <a
            href="#history"
            className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center"
          >
            Conhecer Nossa História
          </a>
        </div>
      </div>
    </section>
  );
};

const HistorySection = () => {
  return (
    <section id="history" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossa Linhagem e História
          </h2>
          <div className="w-24 h-1 bg-red-700 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            O Karate não é apenas um esporte, é um legado passado de mestre para
            discípulo através de gerações.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <div className="border-l-4 border-red-700 pl-6 py-2">
              <h3 className="text-xl font-bold text-gray-900">A Origem</h3>
              <p>
                Tudo começa com o Grande Mestre{" "}
                <strong className="text-red-800">Mabuni Kenwa</strong>, fundador
                do estilo <em>Shitô-Ryu</em>, um dos estilos mais tradicionais e
                respeitados do mundo, combinando força e fluidez.
              </p>
            </div>

            <div className="border-l-4 border-gray-300 pl-6 py-2">
              <h3 className="text-xl font-bold text-gray-900">
                Os Mestres no Japão
              </h3>
              <p>
                A linhagem seguiu através de mestres notáveis formados na
                Universidade de Osaka, como <strong>Makoto Tokai</strong> e o
                Mestre <strong>Yoshinori Okumoto</strong> (formado pela
                Universidade Shodai de Osaka), reconhecido por sua excelência
                técnica tanto na luta em pé quanto no solo.
              </p>
            </div>

            <div className="border-l-4 border-gray-300 pl-6 py-2">
              <h3 className="text-xl font-bold text-gray-900">
                A Chegada ao Brasil
              </h3>
              <p>
                A chama do Kenshi-Kai chegou ao Brasil através de{" "}
                <strong>Jorge Shimizu</strong> (Dourados-MS), o primeiro faixa
                preta formado no país. O legado continuou com{" "}
                <strong>Sérgio Tabosa</strong>, o segundo faixa preta formado,
                atualmente 5º Dan e Presidente da Organização Kenshi-Kai do
                Brasil.
              </p>
            </div>

            <div className="border-l-4 border-red-700 pl-6 py-2 bg-red-50 rounded-r-lg">
              <h3 className="text-xl font-bold text-gray-900">
                A Fundação da Academia Ribeiro
              </h3>
              <p>
                Discípulo direto de Sérgio Tabosa, o{" "}
                <strong>Shihan Marcos Antônio Alves Ribeiro</strong> (Faixa
                Preta 5º Dan) fundou a Academia Ribeiro em{" "}
                <strong>20 de abril de 1999</strong>. Desde então, a academia
                tem sido um pilar de educação marcial e cidadania em Campo
                Grande.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-red-100 rounded-full z-0 opacity-50"></div>
            <div className="absolute bottom-0 left-0 -ml-4 -mb-4 w-32 h-32 bg-gray-100 rounded-full z-0 opacity-50"></div>
            <img
              src="https://s2-monet.glbimg.com/OrQR1_nOMCQEX2f5F9pSfC8hbvI=/0x0:1600x1085/1000x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_e7c91519bbbb4fadb4e509085746275d/internal_photos/bs/2024/A/u/jd2cANQbyO2AewS9jkwA/pat-morita-ralph-macchio-publicity-still-karate-kid.webp"
              alt="Mestre de Karate em meditação"
              className="relative z-10 rounded-lg shadow-2xl w-full object-cover h-[500px]"
            />
            <div className="absolute bottom-6 left-6 z-20 bg-white p-4 rounded shadow-lg max-w-xs border-l-4 border-red-700">
              <p className="text-sm font-bold text-gray-800">
                "Karate começa e termina com respeito."
              </p>
              <p className="text-xs text-gray-500 mt-1">- Funakoshi Gichin</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const BenefitsSection = () => {
  const benefits = [
    {
      title: "Para Crianças",
      description:
        "Desenvolve disciplina, foco, coordenação motora e respeito aos mais velhos e colegas.",
      icon: <Star className="w-10 h-10 text-yellow-500" />,
      features: [
        "Disciplina e Foco",
        "Coordenação Motora",
        "Respeito e Socialização",
      ],
    },
    {
      title: "Para Adultos",
      description:
        "Defesa pessoal eficiente, condicionamento físico completo e alívio do estresse diário.",
      icon: <Shield className="w-10 h-10 text-red-700" />,
      features: [
        "Defesa Pessoal",
        "Condicionamento Físico",
        "Alívio do Estresse",
      ],
    },
  ];

  return (
    <section id="benefits" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Por que treinar conosco?
          </h2>
          <div className="w-24 h-1 bg-red-700 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-red-700"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gray-100 rounded-full">{item.icon}</div>
                <h3 className="text-2xl font-bold text-gray-800">
                  {item.title}
                </h3>
              </div>
              <p className="text-gray-600 mb-6">{item.description}</p>
              <ul className="space-y-3">
                {item.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SenseiProfile = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/3">
            <div className="aspect-[3/4] bg-gray-700 rounded-lg overflow-hidden shadow-2xl relative group">
              <img
                src="https://cdn6.campograndenews.com.br/uploads/noticias/2022/03/14/3r4r5jo2j604g.jpeg"
                alt="Shihan Marcos Ribeiro"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <p className="text-white font-bold text-center">
                  Shihan Marcos Ribeiro
                </p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-2/3 space-y-6">
            <h2 className="text-4xl font-bold text-red-500">
              Shihan Marcos Ribeiro
            </h2>
            <h3 className="text-2xl font-semibold">
              Fundador & Professor Chefe - 5º Dan
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Com mais de duas décadas dedicadas ao ensino do Karate Kenshi-Kai,
              o Shihan Marcos Ribeiro carrega a responsabilidade de transmitir
              os valores autênticos das artes marciais. Formado por Sérgio
              Tabosa, ele fundou a Academia Ribeiro em 1999 com a missão de
              formar cidadãos de bem através do caminho do guerreiro.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <Award className="text-yellow-500 mb-2" />
                <h4 className="font-bold">5º Dan</h4>
                <p className="text-sm text-gray-400">Graduação Kenshi-Kai</p>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <Calendar className="text-blue-500 mb-2" />
                <h4 className="font-bold">1999</h4>
                <p className="text-sm text-gray-400">Fundação da Academia</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ScheduleLocation = () => {
  return (
    <section id="schedule" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Schedule */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Clock className="text-red-700" /> Horários de Treino
            </h3>
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-4 font-semibold text-gray-700 border-b">
                      Turma
                    </th>
                    <th className="p-4 font-semibold text-gray-700 border-b">
                      Dias
                    </th>
                    <th className="p-4 font-semibold text-gray-700 border-b">
                      Horário
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr>
                    <td className="p-4 text-gray-600">Infantil (Iniciante)</td>
                    <td className="p-4 text-gray-600">Seg / Qua / Sex</td>
                    <td className="p-4 font-medium text-red-700">
                      18:00 - 19:00
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 text-gray-600">Infantil (Avançado)</td>
                    <td className="p-4 text-gray-600">Ter / Qui</td>
                    <td className="p-4 font-medium text-red-700">
                      18:00 - 19:30
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 text-gray-600">Adultos</td>
                    <td className="p-4 text-gray-600">Seg à Sex</td>
                    <td className="p-4 font-medium text-red-700">
                      19:30 - 21:00
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 text-gray-600">Competição</td>
                    <td className="p-4 text-gray-600">Sábado</td>
                    <td className="p-4 font-medium text-red-700">
                      09:00 - 11:00
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="text-red-700" /> Localização
              </h3>
              <p className="text-gray-600 mb-2">
                Rua Bom Jesus, nº 584, Vila Nogueira
              </p>
              <p className="text-gray-600 mb-4">Campo Grande / MS</p>
              <a
                href="https://maps.google.com/?q=Rua+Bom+Jesus,+584,+Vila+Nogueira,+Campo+Grande+MS"
                target="_blank"
                rel="noreferrer"
                className="text-red-700 font-semibold hover:underline flex items-center gap-1"
              >
                Abrir no Google Maps <ChevronRight size={16} />
              </a>
            </div>
          </div>

          {/* Map Visual Placeholder */}
          <div className="h-full min-h-[400px] bg-gray-200 rounded-xl overflow-hidden relative shadow-inner">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3738.086395568461!2d-54.603310024765795!3d-20.461579781050215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9486e8a6a57d079d%3A0x7d25e0c50a000000!2sR.%20Bom%20Jesus%2C%20584%20-%20Vila%20Nogueira%2C%20Campo%20Grande%20-%20MS%2C%2079051-680!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Mapa Academia Ribeiro"
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

// Novo Componente: Testimonials (Carousel)
const Testimonials = () => {
  const testimonials = [
    {
      name: "Ana Paula",
      role: "Mãe de Aluno",
      text: "Meu filho mudou completamente o comportamento em casa e na escola. A disciplina ensinada pelo Sensei Marcos é incrível.",
    },
    {
      name: "Carlos Eduardo",
      role: "Aluno Adulto",
      text: "Procurava apenas uma atividade física, mas encontrei uma família e um estilo de vida. O Kenshi-Kai é transformador.",
    },
    {
      name: "Ricardo Santos",
      role: "Ex-Aluno",
      text: "Treinei por 5 anos e os valores que aprendi na Academia Ribeiro carrego comigo na minha carreira profissional hoje.",
    },
    {
      name: "Juliana Mendes",
      role: "Mãe de Aluno",
      text: "As notas do Pedro melhoraram muito depois que ele começou a treinar. O foco que ele aprendeu no tatame levou para a sala de aula.",
    },
    {
      name: "Roberto Almeida",
      role: "Pai de Aluno",
      text: "A timidez da minha filha desapareceu. Hoje ela é uma criança muito mais confiante e segura de si.",
    },
    {
      name: "Fernanda Lima",
      role: "Aluna Adulta",
      text: "Como mulher, queria aprender defesa pessoal. Aqui encontrei um ambiente seguro, respeitoso e muito técnico.",
    },
    {
      name: "Lucas Oliveira",
      role: "Competidor",
      text: "A preparação para campeonatos aqui é de outro nível. O Sensei Marcos sabe exatamente como extrair o melhor de nós.",
    },
    {
      name: "Patricia Souza",
      role: "Mãe de Aluno",
      text: "O respeito aos mais velhos que eles ensinam é algo que faltava na educação de hoje. Sou muito grata à Academia Ribeiro.",
    },
    {
      name: "Marcelo Costa",
      role: "Aluno Adulto",
      text: "Chego estressado do trabalho e saio renovado. É a minha terapia semanal. Recomendo para todos.",
    },
    {
      name: "Camila Rocha",
      role: "Aluna",
      text: "Fiz amizades aqui que vou levar para a vida toda. O clima de camaradagem entre os alunos é sensacional.",
    },
    {
      name: "Gustavo Pereira",
      role: "Pai de Aluno",
      text: "Impressionante como a coordenação motora do meu filho evoluiu em poucos meses. O método Kenshi-Kai funciona mesmo.",
    },
    {
      name: "Beatriz Silva",
      role: "Mãe de Aluno",
      text: "Excelente estrutura e localização. Me sinto tranquila deixando meu filho treinar com profissionais tão qualificados.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(window.innerWidth >= 768 ? 3 : 1);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex, itemsPerPage]);

  const handleNext = () => {
    setCurrentIndex((prev) => {
      const maxIndex = testimonials.length - itemsPerPage;
      return prev >= maxIndex ? 0 : prev + 1;
    });
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => {
      const maxIndex = testimonials.length - itemsPerPage;
      return prev <= 0 ? maxIndex : prev - 1;
    });
  };

  return (
    <section className="py-20 bg-red-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          O que dizem nossos alunos
        </h2>

        <div className="relative">
          {/* Carousel Viewport */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${
                  currentIndex * (100 / itemsPerPage)
                }%)`,
              }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="w-full md:w-1/3 flex-shrink-0 px-4"
                  style={{ flexBasis: `${100 / itemsPerPage}%` }}
                >
                  <div className="bg-red-800/50 p-8 rounded-xl backdrop-blur-sm border border-red-700 h-full flex flex-col justify-between shadow-lg">
                    <div>
                      <div className="flex gap-1 mb-4 text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={18} fill="currentColor" />
                        ))}
                      </div>
                      <p className="italic mb-6 text-gray-100 leading-relaxed text-lg">
                        "{t.text}"
                      </p>
                    </div>
                    <div>
                      <p className="font-bold text-xl">{t.name}</p>
                      <p className="text-sm text-red-200 uppercase tracking-wider font-semibold">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-white/10 hover:bg-white/20 p-3 rounded-full backdrop-blur-md transition-all text-white border border-white/20 hover:scale-110 z-20"
            aria-label="Depoimento Anterior"
          >
            <ChevronLeft size={32} />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-white/10 hover:bg-white/20 p-3 rounded-full backdrop-blur-md transition-all text-white border border-white/20 hover:scale-110 z-20"
            aria-label="Próximo Depoimento"
          >
            <ChevronRight size={32} />
          </button>
        </div>

        {/* Dots Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: testimonials.length - itemsPerPage + 1 }).map(
            (_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentIndex === idx
                    ? "bg-white w-6"
                    : "bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Ir para slide ${idx + 1}`}
              />
            )
          )}
        </div>
      </div>
    </section>
  );
};

const ContactFooter = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleFooterSubmit = (e) => {
    e.preventDefault();
    // CORREÇÃO: Usando .trim() para remover espaços extras também no rodapé
    const cleanName = name.trim();
    const cleanMessage = message.trim();

    const text = `Olá, me chamo *${cleanName}*. ${
      cleanMessage
        ? `Gostaria de tirar uma dúvida: ${cleanMessage}`
        : "Gostaria de mais informações sobre a academia."
    }`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/5567991593131?text=${encoded}`, "_blank");
  };

  // Perguntas Rápidas (Chips)
  const quickQuestions = [
    "Qual o valor da mensalidade?",
    "Aceitam crianças de qual idade?",
    "Quais os horários disponíveis?",
    "Onde fica a academia?",
    "Gostaria de agendar uma visita",
  ];

  return (
    <footer
      id="contact"
      className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
          {/* Lado Esquerdo: Info */}
          <div className="md:w-1/2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center overflow-hidden border border-red-700">
                <img
                  src="https://kenshikaidobrasil.web.app/assets/img/hero/hero-img-1.png"
                  alt="Logo Footer"
                  className="h-10 w-10 object-contain"
                />
              </div>
              <span className="text-3xl font-bold text-white">
                Academia Ribeiro
              </span>
            </div>
            <p className="max-w-sm mb-8 text-lg">
              Formando caráter e ensinando defesa pessoal através do tradicional
              Karate Kenshi-Kai desde 1999.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="text-white font-bold mb-2 uppercase tracking-wider text-sm">
                  Contato
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2 hover:text-white transition-colors">
                    <Phone size={16} className="text-red-500" /> (67) 99159-3131
                  </li>
                  <li className="flex items-center gap-2 hover:text-white transition-colors">
                    <Mail size={16} className="text-red-500" />{" "}
                    contato@academiaribeiro.com
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-2 uppercase tracking-wider text-sm">
                  Endereço
                </h4>
                <p className="text-sm">
                  Rua Bom Jesus, nº 584
                  <br />
                  Vila Nogueira, Campo Grande/MS
                </p>
              </div>
            </div>
          </div>

          {/* Lado Direito: Formulário de Dúvidas */}
          <div className="md:w-1/2 w-full">
            <form
              onSubmit={handleFooterSubmit}
              className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-xl relative"
            >
              <h4 className="text-white font-bold mb-4 flex items-center gap-2 text-xl">
                <HelpCircle className="text-green-500" /> Ficou com alguma
                dúvida?
              </h4>
              <p className="text-sm text-gray-400 mb-4">
                Escolha um assunto ou digite sua pergunta:
              </p>

              {/* Chips de Perguntas Rápidas */}
              <div className="flex flex-wrap gap-2 mb-5">
                {quickQuestions.map((q, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setMessage(q)}
                    className={`text-xs py-1.5 px-3 rounded-full transition-all border ${
                      message === q
                        ? "bg-green-600 text-white border-green-500 shadow-md"
                        : "bg-gray-700 text-gray-300 border-gray-600 hover:bg-gray-600"
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Seu Nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-600 text-white px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all placeholder-gray-500"
                    required
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Sua mensagem aparecerá aqui..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-600 text-white px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none h-24 resize-none transition-all placeholder-gray-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg hover:shadow-green-900/50 flex items-center justify-center gap-2 transform hover:-translate-y-1"
                >
                  <Send size={18} /> Enviar Mensagem no WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="text-center mt-12 pt-8 border-t border-gray-800 text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center">
          <p>
            &copy; {new Date().getFullYear()} Academia Ribeiro. Todos os
            direitos reservados.
          </p>
          <div className="mt-2 md:mt-0 space-x-4">
            <span>CNPJ: 03.100.217/0001-61</span>
            <span>Fundação: 20/04/1999</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- App Principal ---

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="font-sans antialiased text-gray-900 bg-white selection:bg-red-200">
      <Navbar onOpenModal={() => setIsModalOpen(true)} />
      <Hero onOpenModal={() => setIsModalOpen(true)} />
      <HistorySection />
      <BenefitsSection />
      <SenseiProfile />
      <Testimonials />
      <ScheduleLocation />
      <ContactFooter />
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default App;
