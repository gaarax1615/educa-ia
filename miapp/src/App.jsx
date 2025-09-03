import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useParams, useLocation, useNavigate } from 'react-router-dom'

import Home from './pages/home'
import Acerca from './pages/Acerca'
import Singup7 from './pages/Signup7'
import Red from './pages/red'
import Mapa from './pages/Mapa'
import Comunicacion from './pages/comunicacion'
import Vistablog from './pages/vistablog'
import Vistaeventos from './pages/vistaeventos'
import Material from './pages/Material'
import Vistamaterial from './pages/vistamaterial'
import Vistalibros from './pages/vistalibros'
import Persona from './pages/persona'
import  Organizacion  from './pages/organizacion'
import { Login8 } from './pages/Login8'
import { ForgotPassword } from './pages/forgot-password'
import { ResetPassword } from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'

import { DashboardOverview } from './components/forms/DashboardOverview'
import { Instituciones } from './components/forms/Instituciones'
import { InstitucionesView } from './components/forms/InstitucionesView'
import { NuevaInstitucion } from './components/forms/NuevaInstitucion'
import { Integrantes } from './components/forms/Integrantes'
import { IntegrantesView } from './components/forms/IntegrantesView'
import { NuevoIntegrante } from './components/forms/NuevoIntegrante'
import { Materiales } from './components/forms/Materiales'
import { InstitucionEdit } from './components/forms/InstitucionEdit'
import { IntegranteEdit } from './components/forms/IntegranteEdit'
import { EventoView } from './components/forms/EventoView'
import { NoticiasView } from './components/forms/NoticiasView'
import { MaterialesView } from './components/forms/MaterialesView'
import { MaterialesNuevo } from './components/forms/MaterialesNuevo'
import { LibrosView } from './components/forms/LibrosView'
import ComunicacionDash from './components/forms/ComunicacionDash'  
import ComunicacionNuevo from './components/forms/ComunicacionNuevo'
import { BlogView } from './components/forms/BlogView'
import Perfil from './components/forms/Perfil'
import ConfGen from './components/forms/ConfGen'

// Forms refactorizados
import BlogForm from './components/forms/BlogForm'
import NewsForm from './components/forms/NewsForm'
import EventsForm from './components/forms/EventsForm'
import VideoForm from './components/forms/VideoForm'
import BookForm from './components/forms/BookForm'
import InfographicsForm from './components/forms/InfographicsForm'
import FormWrapper from './components/forms/FormWrapper'

// Componente simple para páginas en desarrollo
const SimpleSection = ({ title, description }) => (
  <div className="bg-white rounded-lg shadow-sm p-6">
    <h2 className="text-2xl font-bold text-gray-800 mb-6 font-oswald">{title}</h2>
    <p className="text-gray-600 font-montserrat">{description}</p>
  </div>
)

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/acerca" element={<Acerca />} />
      <Route path="/Signup7" element={<Singup7 />} />
      <Route path="/red" element={<Red />} />
      <Route path="/Mapa" element={<Mapa />} />
      <Route path="/comunicacion" element={<Comunicacion />} />
      <Route path="/vistablog" element={<Vistablog />} />
      <Route path="/vistaeventos" element={<Vistaeventos />} />
      <Route path="/Material" element={<Material />} />
      <Route path="/vistamaterial" element={<Vistamaterial />} />
      <Route path="/vistalibros" element={<Vistalibros />} />
      <Route path="/persona" element={<Persona />} />
      <Route path="/organizacion" element={<Organizacion />} />
      <Route path="/login8" element={<Login8 />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      
      {/* Rutas del Dashboard */}
      <Route path="/dashboard" element={<Dashboard />}>
        {/* Dashboard Principal */}
        <Route index element={<DashboardOverview />} />
        <Route path="inicio" element={<DashboardOverview />} />
        
        {/* Rutas de Instituciones */}
        <Route path="instituciones" element={<Instituciones />} />
        <Route path="instituciones/nueva" element={<NuevaInstitucion />} />
        <Route path="instituciones/:id" element={<InstitucionesView />} />
        <Route path="instituciones/:id/editar" element={<InstitucionEdit />} />
        
        {/* Rutas de Integrantes */}
        <Route path="integrantes" element={<Integrantes />} />
        <Route path="integrantes/nuevo" element={<NuevoIntegrante />} />
        <Route path="integrantes/:id" element={<IntegrantesView />} />
        <Route path="integrantes/:id/editar" element={<IntegranteEdit />} />
        
        {/* Rutas de Categorías */}
        <Route path="categorias" element={<SimpleSection title="Gestión de Categorías" description="Lista de categorías del contenido." />} />
        <Route path="categorias/nueva" element={<SimpleSection title="Nueva Categoría" description="Formulario para crear categoría." />} />
        <Route path="categorias/:id" element={<SimpleSection title="Ver Categoría" description="Detalles de la categoría." />} />
        <Route path="categorias/:id/editar" element={<SimpleSection title="Editar Categoría" description="Formulario para editar categoría." />} />
        
        {/* Rutas de Eventos */}
        <Route path="eventos/:id" element={<EventoView />} />

        {/* Rutas de Noticias - SOLO la ruta de vista individual */}
        <Route path="noticias/:id" element={<NoticiasView />} />
        
        {/* Rutas de Materiales */}
        <Route path="materiales" element={<Materiales />} />
        <Route path="materiales/nuevo" element={<MaterialesNuevo />} />
        <Route path="materiales/:id" element={<MaterialesView />} />
        
        {/* Rutas de Comunicacion */}
        <Route path="comunicacion" element={<ComunicacionDash />} /> 
        <Route path="comunicacion/nuevo" element={<ComunicacionNuevo />} /> 
        
        {/* Rutas de Libros - SOLO la ruta de vista individual */}
        <Route path="libro/:id" element={<LibrosView />} />
        
        {/* Rutas de Blog */}
        <Route path="blog/:id" element={<BlogView/>} />
        
        {/* Ruta de Perfil del Usuario */}
        <Route path="perfil" element={<Perfil />} />

        {/* Ruta de Configuración General */}
        <Route path="confgen" element={<ConfGen />} />

        {/* Forms individuales usando FormWrapper externo */}
        <Route path="blogform" element={<FormWrapper FormComponent={BlogForm} extraFields={{textoEnriquecido: ''}} />} />
        <Route path="Newsform" element={<FormWrapper FormComponent={NewsForm} extraFields={{esNoticiasInterna: true, textoNoticiasInternas: '', urlExterna: ''}} />} />
        <Route path="Eventsform" element={<FormWrapper FormComponent={EventsForm} extraFields={{lugar: '', tipoEvento: '', esGratuito: true, instructores: '', requisitos: ''}} />} />
        <Route path="Videoform" element={<FormWrapper FormComponent={VideoForm} extraFields={{urlVideo: ''}} />} />
        <Route path="Bookform" element={<FormWrapper FormComponent={BookForm} extraFields={{archivoPdf: null, urlLibro: ''}} />} />
        <Route path="InfographicsForm" element={<FormWrapper FormComponent={InfographicsForm} extraFields={{archivoPdf: null, urlLibro: ''}} />} />
      </Route>
      
      {/* Redirects */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}