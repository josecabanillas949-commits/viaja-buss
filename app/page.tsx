'use client';
import { useState, useRef } from 'react';

const WHATSAPP_NUMBER = '51987328174';

export default function ViajabussUltraProfessional() {
  // Estados del sistema
  const [bookingForm, setBookingForm] = useState({ nombre: '', telefono: '', origen: '', destino: '', fecha: '', tipo: 'VIP', piso: 1 });
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const [currentFloor, setCurrentFloor] = useState(1);
  const [parcelForm, setParcelForm] = useState({ nombre: '', telefono: '', origen: '', destino: '', descripcion: '', peso: '' });
  const [tourismForm, setTourismForm] = useState({ nombre: '', telefono: '', destino: '', fecha: '', personas: '' });
  const [contactForm, setContactForm] = useState({ nombre: '', correo: '', mensaje: '' });
  const [reportForm, setReportForm] = useState({ nombre: '', telefono: '', asunto: '', descripcion: '' });
  
  const [showParcelModal, setShowParcelModal] = useState(false);
  const [showTourismModal, setShowTourismModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showRoutesModal, setShowRoutesModal] = useState(false);
  
  const [reservedSeats, setReservedSeats] = useState([5, 8, 12, 15, 20]);
  
  const bookingSectionRef = useRef<HTMLDivElement | null>(null);

  // Función para enviar a WhatsApp
  const sendToWhatsApp = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  // Manejo de reserva de pasajes
  const handleBookingSubmit = () => {
    if (!bookingForm.nombre || !bookingForm.telefono || !bookingForm.origen || !bookingForm.destino || !bookingForm.fecha || selectedSeat === null) {
      alert('Por favor completa todos los campos y selecciona un asiento');
      return;
    }

    const message = `🚌 NUEVA RESERVA DE PASAJE\n\n` +
      `📝 Nombre: ${bookingForm.nombre}\n` +
      `📱 Teléfono: ${bookingForm.telefono}\n` +
      `📍 Origen: ${bookingForm.origen}\n` +
      `📍 Destino: ${bookingForm.destino}\n` +
      `📅 Fecha: ${bookingForm.fecha}\n` +
      `🎫 Tipo: ${bookingForm.tipo}\n` +
      `🪑 Asiento: ${selectedSeat}\n` +
      `🏢 Piso: ${bookingForm.piso}`;

    sendToWhatsApp(message);
    
    // Agregar asiento a reservados
    setReservedSeats([...reservedSeats, selectedSeat]);
    
    // Limpiar formulario
    setBookingForm({ nombre: '', telefono: '', origen: '', destino: '', fecha: '', tipo: 'VIP', piso: 1 });
    setSelectedSeat(null);
    alert('¡Reserva enviada a WhatsApp! Próximamente recibirás la confirmación.');
  };

  // Manejo de encomiendas
  const handleParcelSubmit = () => {
    if (!parcelForm.nombre || !parcelForm.telefono || !parcelForm.origen || !parcelForm.destino || !parcelForm.descripcion || !parcelForm.peso) {
      alert('Por favor completa todos los campos');
      return;
    }

    const message = `📦 NUEVA ENCOMIENDA\n\n` +
      `📝 Nombre: ${parcelForm.nombre}\n` +
      `📱 Teléfono: ${parcelForm.telefono}\n` +
      `📍 Origen: ${parcelForm.origen}\n` +
      `📍 Destino: ${parcelForm.destino}\n` +
      `📄 Descripción: ${parcelForm.descripcion}\n` +
      `⚖️ Peso aproximado: ${parcelForm.peso} kg`;

    sendToWhatsApp(message);
    setParcelForm({ nombre: '', telefono: '', origen: '', destino: '', descripcion: '', peso: '' });
    setShowParcelModal(false);
    alert('¡Encomienda registrada! Te contactaremos pronto.');
  };

  // Manejo de turismo
  const handleTourismSubmit = () => {
    if (!tourismForm.nombre || !tourismForm.telefono || !tourismForm.destino || !tourismForm.fecha || !tourismForm.personas) {
      alert('Por favor completa todos los campos');
      return;
    }

    const message = `✈️ SOLICITUD DE TURISMO PREMIUM\n\n` +
      `📝 Nombre: ${tourismForm.nombre}\n` +
      `📱 Teléfono: ${tourismForm.telefono}\n` +
      `🏖️ Destino: ${tourismForm.destino}\n` +
      `📅 Fecha: ${tourismForm.fecha}\n` +
      `👥 Personas: ${tourismForm.personas}`;

    sendToWhatsApp(message);
    setTourismForm({ nombre: '', telefono: '', destino: '', fecha: '', personas: '' });
    setShowTourismModal(false);
    alert('¡Solicitud de turismo enviada! Te contactaremos para detalles.');
  };

  // Manejo de contacto
  const handleContactSubmit = () => {
    if (!contactForm.nombre || !contactForm.correo || !contactForm.mensaje) {
      alert('Por favor completa todos los campos');
      return;
    }

    const message = `💬 NUEVO MENSAJE DE CONTACTO\n\n` +
      `📝 Nombre: ${contactForm.nombre}\n` +
      `📧 Correo: ${contactForm.correo}\n` +
      `📝 Mensaje: ${contactForm.mensaje}`;

    sendToWhatsApp(message);
    setContactForm({ nombre: '', correo: '', mensaje: '' });
    alert('¡Mensaje enviado! Te responderemos en breve.');
  };

  // Manejo de reportes
  const handleReportSubmit = () => {
    if (!reportForm.nombre || !reportForm.telefono || !reportForm.asunto || !reportForm.descripcion) {
      alert('Por favor completa todos los campos');
      return;
    }

    const message = `📋 NUEVO REPORTE\n\n` +
      `📝 Nombre: ${reportForm.nombre}\n` +
      `📱 Teléfono: ${reportForm.telefono}\n` +
      `📌 Asunto: ${reportForm.asunto}\n` +
      `📝 Descripción: ${reportForm.descripcion}`;

    sendToWhatsApp(message);
    setReportForm({ nombre: '', telefono: '', asunto: '', descripcion: '' });
    setShowReportModal(false);
    alert('¡Reporte enviado! Nos pondremos en contacto.');
  };

  // Generar asientos por piso
  const getSeatsForFloor = (floor: number) => {
    const floorStart = floor === 1 ? 1 : 21;
    const floorEnd = floor === 1 ? 20 : 40;
    return Array.from({ length: floorEnd - floorStart + 1 }, (_, i) => floorStart + i);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/images/logo-viajabuss.png"
              alt="VIAJABUSS"
              className="h-16 w-auto drop-shadow-lg"
            />

            <div>
              <h1 className="text-2xl font-black tracking-tight text-red-600">
                VIAJABUSS
              </h1>
              <p className="text-xs text-gray-500">
                Transporte Nacional Premium
              </p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-8 font-semibold text-gray-700">
            <a href="#inicio" className="hover:text-red-600 transition">Inicio</a>
            <a href="#servicios" className="hover:text-red-600 transition">Servicios</a>
            <a href="#destinos" className="hover:text-red-600 transition">Destinos</a>
            <a href="#asientos" className="hover:text-red-600 transition">Asientos</a>
            <a href="#contacto" className="hover:text-red-600 transition">Contacto</a>
          </nav>

          <button onClick={() => bookingSectionRef.current?.scrollIntoView({ behavior: 'smooth' })} className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-6 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition">
            Reservar Ahora
          </button>
        </div>
      </header>

      {/* HERO */}
      <section
        id="inicio"
        className="relative overflow-hidden min-h-screen bg-gradient-to-br from-[#f5eee8] via-[#d9e2ec] to-[#b8c6db] flex items-center pt-28"
      >
        {/* Fondo cinematográfico */}
        <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2400&auto=format&fit=crop"
            alt="Bus Fondo"
            className="absolute inset-0 w-full h-full object-cover opacity-95 animate-float saturate-[1.25] contrast-[1.12] brightness-[1.02] scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#f5eee8]/92 via-[#f5eee8]/70 to-transparent"></div>

          <div className="absolute bottom-[-120px] right-[80px] w-[700px] h-[300px] bg-blue-400/20 blur-3xl rounded-full"></div>

          <div className="absolute top-[120px] right-[250px] w-[300px] h-[300px] bg-orange-400/20 blur-3xl rounded-full"></div>
        </div>

        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-300 rounded-full blur-3xl opacity-20"></div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 bg-white/70 backdrop-blur-xl shadow-2xl rounded-full px-5 py-2 mb-8 border border-white/40">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="font-semibold text-gray-700">
                Plataforma activa 24/7
              </span>
            </div>

            <h1 className="text-6xl lg:text-8xl font-black leading-none tracking-tight mb-8 relative z-30">
              VIAJA
              <br />
              <span className="text-red-600">LEJOS</span>
              <br />
              VIAJA SEGURO
            </h1>

            <p className="text-xl text-gray-600 leading-9 max-w-2xl mb-10 relative z-30">
              Plataforma profesional de transporte terrestre,
              encomiendas y turismo nacional con sistema moderno
              de reservas, asientos inteligentes y pagos online.
            </p>

            <div className="flex flex-wrap gap-5 relative z-30">
              <button className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-8 py-5 rounded-full font-bold shadow-2xl hover:scale-105 transition text-lg">
                Comprar Pasajes
              </button>

              <button className="border-2 border-gray-300 hover:border-red-600 hover:text-red-600 px-8 py-5 rounded-full font-bold transition text-lg bg-white/70 backdrop-blur-sm">
                Ver Destinos
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-10 relative z-30 -translate-y-5">
              <div className="bg-white rounded-3xl p-6 shadow-xl text-center">
                <h3 className="text-4xl font-black text-red-600">24/7</h3>
                <p className="text-gray-500 mt-2">Atención</p>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-xl text-center">
                <h3 className="text-4xl font-black text-orange-500">100%</h3>
                <p className="text-gray-500 mt-2">Seguridad</p>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-xl text-center">
                <h3 className="text-4xl font-black text-red-700">+50</h3>
                <p className="text-gray-500 mt-2">Rutas</p>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes floatBus {
            0% {
              transform: translateY(0px);
            }

            50% {
              transform: translateY(-18px);
            }

            100% {
              transform: translateY(0px);
            }
          }

          .animate-float {
            animation: floatBus 6s ease-in-out infinite;
          }
        `}</style>
      </section>

      {/* FORMULARIO */}
      <section ref={bookingSectionRef} className="relative -mt-20 z-20 px-6">
        <div className="max-w-7xl mx-auto bg-white rounded-[40px] shadow-2xl p-10 border border-red-100">
          <h3 className="text-2xl font-bold mb-6 text-center text-red-600">Sistema de Reservas</h3>
          <div className="grid lg:grid-cols-5 gap-5">
            <input
              type="text"
              placeholder="Nombre"
              value={bookingForm.nombre}
              onChange={(e) => setBookingForm({...bookingForm, nombre: e.target.value})}
              className="border rounded-2xl px-5 py-5 outline-none focus:border-red-500"
            />

            <input
              type="text"
              placeholder="Teléfono"
              value={bookingForm.telefono}
              onChange={(e) => setBookingForm({...bookingForm, telefono: e.target.value})}
              className="border rounded-2xl px-5 py-5 outline-none focus:border-red-500"
            />

            <input
              type="text"
              placeholder="Origen"
              value={bookingForm.origen}
              onChange={(e) => setBookingForm({...bookingForm, origen: e.target.value})}
              className="border rounded-2xl px-5 py-5 outline-none focus:border-red-500"
            />

            <input
              type="text"
              placeholder="Destino"
              value={bookingForm.destino}
              onChange={(e) => setBookingForm({...bookingForm, destino: e.target.value})}
              className="border rounded-2xl px-5 py-5 outline-none focus:border-red-500"
            />

            <input
              type="date"
              value={bookingForm.fecha}
              onChange={(e) => setBookingForm({...bookingForm, fecha: e.target.value})}
              className="border rounded-2xl px-5 py-5 outline-none focus:border-red-500"
            />

            <select 
              value={bookingForm.tipo}
              onChange={(e) => setBookingForm({...bookingForm, tipo: e.target.value})}
              className="border rounded-2xl px-5 py-5 outline-none focus:border-red-500"
            >
              <option>VIP</option>
              <option>Cama</option>
              <option>Semi Cama</option>
            </select>

            <select 
              value={bookingForm.piso}
              onChange={(e) => setBookingForm({...bookingForm, piso: parseInt(e.target.value)})}
              className="border rounded-2xl px-5 py-5 outline-none focus:border-red-500"
            >
              <option value={1}>Piso 1</option>
              <option value={2}>Piso 2</option>
            </select>

            <div className="text-center py-5 rounded-2xl bg-blue-50 border border-blue-200">
              <p className="text-sm font-semibold text-blue-600">Asiento: {selectedSeat || 'No seleccionado'}</p>
            </div>

            <button 
              onClick={handleBookingSubmit}
              className="bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-2xl font-bold text-lg shadow-xl hover:scale-105 transition"
            >
              Comprar Pasaje
            </button>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="max-w-7xl mx-auto px-6 py-28">
        <div className="text-center mb-20">
          <h2 className="text-6xl font-black mb-6">
            Nuestros Servicios
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-8">
            VIAJABUSS integra tecnología moderna y atención personalizada
            para ofrecer la mejor experiencia de transporte nacional.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="bg-white rounded-[40px] overflow-hidden shadow-2xl border hover:-translate-y-3 transition duration-500">
            <img
              src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=1600&auto=format&fit=crop"
              className="h-72 w-full object-cover"
            />

            <div className="p-10">
              <h3 className="text-4xl font-black text-red-600 mb-5">
                Venta de Pasajes
              </h3>

              <p className="text-gray-600 leading-8 text-lg mb-8">
                Sistema moderno de reservas con horarios,
                rutas nacionales y selección visual de asientos.
              </p>

              <button 
                onClick={() => bookingSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-red-600 text-white px-7 py-4 rounded-full font-bold hover:bg-red-700 transition">
                Reservar
              </button>
            </div>
          </div>

          <div className="bg-white rounded-[40px] overflow-hidden shadow-2xl border hover:-translate-y-3 transition duration-500">
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1600&auto=format&fit=crop"
              className="h-72 w-full object-cover"
            />

            <div className="p-10">
              <h3 className="text-4xl font-black text-orange-500 mb-5">
                Encomiendas
              </h3>

              <p className="text-gray-600 leading-8 text-lg mb-8">
                Envíos seguros y rápidos a nivel nacional con seguimiento profesional.
              </p>

              <button 
                onClick={() => setShowParcelModal(true)}
                className="bg-orange-500 text-white px-7 py-4 rounded-full font-bold hover:bg-orange-600 transition">
                Enviar Ahora
              </button>
            </div>
          </div>

          <div className="bg-white rounded-[40px] overflow-hidden shadow-2xl border hover:-translate-y-3 transition duration-500">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop"
              className="h-72 w-full object-cover"
            />

            <div className="p-10">
              <h3 className="text-4xl font-black text-purple-600 mb-5">
                Turismo Premium
              </h3>

              <p className="text-gray-600 leading-8 text-lg mb-8">
                Descubre increíbles destinos turísticos del Perú con comodidad.
              </p>

              <button 
                onClick={() => setShowTourismModal(true)}
                className="bg-purple-600 text-white px-7 py-4 rounded-full font-bold hover:bg-purple-700 transition">
                Explorar
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ASIENTOS */}
      <section id="asientos" className="bg-gradient-to-br from-red-50 to-orange-100 py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-black mb-6">
              Sistema de Asientos
            </h2>

            <p className="text-xl text-gray-600">
              Selecciona tu asiento en tiempo real.
            </p>
          </div>

          <div className="bg-white rounded-[40px] shadow-2xl p-10 max-w-4xl mx-auto">
            <div className="flex justify-center gap-6 mb-8">
              <button 
                onClick={() => setCurrentFloor(1)}
                className={`px-8 py-4 rounded-full font-bold text-lg transition ${currentFloor === 1 ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Piso 1 (1-20)
              </button>
              <button 
                onClick={() => setCurrentFloor(2)}
                className={`px-8 py-4 rounded-full font-bold text-lg transition ${currentFloor === 2 ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Piso 2 (21-40)
              </button>
            </div>

            <div className="grid grid-cols-5 gap-4">
              {getSeatsForFloor(currentFloor).map((seat) => {
                const isOccupied = reservedSeats.includes(seat);
                const isSelected = selectedSeat === seat;

                return (
                  <button
                    key={seat}
                    onClick={() => !isOccupied && setSelectedSeat(seat)}
                    disabled={isOccupied}
                    className={
                      `
                        p-4 rounded-2xl font-black text-lg transition-all duration-300 shadow-lg
                        ${
                          isOccupied
                            ? "bg-red-500 text-white cursor-not-allowed"
                            : isSelected 
                            ? "bg-blue-500 text-white scale-110 ring-4 ring-blue-200"
                            : "bg-green-500 hover:bg-green-600 hover:scale-105 text-white"
                        }
                      `}
                  >
                    {seat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-8 justify-center mt-10 text-lg font-semibold">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded bg-green-500"></div>
                Libre
              </div>

              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded bg-red-500"></div>
                Ocupado
              </div>

              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded bg-blue-500"></div>
                Seleccionado
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DASHBOARD */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <div className="text-center mb-20">
          <h2 className="text-6xl font-black mb-6">
            Panel Administrativo
          </h2>

          <p className="text-xl text-gray-600">
            Gestión profesional de la plataforma.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          <div 
            onClick={() => bookingSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-br from-white via-orange-50 to-red-50 border border-orange-100 rounded-[35px] p-10 shadow-2xl hover:-translate-y-2 transition duration-300 cursor-pointer">
            <h3 className="text-3xl font-black text-red-600 mb-4">
              Reservas
            </h3>

            <p className="text-gray-600 leading-7">
              Gestión de reservas de pasajes y visualización de todas las transacciones.
            </p>
          </div>

          <div 
            onClick={() => setShowParcelModal(true)}
            className="bg-gradient-to-br from-white via-orange-50 to-red-50 border border-orange-100 rounded-[35px] p-10 shadow-2xl hover:-translate-y-2 transition duration-300 cursor-pointer">
            <h3 className="text-3xl font-black text-orange-500 mb-4">
              Encomiendas
            </h3>

            <p className="text-gray-600 leading-7">
              Gestión avanzada del módulo de encomiendas y envíos nacionales.
            </p>
          </div>

          <div 
            onClick={() => setShowRoutesModal(true)}
            className="bg-gradient-to-br from-white via-orange-50 to-red-50 border border-orange-100 rounded-[35px] p-10 shadow-2xl hover:-translate-y-2 transition duration-300 cursor-pointer">
            <h3 className="text-3xl font-black text-purple-600 mb-4">
              Rutas y Horarios
            </h3>

            <p className="text-gray-600 leading-7">
              Visualiza todas las rutas nacionales, departamentos y horarios de atención.
            </p>
          </div>

          <div 
            onClick={() => setShowReportModal(true)}
            className="bg-gradient-to-br from-white via-orange-50 to-red-50 border border-orange-100 rounded-[35px] p-10 shadow-2xl hover:-translate-y-2 transition duration-300 cursor-pointer">
            <h3 className="text-3xl font-black text-blue-600 mb-4">
              Reportes
            </h3>

            <p className="text-gray-600 leading-7">
              Envía reportes, sugerencias y consultas a nuestro equipo de soporte.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section
        id="contacto"
        className="bg-gradient-to-br from-gray-900 to-black text-white py-28 px-6"
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-6xl font-black mb-10">
              Contacto
            </h2>

            <div className="space-y-6 text-xl">
              <p>📍 28 de Julio 1519 la victoria — Lima</p>
              <p>📞 +51 987 328 174</p>
              <p>✉️ contacto@viajabuss.com</p>
              <p>🕒 Atención 24 horas</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-[40px] p-10">
            <h3 className="text-4xl font-black mb-8">
              Envíanos un mensaje
            </h3>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Nombre"
                value={contactForm.nombre}
                onChange={(e) => setContactForm({...contactForm, nombre: e.target.value})}
                className="w-full bg-white/10 border border-white/10 rounded-2xl p-5 outline-none text-white placeholder-gray-300"
              />

              <input
                type="email"
                placeholder="Correo"
                value={contactForm.correo}
                onChange={(e) => setContactForm({...contactForm, correo: e.target.value})}
                className="w-full bg-white/10 border border-white/10 rounded-2xl p-5 outline-none text-white placeholder-gray-300"
              />

              <textarea
                placeholder="Mensaje"
                rows={5}
                value={contactForm.mensaje}
                onChange={(e) => setContactForm({...contactForm, mensaje: e.target.value})}
                className="w-full bg-white/10 border border-white/10 rounded-2xl p-5 outline-none text-white placeholder-gray-300"
              ></textarea>

              <button 
                onClick={handleContactSubmit}
                className="w-full bg-gradient-to-r from-red-600 to-orange-500 py-5 rounded-2xl font-black text-lg hover:scale-105 transition">
                Enviar Mensaje
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-10 border-t border-white/10 text-center">
        <h3 className="text-3xl font-black text-red-600 mb-4">
          VIAJABUSS
        </h3>

        <p className="text-gray-400 mb-2">
          Plataforma profesional de transporte nacional.
        </p>

        <p className="text-gray-500 text-sm">
          © 2026 VIAJABUSS EIRL — Todos los derechos reservados.
        </p>
      </footer>

      {/* MODAL ENCOMIENDAS */}
      {showParcelModal && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-6">
          <div className="bg-white rounded-[40px] shadow-2xl p-10 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-4xl font-black text-orange-500">📦 Envío de Encomiendas</h2>
              <button onClick={() => setShowParcelModal(false)} className="text-3xl font-bold text-gray-500 hover:text-gray-700">✕</button>
            </div>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Nombre"
                value={parcelForm.nombre}
                onChange={(e) => setParcelForm({...parcelForm, nombre: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
              />

              <input
                type="text"
                placeholder="Teléfono"
                value={parcelForm.telefono}
                onChange={(e) => setParcelForm({...parcelForm, telefono: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
              />

              <input
                type="text"
                placeholder="Origen"
                value={parcelForm.origen}
                onChange={(e) => setParcelForm({...parcelForm, origen: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
              />

              <input
                type="text"
                placeholder="Destino"
                value={parcelForm.destino}
                onChange={(e) => setParcelForm({...parcelForm, destino: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
              />

              <textarea
                placeholder="Descripción del paquete"
                value={parcelForm.descripcion}
                onChange={(e) => setParcelForm({...parcelForm, descripcion: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
                rows={4}
              ></textarea>

              <input
                type="text"
                placeholder="Peso aproximado (kg)"
                value={parcelForm.peso}
                onChange={(e) => setParcelForm({...parcelForm, peso: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-orange-500"
              />

              <div className="flex gap-4">
                <button 
                  onClick={handleParcelSubmit}
                  className="flex-1 bg-orange-500 text-white py-4 rounded-2xl font-bold hover:bg-orange-600 transition">
                  Enviar Encomienda
                </button>
                <button 
                  onClick={() => setShowParcelModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-4 rounded-2xl font-bold hover:bg-gray-400 transition">
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL TURISMO */}
      {showTourismModal && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-6">
          <div className="bg-white rounded-[40px] shadow-2xl p-10 max-w-2xl w-full">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-4xl font-black text-purple-600">✈️ Turismo Premium</h2>
              <button onClick={() => setShowTourismModal(false)} className="text-3xl font-bold text-gray-500 hover:text-gray-700">✕</button>
            </div>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Nombre"
                value={tourismForm.nombre}
                onChange={(e) => setTourismForm({...tourismForm, nombre: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
              />

              <input
                type="text"
                placeholder="Teléfono"
                value={tourismForm.telefono}
                onChange={(e) => setTourismForm({...tourismForm, telefono: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
              />

              <input
                type="text"
                placeholder="Destino turístico"
                value={tourismForm.destino}
                onChange={(e) => setTourismForm({...tourismForm, destino: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
              />

              <input
                type="date"
                value={tourismForm.fecha}
                onChange={(e) => setTourismForm({...tourismForm, fecha: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
              />

              <input
                type="number"
                placeholder="Cantidad de personas"
                value={tourismForm.personas}
                onChange={(e) => setTourismForm({...tourismForm, personas: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
              />

              <div className="flex gap-4">
                <button 
                  onClick={handleTourismSubmit}
                  className="flex-1 bg-purple-600 text-white py-4 rounded-2xl font-bold hover:bg-purple-700 transition">
                  Solicitar Tour
                </button>
                <button 
                  onClick={() => setShowTourismModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-4 rounded-2xl font-bold hover:bg-gray-400 transition">
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL REPORTES */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-6">
          <div className="bg-white rounded-[40px] shadow-2xl p-10 max-w-2xl w-full">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-4xl font-black text-blue-600">📋 Enviar Reporte</h2>
              <button onClick={() => setShowReportModal(false)} className="text-3xl font-bold text-gray-500 hover:text-gray-700">✕</button>
            </div>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Nombre"
                value={reportForm.nombre}
                onChange={(e) => setReportForm({...reportForm, nombre: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
              />

              <input
                type="text"
                placeholder="Teléfono"
                value={reportForm.telefono}
                onChange={(e) => setReportForm({...reportForm, telefono: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
              />

              <input
                type="text"
                placeholder="Asunto"
                value={reportForm.asunto}
                onChange={(e) => setReportForm({...reportForm, asunto: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
              />

              <textarea
                placeholder="Descripción del reporte"
                value={reportForm.descripcion}
                onChange={(e) => setReportForm({...reportForm, descripcion: e.target.value})}
                className="w-full border rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
                rows={5}
              ></textarea>

              <div className="flex gap-4">
                <button 
                  onClick={handleReportSubmit}
                  className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition">
                  Enviar Reporte
                </button>
                <button 
                  onClick={() => setShowReportModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-4 rounded-2xl font-bold hover:bg-gray-400 transition">
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL RUTAS Y HORARIOS */}
      {showRoutesModal && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-6">
          <div className="bg-white rounded-[40px] shadow-2xl p-10 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-4xl font-black text-purple-600">🗺️ Rutas y Horarios</h2>
              <button onClick={() => setShowRoutesModal(false)} className="text-3xl font-bold text-gray-500 hover:text-gray-700">✕</button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-red-50 rounded-3xl p-8 border-2 border-red-300">
                <h3 className="text-2xl font-bold text-red-600 mb-4">📍 Departamentos</h3>
                <ul className="space-y-3 text-gray-700 font-semibold">
                  <li>✓ Lima - Metropolitana</li>
                  <li>✓ Arequipa - Región Sur</li>
                  <li>✓ Cusco - Región Andina</li>
                  <li>✓ Trujillo - Región Norte</li>
                  <li>✓ Iquitos - Región Selva</li>
                  <li>✓ Pucallpa - Región Este</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-3xl p-8 border-2 border-orange-300">
                <h3 className="text-2xl font-bold text-orange-600 mb-4">🚌 Rutas Nacionales</h3>
                <ul className="space-y-3 text-gray-700 font-semibold">
                  <li>✓ Lima - Arequipa (18h)</li>
                  <li>✓ Lima - Cusco (22h)</li>
                  <li>✓ Lima - Trujillo (8h)</li>
                  <li>✓ Arequipa - Puno (5h)</li>
                  <li>✓ Cusco - Pucallpa (24h)</li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-3xl p-8 border-2 border-blue-300">
                <h3 className="text-2xl font-bold text-blue-600 mb-4">🕒 Atención</h3>
                <ul className="space-y-3 text-gray-700 font-semibold">
                  <li>✓ 24/7 - Atención Permanente</li>
                  <li>✓ Domingos y Feriados</li>
                  <li>✓ Soporte Técnico</li>
                  <li>✓ Emergencias</li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-3xl p-8 border-2 border-green-300">
                <h3 className="text-2xl font-bold text-green-600 mb-4">🌐 Servicio</h3>
                <ul className="space-y-3 text-gray-700 font-semibold">
                  <li>✓ Cobertura Nacional</li>
                  <li>✓ Transporte Premium</li>
                  <li>✓ Encomiendas Seguras</li>
                  <li>✓ Turismo Especializado</li>
                </ul>
              </div>
            </div>

            <button 
              onClick={() => setShowRoutesModal(false)}
              className="w-full bg-purple-600 text-white py-4 rounded-2xl font-bold hover:bg-purple-700 transition mt-8">
              Cerrar
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes floatBus {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-18px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        .animate-float {
          animation: floatBus 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
