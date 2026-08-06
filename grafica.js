 // ============================================================
        // CONTROL DE VISTAS (NAVEGACIÓN MULTISECCIÓN)
        // ============================================================
        function switchView(viewId, btnElement) {
            document.querySelectorAll('.app-view').forEach(view => {
                view.classList.remove('active');
            });
            
            document.querySelectorAll('.nav-item').forEach(btn => {
                btn.classList.remove('active');
            });

            const targetView = document.getElementById('view-' + viewId);
            if (targetView) {
                targetView.classList.add('active');
            }

            if (btnElement) {
                btnElement.classList.add('active');
            }

            // Renderizar dashboard si entra a la sección
            if (viewId === 'dashboard') {
                renderCharts();
            }
        }

        // CONTROL DE ACORDEÓN
        function toggleAccordion(header) {
            const body = header.nextElementSibling;
            const isVisible = body.style.display === 'block';
            body.style.display = isVisible ? 'none' : 'block';
        }

        // ============================================================
        // CONFIGURACIÓN Y RENDERIZADO DE GRÁFICAS (CHART.JS)
        // ============================================================
        let chartsInitialized = false;

        function renderCharts() {
            if (chartsInitialized) return; // Previene re-renderizado
            chartsInitialized = true;

            // Configuración Global de Colores extraídos de la paleta CSS
            const colorDorado = '#f1c40f';
            const colorAzul = '#4e99fb';
            const colorVerde = '#ffaf02';
            const colorRojo = '#fd0808';
            const colorGris = '#94a3b8';

            // 1. Gráfica Asistencia General (Dona)
            new Chart(document.getElementById('chartAsistenciaGeneral'), {
                type: 'doughnut',
                data: {
                    labels: ['Asistentes', 'Faltantes Meta'],
                    datasets: [{
                        data: [820, 180],
                        backgroundColor: [colorDorado, 'rgba(255,255,255,0.1)'],
                        borderColor: 'transparent'
                    }]
                },
                options: { responsive: true, plugins: { legend: { labels: { color: '#fff' } } } }
            });

            // 2. Gráfica Asistencia por Red (Barras)
            new Chart(document.getElementById('chartAsistenciaRedes'), {
                type: 'bar',
                data: {
                    labels: ['Hombres', 'Mujeres', 'Jóvenes', 'Teens', 'Parejas'],
                    datasets: [{
                        label: 'Asistencia Promedio',
                        data: [180, 290, 150, 90, 110],
                        backgroundColor: [colorAzul, colorDorado, colorVerde, colorRojo, '#9b59b6']
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        x: { ticks: { color: colorGris } },
                        y: { ticks: { color: colorGris } }
                    },
                    plugins: { legend: { display: false } }
                }
            });

            // 3. Gráfica Crecimiento de Miembros General (Líneas)
            new Chart(document.getElementById('chartCrecimiento'), {
                type: 'line',
                data: {
                    labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Total Miembros',
                        data: [450, 520, 610, 680, 790, 880],
                        borderColor: colorDorado,
                        backgroundColor: 'rgba(241, 196, 15, 0.1)',
                        fill: true,
                        tension: 0.3
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        x: { ticks: { color: colorGris } },
                        y: { ticks: { color: colorGris } }
                    }
                }
            });

            // 4. Gráfica Estado Civil (Pie Chart)
            new Chart(document.getElementById('chartEstadoCivil'), {
                type: 'pie',
                data: {
                    labels: ['Casados', 'Solteros', 'Viudos', 'Separados', 'Unión Libre'],
                    datasets: [{
                        data: [350, 280, 40, 60, 150],
                        backgroundColor: [colorAzul, colorDorado, colorGris, colorRojo, colorVerde]
                    }]
                },
                options: { responsive: true, plugins: { legend: { labels: { color: '#fff' } } } }
            });
        }