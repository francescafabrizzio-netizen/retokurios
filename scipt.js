window.onload = function() {
    const history = document.getElementById('history');
    const userInput = document.getElementById('user-input');
    const terminal = document.getElementById('terminal');
    const hearts = document.getElementById('heart-icons');
    const screenReset = document.getElementById('screen-reset');
    const resistorBox = document.getElementById('resistor-selector');

    let nivelActual = 0;
    let vidas = 3;
    let coloresSeleccionados = [];

    const desafios = [
        { q: "NIVEL 1: Seguridad. <br> 'La llave maestra está escondida en un comentario HTML'.", a: "abracadabra", p: "Inspecciona el código (F12) y busca líneas verdes." },
        { q: "NIVEL 2: Hardware. <br> 'Soy la placa azul de desarrollo más usada'.", a: "arduino", p: "Empieza por A." },
        { q: "NIVEL 3: Resistencia. <br> 'Usa el selector para calcular 1000 Ohmios (1kΩ)'.", a: "SKIP_RESI", p: "Marrón(1), Negro(0), Rojo(x100)." },
        { q: "NIVEL 4: Percepción. <br> 'Mido distancias usando ondas de sonido'.", a: "ultrasonico", p: "Sensor HC-SR04." },
        { q: "NIVEL 5: Programación. <br> 'Ciclo que se repite MIENTRAS la condición sea true'.", a: "while", p: "Palabra de 5 letras en inglés." }
    ];

    function actualizarVidas() {
        hearts.innerText = "❤".repeat(vidas);
        if (vidas <= 0) triggerReset();
    }

    function triggerReset() {
        screenReset.classList.remove('hidden');
        let prog = 0;
        const fill = document.getElementById('reset-fill');
        const timer = setInterval(() => {
            prog++;
            fill.style.width = prog + "%";
            if (prog >= 100) {
                clearInterval(timer);
                location.reload(); // Reinicia al principio
            }
        }, 40);
    }

    function print(texto, clase = "") {
        const p = document.createElement('p');
        p.innerHTML = `> ${texto}`;
        if (clase) p.classList.add(clase);
        history.appendChild(p);
        history.scrollTop = history.scrollHeight;
    }

    window.ejecutarComando = function(cmd) {
        const valor = cmd ? cmd.toLowerCase().trim() : userInput.value.toLowerCase().trim();
        if (!cmd) userInput.value = '';
        if (valor === "") return;

        if (valor === 'pista') {
            print("HINT: " + desafios[nivelActual].p, "system-msg");
            return;
        }

        if (valor === desafios[nivelActual].a || cmd === "SKIP_RESI") {
            history.innerHTML = '<p class="success">--- ACCESS GRANTED - LOADING NEXT LEVEL ---</p>';
            nivelActual++;
            
            // Activar selector si es el nivel de la resistencia
            resistorBox.classList.toggle('hidden', nivelActual !== 2);

            if (nivelActual < desafios.length) {
                setTimeout(() => print(desafios[nivelActual].q), 600);
            } else {
                abrirVictoria();
            }
        } else {
            vidas--;
            actualizarVidas();
            print("ERROR: ACCESS DENIED. Retries left: " + vidas, "error");
            terminal.classList.add('error-animation');
            setTimeout(() => terminal.classList.remove('error-animation'), 300);
        }
    };

    window.seleccionarColor = function(color) {
        if (coloresSeleccionados.length < 3) {
            coloresSeleccionados.push(color);
            document.getElementById('seleccion-actual').innerText = "Selection: " + coloresSeleccionados.join(" - ");
        }
    };

    window.verificarResistencia = function() {
        const correctos = ["marron", "negro", "rojo"];
        if (coloresSeleccionados.join() === correctos.join()) {
            coloresSeleccionados = [];
            ejecutarComando("SKIP_RESI");
        } else {
            vidas--;
            actualizarVidas();
            coloresSeleccionados = [];
            document.getElementById('seleccion-actual').innerText = "Selection: ---";
            print("ERROR: Wrong resistance value.", "error");
            terminal.classList.add('error-animation');
            setTimeout(() => terminal.classList.remove('error-animation'), 300);
        }
    };

    userInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') ejecutarComando(); });

    function abrirVictoria() {
        document.getElementById('modal-archivo').classList.remove('modal-hidden');
        let prog = 0;
        const fill = document.getElementById('progress-fill');
        const timer = setInterval(() => {
            prog++;
            fill.style.width = prog + "%";
            if (prog >= 100) {
                clearInterval(timer);
                document.getElementById('file-content').classList.remove('hidden');
            }
        }, 30);
    }

    document.getElementById('close-btn').onclick = () => document.getElementById('modal-archivo').classList.add('modal-hidden');

    // Lluvia de código decorativa
    const rainContainer = document.getElementById('code-rain');
    for (let i = 0; i < 20; i++) {
        const div = document.createElement('div');
        div.className = 'code-column';
        div.style.left = Math.random() * 100 + "vw";
        div.style.animationDuration = (Math.random() * 2 + 2) + "s";
        div.innerHTML = "10".repeat(5).split("").join("<br>");
        rainContainer.appendChild(div);
    }

    print(desafios[0].q);
};