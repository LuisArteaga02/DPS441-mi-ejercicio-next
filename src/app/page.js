'use client'
/**
* COMPONENTE: Una pieza de interfaz independiente y reutilizable.
* PROPS: Parámetros que recibe el componente para mostrar datos distintos.
*/
function TarjetaEstudiante({ nombre, carnet, colorFavorito }) {
return (
// JSX: Usamos className en lugar de class para evitar conflictos con JS.
<div
className="border-t-8 rounded-lg shadow-md p-6 bg-white"
style={{ borderTopColor: colorFavorito }}
>
{/* Insertamos variables y código de JS usando llaves {} */}
<h2 className="text-2xl font-bold mb-2">Estudiante: {nombre}</h2>
<p className="text-gray-600 mb-1">Carnet: {carnet}</p>
<p style={{ color: colorFavorito }} className="font-semibold">
Estado: Conectado
</p>
</div>
)
}
export default function Home() {
return (
<div className="min-h-screen bg-gray-50 p-8">
<div className="max-w-6xl mx-auto">
<h1 className="text-4xl font-bold text-center mb-2">
Panel de Estudiantes - Universidad Don Bosco
</h1>
<p className="text-center text-gray-600 mb-8">
Aplicando conceptos de Componentes y JSX con Next.js.
</p>
<div className="grid md:grid-cols-2 gap-6">
{/* Renderizamos el componente del Profesor */}
<TarjetaEstudiante
nombre="Ing. Juan Menjivar"
carnet="DOCENTE-UDB"
colorFavorito="#003366"
/>
{/* ==========================================
RETO PARA EL ALUMNO:
1. Crea una nueva <TarjetaEstudiante /> abajo.
2. Pásale tu nombre real en 'nombre'.
3. Pásale tu número de carnet en 'carnet'.
4. Elige tu color favorito (ej: '#FF0000', '#00AA00', '#8B00FF').
5. Guarda el archivo y mira el navegador.
========================================== */}
{/* ESCRIBE TU COMPONENTE AQUÍ ABAJO */}
<TarjetaEstudiante
nombre="Luis Enrique Cartagena Arteaga"
carnet="CA241136"
colorFavorito="#702963"
/>

<TarjetaEstudiante
nombre="Daniel Enrique FLores Lino"
carnet="FL220294"
colorFavorito="#04d5ff"
/>

<TarjetaEstudiante
nombre="Ricardo Daniel Alfaro Tomasino"
carnet="AT232988"
colorFavorito="#2c2cff"
/>

<TarjetaEstudiante
nombre="Luis Ernesto Ortiz Hernandez"
carnet="OH242206"
colorFavorito="#0bea25"
/>

<TarjetaEstudiante
nombre="Diego Alexander Balcaceres Hernandez"
carnet="BH241800"
colorFavorito="#71029c"
/>
</div>
</div>
</div>
)
}