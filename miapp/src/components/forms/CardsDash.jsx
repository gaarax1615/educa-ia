import React from 'react';
import { 
  PlayCircle, 
  BookOpen, 
  Edit, 
  Eye,
  Clock,
  Video,
  Image,
  Star,
  FileText,
  Calendar,
  User,
  MessageSquare,
  Users
} from 'lucide-react';

const CardDash = ({ 
  items = [], 
  type = 'materiales', // 'materiales', 'comunicacion', o 'mixto'
  onViewItem, 
  onEditItem 
}) => {
  
  // Configuración específica por tipo
  const getTypeConfig = (itemType, category) => {
    if (type === 'materiales' || type === 'mixto') {
      const materialesConfig = {
        'videos': {
          icon: <Video className="w-3 h-3 mr-1" />,
          label: 'Video',
          color: 'bg-background text-yellow-500 border border-background-alternative',
          playIcon: <PlayCircle className="w-12 h-12 md:w-16 md:h-16 text-white/80" />
        },
        'libros': {
          icon: <BookOpen className="w-3 h-3 mr-1" />,
          label: 'Libro',
          color: 'bg-background text-yellow-500 border border-background-alternative',
          playIcon: <Eye className="w-12 h-12 md:w-16 md:h-16 text-white/80" />
        },
        'infografias': {
          icon: <Image className="w-3 h-3 mr-1" />,
          label: 'Infografía',
          color: 'bg-background text-yellow-500 border border-background-alternative',
          playIcon: <Eye className="w-12 h-12 md:w-16 md:h-16 text-white/80" />
        }
      };
      
      if (materialesConfig[category]) {
        return materialesConfig[category];
      }
    }
    
    if (type === 'comunicacion' || type === 'mixto') {
      const comunicacionConfig = {
        'blog': {
          icon: <FileText className="w-3 h-3 mr-1" />,
          label: 'Blog',
          color: 'bg-background text-yellow-500 border border-background-alternative',
          playIcon: <Eye className="w-12 h-12 md:w-16 md:h-16 text-white/80" />
        },
        'eventos': {
          icon: <Calendar className="w-3 h-3 mr-1" />,
          label: 'Evento',
          color: 'bg-background text-yellow-500 border border-background-alternative',
          playIcon: <Calendar className="w-12 h-12 md:w-16 md:h-16 text-white/80" />
        },
        'noticias': {
          icon: <MessageSquare className="w-3 h-3 mr-1" />,
          label: 'Noticia',
          color: 'bg-background text-yellow-500 border border-background-alternative',
          playIcon: <Eye className="w-12 h-12 md:w-16 md:h-16 text-white/80" />
        }
      };
      
      if (comunicacionConfig[category]) {
        return comunicacionConfig[category];
      }
    }
    
    // Configuración por defecto
    return {
      icon: <FileText className="w-3 h-3 mr-1" />,
      label: 'Material',
      color: 'bg-background text-gray-500 border border-background-alternative',
      playIcon: <Eye className="w-12 h-12 md:w-16 md:h-16 text-white/80" />
    };
  };

  // Componente de Card individual
  const ItemCard = ({ item }) => {
    const typeConfig = getTypeConfig(item.tipoMaterial || item.categoria, item.tipoMaterial || item.categoria);

    return (
      <div className="group bg-background-grisclaro rounded-xl overflow-hidden border border-gray-600 hover:border-text-primary/50 hover:shadow-large transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1">
        <div className="relative">
          <img 
            src={item.imagen} 
            alt={item.titulo}
            className="w-full h-40 md:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=300&fit=crop&crop=center";
            }}
          />
          
          {/* Badge de categoría */}
          <div className="absolute top-2 md:top-3 left-2 md:left-3">
            <span className={`inline-flex items-center px-2 md:px-3 py-1 text-xs font-semibold text-white rounded-full ${typeConfig.color}`}>
              {typeConfig.icon} {typeConfig.label}
            </span>
          </div>
          
          {/* Badge destacado */}
          {item.destacado && (
            <div className="absolute top-2 md:top-3 right-2 md:right-3">
              <span className="inline-flex items-center px-2 md:px-3 py-1 text-xs font-semibold bg-yellow-500 text-black rounded-full">
                <Star className="w-3 h-3 mr-1" />
                Destacado
              </span>
            </div>
          )}
          
          {/* Badge de estado */}
          <div className="absolute bottom-2 md:bottom-3 left-2 md:left-3 flex space-x-2">
            <span className={`inline-flex px-2 md:px-3 py-1 text-xs font-semibold rounded-full ${
              item.estado === 'Publicado' 
                ? 'bg-background ' 
                : 'bg-background text-text-primary'
            }`}>
              {item.estado}
            </span>
          </div>

          {/* Información adicional en la esquina inferior derecha */}
          <div className="absolute bottom-2 md:bottom-3 right-2 md:right-3">
            {type === 'materiales' && item.tipoMaterial === 'videos' && item.duracion && (
              <span className="inline-flex items-center px-2 md:px-3 py-1 text-xs font-semibold bg-background/80 text-white rounded-full">
                <Clock className="w-3 h-3 mr-1" />
                {item.duracion}
              </span>
            )}
            {type === 'comunicacion' && item.fechaEvento && (
              <span className="inline-flex items-center px-2 md:px-3 py-1 text-xs font-semibold bg-background/80 text-white rounded-full">
                <Calendar className="w-3 h-3 mr-1" />
                {item.fechaEvento}
              </span>
            )}
            {type === 'comunicacion' && item.asistentes && (
              <span className="inline-flex items-center px-2 md:px-3 py-1 text-xs font-semibold bg-background/80 text-white rounded-full">
                <Users className="w-3 h-3 mr-1" />
                {item.asistentes}
              </span>
            )}
          </div>

          {/* Play/View overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            {typeConfig.playIcon}
          </div>
        </div>

        <div className="p-4 md:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-text-alternative font-montserrat text-xs md:text-sm font-medium">
              {item.tipo}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="font-oswald text-lg md:text-xl font-bold text-white group-hover:text-text-primary transition-colors duration-300 leading-tight">
              {item.titulo}
            </h3>
            <p className="font-montserrat text-sm text-text leading-relaxed line-clamp-3">
              {item.resumen || item.descripcion}
            </p>
          </div>

          <div className="flex items-center space-x-3 pt-2 border-t border-gray-600">
            <img 
              src={item.avatar} 
              alt={item.autor}
              className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover"
              onError={(e) => {
                e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 24 24' fill='none' stroke='%23FF3131' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'%3E%3C/path%3E%3Ccircle cx='12' cy='7' r='4'%3E%3C/circle%3E%3C/svg%3E";
              }}
            />
            <div className="flex-1 min-w-0">
              <p className="font-montserrat text-sm font-medium text-white group-hover:text-text-primary transition-colors duration-300 truncate">
                {item.autor}
              </p>
              <p className="font-montserrat text-xs text-text truncate">
                {item.institucion} • {item.fechaPublicacion}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 pt-2">
            <button 
              onClick={() => onViewItem && onViewItem(item.id, item.tipoMaterial || item.categoria)}
              className="flex items-center justify-center space-x-2 bg-transparent border border-text-primary text-text-primary px-3 py-2 rounded-lg font-montserrat text-xs md:text-sm font-medium hover:bg-text-primary hover:text-white transition-all duration-300 flex-1"
            >
              <Eye className="w-3 h-3 md:w-4 md:h-4" />
              <span>Ver {typeConfig.label.toLowerCase()}</span>
            </button>
            
            <button 
              onClick={() => onEditItem && onEditItem(item.id, item.tipoMaterial || item.categoria)}
              className="flex items-center justify-center space-x-2 bg-background border border-gray-500 text-text px-3 py-2 rounded-lg font-montserrat text-xs md:text-sm font-medium hover:bg-background-grisclaro hover:text-white transition-all duration-300 flex-1"
            >
              <Edit className="w-3 h-3 md:w-4 md:h-4" />
              <span>Editar</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Estado vacío
  if (!items || items.length === 0) {
    return (
      <div className="col-span-full flex flex-col items-center justify-center py-12 md:py-16 space-y-4">
        <div className="w-16 h-16 md:w-20 md:h-20 bg-background-grisclaro rounded-full flex items-center justify-center">
          <FileText className="w-8 h-8 md:w-10 md:h-10 text-text opacity-50" />
        </div>
        <div className="text-center space-y-2">
          <h3 className="font-oswald text-lg md:text-xl font-semibold text-white">
            No se encontraron elementos
          </h3>
          <p className="font-montserrat text-text text-sm md:text-base">
            No hay elementos registrados para mostrar
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default CardDash;