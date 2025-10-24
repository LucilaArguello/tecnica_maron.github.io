function calcular() {
  const esp = parseFloat(document.getElementById('zona').value);
  const Cf = parseFloat(document.getElementById('cf').value);
  const Cz = parseFloat(document.getElementById('cz').value);
  const edad = parseFloat(document.getElementById('edad').value);
  const tez = document.getElementById('tez').value;
  const yeso = document.getElementById('yeso').value;
  const antid = document.getElementById('antidifusor').value;
  const verde = document.getElementById('verde').value;
  const dist = parseFloat(document.getElementById('dist').value);
  const rend = parseFloat(document.getElementById('rend').value);

  // Calculo base de kV
  let kv = esp * 2 + Cf;
  if (tez === 'albina') kv *= 0.9;
  if (tez === 'morena') kv *= 1.1;
  if (yeso === 'fresco') kv *= 1.1;
  if (yeso === 'seco') kv *= 1.05;

  // Calculo de mA
  let ma = kv * Cz;
  if (edad <= 5) ma *= 0.9;
  else if (edad <= 15) ma *= 0.95;
  else if (edad <= 50) ma *= 1;
  else if (edad <= 70) ma *= 0.95;
  else ma *= 0.9;

  if (antid === 'no') ma /= 3;
  if (verde === 'si') ma /= 2;

  const factores = { 122: 1, 150: 1.44, 180: 2.18 };
  ma *= factores[dist] || 1;

  // Calculo del tiempo
  const t = ma / rend;

  document.getElementById('resultado').innerHTML =
    `<b>kV:</b> ${kv.toFixed(2)} &nbsp;&nbsp; <b>mA:</b> ${ma.toFixed(2)} &nbsp;&nbsp; <b>t:</b> ${t.toFixed(3)} s`;
}
