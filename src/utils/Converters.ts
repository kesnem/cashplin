/**
 * Converte string para CPF
 * @param cpf CPF number E.X: 99999999999
 * @returns cpf E.X: 999.999.999-99
 */

export function ConvertToCPF(cpf: string): string {
  if (cpf.length == 11) {
    const patternToRefactor = cpf.match(/(\d{3})(\d{3})(\d{3})(\d{2})/);

    // Return CPF refactored
    if (patternToRefactor && patternToRefactor.length > 4) {
      return `${patternToRefactor[1]}.${patternToRefactor[2]}.${patternToRefactor[3]}-${patternToRefactor[4]}`;
    }
  }
}
/**
 * Converte string para numero
 * @param cpf CPF number E.X: 33999999999
 * @returns cpf E.X: (33) 99999-9999
 */
export function ConvertToPhone(number: string): string {
  const match =
    number.length == 10
      ? number.match(/(\d{0,3})(\d{0,4})(\d{0,5})/)
      : number.length == 11
      ? number.match(/(\d{0,2})(\d{0,4})(\d{0,6})/)
      : number;

  return `(${match[1]}) ${match[2]}-${match[3]}`;
}

export function ConvertTime(toConvert: number) {
  return new Date(toConvert).toLocaleString("pt-BR", {
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  });
}

export function ConvertDate(toConvert: number) {
  const convertToDate = new Date(toConvert);
  const actualDateYear = new Date().getFullYear();

  if (convertToDate.getFullYear() == actualDateYear) {
    return convertToDate.toLocaleDateString("pt-BR").slice(0, -5) ?? null;
  }

  return convertToDate.toLocaleDateString("pt-BR") ?? null;
}
