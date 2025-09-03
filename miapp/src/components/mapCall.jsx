import React, { useEffect, useMemo, useRef, useState } from "react";
import { Mail, Phone, Users, FileText, X, ChevronRight } from "lucide-react";

const ORGS = [
  {
    id: "unam",
    nombre: "UNIVERSIDAD AUTÓNOMA DE MÉXICO",
    siglas: "UNAM",
    direccion: "Ciudad Universitaria, Coyoacán (-99.1860, 19.3320)",
    descripcion: "Descripción corta",
    correo: "ejemplo1@gmail.com",
    telefono: "23321232123131",
    integrantes: 3,
    publicaciones: 0,
    miembrosActivos: 8,
    foto: "https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=400&h=400&fit=crop&crop=center",
    coords: [-99.1860, 19.3320],
  },
  {
    id: "tec",
    nombre: "INSTITUTO TECNOLÓGICO Y DE ESTUDIOS SUPERIORES DE MONTERREY",
    siglas: "ITESM",
    direccion: "Av. Eugenio Garza Sada Sur, Monterrey (-100.2892, 25.6866)",
    descripcion: "Descripción corta",
    correo: "admision@tec.mx",
    telefono: "8183582000",
    integrantes: 8,
    publicaciones: 2,
    miembrosActivos: 8,
    foto: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400&h=400&fit=crop&crop=center",
    coords: [-100.2892, 25.6866],
  },
  {
    id: "ipn",
    nombre: "INSTITUTO POLITÉCNICO NACIONAL",
    siglas: "IPN",
    direccion: "Av. Luis Enrique Erro, Gustavo A. Madero (-99.1469, 19.5045)",
    descripcion: "Descripción corta",
    correo: "contacto@ipn.mx",
    telefono: "5557296000",
    integrantes: 12,
    publicaciones: 5,
    miembrosActivos: 10,
    foto: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=400&fit=crop&crop=center",
    coords: [-99.1469, 19.5045],
  },
];

const mapHtmlUrl = new URL("./map.html", import.meta.url).href;

export default function MapCall({ height = "calc(100vh - 88px)" }) {
  const iframeRef = useRef(null);
  const [open, setOpen] = useState(true);
  const [idx, setIdx] = useState(0);
  const selected = ORGS[idx];

  // Convertir datos a formato GeoJSON para tu mapa
  const geojsonData = useMemo(() => ({
    type: "FeatureCollection",
    features: ORGS.map(org => ({
      type: "Feature",
      geometry: {
        type: "Point",
        coordinates: org.coords
      },
      properties: {
        id: org.id,
        title: org.siglas,
        nombre: org.nombre
      }
    }))
  }), []);

  // Función para comunicarse con el mapa
  const sendToMap = (action, data) => {
    const iframe = iframeRef.current;
    if (!iframe?.contentWindow) return;
    
    try {
      // Tu mapa usa funciones globales, así que las llamamos directamente
      if (action === 'addPoints' && iframe.contentWindow.addPoints) {
        iframe.contentWindow.addPoints(data);
      }
      if (action === 'flyTo' && iframe.contentWindow.flyTo) {
        iframe.contentWindow.flyTo(data.center, data.zoom);
      }
    } catch (e) {
      console.warn('Error comunicando con el mapa:', e);
    }
  };

  // Inicializar mapa y escuchar eventos
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const loadPoints = () => {
      sendToMap('addPoints', geojsonData);
      // Volar al punto seleccionado actual
      if (selected) {
        sendToMap('flyTo', { center: selected.coords, zoom: 8 });
      }
    };

    // Cuando el iframe se carga
    const onLoad = () => {
      // Reintentar cargar puntos varias veces por si el mapa tarda en inicializar
      setTimeout(loadPoints, 500);
      setTimeout(loadPoints, 1500);
      setTimeout(loadPoints, 3000);
    };

    iframe.addEventListener('load', onLoad);
    if (iframe.contentDocument?.readyState === 'complete') {
      onLoad();
    }

    // Escuchar clicks en el mapa
    const onMessage = (event) => {
      if (event.data?.type === 'featureClick' && event.data.feature?.properties?.id) {
        const clickedId = event.data.feature.properties.id;
        const newIndex = ORGS.findIndex(org => org.id === clickedId);
        if (newIndex !== -1) {
          setIdx(newIndex);
          setOpen(true);
        }
      }
    };

    window.addEventListener('message', onMessage);

    return () => {
      iframe.removeEventListener('load', onLoad);
      window.removeEventListener('message', onMessage);
    };
  }, [geojsonData, selected]);

  const goNext = () => {
    const next = (idx + 1) % ORGS.length;
    setIdx(next);
    setOpen(true);
    const org = ORGS[next];
    sendToMap('flyTo', { center: org.coords, zoom: 8 });
  };

  const goPrevious = () => {
    const prev = idx === 0 ? ORGS.length - 1 : idx - 1;
    setIdx(prev);
    setOpen(true);
    const org = ORGS[prev];
    sendToMap('flyTo', { center: org.coords, zoom: 8 });
  };

  return (
    <div className="relative h-screen sm:h-[calc(100vh-88px)] bg-background overflow-hidden">
      {/* MAPA */}
      <div className="h-full">
        <iframe 
          ref={iframeRef} 
          src={mapHtmlUrl} 
          title="map" 
          className="w-full h-full border-0 block" 
          style={{ pointerEvents: 'auto' }}
        />
      </div>

      {/* Panel derecho para desktop (lg+) */}
      <aside
        className={`
          hidden lg:flex lg:flex-col lg:absolute lg:top-0 lg:right-0 lg:h-full lg:w-[420px] xl:w-[480px]
          bg-brand-grisoscuro text-text shadow-xxlarge transition-transform duration-300 ease-in-out
          ${open ? "lg:translate-x-0" : "lg:translate-x-full"}
        `}
      >
        <Card 
          selected={selected} 
          onClose={() => setOpen(false)} 
          onNext={goNext} 
          onPrevious={goPrevious}
          currentIndex={idx}
          totalCount={ORGS.length}
        />
      </aside>

      {/* Panel lateral para tablet (md) */}
      <aside
        className={`
          hidden md:flex md:flex-col lg:hidden absolute top-0 right-0 h-full w-[360px]
          bg-brand-grisoscuro text-text shadow-xxlarge transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <Card 
          selected={selected} 
          onClose={() => setOpen(false)} 
          onNext={goNext} 
          onPrevious={goPrevious}
          currentIndex={idx}
          totalCount={ORGS.length}
          isTablet
        />
      </aside>

      {/* 75% pantalla para móvil - CON Z-INDEX ALTO PARA ESTAR ENCIMA */}
      <aside
        className={`
          md:hidden fixed left-0 bottom-0 w-full z-50
          bg-brand-grisoscuro text-text shadow-xxlarge transition-transform duration-300 ease-in-out
          rounded-t-2xl
          ${open ? "translate-y-0" : "translate-y-full"}
        `}
        style={{ height: '80vh' }}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
      >
        {/* Header con título y botón cerrar */}
        <div className="flex justify-between items-center px-4 py-3 border-b border-background-grisclaro">
          <h1 className="text-lg font-heading font-bold text-neutral-white">
            Instituciones
          </h1>
          <button
            onClick={() => setOpen(false)}
            className="rounded-lg border border-background-grisclaro hover:border-neutral-light p-2 hover:bg-background-grisclaro transition-colors"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-hidden">
          <Card 
            selected={selected} 
            onClose={() => setOpen(false)} 
            onNext={goNext} 
            onPrevious={goPrevious}
            currentIndex={idx}
            totalCount={ORGS.length}
            isMobile
            isBottomSheet
          />
        </div>
      </aside>

      {/* Botón flotante cuando el panel está cerrado */}
      {!open && (
        <div className="fixed bottom-4 right-4 space-y-3 z-40">
          {/* Indicador de institución actual en móvil/tablet */}
          <div className="lg:hidden bg-brand-grisoscuro/90 backdrop-blur-sm text-text px-3 py-2 rounded-lg shadow-large border border-background-grisclaro">
            <div className="text-xs font-medium opacity-75">
              {idx + 1} de {ORGS.length}
            </div>
            <div className="text-sm font-heading font-bold text-brand-rojo">
              {selected.siglas}
            </div>
          </div>
          
          <button
            onClick={() => setOpen(true)}
            className="font-montserrat font-medium bg-background-secondary hover:bg-background-alternative text-text hover:text-background-primary px-6 py-3 rounded-lg transition-all duration-200 border-0"
          >
            <span className="hidden sm:inline">Ver institución</span>
            <span className="sm:hidden">Ver info</span>
            
          </button>
        </div>
      )}
    </div>
  );
}

function Card({ selected, onClose, onNext, onPrevious, currentIndex, totalCount, isMobile = false, isTablet = false, isBottomSheet = false }) {
  if (!selected) return null;

  const cardPadding = isMobile ? "p-4" : isTablet ? "p-5" : "p-6 lg:p-7";

  // En móvil bottom sheet (75% pantalla), layout optimizado con scroll completo
  if (isBottomSheet) {
    return (
      <div 
        className="h-full overflow-y-scroll overflow-x-hidden scrollbar-none"
        style={{
          overscrollBehavior: 'contain',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {/* Todo el contenido en un contenedor scrolleable */}
        <div className="min-h-full flex flex-col">
          {/* Foto de perfil */}
          <div className="p-3 pb-0 flex-shrink-0">
            <div className="bg-background-grisclaro/30 rounded-lg border border-background-grisclaro overflow-hidden h-32">
              <img
                src={selected.foto}
                alt={selected.nombre}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Título y descripción */}
          <div className="p-3 py-2 flex-shrink-0">
            <h2 className="font-heading font-bold uppercase text-neutral-white leading-tight text-lg">
              {selected.nombre}
            </h2>
            <p className="font-heading font-bold uppercase text-brand-rojo mt-1 text-sm">
              {selected.siglas}
            </p>
            <p className="text-neutral-light mt-2 opacity-75 text-xs leading-relaxed">
              {selected.descripcion}
            </p>
            <p className="text-neutral-light mt-1 opacity-70 text-xs">
              {selected.direccion}
            </p>
          </div>

          {/* Stats */}
          <div className="px-3 pt-0 grid grid-cols-2 gap-2 flex-shrink-0">
            <div className="bg-background-grisclaro/50 rounded-lg px-2 py-2 text-center border border-background-grisclaro">
              <div className="flex items-center justify-center gap-1 font-bold text-neutral-white text-2xl">
                <Users className="opacity-80 w-5 h-5" />
                {selected.integrantes}
              </div>
              <p className="opacity-70 mt-1 text-xs">Integrantes</p>
            </div>
            <div className="bg-background-grisclaro/50 rounded-lg px-2 py-2 text-center border border-background-grisclaro">
              <div className="flex items-center justify-center gap-1 font-bold text-neutral-white text-2xl">
                <FileText className="opacity-80 w-5 h-5" />
                {selected.publicaciones}
              </div>
              <p className="opacity-70 mt-1 text-xs">Publicaciones</p>
            </div>
          </div>

          {/* Información de contacto */}
          <div className="p-3 pb-1 space-y-3 flex-grow">
            <section>
              <p className="font-heading font-bold uppercase text-brand-rojo mb-1 text-xs">
                Correo de contacto:
              </p>
              <div className="flex items-center gap-2 text-xs">
                <Mail className="opacity-80 shrink-0 w-3 h-3" />
                <span className="opacity-90 break-all">{selected.correo}</span>
              </div>
            </section>

            <section>
              <p className="font-heading font-bold uppercase text-brand-rojo mb-1 text-xs">
                Número de contacto:
              </p>
              <div className="flex items-center gap-2 text-xs">
                <Phone className="opacity-80 shrink-0 w-3 h-3" />
                <span className="opacity-90">{selected.telefono}</span>
              </div>
            </section>

            <section>
              <p className="font-heading font-bold uppercase text-brand-rojo mb-1 text-xs">
                Cantidad de miembros activos:
              </p>
              <p className="opacity-90 text-xs">
                {selected.miembrosActivos} usuario{selected.miembrosActivos !== 1 ? 's' : ''}
              </p>
            </section>
          </div>

          {/* Navegación - Sticky en la parte inferior */}
          <div className="sticky bottom-0 flex-shrink-0 border-t border-background-grisclaro bg-brand-grisoscuro">
            <div className="p-3 space-y-2">
              {/* Indicador de posición */}
              <div className="flex justify-center">
                <span className="text-xs text-neutral-light">
                  {currentIndex + 1} de {totalCount}
                </span>
              </div>
              
              {/* Botones de navegación */}
              <div className="flex gap-2">
                <button
                  onClick={onPrevious}
                  className="flex-1 bg-background-grisclaro hover:bg-neutral-darker text-neutral-white font-heading font-bold uppercase tracking-wide rounded-lg px-3 py-3 transition-colors text-sm"
                >
                  Anterior
                </button>
                <button
                  onClick={onNext}
                  className="flex-1 bg-brand-rojo hover:bg-brand-rojo/90 text-neutral-white font-heading font-bold uppercase tracking-wide rounded-lg px-3 py-3 transition-colors text-sm"
                >
                  Siguiente
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Layout para desktop y tablet con scroll mejorado
  return (
    <div 
      className="h-full overflow-y-scroll overflow-x-hidden scrollbar-none"
      style={{
        overscrollBehavior: 'contain',
        WebkitOverflowScrolling: 'touch'
      }}
    >
      <div className="min-h-full flex flex-col">
        {/* Header con diseño de la imagen */}
        <div className={`${cardPadding} border-b border-background-grisclaro relative flex-shrink-0`}>
          {/* Botón cerrar en la esquina superior derecha */}
          {!isMobile && (
            <button
              onClick={onClose}
              className="absolute bg-background border border-background-grisclaro top-0 right-3 rounded-lg  p-1.5 "
              aria-label="Cerrar"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          {/* Foto de perfil */}
          <div className={`bg-background-grisclaro/30 rounded-lg mb-4 border border-background-grisclaro overflow-hidden ${
            isMobile ? 'h-36' : 'h-32 lg:h-36'
          }`}>
            <img
              src={selected.foto}
              alt={selected.nombre}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Título y descripción */}
          <div>
            <h2 className={`font-heading font-bold uppercase text-neutral-white leading-tight ${
              isMobile ? 'text-xl' : 'text-lg lg:text-xl'
            }`}>
              {selected.nombre}
            </h2>
            <p className={`font-heading font-bold uppercase text-brand-rojo mt-2 ${
              isMobile ? 'text-base' : 'text-sm'
            }`}>
              {selected.siglas}
            </p>
            <p className={`text-neutral-light mt-3 opacity-75 ${
              isMobile ? 'text-base' : 'text-sm'
            }`}>
              {selected.descripcion}
            </p>
            <p className={`text-neutral-light mt-3 opacity-70 ${
              isMobile ? 'text-sm' : 'text-xs'
            }`}>
              {selected.direccion}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className={`${cardPadding} pt-3 grid grid-cols-2 gap-3 flex-shrink-0`}>
          <div className="bg-background-grisclaro/50 rounded-xl px-3 py-4 text-center border border-background-grisclaro">
            <div className={`flex items-center justify-center gap-2 font-bold text-neutral-white ${
              isMobile ? 'text-3xl' : 'text-2xl'
            }`}>
              <Users className={`opacity-80 ${isMobile ? 'w-6 h-6' : 'w-5 h-5'}`} />
              {selected.integrantes}
            </div>
            <p className={`opacity-70 mt-1 ${isMobile ? 'text-sm' : 'text-xs'}`}>Integrantes</p>
          </div>
          <div className="bg-background-grisclaro/50 rounded-xl px-3 py-4 text-center border border-background-grisclaro">
            <div className={`flex items-center justify-center gap-2 font-bold text-neutral-white ${
              isMobile ? 'text-3xl' : 'text-2xl'
            }`}>
              <FileText className={`opacity-80 ${isMobile ? 'w-6 h-6' : 'w-5 h-5'}`} />
              {selected.publicaciones}
            </div>
            <p className={`opacity-70 mt-1 ${isMobile ? 'text-sm' : 'text-xs'}`}>Publicaciones</p>
          </div>
        </div>

        {/* Información de contacto */}
        <div className={`${cardPadding} pb-2 space-y-5 flex-grow`}>
          <section>
            <p className={`font-heading font-bold uppercase text-brand-rojo mb-3 ${
              isMobile ? 'text-base' : 'text-sm'
            }`}>
              Correo de contacto:
            </p>
            <div className={`flex items-center gap-2 ${isMobile ? 'text-base' : 'text-sm'}`}>
              <Mail className={`opacity-80 shrink-0 ${isMobile ? 'w-5 h-5' : 'w-4 h-4'}`} />
              <span className="opacity-90 break-all">{selected.correo}</span>
            </div>
          </section>

          <section>
            <p className={`font-heading font-bold uppercase text-brand-rojo mb-3 ${
              isMobile ? 'text-base' : 'text-sm'
            }`}>
              Número de contacto:
            </p>
            <div className={`flex items-center gap-2 ${isMobile ? 'text-base' : 'text-sm'}`}>
              <Phone className={`opacity-80 shrink-0 ${isMobile ? 'w-5 h-5' : 'w-4 h-4'}`} />
              <span className="opacity-90">{selected.telefono}</span>
            </div>
          </section>

          <section>
            <p className={`font-heading font-bold uppercase text-brand-rojo mb-3 ${
              isMobile ? 'text-base' : 'text-sm'
            }`}>
              Cantidad de miembros activos:
            </p>
            <p className={`opacity-90 ${isMobile ? 'text-base' : 'text-sm'}`}>
              {selected.miembrosActivos} usuario{selected.miembrosActivos !== 1 ? 's' : ''}
            </p>
          </section>
        </div>

        {/* Navegación - Sticky en la parte inferior */}
        <div className="sticky bottom-0 border-t border-background-grisclaro bg-brand-grisoscuro flex-shrink-0">
          <div className={`${cardPadding} space-y-3`}>
            {/* Indicador de posición en móvil */}
            {isMobile && (
              <div className="flex justify-center">
                <span className="text-xs text-neutral-light">
                  {currentIndex + 1} de {totalCount}
                </span>
              </div>
            )}
            
            {/* Botones de navegación */}
            <div className="flex gap-2">
              <button
                onClick={onPrevious}
                className="flex-1 bg-background-grisclaro hover:bg-neutral-darker text-neutral-white font-heading font-bold uppercase tracking-wide rounded-lg px-4 py-3 transition-colors"
              >
                Anterior
              </button>
              <button
                onClick={onNext}
                className="flex-1 bg-brand-rojo hover:bg-brand-rojo/90 text-neutral-white font-heading font-bold uppercase tracking-wide rounded-lg px-4 py-3 transition-colors"
              >
                Siguiente
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}