const navigation = document.querySelector('#topnav');
navigation?.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !matchMedia('(hover: none)').matches) return;
  const item = link.parentElement;
  if (item.querySelector(':scope > .wsite-menu-wrap') && !item.classList.contains('menu-open')) {
    event.preventDefault();
    item.classList.add('menu-open');
  }
});

const photos = [...document.querySelectorAll('a[rel^="lightbox"]')];
if (photos.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'archive-lightbox';
  dialog.setAttribute('aria-label', 'Photo viewer');
  dialog.innerHTML = '<img alt=""><nav aria-label="Photo controls"><button type="button">Previous</button><button type="button">Close</button><button type="button">Next</button></nav>';
  document.body.append(dialog);

  const image = dialog.querySelector('img');
  const [previous, close, next] = dialog.querySelectorAll('button');
  let group = [];
  let index = 0;

  function showPhoto(offset) {
    index = (index + offset + group.length) % group.length;
    image.src = group[index].href;
    image.alt = group[index].querySelector('img')?.alt || 'Gallery photo';
  }

  previous.addEventListener('click', () => showPhoto(-1));
  next.addEventListener('click', () => showPhoto(1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showPhoto(-1);
    if (event.key === 'ArrowRight') showPhoto(1);
  });

  for (const photo of photos) {
    photo.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      group = photo.rel === 'lightbox' ? [photo] : photos.filter((item) => item.rel === photo.rel);
      index = group.indexOf(photo);
      previous.hidden = next.hidden = group.length === 1;
      showPhoto(0);
      dialog.showModal();
      close.focus();
    });
  }
}
