// Default labels on imported or auto-provisioned threads are not message subjects.
export const SUBJECT_PLACEHOLDERS = ['', 'No Subject', 'New Inquiry'];

export function threadSubject(subject?: string | null) {
  const value = subject?.trim();
  return value && !SUBJECT_PLACEHOLDERS.some((label) => label.toLowerCase() === value.toLowerCase())
    ? value
    : null;
}

export function replySubjectFor(subject?: string, previous?: string | null) {
  const current = threadSubject(previous) || 'Inquiry';
  return threadSubject(subject) || (/^re:/i.test(current) ? current : `Re: ${current}`);
}
