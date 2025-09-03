import React, { useRef, useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";
// TODO: Implementar cuando esté el backend
// import useApi from '../hooks/useApi';
// import { useNavigate } from 'react-router-dom';

const mapHtmlUrl = new URL("./map.html", import.meta.url).href;

export default function SimpleMap({ 
  height = "400px", 
  className = "", 
  center = [-99.1332, 19.4326], // México CDMX por defecto
  zoom = 6,
  showInstituciones = true, // Si quieres mostrar u ocultar marcadores
  redirectToFullMap = true // Si hacer click redirige al mapa completo
}) {
  // TODO: Descomentar cuando esté el backend
  // const { getInstituciones } = useApi();
  // const navigate = useNavigate();

  const iframeRef = useRef(null);
  
  // Estados para manejo de backend
  const [ubicaciones, setUbicaciones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // TODO: Implementar carga de datos del backend
  const cargarUbicaciones = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // TODO: Reemplazar con llamada real al backend
      // const response = await getInstituciones();
      // const ubicaciones = response.data.map(institucion => ({
      //   id: institucion.id,
      //   lat: institucion.latitud || institucion.coordenadas?.[1],
      //   lng: institucion.longitud || institucion.coordenadas?.[0],
      //   nombre: institucion.nombre,
      //   siglas: institucion.siglas
      // }));
      // setUbicaciones(ubicaciones);
      
      // DATOS SIMULADOS - Eliminar cuando el backend esté listo
      setTimeout(() => {
        const ubicacionesSimuladas = [
          {
            id: "1",
            lat: 19.3320,
            lng: -99.1860,
            nombre: "Universidad Nacional Autónoma de México",
            siglas: "UNAM"
          },
          {
            id: "2", 
            lat: 25.6866,
            lng: -100.2892,
            nombre: "Instituto Tecnológico y de Estudios Superiores de Monterrey",
            siglas: "ITESM"
          },
          {
            id: "3",
            lat: 19.5045,
            lng: -99.1469,
            nombre: "Instituto Politécnico Nacional", 
            siglas: "IPN"
          },
          {
            id: "4",
            lat: 20.6597,
            lng: -103.3496,
            nombre: "Universidad de Guadalajara",
            siglas: "UDG"
          },
          {
            id: "5",
            lat: 21.8853,
            lng: -102.2916,
            nombre: "Universidad Autónoma de Aguascalientes",
            siglas: "UAA"
          },
          {
            id: "6",
            lat: 32.5027,
            lng: -117.0037,
            nombre: "Universidad Autónoma de Baja California",
            siglas: "UABC"
          },
          {
            id: "7",
            lat: 18.9307,
            lng: -99.2336,
            nombre: "Universidad Autónoma del Estado de Morelos",
            siglas: "UAEM"
          }
        ];
        
        setUbicaciones(ubicacionesSimuladas);
        setLoading(false);
      }, 1000); // Simular tiempo de carga
      
    } catch (error) {
      console.error('Error al cargar ubicaciones:', error);
      setError(error.message || 'Error al cargar las ubicaciones');
      setLoading(false);
    }
  };

  // Cargar ubicaciones al montar el componente
  useEffect(() => {
    if (showInstituciones) {
      cargarUbicaciones();
    }
  }, [showInstituciones]);

  // Convertir ubicaciones a formato GeoJSON para el mapa
  const geojsonData = React.useMemo(() => {
    if (!ubicaciones.length) return { type: "FeatureCollection", features: [] };
    
    return {
      type: "FeatureCollection",
      features: ubicaciones.map(ubicacion => ({
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [ubicacion.lng, ubicacion.lat]
        },
        properties: {
          id: ubicacion.id,
          title: ubicacion.siglas || ubicacion.nombre,
          nombre: ubicacion.nombre,
          // Configurar para redirección
          interactive: redirectToFullMap,
          showPopup: false // No mostrar popup con información
        }
      }))
    };
  }, [ubicaciones, redirectToFullMap]);

  // Manejar clicks en los marcadores
  const handleMarkerClick = (institucionId) => {
    if (!redirectToFullMap) return;
    
    // TODO: Descomentar cuando tengas React Router configurado
    // navigate(`/mapa?institucion=${institucionId}`);
    
    // Mientras tanto, usar window.location
    window.location.href = `/mapa?institucion=${institucionId}`;
  };

  // Inicializar mapa con configuración básica
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const initializeMap = () => {
      try {
        // Configurar vista inicial del mapa
        if (iframe.contentWindow && iframe.contentWindow.flyTo) {
          iframe.contentWindow.flyTo(center, zoom);
        }

        // Agregar marcadores si hay datos
        if (ubicaciones.length > 0 && iframe.contentWindow.addPoints) {
          iframe.contentWindow.addPoints(geojsonData);
        }
      } catch (e) {
        console.warn('Error inicializando el mapa:', e);
      }
    };

    const onLoad = () => {
      // Reintentar inicialización varias veces por si el mapa tarda en cargar
      setTimeout(initializeMap, 500);
      setTimeout(initializeMap, 1500);
      setTimeout(initializeMap, 3000);
    };

    iframe.addEventListener('load', onLoad);
    
    // Si ya está cargado
    if (iframe.contentDocument?.readyState === 'complete') {
      onLoad();
    }

    return () => {
      iframe.removeEventListener('load', onLoad);
    };
  }, [center, zoom, ubicaciones, geojsonData]);

  // Escuchar clicks en el mapa
  useEffect(() => {
    if (!redirectToFullMap) return;

    const onMessage = (event) => {
      // Escuchar clicks en marcadores desde el iframe
      if (event.data?.type === 'featureClick' && event.data.feature?.properties?.id) {
        const clickedId = event.data.feature.properties.id;
        handleMarkerClick(clickedId);
      }
    };

    window.addEventListener('message', onMessage);

    return () => {
      window.removeEventListener('message', onMessage);
    };
  }, [redirectToFullMap]);

  // Estado de error
  if (error && showInstituciones) {
    return (
      <div className={`relative bg-background overflow-hidden rounded-lg ${className} flex items-center justify-center`} style={{ height }}>
        <div className="text-center text-text p-6">
          <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-3" />
          <p className="text-sm mb-3">Error al cargar ubicaciones</p>
          <button
            onClick={cargarUbicaciones}
            className="text-xs bg-brand-rojo hover:bg-brand-rojo/90 text-white px-3 py-1 rounded transition-colors"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative bg-background overflow-hidden rounded-lg ${className}`}>
      {/* Indicador de carga */}
      {loading && showInstituciones && (
        <div className="absolute top-2 right-2 z-10 bg-white/90 rounded px-2 py-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 border-2 border-brand-rojo border-t-transparent rounded-full animate-spin"></div>
            <span className="text-xs">Cargando...</span>
          </div>
        </div>
      )}

      

      {/* Indicador de que puedes hacer click (opcional) */}
      {redirectToFullMap && ubicaciones.length > 0 && (
        <div className="absolute bottom-2 right-2 z-10 bg-brand-rojo/90 text-white rounded px-2 py-1">
          <span className="text-xs">
            Click en un marcador para ver detalles
          </span>
        </div>
      )}

      <iframe 
        ref={iframeRef}
        src={mapHtmlUrl} 
        title="Mapa con ubicaciones" 
        className="w-full border-0 block" 
        style={{ 
          height: height,
          pointerEvents: 'auto' // Permitir interacción completa
        }}
      />
    </div>
  );
}