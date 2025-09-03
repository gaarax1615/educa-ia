import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import SuccessAnimation from './SuccessAnimation';

const FormWrapper = ({ FormComponent, extraFields = {} }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [progressWidth, setProgressWidth] = useState(0);
  
  // Función para obtener la ruta de redirección correcta
  const getRedirectPath = () => {
    // Determinar automáticamente por tipo de contenido usando extraFields
    if (extraFields.textoEnriquecido !== undefined) return '/dashboard/comunicacion'; // Blog
    if (extraFields.esNoticiasInterna !== undefined) return '/dashboard/comunicacion'; // Noticia
    if (extraFields.lugar !== undefined) return '/dashboard/comunicacion'; // Evento
    
    // Para materiales educativos (videos, libros, infografías)
    if (extraFields.urlVideo !== undefined) return '/dashboard/materiales'; // Video
    if (extraFields.archivoPdf !== undefined || extraFields.urlLibro !== undefined) return '/dashboard/materiales'; // Libro/Infografía
    
    // Fallback general
    return '/dashboard/materiales';
  };
  
  const showSuccess = () => {
    console.log('Material creado exitosamente desde FormWrapper');
    setShowSuccessMessage(true);
    
    // Iniciar animación de progreso
    setTimeout(() => setProgressWidth(100), 100);
    
    // Usar redirección automática basada en tipo de contenido
    const redirectPath = getRedirectPath();
    console.log('FormWrapper detectó tipo y redirigiendo a:', redirectPath);
    
    setTimeout(() => {
      navigate(redirectPath);
    }, 2500);
  };

  // Determinar el título del material según los campos extra
  const getMaterialTitle = () => {
    if (extraFields.urlVideo !== undefined) return '¡Video creado exitosamente!';
    if (extraFields.textoEnriquecido !== undefined) return '¡Blog creado exitosamente!';
    if (extraFields.esNoticiasInterna !== undefined) return '¡Noticia creada exitosamente!';
    if (extraFields.lugar !== undefined) return '¡Evento creado exitosamente!';
    if (extraFields.archivoPdf !== undefined && extraFields.urlLibro !== undefined) {
      // Si tiene ambos campos, determinar si es libro o infografía por el nombre del componente
      return FormComponent.name === 'BookForm' ? '¡Libro creado exitosamente!' : '¡Infografía creada exitosamente!';
    }
    return '¡Material creado exitosamente!';
  };

  const getSubtitle = () => {
    return 'El material ha sido creado correctamente.';
  };

  return (
    <>
      <SuccessAnimation 
        show={showSuccessMessage}
        title={getMaterialTitle()}
        subtitle={getSubtitle()}
        progressWidth={progressWidth}
      />

      <FormComponent 
        showSuccess={showSuccess}
        isSubmitting={isSubmitting}
        setIsSubmitting={setIsSubmitting}
        showSuccessMessage={showSuccessMessage}
      />
    </>
  );
};

export default FormWrapper;