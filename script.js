document.addEventListener('DOMContentLoaded', () => {

    //Inicio Relógio
    function atualizarRelogio(){
        const agora = new Date();
        const horas = String(agora.getHours()).padStart(2, '0');
        const minutos = String(agora.getMinutes()).padStart(2, '0');
        const segundos = String(agora.getSeconds()).padStart(2, '0');
        const relogio = document.getElementById('relogio');
        if (relogio) {
            relogio.textContent = `${horas}:${minutos}:${segundos}`;
        }
    }
    setInterval(atualizarRelogio, 1000); // 1 Segundo
    atualizarRelogio();
    //Fim Relógio
    
    //Inicio do alteração do Tema
    const btnTema = document.getElementById("btnTema");
    const temaSalvo = localStorage.getItem('tema');
    if (temaSalvo === 'escuro'){
        document.body.classList.add('tema-escuro');
        if (btnTema)
            btnTema.innerHTML = '<i class="bi bi-sun-fill"></i>Tema';
    }
    if(btnTema){
        btnTema.addEventListener('click', ()=>{
            document.body.classList.toggle('tema-escuro');
            const estaEscuro = 
                document.body.classList.contains('tema-escuro');
            
            if(estaEscuro){
                btnTema.innerHTML = '<i class="bi bi-sun-fill"></i>Tema';
                localStorage.setItem('tema', 'escuro');                
            }
            else {
                btnTema.innerHTML = '<i class="bi bi-moon-stars-fill"></i>Tema';
                localStorage.setItem('tema', 'claro');                     
            }
        });
    }
    //Fim da alteração do Tema

    //Inicio Contador
    let contador = 0;
    const displayContador = document.getElementById('contador');
    const btnContar = document.getElementById('btnContar');
    const btnReiniciar = document.getElementById('btnReiniciar');

    //botao clique aqui
    if(btnContar){
        btnContar.addEventListener('click', ()=>{
            contador++;
            displayContador.textContent = contador;
            displayContador.classList.add('contador-animado');
            setTimeout(()=>{
                displayContador.classList.remove('contador-animado');
                }, 300);
            
        });
    } //fim btnContar

    if (btnReiniciar){
        btnReiniciar.addEventListener('click', ()=>{
            contador = 0;
            displayContador.textContent = contador;
            displayContador.classList.add('contador-animado');
            setTimeout(()=>{
                displayContador.classList.remove('contador-animado');
                }, 300);
            
        });
    }
    //Fim Contador

    //inicio formulario
    const form = document.getElementById('formContato');
    const alertaSucesso =  document.getElementById('alertaSucesso');
    
    if (form){
        form.addEventListener('submit', (e)=>{
            e.preventDefault(); //recarrega a pagina ao enviar
            e.stopPropagation(); //impede que o evento "suba"
            if(!form.checkValidity()){
                form.classList.add('was-validated');
                return;
            } 
            form.classList.remove('was-validated');
            alertaSucesso.classList.remove('d-none');
            form.reset();

            setTimeout(()=>{
                alertaSucesso.classList.add('d-none');
            }, 3000);
        });
    }
    //fim formulario

}); //fim DOM

