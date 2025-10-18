function carregarCarrinho() {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    const lista = document.getElementById('lista-carrinho');
    const totalElemento = document.getElementById('total');
  
    lista.innerHTML = '';
    let total = 0;
  
    carrinho.forEach((item, index) => {
      const li = document.createElement('li');
      li.innerHTML = `${item.nome} - R$ ${item.preco.toFixed(2)} 
    
        <button onclick="removerItem(${index})">Remover</button>`;
      lista.appendChild(li);
      total += item.preco;
    });
  
    totalElemento.textContent = total.toFixed(2);
  }
  
  function removerItem(index) {
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    carrinho.splice(index, 1);
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    carregarCarrinho();
  }
  
  function limparCarrinho() {
    localStorage.removeItem('carrinho');
    carregarCarrinho();
  }
  
  window.onload = carregarCarrinho;
  