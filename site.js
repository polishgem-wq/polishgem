// Click a photo to see it bigger
{
  const box = document.getElementById('viewer');
  document.querySelectorAll('.zoom').forEach(b => b.onclick = () => {
    const i = b.querySelector('img');
    box.querySelector('img').src = i.src;
    box.querySelector('img').alt = i.alt;
    box.querySelector('p').textContent = b.parentNode.querySelector('figcaption')?.textContent || i.alt;
    box.showModal();
  });
  document.getElementById('close').onclick = () => box.close();
  box.onclick = e => { if (e.target === box) box.close(); };
  // Only one song plays at a time
  const songs = [...document.querySelectorAll('audio')];
  songs.forEach(a => a.onplay = () => songs.forEach(o => { if (o !== a) o.pause(); }));
}
