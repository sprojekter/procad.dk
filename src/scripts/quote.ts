const OK_EXT = ['pdf', 'dxf', 'dwg', 'step', 'stp', 'iges', 'igs', 'jpg', 'jpeg', 'png', 'heic', 'heif', 'webp', 'zip'];
const MAX_FILES = 15;
const fmt = (b: number) => (b >= 1048576 ? `${(b / 1048576).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(b / 1024))} kB`);

document.querySelectorAll<HTMLFormElement>('[data-quote-form]').forEach((form) => {
  const MAX = Number(form.dataset.maxMb || 10) * 1048576;
  const inputs = Array.from(form.querySelectorAll<HTMLInputElement>('[data-files]'));
  const list = form.querySelector<HTMLUListElement>('[data-file-list]')!;
  const fileErr = form.querySelector<HTMLElement>('[data-file-error]')!;
  const meter = form.querySelector<HTMLElement>('[data-meter]')!;
  const bar = form.querySelector<HTMLElement>('[data-meter-bar]')!;
  const zone = form.querySelector<HTMLElement>('[data-dropzone]')!;
  const errors = form.querySelector<HTMLElement>('[data-errors]')!;
  const steps = Array.from(form.querySelectorAll<HTMLElement>('.qf__step'));
  const progressLabel = form.querySelector<HTMLElement>('[data-progress-label]')!;
  const progressBar = form.querySelector<HTMLElement>('[data-progress-bar]')!;
  const draftKey = `procad-draft-${form.id}`;
  const files: File[] = [];
  const description = form.querySelector<HTMLTextAreaElement>('[name=Beskrivelse]')!;
  const service = form.querySelector<HTMLSelectElement>('[name=Ydelse]')!;
  const timing = form.querySelector<HTMLSelectElement>('[name=Tidsplan]')!;
  const link = form.querySelector<HTMLInputElement>('[name=Link]')!;
  const linkDetails = form.querySelector<HTMLDetailsElement>('[data-link-details]')!;
  const phone = form.querySelector<HTMLInputElement>('[name=Telefon]')!;
  const summary = form.querySelector<HTMLElement>('[data-summary]')!;
  const name = form.querySelector<HTMLInputElement>('[name=Navn]')!;
  const email = form.querySelector<HTMLInputElement>('[name=email]')!;
  const next = form.querySelector<HTMLButtonElement>('[data-next-step]')!;
  const back = form.querySelector<HTMLButtonElement>('[data-prev-step]')!;
  const send = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const label = form.querySelector<HTMLElement>('[data-label]')!;
  const sendLabel = label.textContent;
  let step = 1;

  // Med JS: trin-visning, og filfeltet sendes via egen liste (fjern navnet)
  form.noValidate = true;
  form.classList.add('is-steps');
  inputs.forEach((i) => i.removeAttribute('name'));
  (form.querySelector('[data-ts]') as HTMLInputElement).value = String(Date.now());

  const showStep = (n: number, focus = true) => {
    step = n;
    steps.forEach((s) => s.classList.toggle('is-active', Number(s.dataset.step) === n));
    errors.hidden = true;
    progressLabel.textContent = n === 1 ? 'Trin 1 af 2 · Opgaven' : 'Trin 2 af 2 · Dine oplysninger';
    progressBar.style.width = n === 1 ? '50%' : '100%';
    if (n === 2) {
      const fileCount = files.length ? files.length + (files.length === 1 ? ' fil' : ' filer') : '';
      summary.textContent = [service.value, timing.value, fileCount, link.value && 'Link vedlagt',
        description.value.trim() && 'Beskrivelse vedlagt'].filter(Boolean).join(' · ');
    }
    if (focus) {
      const dialog = form.closest('.qd__inner');
      if (dialog) dialog.scrollTop = 0;
      else form.scrollIntoView({ block: 'start' });
      (n === 1 ? progressLabel : name).focus({preventScroll:true});
    }
    form.dispatchEvent(new CustomEvent('qf:step', { bubbles: true, detail: n }));
  };

  // ---------- Filer ----------
  const renderFiles = () => {
    list.replaceChildren();
    errors.hidden = true;
    if (files.length) setErr(description, '');
    let total = 0;
    files.forEach((file, i) => {
      total += file.size;
      const li = document.createElement('li');
      li.innerHTML = `<span></span><small>${fmt(file.size)}</small><button type="button"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>`;
      (li.querySelector('span') as HTMLElement).textContent = file.name;
      const b = li.querySelector('button')!;
      b.setAttribute('aria-label', `Fjern ${file.name}`);
      b.addEventListener('click', () => { files.splice(i, 1); renderFiles();
        (list.querySelectorAll('button')[Math.min(i,files.length-1)] ?? inputs[0]).focus(); });
      list.appendChild(li);
    });
    meter.hidden = files.length === 0;
    bar.style.width = `${Math.min(100, (total / MAX) * 100)}%`;
    meter.classList.toggle('is-over', total > MAX);
    fileErr.textContent = total > MAX ? `Filerne fylder ${fmt(total)} – maks. ${fmt(MAX)}. Fjern en fil, eller indsæt et link til store filer.` : '';
  };
  const addFiles = (incoming: FileList | File[]) => {
    const bad: string[] = [];
    Array.from(incoming).forEach((file) => {
      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      if (!file.size || !file.name.includes('.') || !OK_EXT.includes(ext)) { bad.push(file.name); return; }
      if (files.length >= MAX_FILES) { bad.push(file.name); return; }
      if (!files.some((f) => f.name === file.name && f.size === file.size)) files.push(file);
    });
    renderFiles();
    if (bad.length) fileErr.textContent += ' ' + `${bad.join(', ')} kan ikke sendes (tom fil, filtype eller maks. ${MAX_FILES} filer). Pak i en ZIP, eller brug et link.`;
  };
  inputs.forEach((i) => i.addEventListener('change', () => { addFiles(i.files || []); i.value = ''; }));
  ['dragenter', 'dragover'].forEach((t) => zone.addEventListener(t, (e) => { e.preventDefault(); zone.classList.add('is-dragover'); }));
  ['dragleave', 'drop'].forEach((t) => zone.addEventListener(t, () => zone.classList.remove('is-dragover')));
  zone.addEventListener('drop', (e) => { e.preventDefault(); const dt = (e as DragEvent).dataTransfer; if (dt?.files) addFiles(dt.files); });
  // Filer sendt fra et dropfelt andre steder på siden (åbner dialogen)
  if (form.dataset.dialog) window.addEventListener('procad:quote-files', (e) => addFiles((e as CustomEvent<File[]>).detail));

  // Kladden indeholder kun opgavefelter, aldrig filer eller kontaktoplysninger.
  const draftFields = [description, link, service, timing];
  try {
    const draft = JSON.parse(localStorage.getItem(draftKey) || '{}');
    for (const field of draftFields) {
      if (typeof draft[field.name] !== 'string') continue;
      if (field instanceof HTMLSelectElement && !Array.from(field.options).some(o => o.value === draft[field.name])) continue;
      field.value = draft[field.name];
    }
    if (link.value) linkDetails.open = true;
  } catch { /* Lagring kan være slået fra. */ }
  function saveDraft() {
    try {
      const data = Object.fromEntries(draftFields.map(field => [field.name, field.value]));
      localStorage.setItem(draftKey, JSON.stringify(data));
    } catch { /* Fortsæt uden kladde. */ }
  }
  draftFields.forEach(field => field.addEventListener('input', saveDraft));

  // Gør kun telefon obligatorisk ved ønsket opkald.
  function syncPhone() {
    phone.required = !!form.querySelector('[name=Kontakt][value="Ring mig op"]:checked');
    form.querySelector<HTMLElement>('[data-tel-label]')!.textContent = phone.required ? '(påkrævet)' : '(valgfrit)';
    if (!phone.required) setErr(phone, '');
  }
  form.querySelectorAll('[name=Kontakt]').forEach(input => input.addEventListener('change', syncPhone));
  function setErr(el: HTMLElement, message: string) {
    el.setAttribute('aria-invalid', String(!!message));
    let err = document.getElementById(el.id+'-err');
    if (!err && message) {
      err = document.createElement('span');
      err.id = el.id+'-err';
      err.className = 'field-error';
      el.insertAdjacentElement('afterend',err);
      el.setAttribute('aria-describedby', [el.getAttribute('aria-describedby'),err.id].filter(Boolean).join(' '));
    }
    if (err) err.textContent = message;
  }

  type Issue = { el: HTMLElement; msg: string };
  const showErrors = (issues: Issue[]) => {
    errors.hidden = !issues.length;
    if (!issues.length) return true;
    errors.replaceChildren();
    const title = document.createElement('strong');
    title.textContent = issues.length === 1 ? 'Tjek din forespørgsel' : 'Ret disse ' + issues.length + ' felter';
    const ul = document.createElement('ul');
    errors.append(title,ul);
    for (const {el,msg} of issues) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + el.id;
      a.textContent = msg;
      a.addEventListener('click', event => {
        event.preventDefault();
        if (el === link) linkDetails.open = true;
        el.focus();
      });
      li.append(a);
      ul.append(li);
    }
    errors.focus();
    errors.scrollIntoView({block:'nearest'});
    return false;
  };
  const validateStep1 = () => {
    const issues: Issue[] = [];
    const empty = !description.value.trim() && !files.length && !link.value.trim();
    const invalidLink = !!link.value && (!link.validity.valid || !/^https?:\/\//i.test(link.value));
    if (invalidLink) linkDetails.open = true;
    const descError = empty ? 'Skriv et par linjer, vedhæft en fil eller indsæt et link.' : '';
    const linkError = invalidLink ? 'Indsæt et komplet link, fx https://eksempel.dk/fil.' : '';
    setErr(description,descError);
    setErr(link,linkError);
    if (descError) issues.push({el:description,msg:descError});
    if (linkError) issues.push({el:link,msg:linkError});
    if (files.reduce((sum,file) => sum + file.size,0) > MAX) {
      issues.push({el:inputs[0], msg:fileErr.textContent || 'Filerne er for store.'});
    }
    return showErrors(issues);
  };
  const validateStep2 = () => {
    const issues: Issue[] = [];
    syncPhone();
    for (const el of [name,email,phone]) {
      const invalid = el.required && (!el.value.trim() || !el.validity.valid || (el === phone && !/\d/.test(el.value)));
      const msg = invalid ? el.dataset.msg! : '';
      setErr(el,msg);
      if (msg) issues.push({el,msg});
    }
    return showErrors(issues);
  };
  form.addEventListener('input',e => {
    errors.hidden = true;
    const input = e.target as HTMLElement;
    if (input.matches('[aria-invalid=true]')) setErr(input,'');
    if (link.value) setErr(description,'');
  });
  const advance = () => { if (validateStep1()) showStep(2); };
  next.addEventListener('click',advance);
  back.addEventListener('click',() => showStep(1));
  link.addEventListener('keydown',e => {
    if (e.key === 'Enter') { e.preventDefault(); advance(); }
  });
  form.addEventListener('qf:reset-step', () => showStep(1,false));
  form.addEventListener('qf:preselect',e => {
    const id = (e as CustomEvent<string>).detail;
    const option = Array.from(service.options).find(o => o.dataset.service === id);
    if (option) service.value = option.value;
  });

  function pending(busy: boolean) {
    form.classList.toggle('is-sending',busy);
    form.setAttribute('aria-busy',String(busy));
    back.disabled = send.disabled = busy;
    label.textContent = busy ? 'Sender …' : sendLabel;
  }
  window.addEventListener('pageshow', () => { pending(false); syncPhone(); });

  // Den indbyggede PHP-mailer og FormSubmit uden filer kan begge bekræfte modtagelsen.
  // Ved eksterne filuploads bekræfter udbyderen med en viderestilling til _next.
  form.addEventListener('formdata',e => {
    files.forEach((file,i) => e.formData.append('attachment'+(i+1),file));
  });
  form.addEventListener('submit',async e => {
    e.preventDefault();
    if (send.disabled) return;
    if (step === 1) return advance();
    if (!validateStep2()) return;

    const base = document.documentElement.dataset.base || '';
    const thanks = location.origin + base + '/tak/';
    form.querySelector<HTMLInputElement>('[data-next]')!.value = thanks;
    form.querySelector<HTMLInputElement>('[data-side]')!.value = location.pathname;
    const action = new URL(form.action, location.href);
    const lead = { event: 'generate_lead', form_id: form.id, ydelse: service.value || 'ukendt', files: files.length };
    pending(true);
    const fail = (msg: string) => {
      pending(false);
      showErrors([{el:send,msg}]);
    };
    const retry = 'Afsendelsen kunne ikke bekræftes. Prøv igen, eller skriv til ' + form.dataset.email + '.';
    try {
      const external = action.origin !== location.origin;
      if (external && (files.length || action.hostname !== 'formsubmit.co')) {
        // Et uigennemsigtigt no-cors-svar kan også være en fejl.
        const token = crypto.randomUUID?.() ?? String(Date.now());
        try { sessionStorage.setItem('procad-upload-' + token, JSON.stringify(lead)); } catch {}
        form.querySelector<HTMLInputElement>('[data-next]')!.value = thanks + '#upload=' + token;
        HTMLFormElement.prototype.submit.call(form);
        return;
      }
      if (external) action.pathname = '/ajax' + action.pathname;
      const response = await fetch(action, {
        method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(60000)
      });
      const result = await response.json().catch(() => null);
      const success = external ? String(result?.success) === 'true' : result?.ok === true;
      if (!response.ok || !success) {
        return fail(!external && typeof result?.error === 'string' ? result.error : retry);
      }
      (window as any).dataLayer?.push(lead);
      try {
        sessionStorage.setItem('procad-lead','1');
        localStorage.removeItem(draftKey);
      } catch {}
      location.href = thanks;
    } catch { fail(retry); }
  });
});
