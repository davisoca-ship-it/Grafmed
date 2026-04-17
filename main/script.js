// Espera o DOM carregar
document.addEventListener('DOMContentLoaded', function() {
    // Remove preloader após 2 segundos
    setTimeout(() => {
        document.getElementById('preloader').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('preloader').style.display = 'none';
        }, 500);
    }, 2000);

    // Menu mobile
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fecha menu ao clicar em link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Carrinho
    let carrinho = [];
    let cartCount = 0;

    // Abrir carrinho ao clicar no ícone
    document.querySelector('.cart-icon').addEventListener('click', () => {
        document.getElementById('carrinhoModal').style.display = 'block';
        atualizarCarrinho();
    });

    // Adicionar ao carrinho
    window.adicionarAoCarrinho = function(btn) {
        const card = btn.closest('.produto-card');
        const produto = card.dataset.produto;
        const preco = parseFloat(card.dataset.preco);

        // Verifica se já existe no carrinho
        const itemExistente = carrinho.find(item => item.produto === produto);
        if (itemExistente) {
            itemExistente.quantidade += 1;
        } else {
            carrinho.push({ produto, preco, quantidade: 1 });
        }

        cartCount++;
        atualizarContadorCarrinho();
        btn.textContent = 'Adicionado! ✓';
        btn.style.background = '#27ae60';
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-plus"></i> Adicionar';
            btn.style.background = '';
        }, 1500);

        // Animação de sucesso
        criarNotificacao(produto + ' adicionado ao carrinho!');
    };

    // Fechar carrinho
    window.fecharCarrinho = function() {
        document.getElementById('carrinhoModal').style.display = 'none';
    };

    // Atualizar contador do carrinho
    function atualizarContadorCarrinho() {
        document.querySelector('.cart-count').textContent = cartCount;
    }

    // Atualizar visualização do carrinho
    function atualizarCarrinho() {
        const carrinhoItens = document.getElementById('carrinhoItens');
        const carrinhoTotal = document.getElementById('carrinhoTotal');
        
        if (carrinho.length === 0) {
            carrinhoItens.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">Seu carrinho está vazio</p>';
            carrinhoTotal.textContent = '0,00';
            return;
        }

        let total = 0;
        carrinhoItens.innerHTML = '';

        carrinho.forEach((item, index) => {
            const subtotal = item.preco * item.quantidade;
            total += subtotal;

            const itemDiv = document.createElement('div');
            itemDiv.className = 'carrinho-item';
            itemDiv.innerHTML = `
                <div>
                    <strong>${item.produto}</strong><br>
                    <small>R$ ${item.preco.toFixed(2)} x ${item.quantidade}</small>
                </div>
                <div>
                    R$ ${subtotal.toFixed(2)}
                    <button onclick="removerDoCarrinho(${index})" style="margin-left: 10px; background: #e74c3c; color: white; border: none; border-radius: 50%; width: 30px; height: 30px; cursor: pointer;">×</button>
                </div>
            `;
            carrinhoItens.appendChild(itemDiv);
        });

        carrinhoTotal.textContent = total.toFixed(2).replace('.', ',');
    }

    // Remover do carrinho
    window.removerDoCarrinho = function(index) {
        const item = carrinho[index];
        cartCount -= item.quantidade;
        carrinho.splice(index, 1);
        atualizarContadorCarrinho();
        atualizarCarrinho();
    };

    // Finalizar compra
    window.finalizarCompra = function() {
        if (carrinho.length === 0) {
            alert('Seu carrinho está vazio!');
            return;
        }
        alert('Obrigado pela compra! Em breve entraremos em contato. 😊');
        carrinho = [];
        cartCount = 0;
        atualizarContadorCarrinho();
        fecharCarrinho();
    };

    // Notificação
    function criarNotificacao(mensagem) {
        const notificacao = document.createElement('div');
        notificacao.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: #27ae60;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(39, 174, 96, 0.4);
            z-index: 3000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            font-weight: 500;
        `;
        notificacao.textContent = mensagem;
        document.body.appendChild(notificacao);

        setTimeout(() => {
            notificacao.style.transform = 'translateX(0)';
        }, 100);

        setTimeout(() => {
            notificacao.style.transform = 'translateX(400px)';
            setTimeout(() => {
                document.body.removeChild(notificacao);
            }, 300);
        }, 3000);
    }

    // Fechar modal ao clicar fora
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('carrinhoModal');
        if (e.target === modal) {
            fecharCarrinho();
        }
    });

    // Orçamento rápido
    const orcamentoForm = document.getElementById('orcamentoForm');
    const produtoSelect = document.getElementById('produtoSelect');
    const quantidade = document.getElementById('quantidade');
    const formato = document.getElementById('formato');
    const totalOrcamento = document.getElementById('totalOrcamento');

    // Preços base dos produtos
    const precos = {
        cartao: 50,
        flyer: 120,
        adesivo: 80,
        banner: 250
    };

    // Calcula orçamento em tempo real
    function calcularOrcamento() {
        const produto = produtoSelect.value;
        const qtd = parseInt(quantidade.value) || 0;
        const formatoValue = formato.value;

        if (!produto || qtd === 0) {
            totalOrcamento.textContent = '0,00';
            return;
        }

        let precoUnitario = precos[produto];
        if (formatoValue === 'premium') {
            precoUnitario *= 1.2;
        }

        const total = precoUnitario * qtd;
        totalOrcamento.textContent = total.toFixed(2).replace('.', ',');
    }

    produtoSelect.addEventListener('change', calcularOrcamento);
    quantidade.addEventListener('input', calcularOrcamento);
    formato.addEventListener('change', calcularOrcamento);

    // Submit orçamento
    orcamentoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const total = totalOrcamento.textContent;
        if (total === '0,00') {
            alert('Por favor, preencha todos os campos!');
            return;
        }
        alert(`Orçamento solicitado!\nTotal estimado: R$ ${total}\nEm breve entraremos em contato!`);
        orcamentoForm.reset();
        totalOrcamento.textContent = '0,00';
    });

    // Formulário de contato
    window.enviarContato = function(event) {
        event.preventDefault();
        alert('Mensagem enviada com sucesso! Em breve entraremos em contato.');
        event.target.reset();
    };

    // Animações ao scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = Math.random() * 0.3 + 's';
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);

    // Observa cards de produto e stats
    document.querySelectorAll('.produto-card, .stat').forEach(el => {
        observer.observe(el);
    });
});