let inventario = JSON.parse(localStorage.getItem('inventario')) || [];
let ventas = JSON.parse(localStorage.getItem('ventas')) || [];
let gastos = JSON.parse(localStorage.getItem('gastos')) || [];

function saveData() {
    localStorage.setItem('inventario', JSON.stringify(inventario));
    localStorage.setItem('ventas', JSON.stringify(ventas));
    localStorage.setItem('gastos', JSON.stringify(gastos));
}

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
    document.getElementById(section).style.display = 'block';
    
    if (section === 'inventario') actualizarInventario();
    if (section === 'ventas') actualizarSelectVentas();
    if (section === 'gastos') actualizarGastos();
    if (section === 'reportes') generarReporte();
}

// ... (mantengo las funciones anteriores iguales: agregarProducto, registrarVenta, etc.)

function generarReporte() {
    // Ventas por producto
    const ventasPorProducto = {};
    ventas.forEach(v => {
        if (!ventasPorProducto[v.producto]) {
            ventasPorProducto[v.producto] = {cantidad: 0, total: 0};
        }
        ventasPorProducto[v.producto].cantidad += v.cantidad;
        ventasPorProducto[v.producto].total += v.total;
    });

    let html = `<h2>Reporte Detallado por Producto</h2>`;

    html += `<h3>📊 Ventas por Producto</h3>`;
    html += `<table style="width:100%; border-collapse: collapse;">`;
    html += `<tr style="background:#4CAF50; color:white;"><th>Producto</th><th>Cantidad Vendida</th><th>Total S/</th></tr>`;

    let totalVentas = 0;
    Object.keys(ventasPorProducto).forEach(prod => {
        const data = ventasPorProducto[prod];
        totalVentas += data.total;
        html += `<tr style="border-bottom:1px solid #ddd;">
                    <td>${prod}</td>
                    <td>${data.cantidad}</td>
                    <td>S/ ${data.total.toFixed(2)}</td>
                 </tr>`;
    });
    html += `</table>`;

    // Gastos
    const totalGastos = gastos.reduce((sum, g) => sum + g.monto, 0);

    html += `<h3>💰 Gastos Totales: S/ ${totalGastos.toFixed(2)}</h3>`;

    // Ganancia
    const ganancia = totalVentas - totalGastos;
    html += `<h2 style="color:green;">Ganancia Total: S/ ${ganancia.toFixed(2)}</h2>`;

    // Inventario actual
    html += `<h3>📦 Inventario Actual</h3><ul>`;
    inventario.forEach(p => {
        html += `<li>${p.nombre}: ${p.cantidad} ${p.unidad}</li>`;
    });
    html += `</ul>`;

    document.getElementById('reporteContenido').innerHTML = html;
}

// Mantén las demás funciones (agregarProducto, registrarVenta, etc.) iguales al final