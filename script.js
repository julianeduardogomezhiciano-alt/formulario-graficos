const form = document.getElementById('salesForm');
const ctx = document.getElementById('ventasChart').getContext('2d');

// Datos iniciales vacíos
const data = {
  labels: [],
  datasets: [{
    label: 'Ventas por mes',
    data: [],
    backgroundColor: 'rgba(54, 162, 235, 0.6)',
    borderColor: 'rgba(54, 162, 235, 1)',
    borderWidth: 2
  }]
};

// Crear el gráfico
let ventasChart = new Chart(ctx, {
  type: 'bar', // Puedes cambiar a 'line', 'pie', etc.
  data: data,
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Monto de Ventas (USD)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Meses'
        }
      }
    }
  }
});

// Evento del formulario
form.addEventListener('submit', e => {
  e.preventDefault();
  
  const mes = document.getElementById('mes').value;
  const monto = parseFloat(document.getElementById('monto').value);

  // Verificar si el mes ya existe en los datos
  const index = data.labels.indexOf(mes);
  if (index !== -1) {
    // Si existe, actualizamos el monto sumando
    data.datasets[0].data[index] += monto;
  } else {
    // Si no existe, lo agregamos
    data.labels.push(mes);
    data.datasets[0].data.push(monto);
  }

  // Actualizar gráfico
  ventasChart.update();

  // Limpiar campo de monto
  document.getElementById('monto').value = '';
});
