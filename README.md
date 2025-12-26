# Landing Page - Pack de Recetas Fit

Landing page profesional para vender el Pack de Recetas Fit de Salud700.

## 📁 Estructura de Archivos

```
/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # JavaScript para animaciones
├── logo-placeholder.png
├── problema-1.jpg
├── solucion-1.jpg
├── garantia.jpg
├── oferta-especial.jpg
├── otros-productos.jpg
├── testimonios.jpg
├── video-thumbnail.jpg
└── README.md
```

## 🎨 Características

- ✅ Diseño minimalista y profesional
- ✅ 7 secciones completas
- ✅ Animaciones suaves al scroll
- ✅ Totalmente responsive (móvil y desktop)
- ✅ Integración con WhatsApp
- ✅ Optimizado para conversión

## 📝 Secciones Incluidas

1. **Introducción**: Hero con título, video y descripción
2. **Problema y Solución**: 2 bloques alternados con imágenes y texto
3. **Características y Beneficios**: 4 cards con íconos + botón CTA
4. **Garantías**: Garantía de satisfacción con detalles
5. **Detalles de Oferta**: Imagen cuadrada con overlay de precio
6. **Otros Productos**: Showcase de productos adicionales
7. **Comentarios**: Testimonios de clientes

## 🔧 Personalización

### 1. Reemplazar imágenes
Reemplaza las imágenes placeholder con tus propias imágenes:
- `logo-placeholder.png` → Tu logo
- `problema-1.jpg` → Imagen del problema (600x500px recomendado)
- `solucion-1.jpg` → Imagen de la solución (600x500px recomendado)
- `garantia.jpg` → Imagen de garantía (600x500px recomendado)
- `oferta-especial.jpg` → Imagen de oferta (800x800px - CUADRADA)
- `otros-productos.jpg` → Imagen con otros productos (900x600px recomendado)
- `testimonios.jpg` → Captura de comentarios de clientes (1000x700px recomendado)
- `video-thumbnail.jpg` → Miniatura del video (900x506px recomendado)

### 2. Agregar tu video
En el archivo `index.html`, línea 40, cambia la ruta del video:
```html
<source src="./videos/intro-video.mp4" type="video/mp4">
```
Por la ruta donde tengas tu video guardado.

### 3. Actualizar número de WhatsApp
Busca en `index.html` todas las instancias de:
```
https://wa.me/5491123456789
```
Y reemplázalas con tu número de WhatsApp (incluye código de país).

### 4. Editar textos
Todos los textos están en el archivo `index.html`. Simplemente busca y modifica:
- Títulos
- Descripciones
- Beneficios
- Precios
- Textos de garantía

### 5. Cambiar colores
En el archivo `styles.css`, al inicio encontrarás las variables de color:
```css
:root {
    --color-primary: #8B7355;
    --color-secondary: #A88B6C;
    --color-accent: #6B8E23;
    /* ... más colores */
}
```
Modifica estos valores hexadecimales para cambiar la paleta de colores.

## 🚀 Cómo usar

1. **Desarrollo local**: Simplemente abre `index.html` en tu navegador
2. **Hosting**: Sube todos los archivos a tu servidor web o hosting

### Hosting recomendados (gratuitos):
- Netlify (netlify.com)
- Vercel (vercel.com)
- GitHub Pages (pages.github.com)

## 📱 Responsive

La landing está optimizada para:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Móvil (hasta 767px)

## ⚡ Rendimiento

- Animaciones CSS nativas (sin librerías pesadas)
- Lazy loading para video
- Imágenes optimizadas
- JavaScript vanilla (sin frameworks)

## 🎯 CTAs (Llamados a la acción)

Hay 4 botones que llevan a WhatsApp:
1. Botón principal en sección de beneficios
2. Botón en sección de oferta
3. Botón en sección de otros productos (mensaje diferente)
4. Botón final en testimonios

## 💡 Tips de conversión

1. Usa imágenes reales de tus recetas
2. El video debe ser corto (30-90 segundos)
3. Actualiza los testimonios con comentarios reales
4. Mantén la oferta por tiempo limitado para crear urgencia
5. Usa fotos de personas reales en lugar de stock photos

## 🔄 Actualizaciones futuras sugeridas

- [ ] Agregar contador de tiempo para la oferta
- [ ] Sistema de cupones de descuento
- [ ] Integrar Google Analytics
- [ ] Agregar chat en vivo
- [ ] Formulario de captura de emails

## 📞 Soporte

Si necesitas ayuda con la personalización, recuerda que todos los archivos están comentados y son fáciles de entender, incluso sin experiencia en programación.

---

**Hecho con ❤️ para Salud700**
