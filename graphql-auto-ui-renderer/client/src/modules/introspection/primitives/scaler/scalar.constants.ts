export const ScalarType = {
  ID: 'ID',
  Boolean: 'Boolean',
  Float: 'Float',
  Int: 'Int',
  String: 'String',
  DateTime: 'DateTime',
  Email: 'Email',
  Text: 'Text',
  URL: 'URL',
  Password: 'Password',
}

export const scalarDefaultValueForSchema: Record<
  string,
  string | boolean | number
> = {
  ID: 'some-id',
  Boolean: true,
  Float: 3.2,
  Int: 5,
  String: 'sample string input',
  DateTime: new Date().toISOString(),
  Email: 'email@example.com',
  Text: `Example text
  Supports Multi -line
  defaults to four rows.
  `,
  URL: 'https://sujeetjaiswal.com',
}

const URLRegex = new RegExp(
  '^(https?:\\/\\/)?' + // protocol
  '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
  '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
  '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
  '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
    '(\\#[-a-z\\d_]*)?$',
  'i',
) // fragment locator
const EmailRegex = /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/

export function isValidEmail(str: string): boolean {
  return !!EmailRegex.test(str)
}
export function validURL(str: string): boolean {
  return !!URLRegex.test(str)
}
