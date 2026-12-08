const APP_STORE_URL = '';
const GOOGLE_PLAY_URL = '';

if (APP_STORE_URL || GOOGLE_PLAY_URL) {
  const urls = { apple: APP_STORE_URL, google: GOOGLE_PLAY_URL };
  for (const group of document.querySelectorAll('.store-group')) {
    for (const image of group.querySelectorAll('[data-store]')) {
      const url = urls[image.dataset.store];
      if (!url) continue;
      const link = document.createElement('a');
      link.href = url;
      image.replaceWith(link);
      link.append(image);
    }

    const caption = group.querySelector('figcaption');
    if (APP_STORE_URL && GOOGLE_PLAY_URL) {
      caption.hidden = true;
    } else {
      caption.textContent = APP_STORE_URL ? 'Brevemente no Google Play' : 'Brevemente na App Store';
    }
  }
}
