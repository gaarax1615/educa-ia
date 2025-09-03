import React, { useState, useEffect } from 'react';
import { 
    Palette, 
    Type, 
    Eye, 
    Save, 
    Upload,
    RotateCcw,
    Settings,
    X,
    CheckCircle
} from 'lucide-react';

const CustomForm = () => {
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    const [progressWidth, setProgressWidth] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Estado para todas las configuraciones de personalización
    const [config, setConfig] = useState({
        // Configuración de fuentes
        fonts: {
            title: {
                family: 'Oswald',
                weight: '700',
                color: '#ffffff',
                size: '2.5rem'
            },
            subtitle: {
                family: 'Montserrat',
                weight: '600',
                color: '#ffffff',
                size: '1.5rem'
            },
            body: {
                family: 'Montserrat',
                weight: '400',
                color: '#d1d5db',
                size: '1rem'
            }
        },
        // Configuración de colores de fondo
        background: {
            main: '#1f2937',
            navbar: '#374151'
        }
    });

    // Lista de fuentes disponibles (usando las del proyecto)
    const fontFamilies = [
        'Oswald', 'Montserrat', 'Inter', 'Roboto', 'Open Sans', 
        'Lato', 'Poppins', 'Source Sans Pro', 'Nunito', 'Playfair Display',
        'Merriweather', 'Raleway', 'Ubuntu', 'Crimson Text'
    ];

    // Lista de pesos de fuente
    const fontWeights = [
        { value: '300', label: 'Light' },
        { value: '400', label: 'Regular' },
        { value: '500', label: 'Medium' },
        { value: '600', label: 'Semi Bold' },
        { value: '700', label: 'Bold' },
        { value: '800', label: 'Extra Bold' },
        { value: '900', label: 'Black' }
    ];

    // Función para actualizar configuración
    const updateConfig = (path, value) => {
        setConfig(prev => {
            const newConfig = { ...prev };
            const keys = path.split('.');
            let current = newConfig;
            
            for (let i = 0; i < keys.length - 1; i++) {
                current = current[keys[i]];
            }
            
            current[keys[keys.length - 1]] = value;
            return newConfig;
        });
    };

    // Función para resetear configuración
    const resetConfig = () => {
        setConfig({
            fonts: {
                title: {
                    family: 'Oswald',
                    weight: '700',
                    color: '#ffffff',
                    size: '2.5rem'
                },
                subtitle: {
                    family: 'Montserrat',
                    weight: '600',
                    color: '#ffffff',
                    size: '1.5rem'
                },
                body: {
                    family: 'Montserrat',
                    weight: '400',
                    color: '#d1d5db',
                    size: '1rem'
                }
            },
            background: {
                main: '#1f2937',
                navbar: '#374151'
            }
        });
    };

    // Función para guardar configuración con animación
    const saveConfig = async () => {
        setIsSubmitting(true);
        
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            localStorage.setItem('customFormConfig', JSON.stringify(config));
            
            setShowSuccessMessage(true);
            setTimeout(() => setProgressWidth(100), 100);
            
            setTimeout(() => {
                setShowSuccessMessage(false);
                setProgressWidth(0);
            }, 2500);
            
        } catch (error) {
            console.error('Error al guardar:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Función para cargar configuración
    const loadConfig = () => {
        const saved = localStorage.getItem('customFormConfig');
        if (saved) {
            setConfig(JSON.parse(saved));
        }
    };

    // Cargar configuración al montar el componente
    useEffect(() => {
        loadConfig();
    }, []);

    // Función para convertir HSL a HEX
    const hslToHex = (h, s, l) => {
        l /= 100;
        const a = s * Math.min(l, 1 - l) / 100;
        const f = n => {
            const k = (n + h / 30) % 12;
            const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
            return Math.round(255 * color).toString(16).padStart(2, '0');
        };
        return `#${f(0)}${f(8)}${f(4)}`;
    };

    // Función para convertir HEX a HSL
    const hexToHsl = (hex) => {
        const r = parseInt(hex.slice(1, 3), 16) / 255;
        const g = parseInt(hex.slice(3, 5), 16) / 255;
        const b = parseInt(hex.slice(5, 7), 16) / 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }

        return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
    };

    // Componente para selector de color personalizado tipo Photoshop
    const ColorPicker = ({ value, onChange, label }) => {
        const [isOpen, setIsOpen] = useState(false);
        const [hue, setHue] = useState(0);
        const [saturation, setSaturation] = useState(100);
        const [lightness, setLightness] = useState(50);
        const [isDragging, setIsDragging] = useState(false);

        // Inicializar valores HSL desde el color actual
        useEffect(() => {
            const [h, s, l] = hexToHsl(value);
            setHue(h);
            setSaturation(s);
            setLightness(l);
        }, [value]);

        const handleColorChange = (newValue) => {
            if (/^#[0-9A-F]{6}$/i.test(newValue) || /^#[0-9A-F]{3}$/i.test(newValue)) {
                onChange(newValue);
            }
        };

        const handleTextChange = (e) => {
            let newValue = e.target.value;
            if (newValue && !newValue.startsWith('#')) {
                newValue = '#' + newValue;
            }
            handleColorChange(newValue);
        };

        const handlePaletteClick = (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const newSaturation = Math.round((x / rect.width) * 100);
            const newLightness = Math.round(100 - (y / rect.height) * 100);
            
            setSaturation(Math.max(0, Math.min(100, newSaturation)));
            setLightness(Math.max(0, Math.min(100, newLightness)));
            
            const newColor = hslToHex(hue, newSaturation, newLightness);
            onChange(newColor);
        };

        const handlePaletteMouseMove = (e) => {
            if (isDragging) {
                handlePaletteClick(e);
            }
        };

        const handleHueChange = (e) => {
            const newHue = parseInt(e.target.value);
            setHue(newHue);
            const newColor = hslToHex(newHue, saturation, lightness);
            onChange(newColor);
        };

        const currentColor = hslToHex(hue, saturation, lightness);

        return (
            <div className="space-y-2 relative">
                <label className="block font-montserrat text-sm font-medium text-white">{label}</label>
                
                <div className="flex items-center space-x-3">
                    {/* Botón para abrir el selector */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        disabled={showSuccessMessage}
                        className="w-12 h-10 rounded-lg border-2 border-gray-600 cursor-pointer bg-background hover:border-text-primary transition-colors duration-300 relative overflow-hidden"
                        style={{ backgroundColor: value }}
                    >
                        <div 
                            className="absolute inset-0 rounded-lg"
                            style={{ 
                                background: `linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.3) 50%, transparent 60%)`
                            }}
                        />
                    </button>

                    {/* Input de texto */}
                    <input
                        type="text"
                        value={value}
                        onChange={handleTextChange}
                        className="w-24 px-3 py-2 text-sm border border-gray-600 rounded-lg bg-background text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300"
                        placeholder="#000000"
                        disabled={showSuccessMessage}
                        maxLength={7}
                    />

                    {/* Vista previa del color */}
                    <div 
                        className="w-8 h-8 rounded-lg border border-gray-600"
                        style={{ backgroundColor: value }}
                        title={`Color actual: ${value}`}
                    />
                </div>

                {/* Selector de color personalizado */}
                {isOpen && (
                    <div className="absolute z-50 mt-2 p-4 bg-background-grisclaro border border-gray-600 rounded-lg shadow-2xl">
                        <div className="space-y-4">
                            {/* Paleta de colores */}
                            <div className="relative">
                                <div
                                    className="w-64 h-48 rounded-lg cursor-crosshair relative overflow-hidden"
                                    style={{
                                        background: `linear-gradient(to right, 
                                            hsl(${hue}, 0%, 50%) 0%, 
                                            hsl(${hue}, 100%, 50%) 100%
                                        ), linear-gradient(to top, 
                                            hsl(${hue}, 100%, 0%) 0%, 
                                            transparent 50%, 
                                            hsl(${hue}, 100%, 100%) 100%
                                        )`
                                    }}
                                    onClick={handlePaletteClick}
                                    onMouseMove={handlePaletteMouseMove}
                                    onMouseDown={() => setIsDragging(true)}
                                    onMouseUp={() => setIsDragging(false)}
                                    onMouseLeave={() => setIsDragging(false)}
                                >
                                    {/* Cursor de selección */}
                                    <div
                                        className="absolute w-3 h-3 border-2 border-white rounded-full shadow-lg transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                                        style={{
                                            left: `${saturation}%`,
                                            top: `${100 - lightness}%`,
                                            backgroundColor: currentColor
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Slider de matiz (Hue) */}
                            <div className="space-y-2">
                                <label className="block font-montserrat text-xs font-medium text-white">Matiz</label>
                                <div className="relative">
                                    <input
                                        type="range"
                                        min="0"
                                        max="360"
                                        value={hue}
                                        onChange={handleHueChange}
                                        className="w-full h-2 bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-cyan-500 via-blue-500 via-purple-500 to-red-500 rounded-lg appearance-none cursor-pointer"
                                        style={{
                                            background: `linear-gradient(to right, 
                                                #ff0000 0%, 
                                                #ffff00 16.66%, 
                                                #00ff00 33.33%, 
                                                #00ffff 50%, 
                                                #0000ff 66.66%, 
                                                #ff00ff 83.33%, 
                                                #ff0000 100%
                                            )`
                                        }}
                                    />
                                    <div
                                        className="absolute top-0 w-3 h-2 bg-white border border-gray-400 rounded transform -translate-y-1/2 pointer-events-none"
                                        style={{ left: `${(hue / 360) * 100}%` }}
                                    />
                                </div>
                            </div>

                            {/* Valores HSL */}
                            <div className="grid grid-cols-3 gap-2 text-xs">
                                <div>
                                    <label className="block text-white mb-1">H</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max="360"
                                        value={hue}
                                        onChange={(e) => {
                                            const newHue = parseInt(e.target.value);
                                            setHue(newHue);
                                            const newColor = hslToHex(newHue, saturation, lightness);
                                            onChange(newColor);
                                        }}
                                        className="w-full px-2 py-1 bg-background border border-gray-600 rounded text-white text-center"
                                    />
                                </div>
                                <div>
                                    <label className="block text-white mb-1">S</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max="100"
                                        value={saturation}
                                        onChange={(e) => {
                                            const newSaturation = parseInt(e.target.value);
                                            setSaturation(newSaturation);
                                            const newColor = hslToHex(hue, newSaturation, lightness);
                                            onChange(newColor);
                                        }}
                                        className="w-full px-2 py-1 bg-background border border-gray-600 rounded text-white text-center"
                                    />
                                </div>
                                <div>
                                    <label className="block text-white mb-1">L</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max="100"
                                        value={lightness}
                                        onChange={(e) => {
                                            const newLightness = parseInt(e.target.value);
                                            setLightness(newLightness);
                                            const newColor = hslToHex(hue, saturation, newLightness);
                                            onChange(newColor);
                                        }}
                                        className="w-full px-2 py-1 bg-background border border-gray-600 rounded text-white text-center"
                                    />
                                </div>
                            </div>

                            {/* Botón para cerrar */}
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-full py-2 bg-text-primary text-white rounded-lg font-montserrat text-sm hover:bg-background-secondary transition-colors duration-300"
                            >
                                Aplicar Color
                            </button>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    // Componente para selector de fuente
    const FontSelector = ({ type, label }) => (
        <div className="space-y-4">
            <h4 className="font-oswald text-lg font-bold text-white flex items-center">
                <Type className="w-5 h-5 mr-2 text-text-primary" />
                {label}
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="block font-montserrat text-sm font-medium text-white">
                        Familia de Fuente
                    </label>
                    <select
                        value={config.fonts[type].family}
                        onChange={(e) => updateConfig(`fonts.${type}.family`, e.target.value)}
                        className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300"
                        disabled={showSuccessMessage}
                    >
                        {fontFamilies.map(font => (
                            <option key={font} value={font} style={{ fontFamily: font }}>
                                {font}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="block font-montserrat text-sm font-medium text-white">
                        Peso de Fuente
                    </label>
                    <select
                        value={config.fonts[type].weight}
                        onChange={(e) => updateConfig(`fonts.${type}.weight`, e.target.value)}
                        className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-text-primary transition-colors duration-300"
                        disabled={showSuccessMessage}
                    >
                        {fontWeights.map(weight => (
                            <option key={weight.value} value={weight.value}>
                                {weight.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="block font-montserrat text-sm font-medium text-white">
                        Tamaño
                    </label>
                    <input
                        type="text"
                        value={config.fonts[type].size}
                        onChange={(e) => updateConfig(`fonts.${type}.size`, e.target.value)}
                        className="w-full bg-background border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-text focus:outline-none focus:border-text-primary transition-colors duration-300"
                        placeholder="ej: 2rem, 24px"
                        disabled={showSuccessMessage}
                    />
                </div>

                <div className="space-y-2">
                    <ColorPicker
                        value={config.fonts[type].color}
                        onChange={(value) => updateConfig(`fonts.${type}.color`, value)}
                        label="Color"
                    />
                </div>
            </div>
        </div>
    );

    return (
        <div className="space-y-6 sm:space-y-8 relative px-4 sm:px-0">
            {/* Mensaje de éxito animado */}
            {showSuccessMessage && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-300 p-4">
                    <div className="bg-gradient-to-r from-red-500 to-red-800 rounded-2xl p-6 sm:p-8 shadow-2xl transform animate-in zoom-in-95 slide-in-from-bottom-8 duration-500 max-w-md w-full">
                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <CheckCircle className="w-12 h-12 sm:w-16 sm:h-16 text-white animate-in zoom-in-0 duration-500 delay-200" />
                                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping"></div>
                            </div>
        <div>
                                <h3 className="font-oswald text-lg sm:text-2xl font-bold text-white mb-2 animate-in slide-in-from-right-4 duration-500 delay-100">
                                    ¡Configuración guardada!
                                </h3>
                                <p className="font-montserrat text-white/90 text-sm sm:text-base animate-in slide-in-from-right-4 duration-500 delay-200">
                                    La personalización de diseño ha sido actualizada exitosamente.
                                </p>
                                <p className="font-montserrat text-white/80 text-xs sm:text-sm mt-2 animate-in slide-in-from-right-4 duration-500 delay-300">
                                    Regresando al panel...
                                </p>
                            </div>
                        </div>
                        
                        <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden animate-in slide-in-from-bottom-2 duration-500 delay-400">
                            <div 
                                className="bg-white h-full rounded-full transition-all duration-[2400ms] ease-linear"
                                style={{ width: `${progressWidth}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col space-y-4">
                {/* Breadcrumb */}
                <nav className="flex items-center space-x-2 text-sm font-montserrat overflow-x-auto">
                    <button 
                        className="text-text-primary hover:text-text-alternative transition-colors duration-300 whitespace-nowrap"
                        disabled={showSuccessMessage}
                    >
                        Inicio
                    </button>
                    <span className="text-text">/</span>
                    <button 
                        className="text-text-primary hover:text-text-alternative transition-colors duration-300 whitespace-nowrap"
                        disabled={showSuccessMessage}
                    >
                        Configuración general
                    </button>
                    <span className="text-text">/</span>
                    <span className="text-white whitespace-nowrap">Personalización de diseño</span>
                </nav>

                {/* Título */}
                <h1 className="font-oswald text-2xl sm:text-3xl font-bold text-white">Personalización de diseño</h1>
            </div>
            
            {/* Formulario */}
            <div className="space-y-6 sm:space-y-8">
                {/* Controles de Acción */}
                <div className="bg-background-grisclaro rounded-xl p-4 sm:p-8 border border-gray-600">
                    <div className="flex items-center space-x-3 mb-6">
                        <div className="p-2 bg-text-primary rounded-lg">
                            <Settings className="w-5 h-5 text-white" />
                        </div>
                        <h2 className="font-oswald text-lg sm:text-xl font-bold text-white">Acciones</h2>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <button
                            onClick={saveConfig}
                            disabled={isSubmitting || showSuccessMessage}
                            className="bg-text-primary hover:bg-background-secondary text-white px-6 py-3 rounded-lg font-montserrat font-medium transition-all duration-300 hover:scale-105 hover:shadow-medium flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                            <Save className="w-4 h-4" />
                            <span>{isSubmitting ? 'Guardando...' : 'Guardar'}</span>
                        </button>
                        
                        <button
                            onClick={loadConfig}
                            disabled={showSuccessMessage}
                            className="bg-background border border-gray-600 text-text px-6 py-3 rounded-lg font-montserrat font-medium hover:bg-background-grisclaro hover:text-white hover:border-text-primary transition-all duration-300 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Upload className="w-4 h-4" />
                            <span>Cargar</span>
                        </button>
                        
                        <button
                            onClick={resetConfig}
                            disabled={showSuccessMessage}
                            className="bg-background border border-gray-600 text-text px-6 py-3 rounded-lg font-montserrat font-medium hover:bg-background-grisclaro hover:text-white hover:border-text-primary transition-all duration-300 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <RotateCcw className="w-4 h-4" />
                            <span>Resetear</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                    {/* Panel de Controles */}
                    <div className="space-y-6">
                        {/* Configuración de Fuentes */}
                        <div className="bg-background-grisclaro rounded-xl p-4 sm:p-8 border border-gray-600">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="p-2 bg-text-primary rounded-lg">
                                    <Type className="w-5 h-5 text-white" />
                                </div>
                                <h2 className="font-oswald text-lg sm:text-xl font-bold text-white">Configuración de fuentes</h2>
                            </div>

                            <div className="space-y-6">
                                <FontSelector type="title" label="Título" />
                                <FontSelector type="subtitle" label="Subtítulo" />
                                <FontSelector type="body" label="Cuerpo de Texto" />
                            </div>
                        </div>

                        {/* Configuración de Colores de Fondo */}
                        <div className="bg-background-grisclaro rounded-xl p-4 sm:p-8 border border-gray-600">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="p-2 bg-text-primary rounded-lg">
                                    <Palette className="w-5 h-5 text-white" />
                                </div>
                                <h2 className="font-oswald text-lg sm:text-xl font-bold text-white">Colores de fondo</h2>
                            </div>

                            <div className="space-y-6">
                                <ColorPicker
                                    value={config.background.main}
                                    onChange={(value) => updateConfig('background.main', value)}
                                    label="Fondo Principal"
                                />
                                <ColorPicker
                                    value={config.background.navbar}
                                    onChange={(value) => updateConfig('background.navbar', value)}
                                    label="Fondo Navbar"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Previsualizador */}
                    <div className="space-y-6">
                        <div className="bg-background-grisclaro rounded-xl p-4 sm:p-8 border border-gray-600">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="p-2 bg-text-primary rounded-lg">
                                    <Eye className="w-5 h-5 text-white" />
                                </div>
                                <h2 className="font-oswald text-lg sm:text-xl font-bold text-white">Previsualización</h2>
                            </div>
                            
                            {/* Navbar Preview */}
                            <div 
                                className="p-4 rounded-t-lg border-b border-gray-600"
                                style={{ backgroundColor: config.background.navbar }}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-8 h-8 bg-text-primary rounded"></div>
                                        <span 
                                            className="font-semibold"
                                            style={{ 
                                                fontFamily: config.fonts.title.family,
                                                fontWeight: config.fonts.title.weight,
                                                color: config.fonts.title.color,
                                                fontSize: '1.2rem'
                                            }}
                                        >
                                            Mi Aplicación
                                        </span>
                                    </div>
                                    <div className="flex space-x-4">
                                        <span 
                                            className="text-sm"
                                            style={{ 
                                                fontFamily: config.fonts.body.family,
                                                color: config.fonts.body.color
                                            }}
                                        >
                                            Inicio
                                        </span>
                                        <span 
                                            className="text-sm"
                                            style={{ 
                                                fontFamily: config.fonts.body.family,
                                                color: config.fonts.body.color
                                            }}
                                        >
                                            Acerca
                                        </span>
                                        <span 
                                            className="text-sm"
                                            style={{ 
                                                fontFamily: config.fonts.body.family,
                                                color: config.fonts.body.color
                                            }}
                                        >
                                            Contacto
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Content Preview */}
                            <div 
                                className="p-6 rounded-b-lg"
                                style={{ backgroundColor: config.background.main }}
                            >
                                <h1
                                    style={{
                                        fontFamily: config.fonts.title.family,
                                        fontWeight: config.fonts.title.weight,
                                        color: config.fonts.title.color,
                                        fontSize: config.fonts.title.size,
                                        marginBottom: '1rem'
                                    }}
                                >
                                    Título Principal
                                </h1>
                                
                                <h2
                                    style={{
                                        fontFamily: config.fonts.subtitle.family,
                                        fontWeight: config.fonts.subtitle.weight,
                                        color: config.fonts.subtitle.color,
                                        fontSize: config.fonts.subtitle.size,
                                        marginBottom: '1rem'
                                    }}
                                >
                                    Subtítulo de la Sección
                                </h2>
                                
                                <p
                                    style={{
                                        fontFamily: config.fonts.body.family,
                                        fontWeight: config.fonts.body.weight,
                                        color: config.fonts.body.color,
                                        fontSize: config.fonts.body.size,
                                        lineHeight: '1.6'
                                    }}
                                >
                                    Este es un ejemplo del cuerpo de texto que se verá con la configuración 
                                    actual. Puedes ver cómo se aplican los cambios de fuente, peso, color 
                                    y tamaño en tiempo real mientras ajustas los controles.
                                </p>
                            </div>
                        </div>

                        {/* Clases Tailwind Generadas */}
                        <div className="bg-background-grisclaro rounded-xl p-4 sm:p-8 border border-gray-600">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="p-2 bg-text-primary rounded-lg">
                                    <Type className="w-5 h-5 text-white" />
                                </div>
                                <h2 className="font-oswald text-lg sm:text-xl font-bold text-white">Clases Tailwind Generadas</h2>
                            </div>
                            
                            <div className="space-y-4">
                                <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                                    <h4 className="text-white mb-2">Título:</h4>
                                    <pre className="whitespace-pre-wrap">
{`font-${config.fonts.title.family.toLowerCase().replace(/\s+/g, '-')} font-${config.fonts.title.weight} text-[${config.fonts.title.size}]`}
                                    </pre>
                                    <p className="text-gray-400 text-xs mt-1">
                                        Color: <span style={{ color: config.fonts.title.color }}>{config.fonts.title.color}</span>
                                    </p>
                                </div>

                                <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                                    <h4 className="text-white mb-2">Subtítulo:</h4>
                                    <pre className="whitespace-pre-wrap">
{`font-${config.fonts.subtitle.family.toLowerCase().replace(/\s+/g, '-')} font-${config.fonts.subtitle.weight} text-[${config.fonts.subtitle.size}]`}
                                    </pre>
                                    <p className="text-gray-400 text-xs mt-1">
                                        Color: <span style={{ color: config.fonts.subtitle.color }}>{config.fonts.subtitle.color}</span>
                                    </p>
                                </div>

                                <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                                    <h4 className="text-white mb-2">Cuerpo de texto:</h4>
                                    <pre className="whitespace-pre-wrap">
{`font-${config.fonts.body.family.toLowerCase().replace(/\s+/g, '-')} font-${config.fonts.body.weight} text-[${config.fonts.body.size}]`}
                                    </pre>
                                    <p className="text-gray-400 text-xs mt-1">
                                        Color: <span style={{ color: config.fonts.body.color }}>{config.fonts.body.color}</span>
                                    </p>
                                </div>

                                <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                                    <h4 className="text-white mb-2">Fondos:</h4>
                                    <pre className="whitespace-pre-wrap">
{`/* Fondo principal */
bg-[${config.background.main}]

/* Fondo navbar */
bg-[${config.background.navbar}]`}
                                    </pre>
                                </div>

                                <div className="bg-blue-900 text-blue-200 p-4 rounded-lg font-mono text-sm">
                                    <h4 className="text-white mb-2">Ejemplo de uso:</h4>
                                    <pre className="whitespace-pre-wrap">
{`<h1 className="font-${config.fonts.title.family.toLowerCase().replace(/\s+/g, '-')} font-${config.fonts.title.weight} text-[${config.fonts.title.size}]" style={{color: '${config.fonts.title.color}'}}>
  Mi Título
</h1>

<div className="bg-[${config.background.main}]">
  <p className="font-${config.fonts.body.family.toLowerCase().replace(/\s+/g, '-')} font-${config.fonts.body.weight} text-[${config.fonts.body.size}]" style={{color: '${config.fonts.body.color}'}}>
    Mi contenido
  </p>
</div>`}
                                    </pre>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomForm;
