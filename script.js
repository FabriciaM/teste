function Duos(){
     document.getElementById("resultado-mais").innerHTML = "";
     document.getElementById("resultado-rotinas").innerHTML = "";
     document.getElementById("resultado-acne").innerHTML = "";
     document.getElementById("resultado-duo").innerHTML = `
                <div class="produtos">
                    <div id="imagem"> <img src="imagens/D1.png" alt="Produto 1"></div>
                    <h3>Protetor Solar + Calming Cream</h3>
                    <p>R$99,00</p>
                    <button onclick="adicionarAoCarrinho('Protetor Solar + Calming Cream', 99.00,'imagens/D1.png')">Comprar</button>
                </div>
                <div class="produtos">
                    <div id="imagem"> <img src="imagens/D2.png" alt="Produto 2"></div>
                    <h3>Ácido Glicólico + Ácido Mandélico</h3>
                    <p>R$151,98</p>
                    <button onclick="adicionarAoCarrinho('Ácido Glicólico + Ácido Mandélico', 151.98,'imagens/D2.png')">Comprar</button>
                </div>
                <div class="produtos">
                    <div id="imagem"> <img src="imagens/D3.png" alt="Produto 3"></div>
                    <h3>Peptide Cream + Eye Cream</h3>
                    <p>R$303,98</p>
                    <button onclick="adicionarAoCarrinho('Peptide Cream + Eye Cream', 303.98,'imagens/D3.png')">Comprar</button>
                </div>
                <div class="produtos">
                    <div id="imagem"> <img src="imagens/D4.png" alt="Produto 4"></div>
                    <h3>Retinal + Calming Cream</h3>
                    <p>R$179,98</p>
                    <button onclick="adicionarAoCarrinho('Retinal + Calming Cream', 179.98,'imagens/D4.png')">Comprar</button>
                </div>`
}

function Mais(){
     document.getElementById("resultado-duo").innerHTML = "";
     document.getElementById("resultado-rotinas").innerHTML = "";
     document.getElementById("resultado-acne").innerHTML = "";
    document.getElementById("resultado-mais").innerHTML =`<div class="produtos">
                    
                    <div id="imagem"> <img src="imagens/img1.png" alt="Produto 1"></div>
                    <h3>Gel-creme Hidratante Calmante</h3>
                    <p class="des">Gel-creme hidratante calmante</p>
                    <p>R$47,49</p>
                    <button onclick="adicionarAoCarrinho('Gel-creme Hidratante Calmante', 47.49,'imagens/img1.png')">Comprar</button>
                </div>

                <div class="produtos">
                    <div id="imagem"> <img src="imagens/img2.png" alt="Produto 2"></div>
                    <h3>Protetor Solar FPS 60</h3>
                    <p class="des">Filtro solar oil-free com toque seco</p>
                    <p>R$56,99</p>
                    <button onclick="adicionarAoCarrinho('Protetor Solar FPS 60', 56.99,'imagens/img2.png')">Comprar</button>
                </div>

                <div class="produtos">
                    <div id="imagem"> <img src="imagens/img3.png" alt="Produto 3"></div>
                    <h3>Esfoliante Químico - Ácido Glicólico</h3>
                    <p class="des">Reduz poros e melhora a textura da pele</p>
                    <p>R$75,99</p>
                    <button onclick="adicionarAoCarrinho('Esfoliante Químico - Ácido Glicólico', 75.99,'imagens/img3.png')">Comprar</button>
                </div>

                <div class="produtos">
                    <div id="imagem"> <img src="imagens/img4.png" alt="Produto 4"></div>
                    <h3>Ácido Mandélico</h3>
                    <p class="des">Gel Clcategoriasdor Antiacne</p>
                    <p>R$75,99</p>
                    <button onclick="adicionarAoCarrinho('Ácido Mandélico', 75.99,'imagens/img4.png')">Comprar</button>
                </div>`
}

function Rotina(){
     document.getElementById("resultado-duo").innerHTML = "";
     document.getElementById("resultado-mais").innerHTML = "";
     document.getElementById("resultado-acne").innerHTML = "";
     document.getElementById("resultado-rotinas").innerHTML = `
     <div class="produtos">
                    
                    <div id="imagem"> <img src="imagens/R1.png" alt="Produto 1"></div>
                    <h3>Rotina Cuidado Básico</h3>
                    <p class="des">Limpador Glicerinado + Calming Cream + Protetor Solar</p>
                    <p>R$169,97</p>
                    <button onclick="adicionarAoCarrinho('Rotina Cuidado Básico', 169.97,'imagens/R1.png')">Comprar</button>
                </div>

                <div class="produtos">
                    <div id="imagem"> <img src="imagens/R2.png" alt="Produto 2"></div>
                    <h3>Rotina para Pele Oleosa</h3>
                    <p class="des">Gel de Limpeza + Ácido Salicílico + Calming Cream + Protetor Solar</p>
                    <p>R$259,97</p>
                    <button onclick="adicionarAoCarrinho('Rotina para Pele Oleosa', 259.97,'imagens/R2.png')">Comprar</button>
                </div>

                <div class="produtos">
                    <div id="imagem"> <img src="imagens/R3.png" alt="Produto 3"></div>
                    <h3>Rotina para Pele Sensível</h3>
                    <p class="des">Emulsão de Limpeza + Niacinamide + Intensive Cream + Protetor Solar </p>
                    <p>R$309,97</p>
                    <button onclick="adicionarAoCarrinho('Rotina para Pele Sensível', 309.97,'imagens/R3.png')">Comprar</button>
                </div>

                <div class="produtos">
                    <div id="imagem"> <img src="imagens/R4.png" alt="Produto 4"></div>
                    <h3>Rotina para Pele Mista</h3>
                    <p class="des">Vitamina C + Calming Cream + Protetor Solar + Limpador Glicerinado</p>
                    <p>R$269,96</p>
                    <button onclick="adicionarAoCarrinho('Rotina para Pele Mista', 269.96,'imagens/R4.png')">Comprar</button>
                </div>
     `;
}

function Acne(){
        document.getElementById("resultado-duo").innerHTML = "";
        document.getElementById("resultado-mais").innerHTML = "";
        document.getElementById("resultado-rotinas").innerHTML = "";
        document.getElementById("resultado-acne").innerHTML = `
     <div class="produtos">
                    
                    <div id="imagem"> <img src="imagens/A1.png" alt="Produto 1"></div>
                    <h3>Kit Antiacne</h3>
                    <p class="des">Ajuda a controlar a oleosidade, prevenir novas erupções e recuperar a saúde e o viço da pele</p>
                    <p>R$259,98</p>
                    <button onclick="adicionarAoCarrinho('Kit Antiacne', 259.98,'imagens/A1.png')">Comprar</button>
                </div>

                <div class="produtos">
                    <div id="imagem"> <img src="imagens/A2.png" alt="Produto 2"></div>
                    <h3>Sérum Antiacne Adapalenato</h3>
                    <p class="des">Apresenta efeito anti-aging com melhora de linhas finas e aparência geral da pele.</p>
                    <p>R$119,99</p>
                    <button onclick="adicionarAoCarrinho('Sérum Antiacne Adapalenato', 119.99,'imagens/A2.png')">Comprar</button>
                </div>

                <div class="produtos">
                    <div id="imagem"> <img src="imagens/A3.png" alt="Produto 3"></div>
                    <h3>Tônico Antioleosidade - <br>  Ácido Salicílico</h3>
                    <p class="des">Reduz poros dilatados e melhora a textura da pele</p>
                    <p>R$89,99</p>
                    <button onclick="adicionarAoCarrinho('Tônico Antioleosidade - Ácido Salicílico', 89.99,'imagens/A3.png')">Comprar</button>
                </div>

                <div class="produtos">
                    <div id="imagem"> <img src="imagens/A4.png" alt="Produto 4"></div>
                    <h3>Gel-creme Retexturizador Antioleosidade</h3>
                    <p class="des">14% Ácido Glicólico + 2% Niacinamida + 0,5% LHA</p>
                    <p>R$99,99</p>
                    <button onclick="adicionarAoCarrinho('Gel-creme Retexturizador Antioleosidade', 99.99,'imagens/A4.png')">Comprar</button>
                </div>
     `
}

// Variáveis do carrinho
let produtos = [];
let valorconta = [];
let imagens = [];
let quantidades = [];

function adicionarAoCarrinho(nomeProduto, preco, img) {
    let index = produtos.indexOf(nomeProduto);
    if (index > -1) {
        quantidades[index]++;
    } else {
        produtos.push(nomeProduto);
        valorconta.push(preco);
        imagens.push(img);
        quantidades.push(1);
    }

    // calcula total para atualizar contador imediatamente
    const total = quantidades.reduce((acc, q) => acc + (q || 0), 0);
    const qtdEl = document.getElementById("quantidade-itens");
    if (qtdEl) qtdEl.textContent = total;
    

    // atualiza painel caso esteja aberto (exibir é seguro agora)
    exibir();
}
// Aumenta a quantidade de um item
function aumentarQuantidade(index) {
    quantidades[index]++;
    const total = quantidades.reduce((acc, q) => acc + (q || 0), 0);
    const qtdEl = document.getElementById("quantidade-itens");
    if (qtdEl) qtdEl.textContent = total;
    
    exibir();
}
// Diminui a quantidade de um item
function diminuirQuantidade(index) {
    if (quantidades[index] > 1) {
        quantidades[index]--;
    } else {
        produtos.splice(index, 1);
        valorconta.splice(index, 1);
        imagens.splice(index, 1);
        quantidades.splice(index, 1);
    }
    const total = quantidades.reduce((acc, q) => acc + (q || 0), 0);
    const qtdEl = document.getElementById("quantidade-itens");
    if (qtdEl) qtdEl.textContent = total;
    
    exibir();
}
// Exibe o carrinho
function exibir() {
    const resultado = document.getElementById("resultado"); // pode ser null se carrinho fechado
    let soma = 0;
    let contador = 0;

    if (resultado) resultado.innerHTML = "";

    for (let i = 0; i < produtos.length; i++) {
        // renderiza item apenas se o painel estiver aberto
        if (resultado) {
            resultado.innerHTML += `
            <div class="item-car">
            <img src="${imagens[i]}" alt="${produtos[i]}">
                <div class="item">
                    <h3 class="nome">${produtos[i]}</h3>
                    <p class="preco">Preço: R$${valorconta[i].toFixed ? valorconta[i].toFixed(2) : valorconta[i]}</p>
                    <p class="qntdd">Quantidade: ${quantidades[i]}</p>
                    <div class="btns-qtd">
                    <button onclick="aumentarQuantidade(${i})">+</button>
                    <button onclick="diminuirQuantidade(${i})">-</button>
                    </div>
                </div>
                </div>
            `;
        }
        soma += (valorconta[i] || 0) * (quantidades[i] || 0);
        contador += quantidades[i] || 0;
    }
 // atualiza total no painel se existir
    const somaEl = document.getElementById("soma");
    if (somaEl) somaEl.innerHTML = `${contador} item(s) <br> Total: R$${soma.toFixed(2)}` ;

    // atualiza contador visível fora do painel (sempre)
    const qtdEl = document.getElementById("quantidade-itens");
    if (qtdEl) qtdEl.textContent = contador;
    
}

function limparCarrinho() {
    produtos = [];
    valorconta = [];
    imagens = [];
    quantidades = [];
    exibir();
}

function Carrinho() {
    // Lógica para abrir o carrinho
     const carrinhoEl = document.getElementById("carrinho");
    if (!carrinhoEl) return;
    carrinhoEl.innerHTML = `
    <div class="conteudo-carrinho">
    <button onclick="fecharCarrinho()" class="fechar-btn">&times;</button>
     <h2 class="titulo">Carrinho de Compras</h2>
            <div id="img"></div>
            <div id="resultado"></div>

            <div class="somaElimpar">
                <div id="soma">Total: R$0,00</div>
                <button onclick="limparCarrinho()" class="btn-limpar">Limpar Carrinho</button>
            </div>
            <div id=finalizar> 
             <button onclick="FinalizarCompra()" class="btn-finalizar">Finalizar Compra</button>
             </div>
            </div>`;
            exibir();

}

function fecharCarrinho() {
    const carrinhoEl = document.getElementById("carrinho");
    if (!carrinhoEl) return;
    // Restaura o ícone do carrinho (mantendo os dados em memória)
    carrinhoEl.innerHTML = `<a href="#" onclick="Carrinho(); return false;" aria-label="Abrir carrinho"></a>`;
}
function FinalizarCompra(){
     window.location.href = "finalizar.html";
}

const categorias = document.querySelectorAll(".categorias");

// cria a div só UMA vez
const categoriaDiv = document.createElement('div');
categoriaDiv.id = 'div-categoria';
categoriaDiv.style.display = 'none';

// links
const linkCabelo = document.createElement('a');
linkCabelo.href = "#";
linkCabelo.textContent = "Cabelo";

const SkinCare = document.createElement('a');
SkinCare.href = "skin.html";
SkinCare.textContent = "SkinCare";

const linkMake = document.createElement('a');
linkMake.href = "#";
linkMake.textContent = "Maquiagem";

const linkPerfume = document.createElement('a');
linkPerfume.href = "#";
linkPerfume.textContent = "Perfume";

// adiciona links
categoriaDiv.appendChild(linkCabelo);
categoriaDiv.appendChild(SkinCare);
categoriaDiv.appendChild(linkMake);
categoriaDiv.appendChild(linkPerfume);

// coloca a div dentro de cada categorias
categorias.forEach(cat=>{
    cat.appendChild(categoriaDiv.cloneNode(true));
});


// eventos (desktop + mobile)
categorias.forEach(cat=>{
    

    cat.addEventListener('click', ()=>{
        const div = cat.querySelector('#div-categoria');
        div.style.display = div.style.display === 'block' ? 'none':'block';
    });
   
});



/* Caroussel */ 
const track = document.querySelector("#track");

function getVisiveis(){
    return window.innerWidth <= 600 ? 1 : 4;
}

let visiveis = getVisiveis();

window.addEventListener("resize",()=>{
    visiveis = getVisiveis();
});

let itensOriginais = Array.from(track.children);

// clone automático baseado no visiveis
for(let i=0; i<visiveis; i++){
    track.appendChild(itensOriginais[i].cloneNode(true));
}

let index = 0;
const total = itensOriginais.length;

function update(){
    const itemWidth = track.querySelector(".itens").offsetWidth;
    track.style.transform = `translateX(${-index * itemWidth}px)`;
}

function avancar(){
    index++;
    track.style.transition = ".4s";
    update();

    if(index === total){
        setTimeout(()=>{
            track.style.transition = "none";
            index = 0;
            update();
        },400);
    }
}

function voltar(){
    index--;
    track.style.transition = ".4s";
    update();

    if(index < 0){
        setTimeout(()=>{
            track.style.transition = "none";
            index = total -1;
            update();
        },400);
    }
}

/*menu responsivo*/ 






