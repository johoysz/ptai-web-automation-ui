/**
 * Data tables for widget form validation (HTML5 `pattern` on #name / #phone).
 * `bug` links a case to a vault note in docs/vault/bugs/. Such cases are tagged @known-bug and
 * FAIL (red) while the bug exists, turning green once it is fixed (ADR-004).
 *
 * name  pattern: ^[A-ZÀ-Ÿa-zà-ÿ]{2,30}( [A-ZÀ-Ÿa-zà-ÿ]{1,30})?$
 * phone pattern: ^\+?[0-9 ]{7,15}$
 */
export interface ValidationCase {
  value: string;
  /** Expected validity per requirements (title text), not per the current regex. */
  valid: boolean;
  why: string;
  bug?: string;
}

export const NAME_CASES: ValidationCase[] = [
  { value: 'Jo', valid: true, why: 'minimum 2 letters' },
  { value: 'John Doe', valid: true, why: 'first + last name' },
  { value: 'José Ñuñez', valid: true, why: 'accented letters' },
  { value: 'A'.repeat(30), valid: true, why: 'maximum 30 letters' },
  { value: 'J', valid: false, why: 'too short' },
  { value: 'A'.repeat(31), valid: false, why: 'too long' },
  { value: 'John1', valid: false, why: 'digits' },
  { value: ' John', valid: false, why: 'leading space' },
  { value: 'John  Doe', valid: false, why: 'double space' },
  { value: '<script>', valid: false, why: 'markup characters' },
  { value: "O'Brien", valid: true, why: 'apostrophe in real surname', bug: 'BUG-003' },
  { value: 'Mary-Jane', valid: true, why: 'hyphenated name', bug: 'BUG-003' },
  { value: 'John Paul Doe', valid: true, why: 'three-part name', bug: 'BUG-003' },
];

export const PHONE_CASES: ValidationCase[] = [
  { value: '1234567', valid: true, why: 'minimum 7 digits' },
  { value: '+15551234567', valid: true, why: 'E.164 US' },
  { value: '+639171234567', valid: true, why: 'E.164 PH' },
  { value: '555 123 4567', valid: true, why: 'spaces between groups' },
  { value: '123456', valid: false, why: '6 digits' },
  { value: '1234567890123456', valid: false, why: '16 digits' },
  { value: 'abc1234567', valid: false, why: 'letters' },
  { value: '       ', valid: false, why: 'only spaces (0 digits)', bug: 'BUG-001' },
  { value: '1 2 3 4', valid: false, why: '4 digits padded with spaces', bug: 'BUG-001' },
  { value: '(555) 123-4567', valid: true, why: 'common US format', bug: 'BUG-002' },
  { value: '555-123-4567', valid: true, why: 'dashes', bug: 'BUG-002' },
];

/** A value that passes both fields' validation — used by mocked submit tests. */
export const VALID_LEAD = { name: 'QA Tester', phone: '+15550001234' } as const;
