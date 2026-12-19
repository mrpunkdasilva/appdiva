import { isValidContact } from './validation';

interface WaitlistFormOptions {
  formId: string;
  nameInputId: string;
  contactInputId: string;
  submitButtonId: string;
  errorId: string;
  successId: string;
  defaultButtonText: string;
  buildPayload: (name: string, contact: string) => Record<string, unknown>;
}

/**
 * Attaches client-side validation, accessible error/success focus management,
 * and API submission to a waitlist form.
 */
export function initWaitlistForm(options: WaitlistFormOptions): void {
  const form = document.getElementById(options.formId) as HTMLFormElement | null;
  const nameInput = document.getElementById(options.nameInputId) as HTMLInputElement | null;
  const contactInput = document.getElementById(options.contactInputId) as HTMLInputElement | null;
  const submitBtn = document.getElementById(options.submitButtonId) as HTMLButtonElement | null;
  const errorEl = document.getElementById(options.errorId);
  const successEl = document.getElementById(options.successId) as HTMLElement | null;

  if (!form || !nameInput || !contactInput || !successEl) return;

  const clearInvalid = () => {
    nameInput.removeAttribute('aria-invalid');
    contactInput.removeAttribute('aria-invalid');
    errorEl?.setAttribute('hidden', '');
  };

  nameInput.addEventListener('input', clearInvalid);
  contactInput.addEventListener('input', clearInvalid);

  const showError = (message: string, targetInput?: HTMLInputElement) => {
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.removeAttribute('hidden');
    }
    if (targetInput) {
      targetInput.setAttribute('aria-invalid', 'true');
      targetInput.focus();
    }
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearInvalid();

    const name = nameInput.value.trim();
    const contact = contactInput.value.trim();

    if (name.length < 2) {
      showError('Informe seu nome para continuarmos.', nameInput);
      return;
    }

    if (!isValidContact(contact)) {
      showError('Informe um WhatsApp com DDD ou um e-mail válido.', contactInput);
      return;
    }

    form.setAttribute('aria-busy', 'true');
    if (submitBtn) {
      submitBtn.disabled = true;
      const label = submitBtn.querySelector('span');
      if (label) label.textContent = 'Enviando...';
    }

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(options.buildPayload(name, contact)),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || 'Request failed');
      }

      form.setAttribute('hidden', '');
      successEl.removeAttribute('hidden');
      successEl.focus();
    } catch (err) {
      const message =
        err instanceof Error && err.message !== 'Request failed'
          ? err.message
          : 'Não foi possível enviar sua inscrição agora. Tente novamente em instantes.';
      showError(message);

      if (submitBtn) {
        submitBtn.disabled = false;
        const label = submitBtn.querySelector('span');
        if (label) label.textContent = options.defaultButtonText;
      }
    } finally {
      form.removeAttribute('aria-busy');
    }
  });
}
