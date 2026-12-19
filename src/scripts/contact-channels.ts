const WA_PARTS = ['549', '362', '401', '4034'] as const;
const WA_PREFIX = ['https://', 'wa', '.me/'].join('');
const WA_MESSAGE = 'Hola Chacú, quiero consultarles por un proyecto.';

const EMAIL_LOCAL_PARTS = ['chaco', 'chacu', '.io'] as const;
const EMAIL_DOMAIN_PARTS = ['gmail', 'com'] as const;
const MAIL_SCHEME = ['mai', 'lto:'].join('');

export function getWhatsAppUrl(): string {
  return `${WA_PREFIX}${WA_PARTS.join('')}?text=${encodeURIComponent(WA_MESSAGE)}`;
}

export function getEmailAddress(): string {
  return `${EMAIL_LOCAL_PARTS.join('')}@${EMAIL_DOMAIN_PARTS.join('.')}`;
}

export function getMailtoUrl(): string {
  return `${MAIL_SCHEME}${getEmailAddress()}`;
}

export function openWhatsApp(): void {
  window.open(getWhatsAppUrl(), '_blank', 'noopener,noreferrer');
}

export function openEmail(): void {
  window.location.href = getMailtoUrl();
}

export async function copyEmailToClipboard(): Promise<boolean> {
  const email = getEmailAddress();

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(email);
      return true;
    } catch {
      // Fallback debajo si Clipboard API no está permitida en el contexto
    }
  }

  try {
    const legacyCopy = Reflect.get(document, 'execCommand') as
      | ((commandId: string) => boolean)
      | undefined;
    if (typeof legacyCopy !== 'function') return false;

    const helper = document.createElement('textarea');
    helper.value = email;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    helper.style.pointerEvents = 'none';
    document.body.appendChild(helper);
    helper.select();
    const ok = legacyCopy.call(document, 'copy');
    document.body.removeChild(helper);
    return ok;
  } catch {
    return false;
  }
}

let bound = false;

export function initContactActions(): void {
  if (bound) return;
  bound = true;

  const resetTimers = new WeakMap<HTMLElement, number>();

  document.addEventListener('click', async (event) => {
    const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-contact-action]');
    if (!target) return;

    const action = target.dataset.contactAction;
    if (action === 'whatsapp') {
      event.preventDefault();
      openWhatsApp();
      return;
    }

    if (action === 'email') {
      event.preventDefault();
      openEmail();
      return;
    }

    if (action === 'copy-email') {
      event.preventDefault();
      const copied = await copyEmailToClipboard();
      const labelEl = target.querySelector<HTMLElement>('[data-copy-label]');
      const liveEl = document.querySelector<HTMLElement>('[data-copy-live]');
      const defaultLabel = target.dataset.copyDefault ?? 'Copiar email';

      const prevTimer = resetTimers.get(target);
      if (prevTimer !== undefined) {
        window.clearTimeout(prevTimer);
      }

      if (copied) {
        if (labelEl) labelEl.textContent = 'Copiado ✓';
        if (liveEl) liveEl.textContent = 'Correo copiado al portapapeles.';
        target.dataset.copied = 'true';
      } else {
        if (labelEl) labelEl.textContent = 'No se pudo copiar';
        if (liveEl) liveEl.textContent = 'No se pudo copiar el correo. Probá con Enviar correo.';
      }

      const timer = window.setTimeout(() => {
        if (labelEl) labelEl.textContent = defaultLabel;
        if (liveEl) liveEl.textContent = '';
        delete target.dataset.copied;
      }, 2400);

      resetTimers.set(target, timer);
    }
  });
}
