const collectionPrices = {
  panther: ['399,00', '399,00', '399,00', '399,00', '399,00', '399,00', '399,00', '399,00', '399,00', '399,00', '399,00', '399,00', '399,00', '399,00', '399,00', '399,00'],
  tokai: ['429,00', '449,00', '449,00', '1,899,00', '1,899,00', '1,899,00', '1,899,00', '399,00', '399,00', '399,00', '399,00', '519,00', '549,00', '549,00'],
  infantil: ['299,00', '299,00', '299,00', '299,00', '299,00', '299,00', '269,00', '269,00', '299,00', '299,00', '299,00', '299,00', '299,00'],
};

function createProductDialog() {
  const dialog = document.createElement('dialog');
  dialog.className = 'product-dialog';
  dialog.setAttribute('aria-labelledby', 'product-dialog-title');

  const content = document.createElement('div');
  content.className = 'product-dialog-content';

  const closeButton = document.createElement('button');
  closeButton.className = 'product-dialog-close';
  closeButton.type = 'button';
  closeButton.setAttribute('aria-label', 'Fechar detalhes');
  closeButton.textContent = '×';
  closeButton.addEventListener('click', () => dialog.close());

  const image = document.createElement('img');
  image.className = 'product-dialog-image';
  image.alt = '';

  const copy = document.createElement('div');
  copy.className = 'product-dialog-copy';

  const eyebrow = document.createElement('p');
  eyebrow.className = 'eyebrow';
  eyebrow.textContent = 'Detalhes do produto';

  const title = document.createElement('h2');
  title.id = 'product-dialog-title';

  const description = document.createElement('p');
  description.className = 'product-dialog-description';

  const note = document.createElement('p');
  note.className = 'product-dialog-note';
  note.textContent = 'Consulte disponibilidade, opções de lentes e condições com nossa equipe.';

  const price = document.createElement('p');
  price.className = 'product-dialog-price';

  const whatsapp = document.createElement('a');
  whatsapp.className = 'product-dialog-whatsapp';
  whatsapp.target = '_blank';
  whatsapp.rel = 'noopener noreferrer';
  whatsapp.textContent = 'Consultar pelo WhatsApp';

  copy.append(eyebrow, title, description, note, price, whatsapp);
  content.append(closeButton, image, copy);
  dialog.append(content);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  document.body.append(dialog);

  return { dialog, image, title, description, price, whatsapp };
}

document.addEventListener('DOMContentLoaded', () => {
  const collectionNav = document.querySelector('.collection-island');
  if (collectionNav) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      collectionNav.classList.remove('is-entering');
    } else {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => collectionNav.classList.remove('is-entering'));
      });
    }
  }

  collectionNav?.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (
      !link
      || event.defaultPrevented
      || event.button !== 0
      || event.metaKey
      || event.ctrlKey
      || event.shiftKey
      || event.altKey
      || link.target === '_blank'
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    const destination = new URL(link.href, window.location.href);
    if (destination.pathname === window.location.pathname) return;

    if (!collectionNav || collectionNav.classList.contains('is-leaving')) return;

    event.preventDefault();
    collectionNav.classList.add('is-leaving');

    let hasNavigated = false;
    const navigate = () => {
      if (hasNavigated) return;
      hasNavigated = true;
      window.clearTimeout(fallback);
      collectionNav.removeEventListener('transitionend', onTransitionEnd);
      window.location.assign(destination.href);
    };
    const onTransitionEnd = (transitionEvent) => {
      if (
        transitionEvent.target === collectionNav
        && transitionEvent.propertyName === 'opacity'
      ) navigate();
    };
    const fallback = window.setTimeout(navigate, 520);
    collectionNav.addEventListener('transitionend', onTransitionEnd);
  });

  const grid = document.querySelector('.products-grid[data-collection]');
  if (!grid) return;

  const prices = collectionPrices[grid.dataset.collection];
  const cards = [...grid.querySelectorAll('.products-cards')];
  if (!prices || prices.length !== cards.length) {
    console.error(`Preços não configurados corretamente para a coleção "${grid.dataset.collection}".`);
    return;
  }

  const modal = createProductDialog();

  cards.forEach((card, index) => {
    const name = card.querySelector('h2')?.textContent.trim();
    const description = card.querySelector('.products-cards-copy p')?.textContent.trim();
    const image = card.querySelector('.products-cards-image img');
    const priceText = `R$ ${prices[index]}`;
    if (!name || !description || !image) {
      console.error('Card de produto sem nome, descrição ou imagem.', card);
      return;
    }

    const actions = document.createElement('div');
    actions.className = 'products-cards-actions';

    const priceLabel = document.createElement('span');
    priceLabel.className = 'products-cards-price';
    priceLabel.textContent = priceText;

    const detailsButton = document.createElement('button');
    detailsButton.className = 'products-cards-details';
    detailsButton.type = 'button';
    detailsButton.textContent = 'Ver detalhes';
    detailsButton.setAttribute('aria-label', `Ver detalhes de ${name}`);
    detailsButton.addEventListener('click', () => {
      modal.image.src = image.src;
      modal.image.alt = image.alt;
      modal.title.textContent = name;
      modal.description.textContent = description;
      modal.price.textContent = priceText;
      const message = `Olá! Gostaria de saber mais sobre ${name}, anunciado por ${priceText}.`;
      modal.whatsapp.href = `https://wa.me/5521999340647?text=${encodeURIComponent(message)}`;
      modal.dialog.showModal();
    });

    actions.append(priceLabel, detailsButton);
    card.querySelector('.products-cards-copy').append(actions);
  });
});
