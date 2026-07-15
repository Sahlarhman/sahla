// Shared Resume Rendering Engine for ResumePro

function renderResume(data, template) {
  const p = data.personal || {};
  const exp = data.experience || [];
  const edu = data.education || [];
  const skills = data.skills || [];

  const esc = (str) => {
    if (!str) return '';
    return str.replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&#039;');
  };

  const nl2br = (str) => {
    return esc(str).replace(/\n/g, '<br/>');
  };

  // 1. MODERN TEMPLATE
  if (template === 'modern') {
    return `
      <div class="flex flex-col md:flex-row min-h-full bg-white text-slate-800 font-sans">
        <!-- Sidebar -->
        <div class="w-full md:w-1/3 bg-slate-100 p-8 border-r border-slate-200 flex flex-col gap-6">
          <div>
            <h3 class="text-2xl font-bold tracking-tight text-slate-900 uppercase">${esc(p.name) || 'Your Name'}</h3>
            <p class="text-primary font-semibold text-sm mt-1">${esc(p.title) || 'Job Title'}</p>
          </div>
          
          <div class="flex flex-col gap-3 text-xs text-slate-600">
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-widest border-b pb-1">Contact</h4>
            ${p.email ? `<p class="flex items-center gap-2"><span class="material-symbols-outlined text-sm">mail</span> ${esc(p.email)}</p>` : ''}
            ${p.phone ? `<p class="flex items-center gap-2"><span class="material-symbols-outlined text-sm">call</span> ${esc(p.phone)}</p>` : ''}
            ${p.location ? `<p class="flex items-center gap-2"><span class="material-symbols-outlined text-sm">location_on</span> ${esc(p.location)}</p>` : ''}
          </div>

          <div class="flex flex-col gap-2">
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-widest border-b pb-1">Skills</h4>
            <div class="flex flex-wrap gap-1.5 pt-1">
              ${skills.map(s => `<span class="bg-white border border-slate-200 px-2 py-0.5 rounded text-[10px] font-semibold text-slate-700 uppercase">${esc(s)}</span>`).join('')}
            </div>
          </div>
        </div>

        <!-- Main Content -->
        <div class="w-full md:w-2/3 p-8 flex flex-col gap-6">
          ${p.summary ? `
            <div>
              <h4 class="text-xs font-bold text-primary uppercase tracking-widest border-b border-primary pb-1 mb-3">Professional Summary</h4>
              <p class="text-xs text-slate-600 leading-relaxed">${nl2br(p.summary)}</p>
            </div>
          ` : ''}

          ${exp.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold text-primary uppercase tracking-widest border-b border-primary pb-1 mb-4">Work Experience</h4>
              <div class="flex flex-col gap-4">
                ${exp.map(e => `
                  <div>
                    <div class="flex justify-between items-baseline">
                      <h5 class="font-bold text-slate-900 text-sm">${esc(e.role)}</h5>
                      <span class="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded font-medium">${esc(e.dates)}</span>
                    </div>
                    <p class="text-xs font-semibold text-slate-600 mb-1.5">${esc(e.company)}</p>
                    <p class="text-xs text-slate-600 leading-relaxed">${nl2br(e.desc)}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${edu.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold text-primary uppercase tracking-widest border-b border-primary pb-1 mb-4">Education</h4>
              <div class="flex flex-col gap-3">
                ${edu.map(ed => `
                  <div>
                    <div class="flex justify-between items-baseline">
                      <h5 class="font-bold text-slate-900 text-sm">${esc(ed.degree)}</h5>
                      <span class="text-[10px] text-slate-500 font-medium">${esc(ed.dates)}</span>
                    </div>
                    <p class="text-xs text-slate-600">${esc(ed.school)}</p>
                    ${ed.desc ? `<p class="text-xs text-slate-500 mt-1 leading-relaxed">${nl2br(ed.desc)}</p>` : ''}
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // 2. PROFESSIONAL TEMPLATE
  if (template === 'professional') {
    return `
      <div class="p-10 bg-white text-slate-900 font-serif flex flex-col gap-6 min-h-full">
        <!-- Centered Header -->
        <div class="text-center border-b pb-4">
          <h3 class="text-3xl font-bold tracking-wide uppercase font-serif text-slate-900">${esc(p.name) || 'Your Name'}</h3>
          <p class="text-sm italic text-slate-600 mt-1 font-serif">${esc(p.title) || 'Job Title'}</p>
          <div class="flex justify-center flex-wrap gap-4 text-xs text-slate-500 mt-3 font-sans">
            ${p.email ? `<span>${esc(p.email)}</span>` : ''}
            ${p.phone ? `<span>•</span> <span>${esc(p.phone)}</span>` : ''}
            ${p.location ? `<span>•</span> <span>${esc(p.location)}</span>` : ''}
          </div>
        </div>

        <!-- Summary -->
        ${p.summary ? `
          <section>
            <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-300 pb-1 mb-2 font-sans">Summary</h4>
            <p class="text-xs text-slate-700 leading-relaxed font-serif">${nl2br(p.summary)}</p>
          </section>
        ` : ''}

        <!-- Experience -->
        ${exp.length > 0 ? `
          <section class="flex flex-col gap-3">
            <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-300 pb-1 font-sans">Experience</h4>
            <div class="flex flex-col gap-4">
              ${exp.map(e => `
                <div>
                  <div class="flex justify-between items-baseline font-sans">
                    <h5 class="font-bold text-slate-900 text-xs">${esc(e.role)}</h5>
                    <span class="text-[10px] text-slate-600 italic">${esc(e.dates)}</span>
                  </div>
                  <p class="text-xs font-semibold text-slate-600 mb-1 font-serif">${esc(e.company)}</p>
                  <p class="text-xs text-slate-700 leading-relaxed font-serif">${nl2br(e.desc)}</p>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Education -->
        ${edu.length > 0 ? `
          <section class="flex flex-col gap-2">
            <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-300 pb-1 font-sans">Education</h4>
            <div class="flex flex-col gap-3">
              ${edu.map(ed => `
                <div>
                  <div class="flex justify-between items-baseline font-sans">
                    <h5 class="font-bold text-slate-900 text-xs">${esc(ed.degree)}</h5>
                    <span class="text-[10px] text-slate-600">${esc(ed.dates)}</span>
                  </div>
                  <p class="text-xs text-slate-600 font-serif">${esc(ed.school)}</p>
                  ${ed.desc ? `<p class="text-xs text-slate-500 mt-1 leading-relaxed font-serif">${nl2br(ed.desc)}</p>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Skills -->
        ${skills.length > 0 ? `
          <section>
            <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-300 pb-1 mb-2 font-sans">Skills</h4>
            <p class="text-xs text-slate-700 leading-relaxed font-sans uppercase tracking-wide">
              ${skills.join('  •  ')}
            </p>
          </section>
        ` : ''}
      </div>
    `;
  }

  // 3. CREATIVE TEMPLATE
  if (template === 'creative') {
    return `
      <div class="bg-white text-slate-800 font-sans flex flex-col min-h-full">
        <!-- Top Accent Bar -->
        <div class="h-3 bg-gradient-to-r from-primary to-indigo-600 w-full"></div>
        
        <div class="p-8 flex flex-col gap-6">
          <!-- Header -->
          <div class="flex flex-col md:flex-row justify-between items-start gap-4 pb-4 border-b border-slate-200">
            <div>
              <h3 class="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-600 tracking-tight uppercase">${esc(p.name) || 'Your Name'}</h3>
              <p class="text-slate-600 font-bold text-sm tracking-wide mt-0.5">${esc(p.title) || 'Job Title'}</p>
            </div>
            <div class="text-xs text-slate-500 md:text-right space-y-1">
              ${p.email ? `<p class="flex items-center gap-1.5 md:justify-end"><span class="material-symbols-outlined text-[14px]">mail</span> ${esc(p.email)}</p>` : ''}
              ${p.phone ? `<p class="flex items-center gap-1.5 md:justify-end"><span class="material-symbols-outlined text-[14px]">call</span> ${esc(p.phone)}</p>` : ''}
              ${p.location ? `<p class="flex items-center gap-1.5 md:justify-end"><span class="material-symbols-outlined text-[14px]">location_on</span> ${esc(p.location)}</p>` : ''}
            </div>
          </div>

          <!-- Summary -->
          ${p.summary ? `
            <div>
              <h4 class="text-xs font-bold text-primary uppercase tracking-wider pl-2 border-l-4 border-primary mb-2">My Profile</h4>
              <p class="text-xs text-slate-600 leading-relaxed">${nl2br(p.summary)}</p>
            </div>
          ` : ''}

          <!-- Experience -->
          ${exp.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold text-primary uppercase tracking-wider pl-2 border-l-4 border-primary mb-3">Work History</h4>
              <div class="space-y-4">
                ${exp.map(e => `
                  <div class="relative pl-4 before:content-[''] before:absolute before:left-0 before:top-1.5 before:bottom-0 before:w-0.5 before:bg-indigo-100">
                    <div class="flex justify-between items-baseline">
                      <h5 class="font-bold text-slate-900 text-sm">${esc(e.role)}</h5>
                      <span class="text-[9px] text-slate-500 font-bold tracking-wide uppercase">${esc(e.dates)}</span>
                    </div>
                    <p class="text-xs font-semibold text-slate-500 mb-1.5">${esc(e.company)}</p>
                    <p class="text-xs text-slate-600 leading-relaxed">${nl2br(e.desc)}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Education -->
          ${edu.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold text-primary uppercase tracking-wider pl-2 border-l-4 border-primary mb-3">Education</h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${edu.map(ed => `
                  <div class="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <h5 class="font-bold text-slate-900 text-xs">${esc(ed.degree)}</h5>
                    <p class="text-[10px] text-slate-500 mt-0.5">${esc(ed.school)} | ${esc(ed.dates)}</p>
                    ${ed.desc ? `<p class="text-[10px] text-slate-600 mt-1.5 leading-relaxed">${nl2br(ed.desc)}</p>` : ''}
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Skills -->
          ${skills.length > 0 ? `
            <div>
              <h4 class="text-xs font-bold text-primary uppercase tracking-wider pl-2 border-l-4 border-primary mb-2.5">Expertise</h4>
              <div class="flex flex-wrap gap-1.5">
                ${skills.map(s => `<span class="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-wide border border-indigo-100">${esc(s)}</span>`).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // 4. MINIMAL TEMPLATE (Default fallback)
  return `
    <div class="p-12 bg-white text-neutral-800 font-sans flex flex-col gap-8 min-h-full">
      <!-- Minimal Header -->
      <div class="flex flex-col gap-2">
        <h3 class="text-3xl font-extrabold text-neutral-900 tracking-tight leading-none">${esc(p.name) || 'Your Name'}</h3>
        <p class="text-neutral-500 font-semibold text-sm">${esc(p.title) || 'Job Title'}</p>
        <div class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-400 mt-2">
          ${p.email ? `<span>${esc(p.email)}</span>` : ''}
          ${p.phone ? `<span>${esc(p.phone)}</span>` : ''}
          ${p.location ? `<span>${esc(p.location)}</span>` : ''}
        </div>
      </div>

      <!-- Summary -->
      ${p.summary ? `
        <section class="space-y-2">
          <h4 class="text-xs font-extrabold text-neutral-400 uppercase tracking-widest">About Me</h4>
          <p class="text-xs text-neutral-600 leading-relaxed">${nl2br(p.summary)}</p>
        </section>
      ` : ''}

      <!-- Experience -->
      ${exp.length > 0 ? `
        <section class="space-y-4">
          <h4 class="text-xs font-extrabold text-neutral-400 uppercase tracking-widest">Experience</h4>
          <div class="space-y-4">
            ${exp.map(e => `
              <div class="space-y-1">
                <div class="flex justify-between items-baseline">
                  <h5 class="font-bold text-neutral-900 text-xs">${esc(e.role)} <span class="font-normal text-neutral-400">@ ${esc(e.company)}</span></h5>
                  <span class="text-[10px] text-neutral-400 font-medium">${esc(e.dates)}</span>
                </div>
                <p class="text-xs text-neutral-600 leading-relaxed">${nl2br(e.desc)}</p>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}

      <!-- Education -->
      ${edu.length > 0 ? `
        <section class="space-y-3">
          <h4 class="text-xs font-extrabold text-neutral-400 uppercase tracking-widest">Education</h4>
          <div class="space-y-3">
            ${edu.map(ed => `
              <div class="space-y-0.5">
                <div class="flex justify-between items-baseline">
                  <h5 class="font-bold text-neutral-900 text-xs">${esc(ed.degree)}</h5>
                  <span class="text-[10px] text-neutral-400">${esc(ed.dates)}</span>
                </div>
                <p class="text-xs text-neutral-500">${esc(ed.school)}</p>
                ${ed.desc ? `<p class="text-xs text-neutral-600 mt-1 leading-relaxed">${nl2br(ed.desc)}</p>` : ''}
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}

      <!-- Skills -->
      ${skills.length > 0 ? `
        <section class="space-y-2">
          <h4 class="text-xs font-extrabold text-neutral-400 uppercase tracking-widest">Skills</h4>
          <p class="text-xs text-neutral-600 leading-relaxed leading-loose uppercase tracking-wider">
            ${skills.join('  /  ')}
          </p>
        </section>
      ` : ''}
    </div>
  `;
}
