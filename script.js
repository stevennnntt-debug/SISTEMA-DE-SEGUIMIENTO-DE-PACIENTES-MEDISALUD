// CÓDIGO MÉDICO (solo doctores)
const CODIGO_MEDICO = "MEDI2025";

// BASE DE DATOS
const pacientes = {
    "P001": { nombre:"Juan Pérez", edad:45, diagnostico:"Neumonía", estado:"Estable", medico:"Dr. Luis Andrade", visita:"10h00 - 12h00", restricciones:"Uso obligatorio de mascarilla" },
    "P002": { nombre:"María Gómez", edad:32, diagnostico:"Apendicitis", estado:"En observación", medico:"Dra. Ana Morales", visita:"15h00 - 17h00", restricciones:"Solo un visitante autorizado" },
    "P003": { nombre:"Carlos López", edad:60, diagnostico:"Infarto", estado:"Crítico", medico:"Dr. Miguel Torres", visita:"No permitida", restricciones:"Área UCI" },
    "P004": { nombre:"Ana Rodríguez", edad:27, diagnostico:"Fractura", estado:"Estable", medico:"Dr. Jorge Salazar", visita:"09h00 - 11h00", restricciones:"No apoyar extremidad" },
    "P005": { nombre:"Luis Mendoza", edad:50, diagnostico:"Diabetes", estado:"En tratamiento", medico:"Dra. Paula Rivas", visita:"14h00 - 16h00", restricciones:"Dieta controlada" },
    "P006": { nombre:"Sofía Herrera", edad:19, diagnostico:"Anemia", estado:"Observación", medico:"Dr. Andrés Molina", visita:"11h00 - 13h00", restricciones:"Reposo absoluto" },
    "P007": { nombre:"Miguel Castro", edad:68, diagnostico:"ACV", estado:"Crítico", medico:"Dr. Fernando Ruiz", visita:"Restringida", restricciones:"Solo familiares" },
    "P008": { nombre:"Valeria Torres", edad:35, diagnostico:"Colecistitis", estado:"Postoperatorio", medico:"Dra. Camila León", visita:"16h00 - 18h00", restricciones:"Evitar esfuerzos" },
    "P009": { nombre:"José Ramírez", edad:55, diagnostico:"Hipertensión", estado:"Estable", medico:"Dr. Ricardo Vega", visita:"08h00 - 10h00", restricciones:"Control diario" },
    "P010": { nombre:"Daniela Flores", edad:41, diagnostico:"Infección renal", estado:"Tratamiento", medico:"Dra. Elena Cedeño", visita:"13h00 - 15h00", restricciones:"Hidratación constante" }
};

// PORTADA
function iniciarSistema() {
    document.getElementById("portada").style.display = "none";
    document.getElementById("sistema").style.display = "block";
}

// CONSULTAR
function consultarPaciente() {
    const codigo = document.getElementById("codigoBuscar").value.toUpperCase();
    const resultado = document.getElementById("resultado");

    if (pacientes[codigo]) {
        const p = pacientes[codigo];
        resultado.style.display = "block";
        resultado.innerHTML = `
            <h3>📋 Información del Paciente</h3>
            <p><strong>Nombre:</strong> ${p.nombre}</p>
            <p><strong>Edad:</strong> ${p.edad} años</p>
            <p><strong>Diagnóstico:</strong> ${p.diagnostico}</p>
            <p><strong>Estado:</strong> ${p.estado}</p>
            <p><strong>Médico:</strong> ${p.medico}</p>
            <p><strong>Visitas:</strong> ${p.visita}</p>
            <p><strong>Restricciones:</strong> ${p.restricciones}</p>
        `;
    } else {
        resultado.style.display = "block";
        resultado.innerHTML = "<p>❌ Paciente no encontrado</p>";
    }
}

// VERIFICAR Y REGISTRAR
function verificarYRegistrar() {
    const codigoIngresado = document.getElementById("codigoMedico").value;

    if (codigoIngresado !== CODIGO_MEDICO) {
        alert("⛔ Código médico incorrecto. Acceso denegado.");
        return;
    }

    const codigo = document.getElementById("r_codigo").value.toUpperCase();

    pacientes[codigo] = {
        nombre: r_nombre.value,
        edad: r_edad.value,
        diagnostico: r_diagnostico.value,
        estado: r_estado.value,
        medico: r_medico.value,
        visita: r_visita.value,
        restricciones: r_restricciones.value
    };

    alert("✅ Paciente registrado correctamente en MedíSalud");
    document.getElementById("formRegistro").reset();
}