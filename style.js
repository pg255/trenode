const fit = () => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; };
ta.addEventListener('input', fit);
fit();
