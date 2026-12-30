import { useCallback, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type {
  ContactPayload,
  ContactResponse,
  ContactService,
  ProjectType,
} from '../types/portfolio';

type ValidatedField = 'name' | 'email' | 'message';
export type FormErrors = Partial<Record<ValidatedField, string>>;
export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

function validateField(field: ValidatedField, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === 'name') {
    if (!trimmed || trimmed.length < 2) return 'Please enter your full name.';
  } else if (field === 'email') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
  } else if (field === 'message') {
    if (!trimmed || trimmed.length < 15) {
      return 'Please share a brief overview (15+ characters).';
    }
  }
  return undefined;
}

export function useContactForm(
  contactService: ContactService,
  onNotify?: (msg: string) => void
) {
  const [values, setValues] = useState<ContactPayload>({
    name: '',
    email: '',
    projectType: 'Principal Frontend Role',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [confirmation, setConfirmation] = useState<ContactResponse | null>(null);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const updateField = useCallback(
    <K extends keyof ContactPayload>(field: K, value: ContactPayload[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      if (field === 'name' || field === 'email' || field === 'message') {
        const validatedField: ValidatedField = field;
        setErrors((prev) => {
          if (!prev[validatedField]) return prev;
          const next = { ...prev };
          const stillInvalid = validateField(validatedField, String(value));
          if (!stillInvalid) {
            delete next[validatedField];
          }
          return next;
        });
      }
    },
    []
  );

  const handleBlur = useCallback(
    (field: ValidatedField) => {
      const val = values[field];
      // Only validate on blur if the user entered something, avoiding premature errors on empty tab-through
      if (!val.trim()) return;
      const msg = validateField(field, val);
      setErrors((prev) => {
        if (!msg && !prev[field]) return prev;
        const next = { ...prev };
        if (msg) next[field] = msg;
        else delete next[field];
        return next;
      });
    },
    [values]
  );

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const nextErrors: FormErrors = {};
      (['name', 'email', 'message'] as ValidatedField[]).forEach((field) => {
        const msg = validateField(field, values[field]);
        if (msg) nextErrors[field] = msg;
      });

      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        // Route focus to the first invalid field per accessibility best practices
        if (nextErrors.name) nameRef.current?.focus();
        else if (nextErrors.email) emailRef.current?.focus();
        else if (nextErrors.message) messageRef.current?.focus();
        return;
      }

      setStatus('submitting');
      try {
        const res = await contactService.submit(values);
        setStatus('success');
        setConfirmation(res);
        onNotify?.('Message sent successfully');
        setValues({
          name: '',
          email: '',
          projectType: 'Principal Frontend Role' as ProjectType,
          message: '',
        });
      } catch (err) {
        setStatus('error');
        const message = err instanceof Error ? err.message : 'Unable to send message';
        onNotify?.(message);
      }
    },
    [values, contactService, onNotify]
  );

  const resetForm = useCallback(() => {
    setStatus('idle');
    setConfirmation(null);
    setErrors({});
  }, []);

  return {
    values,
    errors,
    status,
    confirmation,
    fieldRefs: { nameRef, emailRef, messageRef },
    updateField,
    handleBlur,
    handleSubmit,
    resetForm,
  };
}
