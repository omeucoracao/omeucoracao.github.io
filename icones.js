// Ilustrações dos temas (desenhadas para a omeucoração; sem direitos de terceiros).
const ICONES = (() => {
  const s = (bg, corpo) => `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle class="ic-bg" cx="24" cy="24" r="24" fill="${bg}"/>${corpo}</svg>`;
  const L = 'fill="none" stroke-linecap="round" stroke-linejoin="round"';
  return {
    urgencia: s("#FDE2E4",
      `<path d="M24 37C14 30 9 25 9 19C9 15 12 12 16 12C19.5 12 22 14 24 17C26 14 28.5 12 32 12C36 12 39 15 39 19C39 25 34 30 24 37Z" fill="#D63B4F"/>
       <path d="M11 23H18L20 19L23 28L26 20L28 23H37" ${L} stroke="#FFFFFF" stroke-width="2.2"/>`),
    doenca: s("#FFE9DC",
      `<path d="M7 17C17 14 31 14 41 17M7 31C17 34 31 34 41 31" ${L} stroke="#E07A4F" stroke-width="3"/>
       <path d="M18 31.5C19.5 25.5 28.5 25.5 30 31.5Z" fill="#F4B740"/>
       <path d="M10 23H22M19 20L22 23L19 26" ${L} stroke="#E35D72" stroke-width="2.2"/>`),
    prevencao: s("#E3F4EA",
      `<path d="M24 8L37 13V23C37 31 31 36 24 39C17 36 11 31 11 23V13Z" ${L} stroke="#2E9E68" stroke-width="2.6"/>
       <path d="M24 31C19.5 27.5 17.5 25.5 17.5 22.6C17.5 20.7 19 19.2 20.9 19.2C22.3 19.2 23.3 20 24 21.1C24.7 20 25.7 19.2 27.1 19.2C29 19.2 30.5 20.7 30.5 22.6C30.5 25.5 28.5 27.5 24 31Z" fill="#E35D72"/>`),
    depois: s("#F1E8FB",
      `<rect x="9" y="18" width="30" height="12" rx="6" ${L} stroke="#8A63D2" stroke-width="2.6"/>
       <path d="M15 18L21 30M21 18L27 30M27 18L33 30M21 18L15 30M27 18L21 30M33 18L27 30" ${L} stroke="#8A63D2" stroke-width="1.6"/>
       <path d="M36 9L37 12L40 13L37 14L36 17L35 14L32 13L35 12Z" fill="#E35D72"/>`),
    medicamentos: s("#E2EEFB",
      `<g transform="rotate(-35 24 24)"><rect x="11" y="18.5" width="26" height="11" rx="5.5" fill="#FFFFFF" stroke="#3B7BD6" stroke-width="2.4"/>
       <path d="M16.5 18.5H24V29.5H16.5A5.5 5.5 0 0 1 16.5 18.5Z" fill="#3B7BD6"/></g>`),
    alimentacao: s("#E6F5E1",
      `<path d="M9 25H39C39 32.5 32.5 37.5 24 37.5C15.5 37.5 9 32.5 9 25Z" fill="#4C9A3A"/>
       <path d="M25 23C23 16 27 11 34 10C35 17 31 22 25 23Z" fill="#7CC36A"/>
       <circle cx="17" cy="20.5" r="4" fill="#E85A4F"/><path d="M17 16.5V15" ${L} stroke="#4C9A3A" stroke-width="1.6"/>`),
    alcool: s("#FBE6EE",
      `<path d="M16.5 9H31.5C31.5 19 28.5 23.5 24 23.5C19.5 23.5 16.5 19 16.5 9Z" ${L} stroke="#B0406A" stroke-width="2.4"/>
       <path d="M17.3 15H30.7C30.2 19.8 27.6 22 24 22C20.4 22 17.8 19.8 17.3 15Z" fill="#B0406A"/>
       <path d="M24 23.5V35M18.5 36H29.5" ${L} stroke="#B0406A" stroke-width="2.4"/>`),
    tabaco: s("#EEEEF2",
      `<rect x="9" y="22" width="24" height="6" rx="1" fill="#FFFFFF" stroke="#6B6B7A" stroke-width="1.6"/>
       <rect x="9" y="22" width="7" height="6" rx="1" fill="#E9A15B"/><rect x="33" y="22" width="4" height="6" rx="1" fill="#E85A4F"/>
       <path d="M36 19C34 17 38 15 36 12" ${L} stroke="#A0A0AE" stroke-width="1.6"/>
       <path d="M12 36L36 12" ${L} stroke="#D63B4F" stroke-width="3"/>`),
    suplementos: s("#FFF3D6",
      `<rect x="18" y="9" width="12" height="5" rx="1.5" fill="#A06E0B"/><rect x="16" y="14" width="16" height="24" rx="4" fill="#C98A12"/>
       <rect x="18.5" y="21" width="11" height="9" rx="1.5" fill="#FFFFFF"/><path d="M21 25.5H27M24 22.5V28.5" ${L} stroke="#E35D72" stroke-width="2"/>`),
    exercicio: s("#DDF3F6",
      `<circle cx="27" cy="11" r="3.6" fill="#1F8FA3"/>
       <path d="M26 16.5L22.5 26.5L28 31L29 38.5M22.5 26.5L17 37M24.5 19.5L31 24M24.5 19.5L18 22.5" ${L} stroke="#1F8FA3" stroke-width="3"/>`),
    analises: s("#E4EAFB",
      `<path d="M20.5 9H29.5M22 9V33.5A3 3 0 0 0 28 33.5V9" ${L} stroke="#4A5FC1" stroke-width="2.4"/>
       <path d="M22 24H28V33.5A3 3 0 0 1 22 33.5Z" fill="#E35D72"/>
       <path d="M33 30L35.5 26L38 28L41 22" ${L} stroke="#2E9E68" stroke-width="2"/>`),
    vida: s("#FFF0DC",
      `<circle cx="24" cy="24" r="7" fill="#E8952E"/>
       <path d="M24 9V12.5M24 35.5V39M9 24H12.5M35.5 24H39M13.4 13.4L15.9 15.9M32.1 32.1L34.6 34.6M13.4 34.6L15.9 32.1M32.1 15.9L34.6 13.4" ${L} stroke="#E8952E" stroke-width="2.4"/>`)
  };
})();
