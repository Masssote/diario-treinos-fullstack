const numero = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });

export const paraData = (isoDate) => {
  if (!isoDate) return null;
  const [ano, mes, dia] = isoDate.split('-').map(Number);
  return new Date(ano, mes - 1, dia);
};

export const formatarNumero = (valor) => numero.format(Number(valor) || 0);

export const formatarKg = (valor) => `${formatarNumero(valor)} kg`;

export const formatarData = (isoDate) => {
  const data = paraData(isoDate);
  return data ? data.toLocaleDateString('pt-BR') : '-';
};

export const formatarDataLonga = (isoDate) => {
  const data = paraData(isoDate);
  if (!data) return '';
  return data.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export const formatarMesAno = (isoDate) => {
  const data = paraData(isoDate);
  if (!data) return '';
  const texto = data.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  return texto.charAt(0).toUpperCase() + texto.slice(1);
};

export const partesData = (isoDate) => {
  const data = paraData(isoDate);
  if (!data) return { dia: '-', semana: '' };
  return {
    dia: String(data.getDate()).padStart(2, '0'),
    semana: data.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', ''),
  };
};

export const hojeIso = () => {
  const hoje = new Date();
  const local = new Date(hoje.getTime() - hoje.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

export const pluralizar = (quantidade, singular, plural) =>
  `${formatarNumero(quantidade)} ${quantidade === 1 ? singular : plural}`;
