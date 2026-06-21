import React, { useState, useEffect, useRef } from 'react';
import { Settings, Users, HelpCircle, Play, Plus, Trash2, CheckCircle2, XCircle, AlertCircle, RotateCcw, Filter, Edit2, Check, Tag } from 'lucide-react';

const exportQuestions = () => {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(questions));
  const downloadAnchorNode = document.createElement('a');
  downloadAnchorNode.setAttribute("href", dataStr);
  downloadAnchorNode.setAttribute("download", "minhas_perguntas.json");
  document.body.appendChild(downloadAnchorNode);
  downloadAnchorNode.click();
  downloadAnchorNode.remove();
};

const importQuestions = (e) => {
  const fileReader = new FileReader();
  fileReader.readAsText(e.target.files[0], "UTF-8");
  fileReader.onload = e => {
    try {
      const imported = JSON.parse(e.target.result);
      setQuestions(imported);
      alert("Perguntas importadas com sucesso!");
    } catch (err) {
      alert("Erro ao ler o arquivo. Certifique-se de que é um JSON válido.");
    }
  };
};
// --- Dados Iniciais ---
const DEFAULT_TEAMS = [
  { id: '1', name: 'Equipe Azul', score: 0, color: '#3b82f6' },
  { id: '2', name: 'Equipe Vermelha', score: 0, color: '#ef4444' },
];

const DEFAULT_CATEGORIES = [
  'Matemática',
  'História',
  'Geografia',
  'Ciências',
  'Conhecimentos Gerais',
  'Língua Portuguesa',
  'Literatura',
  'Arte',
  'Inglês'
];

const DEFAULT_QUESTIONS = [
  // MATEMÁTICA
  { id: '1', category: 'Matemática', text: 'Quanto é 15 x 12?', options: [{id:'a', text:'150'}, {id:'b', text:'180'}, {id:'c', text:'160'}, {id:'d', text:'170'}], correctId: 'b', points: 10 },
  { id: '2', category: 'Matemática', text: 'Qual o valor de Pi (aproximado)?', options: [{id:'a', text:'3,14'}, {id:'b', text:'3,16'}, {id:'c', text:'3,12'}, {id:'d', text:'3,10'}], correctId: 'a', points: 10 },
  { id: '3', category: 'Matemática', text: 'Quantos lados tem um hexágono?', options: [{id:'a', text:'5'}, {id:'b', text:'8'}, {id:'c', text:'6'}, {id:'d', text:'7'}], correctId: 'c', points: 10 },
  { id: '4', category: 'Matemática', text: 'Quanto é a raiz quadrada de 81?', options: [{id:'a', text:'7'}, {id:'b', text:'8'}, {id:'c', text:'9'}, {id:'d', text:'10'}], correctId: 'c', points: 10 },
  { id: '5', category: 'Matemática', text: 'Qual é o resultado de 2³?', options: [{id:'a', text:'6'}, {id:'b', text:'8'}, {id:'c', text:'4'}, {id:'d', text:'9'}], correctId: 'b', points: 10 },
    // NOVAS QUESTÕES DE MATEMÁTICA
    {"id": "46", "category": "Matemática", "text": "Quanto é 7 x 8?", "options": [{"id": "a", "text": "54"}, {"id": "b", "text": "56"}, {"id": "c", "text": "64"}, {"id": "d", "text": "48"}], "correctId": "b", "points": 10},
    {"id": "47", "category": "Matemática", "text": "Qual a raiz quadrada de 144?", "options": [{"id": "a", "text": "10"}, {"id": "b", "text": "11"}, {"id": "c", "text": "12"}, {"id": "d", "text": "13"}], "correctId": "c", "points": 10},
    {"id": "48", "category": "Matemática", "text": "Quanto é 100 dividido por 4?", "options": [{"id": "a", "text": "20"}, {"id": "b", "text": "25"}, {"id": "c", "text": "30"}, {"id": "d", "text": "50"}], "correctId": "b", "points": 10},
    {"id": "49", "category": "Matemática", "text": "O que é um triângulo isósceles?", "options": [{"id": "a", "text": "3 lados iguais"}, {"id": "b", "text": "2 lados iguais"}, {"id": "c", "text": "Lados diferentes"}, {"id": "d", "text": "Sem lados"}], "correctId": "b", "points": 10},
    {"id": "50", "category": "Matemática", "text": "Quanto é 15% de 200?", "options": [{"id": "a", "text": "20"}, {"id": "b", "text": "25"}, {"id": "c", "text": "30"}, {"id": "d", "text": "40"}], "correctId": "c", "points": 10},
    {"id": "51", "category": "Matemática", "text": "Qual o valor de 5 ao quadrado?", "options": [{"id": "a", "text": "10"}, {"id": "b", "text": "20"}, {"id": "c", "text": "25"}, {"id": "d", "text": "50"}], "correctId": "c", "points": 10},
    {"id": "52", "category": "Matemática", "text": "Quantos graus tem um ângulo reto?", "options": [{"id": "a", "text": "45"}, {"id": "b", "text": "90"}, {"id": "c", "text": "180"}, {"id": "d", "text": "360"}], "correctId": "b", "points": 10},
    {"id": "53", "category": "Matemática", "text": "Qual o resultado de 10 - 4 x 2?", "options": [{"id": "a", "text": "12"}, {"id": "b", "text": "2"}, {"id": "c", "text": "6"}, {"id": "d", "text": "4"}], "correctId": "b", "points": 10},
    {"id": "54", "category": "Matemática", "text": "Quantos segundos tem um minuto?", "options": [{"id": "a", "text": "30"}, {"id": "b", "text": "60"}, {"id": "c", "text": "100"}, {"id": "d", "text": "120"}], "correctId": "b", "points": 10},
    {"id": "55", "category": "Matemática", "text": "Qual o sucessor de 999?", "options": [{"id": "a", "text": "998"}, {"id": "b", "text": "1000"}, {"id": "c", "text": "1001"}, {"id": "d", "text": "1100"}], "correctId": "b", "points": 10},
    {"id": "56", "category": "Matemática", "text": "Quanto é 1/2 + 1/2?", "options": [{"id": "a", "text": "1/4"}, {"id": "b", "text": "1"}, {"id": "c", "text": "2/4"}, {"id": "d", "text": "2"}], "correctId": "b", "points": 10},
    {"id": "57", "category": "Matemática", "text": "Qual o perímetro de um quadrado de lado 5?", "options": [{"id": "a", "text": "10"}, {"id": "b", "text": "15"}, {"id": "c", "text": "20"}, {"id": "d", "text": "25"}], "correctId": "c", "points": 10},
    {"id": "58", "category": "Matemática", "text": "Quantos milímetros tem um centímetro?", "options": [{"id": "a", "text": "1"}, {"id": "b", "text": "10"}, {"id": "c", "text": "100"}, {"id": "d", "text": "1000"}], "correctId": "b", "points": 10},
    {"id": "59", "category": "Matemática", "text": "Qual o valor de X em 2x = 10?", "options": [{"id": "a", "text": "2"}, {"id": "b", "text": "5"}, {"id": "c", "text": "8"}, {"id": "d", "text": "10"}], "correctId": "b", "points": 10},
    {"id": "60", "category": "Matemática", "text": "Quanto é 1000 - 1?", "options": [{"id": "a", "text": "99"}, {"id": "b", "text": "990"}, {"id": "c", "text": "999"}, {"id": "d", "text": "900"}], "correctId": "c", "points": 10},
    {"id": "61", "category": "Matemática", "text": "Qual o dobro de 150?", "options": [{"id": "a", "text": "200"}, {"id": "b", "text": "250"}, {"id": "c", "text": "300"}, {"id": "d", "text": "400"}], "correctId": "c", "points": 10},
    {"id": "62", "category": "Matemática", "text": "Quantas faces tem um cubo?", "options": [{"id": "a", "text": "4"}, {"id": "b", "text": "6"}, {"id": "c", "text": "8"}, {"id": "d", "text": "12"}], "correctId": "b", "points": 10},
    {"id": "63", "category": "Matemática", "text": "Quanto é 0 x 500?", "options": [{"id": "a", "text": "0"}, {"id": "b", "text": "500"}, {"id": "c", "text": "1"}, {"id": "d", "text": "50"}], "correctId": "a", "points": 10},
    {"id": "64", "category": "Matemática", "text": "Qual o número romano para 10?", "options": [{"id": "a", "text": "V"}, {"id": "b", "text": "X"}, {"id": "c", "text": "L"}, {"id": "d", "text": "C"}], "correctId": "b", "points": 10},
    {"id": "65", "category": "Matemática", "text": "Quanto é 3 x 3 x 3?", "options": [{"id": "a", "text": "9"}, {"id": "b", "text": "18"}, {"id": "c", "text": "27"}, {"id": "d", "text": "81"}], "correctId": "c", "points": 10},
    {"id": "66", "category": "Matemática", "text": "Qual a metade de 70?", "options": [{"id": "a", "text": "30"}, {"id": "b", "text": "35"}, {"id": "c", "text": "40"}, {"id": "d", "text": "45"}], "correctId": "b", "points": 10},
    {"id": "67", "category": "Matemática", "text": "Quantos dias tem um ano bissexto?", "options": [{"id": "a", "text": "364"}, {"id": "b", "text": "365"}, {"id": "c", "text": "366"}, {"id": "d", "text": "367"}], "correctId": "c", "points": 10},
    {"id": "68", "category": "Matemática", "text": "Qual o nome de um polígono de 5 lados?", "options": [{"id": "a", "text": "Hexágono"}, {"id": "b", "text": "Pentágono"}, {"id": "c", "text": "Heptágono"}, {"id": "d", "text": "Octógono"}], "correctId": "b", "points": 10},
    {"id": "69", "category": "Matemática", "text": "Quanto é 12 + 13 + 14?", "options": [{"id": "a", "text": "37"}, {"id": "b", "text": "38"}, {"id": "c", "text": "39"}, {"id": "d", "text": "40"}], "correctId": "c", "points": 10},
    {"id": "70", "category": "Matemática", "text": "Qual o triplo de 33?", "options": [{"id": "a", "text": "66"}, {"id": "b", "text": "99"}, {"id": "c", "text": "100"}, {"id": "d", "text": "110"}], "correctId": "b", "points": 10},
    {"id": "71", "category": "Matemática", "text": "Quanto é 50 - 15?", "options": [{"id": "a", "text": "30"}, {"id": "b", "text": "35"}, {"id": "c", "text": "40"}, {"id": "d", "text": "45"}], "correctId": "b", "points": 10},
    {"id": "72", "category": "Matemática", "text": "Qual o valor de 10³?", "options": [{"id": "a", "text": "100"}, {"id": "b", "text": "1000"}, {"id": "c", "text": "10000"}, {"id": "d", "text": "10"}], "correctId": "b", "points": 10},
    {"id": "73", "category": "Matemática", "text": "O que é um diâmetro?", "options": [{"id": "a", "text": "Metade do raio"}, {"id": "b", "text": "Dobro do raio"}, {"id": "c", "text": "Uma corda"}, {"id": "d", "text": "Um ponto"}], "correctId": "b", "points": 10},
    {"id": "74", "category": "Matemática", "text": "Quanto é 20 x 20?", "options": [{"id": "a", "text": "200"}, {"id": "b", "text": "400"}, {"id": "c", "text": "600"}, {"id": "d", "text": "800"}], "correctId": "b", "points": 10},
    {"id": "75", "category": "Matemática", "text": "Qual o menor número primo?", "options": [{"id": "a", "text": "0"}, {"id": "b", "text": "1"}, {"id": "c", "text": "2"}, {"id": "d", "text": "3"}], "correctId": "c", "points": 10},
    {"id": "76", "category": "Matemática", "text": "Quanto é 81 / 9?", "options": [{"id": "a", "text": "7"}, {"id": "b", "text": "8"}, {"id": "c", "text": "9"}, {"id": "d", "text": "10"}], "correctId": "c", "points": 10},
    {"id": "77", "category": "Matemática", "text": "Quantos minutos tem uma hora?", "options": [{"id": "a", "text": "30"}, {"id": "b", "text": "60"}, {"id": "c", "text": "90"}, {"id": "d", "text": "120"}], "correctId": "b", "points": 10},
    {"id": "78", "category": "Matemática", "text": "Qual o resultado de 7 + 8 x 2?", "options": [{"id": "a", "text": "30"}, {"id": "b", "text": "23"}, {"id": "c", "text": "15"}, {"id": "d", "text": "21"}], "correctId": "b", "points": 10},
    {"id": "79", "category": "Matemática", "text": "Quantos metros tem um quilômetro?", "options": [{"id": "a", "text": "10"}, {"id": "b", "text": "100"}, {"id": "c", "text": "1000"}, {"id": "d", "text": "10000"}], "correctId": "c", "points": 10},
    {"id": "80", "category": "Matemática", "text": "Qual a área de um retângulo 4x5?", "options": [{"id": "a", "text": "9"}, {"id": "b", "text": "18"}, {"id": "c", "text": "20"}, {"id": "d", "text": "25"}], "correctId": "c", "points": 10},
    {"id": "81", "category": "Matemática", "text": "Quanto é 45 + 55?", "options": [{"id": "a", "text": "90"}, {"id": "b", "text": "100"}, {"id": "c", "text": "110"}, {"id": "d", "text": "120"}], "correctId": "b", "points": 10},
    {"id": "82", "category": "Matemática", "text": "Qual o número par após 12?", "options": [{"id": "a", "text": "13"}, {"id": "b", "text": "14"}, {"id": "c", "text": "15"}, {"id": "d", "text": "16"}], "correctId": "b", "points": 10},
    {"id": "83", "category": "Matemática", "text": "Quanto é 10% de 50?", "options": [{"id": "a", "text": "1"}, {"id": "b", "text": "5"}, {"id": "c", "text": "10"}, {"id": "d", "text": "15"}], "correctId": "b", "points": 10},
    {"id": "84", "category": "Matemática", "text": "Qual o valor de 1 elevado a 100?", "options": [{"id": "a", "text": "1"}, {"id": "b", "text": "100"}, {"id": "c", "text": "0"}, {"id": "d", "text": "10"}], "correctId": "a", "points": 10},
    {"id": "85", "category": "Matemática", "text": "Quantos gramas tem um quilo?", "options": [{"id": "a", "text": "100"}, {"id": "b", "text": "500"}, {"id": "c", "text": "1000"}, {"id": "d", "text": "2000"}], "correctId": "c", "points": 10},
    {"id": "86", "category": "Matemática", "text": "Quanto é 14 x 2?", "options": [{"id": "a", "text": "24"}, {"id": "b", "text": "26"}, {"id": "c", "text": "28"}, {"id": "d", "text": "30"}], "correctId": "c", "points": 10},
    {"id": "87", "category": "Matemática", "text": "Qual o nome do ângulo de 180 graus?", "options": [{"id": "a", "text": "Agudo"}, {"id": "b", "text": "Obtuso"}, {"id": "c", "text": "Raso"}, {"id": "d", "text": "Reto"}], "correctId": "c", "points": 10},
    {"id": "88", "category": "Matemática", "text": "Quanto é 9 x 9?", "options": [{"id": "a", "text": "72"}, {"id": "b", "text": "81"}, {"id": "c", "text": "90"}, {"id": "d", "text": "99"}], "correctId": "b", "points": 10},
    {"id": "89", "category": "Matemática", "text": "Qual a soma dos ângulos internos de um triângulo?", "options": [{"id": "a", "text": "90"}, {"id": "b", "text": "180"}, {"id": "c", "text": "270"}, {"id": "d", "text": "360"}], "correctId": "b", "points": 10},
    {"id": "90", "category": "Matemática", "text": "Quanto é 1/4 de 100?", "options": [{"id": "a", "text": "20"}, {"id": "b", "text": "25"}, {"id": "c", "text": "30"}, {"id": "d", "text": "50"}], "correctId": "b", "points": 10},
    {"id": "91", "category": "Matemática", "text": "Qual o número romano para 5?", "options": [{"id": "a", "text": "I"}, {"id": "b", "text": "V"}, {"id": "c", "text": "X"}, {"id": "d", "text": "L"}], "correctId": "b", "points": 10},
    {"id": "92", "category": "Matemática", "text": "Quanto é 60 / 5?", "options": [{"id": "a", "text": "10"}, {"id": "b", "text": "11"}, {"id": "c", "text": "12"}, {"id": "d", "text": "15"}], "correctId": "c", "points": 10},
    {"id": "93", "category": "Matemática", "text": "Qual o sucessor de -1?", "options": [{"id": "a", "text": " -2"}, {"id": "b", "text": "0"}, {"id": "c", "text": "1"}, {"id": "d", "text": "2"}], "correctId": "b", "points": 10},
    {"id": "94", "category": "Matemática", "text": "Quanto é 2 + 2 x 0?", "options": [{"id": "a", "text": "0"}, {"id": "b", "text": "2"}, {"id": "c", "text": "4"}, {"id": "d", "text": "1"}], "correctId": "b", "points": 10},
    {"id": "95", "category": "Matemática", "text": "Qual a raiz quadrada de 25?", "options": [{"id": "a", "text": "3"}, {"id": "b", "text": "4"}, {"id": "c", "text": "5"}, {"id": "d", "text": "6"}], "correctId": "c", "points": 10},

  
  // HISTÓRIA
  { id: '6', category: 'História', text: 'Em que ano ocorreu a Proclamação da Independência do Brasil?', options: [{id:'a', text:'1822'}, {id:'b', text:'1889'}, {id:'c', text:'1500'}, {id:'d', text:'1830'}], correctId: 'a', points: 10 },
  { id: '7', category: 'História', text: 'Quem foi o primeiro homem a pisar na Lua?', options: [{id:'a', text:'Yuri Gagarin'}, {id:'b', text:'Buzz Aldrin'}, {id:'c', text:'Neil Armstrong'}, {id:'d', text:'John Glenn'}], correctId: 'c', points: 10 },
  { id: '8', category: 'História', text: 'Qual civilização construiu as pirâmides de Gizé?', options: [{id:'a', text:'Romanos'}, {id:'b', text:'Egípcios'}, {id:'c', text:'Maias'}, {id:'d', text:'Gregos'}], correctId: 'b', points: 10 },
  { id: '9', category: 'História', text: 'Qual evento marcou o início da 2ª Guerra Mundial?', options: [{id:'a', text:'Queda da Bolsa'}, {id:'b', text:'Invasão da Polónia'}, {id:'c', text:'Ataque a Pearl Harbor'}, {id:'d', text:'Revolução Russa'}], correctId: 'b', points: 10 },
  { id: '10', category: 'História', text: 'Quem descobriu o Brasil?', options: [{id:'a', text:'Cristóvão Colombo'}, {id:'b', text:'Pedro Álvares Cabral'}, {id:'c', text:'Vasco da Gama'}, {id:'d', text:'Américo Vespúcio'}], correctId: 'b', points: 10 },
    // NOVAS QUESTÕES DE HISTÓRIA
    {"id": "96", "category": "História", "text": "Quem foi o primeiro presidente do Brasil?", "options": [{"id": "a", "text": "Getúlio Vargas"}, {"id": "b", "text": "Deodoro da Fonseca"}, {"id": "c", "text": "Dom Pedro II"}, {"id": "d", "text": "JK"}], "correctId": "b", "points": 10},
    {"id": "97", "category": "História", "text": "Em que ano começou a 1ª Guerra Mundial?", "options": [{"id": "a", "text": "1912"}, {"id": "b", "text": "1914"}, {"id": "c", "text": "1918"}, {"id": "d", "text": "1939"}], "correctId": "b", "points": 10},
    {"id": "98", "category": "História", "text": "Qual país colonizou o Brasil?", "options": [{"id": "a", "text": "Espanha"}, {"id": "b", "text": "Portugal"}, {"id": "c", "text": "França"}, {"id": "d", "text": "Holanda"}], "correctId": "b", "points": 10},
    {"id": "99", "category": "História", "text": "Quem libertou os escravos no Brasil?", "options": [{"id": "a", "text": "Dom Pedro I"}, {"id": "b", "text": "Princesa Isabel"}, {"id": "c", "text": "Zumbi"}, {"id": "d", "text": "Tiradentes"}], "correctId": "b", "points": 10},
    {"id": "100", "category": "História", "text": "Onde nasceu Napoleão Bonaparte?", "options": [{"id": "a", "text": "Paris"}, {"id": "b", "text": "Córsega"}, {"id": "c", "text": "Roma"}, {"id": "d", "text": "Madrid"}], "correctId": "b", "points": 10},
    {"id": "101", "category": "História", "text": "Qual era o nome da capital do Império Romano?", "options": [{"id": "a", "text": "Atenas"}, {"id": "b", "text": "Roma"}, {"id": "c", "text": "Constantinopla"}, {"id": "d", "text": "Esparta"}], "correctId": "b", "points": 10},
    {"id": "102", "category": "História", "text": "Quem descobriu a América?", "options": [{"id": "a", "text": "Cabral"}, {"id": "b", "text": "Colombo"}, {"id": "c", "text": "Vespúcio"}, {"id": "d", "text": "Magalhães"}], "correctId": "b", "points": 10},
    {"id": "103", "category": "História", "text": "Qual regime governou o Brasil de 1964 a 1985?", "options": [{"id": "a", "text": "Monarquia"}, {"id": "b", "text": "Ditadura Militar"}, {"id": "c", "text": "Democracia"}, {"id": "d", "text": "Império"}], "correctId": "b", "points": 10},
    {"id": "104", "category": "História", "text": "Quem pintou o quadro Independência ou Morte?", "options": [{"id": "a", "text": "Tarsila"}, {"id": "b", "text": "Pedro Américo"}, {"id": "c", "text": "Portinari"}, {"id": "d", "text": "Di Cavalcanti"}], "correctId": "b", "points": 10},
    {"id": "105", "category": "História", "text": "Em que ano caiu o Muro de Berlim?", "options": [{"id": "a", "text": "1985"}, {"id": "b", "text": "1989"}, {"id": "c", "text": "1991"}, {"id": "d", "text": "1995"}], "correctId": "b", "points": 10},
    {"id": "106", "category": "História", "text": "Qual civilização usava hieróglifos?", "options": [{"id": "a", "text": "Grega"}, {"id": "b", "text": "Egípcia"}, {"id": "c", "text": "Romana"}, {"id": "d", "text": "Fenícia"}], "correctId": "b", "points": 10},
    {"id": "107", "category": "História", "text": "Quem foi o líder da Revolução Cubana?", "options": [{"id": "a", "text": "Che Guevara"}, {"id": "b", "text": "Fidel Castro"}, {"id": "c", "text": "Batista"}, {"id": "d", "text": "Chávez"}], "correctId": "b", "points": 10},
    {"id": "108", "category": "História", "text": "Qual era o nome dos navios de Colombo?", "options": [{"id": "a", "text": "Caravelas"}, {"id": "b", "text": "Galpões"}, {"id": "c", "text": "Fragatas"}, {"id": "d", "text": "Iates"}], "correctId": "a", "points": 10},
    {"id": "109", "category": "História", "text": "Quem foi o Rei Sol?", "options": [{"id": "a", "text": "Luís XIV"}, {"id": "b", "text": "Luís XVI"}, {"id": "c", "text": "Henrique VIII"}, {"id": "d", "text": "Carlos Magno"}], "correctId": "a", "points": 10},
    {"id": "110", "category": "História", "text": "Qual cidade foi atingida pela primeira bomba atômica?", "options": [{"id": "a", "text": "Tóquio"}, {"id": "b", "text": "Hiroshima"}, {"id": "c", "text": "Nagasaki"}, {"id": "d", "text": "Quioto"}], "correctId": "b", "points": 10},
    {"id": "111", "category": "História", "text": "Quem escreveu o Manifesto Comunista?", "options": [{"id": "a", "text": "Adam Smith"}, {"id": "b", "text": "Karl Marx"}, {"id": "c", "text": "Locke"}, {"id": "d", "text": "Rousseau"}], "correctId": "b", "points": 10},
    {"id": "112", "category": "História", "text": "Qual era a principal atividade econômica do Brasil Colônia?", "options": [{"id": "a", "text": "Indústria"}, {"id": "b", "text": "Açúcar"}, {"id": "c", "text": "Café"}, {"id": "d", "text": "Soja"}], "correctId": "b", "points": 10},
    {"id": "113", "category": "História", "text": "Quem foi Martin Luther King?", "options": [{"id": "a", "text": "Líder religioso"}, {"id": "b", "text": "Líder dos direitos civis"}, {"id": "c", "text": "Presidente"}, {"id": "d", "text": "Ator"}], "correctId": "b", "points": 10},
    {"id": "114", "category": "História", "text": "Qual império era liderado por Alexandre, o Grande?", "options": [{"id": "a", "text": "Romano"}, {"id": "b", "text": "Macedônico"}, {"id": "c", "text": "Persa"}, {"id": "d", "text": "Mongol"}], "correctId": "b", "points": 10},
    {"id": "115", "category": "História", "text": "Em que ano o homem chegou à Lua?", "options": [{"id": "a", "text": "1965"}, {"id": "b", "text": "1969"}, {"id": "c", "text": "1972"}, {"id": "d", "text": "1959"}], "correctId": "b", "points": 10},
    {"id": "116", "category": "História", "text": "Quem foi o autor da Lei Áurea?", "options": [{"id": "a", "text": "Dom Pedro II"}, {"id": "b", "text": "Princesa Isabel"}, {"id": "c", "text": "José do Patrocínio"}, {"id": "d", "text": "Joaquim Nabuco"}], "correctId": "b", "points": 10},
    {"id": "117", "category": "História", "text": "Qual foi a primeira capital do Brasil?", "options": [{"id": "a", "text": "Rio de Janeiro"}, {"id": "b", "text": "Salvador"}, {"id": "c", "text": "Brasília"}, {"id": "d", "text": "São Paulo"}], "correctId": "b", "points": 10},
    {"id": "118", "category": "História", "text": "Quem foi Joana d'Arc?", "options": [{"id": "a", "text": "Rainha"}, {"id": "b", "text": "Heroína francesa"}, {"id": "c", "text": "Pintora"}, {"id": "d", "text": "Escritora"}], "correctId": "b", "points": 10},
    {"id": "119", "category": "História", "text": "Qual civilização criou a democracia?", "options": [{"id": "a", "text": "Romana"}, {"id": "b", "text": "Grega"}, {"id": "c", "text": "Egípcia"}, {"id": "d", "text": "Maia"}], "correctId": "b", "points": 10},
    {"id": "120", "category": "História", "text": "Quem foi o ditador da Alemanha na 2ª Guerra?", "options": [{"id": "a", "text": "Mussolini"}, {"id": "b", "text": "Hitler"}, {"id": "c", "text": "Stalin"}, {"id": "d", "text": "Franco"}], "correctId": "b", "points": 10},
    {"id": "121", "category": "História", "text": "O que foi a Guerra Fria?", "options": [{"id": "a", "text": "Guerra na neve"}, {"id": "b", "text": "Disputa EUA x URSS"}, {"id": "c", "text": "Guerra mundial"}, {"id": "d", "text": "Conflito na Ásia"}], "correctId": "b", "points": 10},
    {"id": "122", "category": "História", "text": "Quem era o imperador do Brasil na Guerra do Paraguai?", "options": [{"id": "a", "text": "Dom Pedro I"}, {"id": "b", "text": "Dom Pedro II"}, {"id": "c", "text": "Deodoro"}, {"id": "d", "text": "Floriano"}], "correctId": "b", "points": 10},
    {"id": "123", "category": "História", "text": "Qual país sediou a Revolução Industrial?", "options": [{"id": "a", "text": "França"}, {"id": "b", "text": "Inglaterra"}, {"id": "c", "text": "Alemanha"}, {"id": "d", "text": "EUA"}], "correctId": "b", "points": 10},
    {"id": "124", "category": "História", "text": "Quem foi o primeiro homem no espaço?", "options": [{"id": "a", "text": "Neil Armstrong"}, {"id": "b", "text": "Yuri Gagarin"}, {"id": "c", "text": "Buzz Aldrin"}, {"id": "d", "text": "Marcos Pontes"}], "correctId": "b", "points": 10},
    {"id": "125", "category": "História", "text": "Qual era a religião oficial do Império Romano?", "options": [{"id": "a", "text": "Islamismo"}, {"id": "b", "text": "Cristianismo"}, {"id": "c", "text": "Judaísmo"}, {"id": "d", "text": "Budismo"}], "correctId": "b", "points": 10},
    {"id": "126", "category": "História", "text": "Quem foi Nelson Mandela?", "options": [{"id": "a", "text": "Líder anti-apartheid"}, {"id": "b", "text": "Cantor"}, {"id": "c", "text": "Cientista"}, {"id": "d", "text": "Explorador"}], "correctId": "a", "points": 10},
    {"id": "127", "category": "História", "text": "O que foi o Renascimento?", "options": [{"id": "a", "text": "Movimento cultural"}, {"id": "b", "text": "Guerra religiosa"}, {"id": "c", "text": "Revolução política"}, {"id": "d", "text": "Peste negra"}], "correctId": "a", "points": 10},
    {"id": "128", "category": "História", "text": "Quem descobriu a lei da gravidade?", "options": [{"id": "a", "text": "Einstein"}, {"id": "b", "text": "Newton"}, {"id": "c", "text": "Galileu"}, {"id": "d", "text": "Tesla"}], "correctId": "b", "points": 10},
    {"id": "129", "category": "História", "text": "Qual era o nome da esposa de Dom Pedro I?", "options": [{"id": "a", "text": "Leopoldina"}, {"id": "b", "text": "Isabel"}, {"id": "c", "text": "Carlota Joaquina"}, {"id": "d", "text": "Maria I"}], "correctId": "a", "points": 10},
    {"id": "130", "category": "História", "text": "Quem foi o 'Pai da Aviação'?", "options": [{"id": "a", "text": "Irmãos Wright"}, {"id": "b", "text": "Santos Dumont"}, {"id": "c", "text": "Da Vinci"}, {"id": "d", "text": "Lindbergh"}], "correctId": "b", "points": 10},
    {"id": "131", "category": "História", "text": "O que foi o Tratado de Tordesilhas?", "options": [{"id": "a", "text": "Acordo de paz"}, {"id": "b", "text": "Divisão de terras"}, {"id": "c", "text": "Lei de comércio"}, {"id": "d", "text": "Aliança militar"}], "correctId": "b", "points": 10},
    {"id": "132", "category": "História", "text": "Quem foi o líder da independência da Índia?", "options": [{"id": "a", "text": "Mao Zedong"}, {"id": "b", "text": "Mahatma Gandhi"}, {"id": "c", "text": "Nehru"}, {"id": "d", "text": "Akbar"}], "correctId": "b", "points": 10},
    {"id": "133", "category": "História", "text": "Qual civilização vivia em Machu Picchu?", "options": [{"id": "a", "text": "Asteca"}, {"id": "b", "text": "Inca"}, {"id": "c", "text": "Maia"}, {"id": "d", "text": "Tupi"}], "correctId": "b", "points": 10},
    {"id": "134", "category": "História", "text": "Quem foi o presidente que construiu Brasília?", "options": [{"id": "a", "text": "Vargas"}, {"id": "b", "text": "JK"}, {"id": "c", "text": "Jânio Quadros"}, {"id": "d", "text": "Sarney"}], "correctId": "b", "points": 10},
    {"id": "135", "category": "História", "text": "O que foi a Revolução Francesa?", "options": [{"id": "a", "text": "Queda da monarquia"}, {"id": "b", "text": "Guerra civil"}, {"id": "c", "text": "Invasão estrangeira"}, {"id": "d", "text": "Reforma religiosa"}], "correctId": "a", "points": 10},
    {"id": "136", "category": "História", "text": "Quem foi o imperador francês que tentou conquistar a Europa?", "options": [{"id": "a", "text": "Luís XIV"}, {"id": "b", "text": "Napoleão"}, {"id": "c", "text": "Carlos Magno"}, {"id": "d", "text": "Filipe II"}], "correctId": "b", "points": 10},
    {"id": "137", "category": "História", "text": "Qual foi a principal causa da Guerra Civil Americana?", "options": [{"id": "a", "text": "Impostos"}, {"id": "b", "text": "Escravidão"}, {"id": "c", "text": "Terras"}, {"id": "d", "text": "Religião"}], "correctId": "b", "points": 10},
    {"id": "138", "category": "História", "text": "Quem foi o autor da 'Ilíada'?", "options": [{"id": "a", "text": "Sócrates"}, {"id": "b", "text": "Homero"}, {"id": "c", "text": "Platão"}, {"id": "d", "text": "Aristóteles"}], "correctId": "b", "points": 10},
    {"id": "139", "category": "História", "text": "Qual país foi dividido pelo Muro de Berlim?", "options": [{"id": "a", "text": "Áustria"}, {"id": "b", "text": "Alemanha"}, {"id": "c", "text": "Polônia"}, {"id": "d", "text": "Rússia"}], "correctId": "b", "points": 10},
    {"id": "140", "category": "História", "text": "Quem foi o primeiro navegador a dar a volta ao mundo?", "options": [{"id": "a", "text": "Colombo"}, {"id": "b", "text": "Fernão de Magalhães"}, {"id": "c", "text": "Vasco da Gama"}, {"id": "d", "text": "Cabral"}], "correctId": "b", "points": 10},
    {"id": "141", "category": "História", "text": "O que foi a Peste Negra?", "options": [{"id": "a", "text": "Guerra"}, {"id": "b", "text": "Pandemia"}, {"id": "c", "text": "Fome"}, {"id": "d", "text": "Inundação"}], "correctId": "b", "points": 10},
    {"id": "142", "category": "História", "text": "Quem foi o líder da Revolução Russa de 1917?", "options": [{"id": "a", "text": "Stalin"}, {"id": "b", "text": "Lenin"}, {"id": "c", "text": "Trotsky"}, {"id": "d", "text": "Nicolau II"}], "correctId": "b", "points": 10},
    {"id": "143", "category": "História", "text": "Qual era a capital do Império Asteca?", "options": [{"id": "a", "text": "Cusco"}, {"id": "b", "text": "Tenochtitlán"}, {"id": "c", "text": "Palenque"}, {"id": "d", "text": "Tikal"}], "correctId": "b", "points": 10},
    {"id": "144", "category": "História", "text": "Quem foi o mentor da Inconfidência Mineira?", "options": [{"id": "a", "text": "Tiradentes"}, {"id": "b", "text": "Dom Pedro I"}, {"id": "c", "text": "Vargas"}, {"id": "d", "text": "Bento Gonçalves"}], "correctId": "a", "points": 10},
    {"id": "145", "category": "História", "text": "Em que ano o Brasil se tornou República?", "options": [{"id": "a", "text": "1822"}, {"id": "b", "text": "1889"}, {"id": "c", "text": "1891"}, {"id": "d", "text": "1930"}], "correctId": "b", "points": 10},

  
  // GEOGRAFIA
  { id: '11', category: 'Geografia', text: 'Qual é a capital da Austrália?', options: [{id:'a', text:'Sydney'}, {id:'b', text:'Melbourne'}, {id:'c', text:'Camberra'}, {id:'d', text:'Perth'}], correctId: 'c', points: 10 },
  { id: '12', category: 'Geografia', text: 'Qual é o maior oceano do mundo?', options: [{id:'a', text:'Atlântico'}, {id:'b', text:'Índico'}, {id:'c', text:'Ártico'}, {id:'d', text:'Pacífico'}], correctId: 'd', points: 10 },
  { id: '13', category: 'Geografia', text: 'Em qual continente fica o Egito?', options: [{id:'a', text:'Ásia'}, {id:'b', text:'África'}, {id:'c', text:'Europa'}, {id:'d', text:'Oceania'}], correctId: 'b', points: 10 },
  { id: '14', category: 'Geografia', text: 'Qual é o rio mais extenso do mundo?', options: [{id:'a', text:'Nilo'}, {id:'b', text:'Amazonas'}, {id:'c', text:'Mississipi'}, {id:'d', text:'Yangtzé'}], correctId: 'b', points: 10 },
  { id: '15', category: 'Geografia', text: 'Quantos estados tem o Brasil?', options: [{id:'a', text:'24'}, {id:'b', text:'25'}, {id:'c', text:'26'}, {id:'d', text:'27'}], correctId: 'c', points: 10 },
    // NOVAS QUESTÕES DE GEOGRAFIA
    {"id": "146", "category": "Geografia", "text": "Qual a capital da França?", "options": [{"id": "a", "text": "Lyon"}, {"id": "b", "text": "Paris"}, {"id": "c", "text": "Marselha"}, {"id": "d", "text": "Nice"}], "correctId": "b", "points": 10},
    {"id": "147", "category": "Geografia", "text": "Qual o maior país do mundo?", "options": [{"id": "a", "text": "Canadá"}, {"id": "b", "text": "Rússia"}, {"id": "c", "text": "China"}, {"id": "d", "text": "EUA"}], "correctId": "b", "points": 10},
    {"id": "148", "category": "Geografia", "text": "Em qual continente fica o Japão?", "options": [{"id": "a", "text": "Europa"}, {"id": "b", "text": "Ásia"}, {"id": "c", "text": "Oceania"}, {"id": "d", "text": "África"}], "correctId": "b", "points": 10},
    {"id": "149", "category": "Geografia", "text": "Qual o maior deserto do mundo?", "options": [{"id": "a", "text": "Saara"}, {"id": "b", "text": "Antártida"}, {"id": "c", "text": "Gobi"}, {"id": "d", "text": "Atacama"}], "correctId": "b", "points": 10},
    {"id": "150", "category": "Geografia", "text": "Qual a capital do Brasil?", "options": [{"id": "a", "text": "Rio de Janeiro"}, {"id": "b", "text": "Brasília"}, {"id": "c", "text": "São Paulo"}, {"id": "d", "text": "Salvador"}], "correctId": "b", "points": 10},
    {"id": "151", "category": "Geografia", "text": "Qual o monte mais alto do mundo?", "options": [{"id": "a", "text": "K2"}, {"id": "b", "text": "Everest"}, {"id": "c", "text": "Aconcágua"}, {"id": "d", "text": "Mont Blanc"}], "correctId": "b", "points": 10},
    {"id": "152", "category": "Geografia", "text": "Qual oceano banha o Brasil?", "options": [{"id": "a", "text": "Pacífico"}, {"id": "b", "text": "Atlântico"}, {"id": "c", "text": "Índico"}, {"id": "d", "text": "Ártico"}], "correctId": "b", "points": 10},
    {"id": "153", "category": "Geografia", "text": "Qual a capital da Argentina?", "options": [{"id": "a", "text": "Santiago"}, {"id": "b", "text": "Buenos Aires"}, {"id": "c", "text": "Montevidéu"}, {"id": "d", "text": "Lima"}], "correctId": "b", "points": 10},
    {"id": "154", "category": "Geografia", "text": "Quantos continentes existem?", "options": [{"id": "a", "text": "5"}, {"id": "b", "text": "6"}, {"id": "c", "text": "7"}, {"id": "d", "text": "4"}], "correctId": "b", "points": 10},
    {"id": "155", "category": "Geografia", "text": "Qual o país mais populoso?", "options": [{"id": "a", "text": "Índia"}, {"id": "b", "text": "China"}, {"id": "c", "text": "EUA"}, {"id": "d", "text": "Brasil"}], "correctId": "a", "points": 10},
    {"id": "156", "category": "Geografia", "text": "Qual a capital da Itália?", "options": [{"id": "a", "text": "Milão"}, {"id": "b", "text": "Roma"}, {"id": "c", "text": "Veneza"}, {"id": "d", "text": "Florença"}], "correctId": "b", "points": 10},
    {"id": "157", "category": "Geografia", "text": "Qual o maior estado do Brasil?", "options": [{"id": "a", "text": "Minas Gerais"}, {"id": "b", "text": "Amazonas"}, {"id": "c", "text": "Bahia"}, {"id": "d", "text": "Mato Grosso"}], "correctId": "b", "points": 10},
    {"id": "158", "category": "Geografia", "text": "Onde fica a Estátua da Liberdade?", "options": [{"id": "a", "text": "Washington"}, {"id": "b", "text": "Nova York"}, {"id": "c", "text": "Los Angeles"}, {"id": "d", "text": "Chicago"}], "correctId": "b", "points": 10},
    {"id": "159", "category": "Geografia", "text": "Qual a capital de Portugal?", "options": [{"id": "a", "text": "Porto"}, {"id": "b", "text": "Lisboa"}, {"id": "c", "text": "Coimbra"}, {"id": "d", "text": "Braga"}], "correctId": "b", "points": 10},
    {"id": "160", "category": "Geografia", "text": "Qual rio atravessa o Egito?", "options": [{"id": "a", "text": "Amazonas"}, {"id": "b", "text": "Nilo"}, {"id": "c", "text": "Mississipi"}, {"id": "d", "text": "Danúbio"}], "correctId": "b", "points": 10},
    {"id": "161", "category": "Geografia", "text": "Qual a capital da Espanha?", "options": [{"id": "a", "text": "Barcelona"}, {"id": "b", "text": "Madri"}, {"id": "c", "text": "Sevilha"}, {"id": "d", "text": "Valência"}], "correctId": "b", "points": 10},
    {"id": "162", "category": "Geografia", "text": "Em que continente fica a Alemanha?", "options": [{"id": "a", "text": "Ásia"}, {"id": "b", "text": "Europa"}, {"id": "c", "text": "África"}, {"id": "d", "text": "América"}], "correctId": "b", "points": 10},
    {"id": "163", "category": "Geografia", "text": "Qual a capital do Japão?", "options": [{"id": "a", "text": "Seul"}, {"id": "b", "text": "Tóquio"}, {"id": "c", "text": "Pequim"}, {"id": "d", "text": "Bangcoc"}], "correctId": "b", "points": 10},
    {"id": "164", "category": "Geografia", "text": "Qual o menor país do mundo?", "options": [{"id": "a", "text": "Mônaco"}, {"id": "b", "text": "Vaticano"}, {"id": "c", "text": "Malta"}, {"id": "d", "text": "San Marino"}], "correctId": "b", "points": 10},
    {"id": "165", "category": "Geografia", "text": "Qual a capital do Canadá?", "options": [{"id": "a", "text": "Toronto"}, {"id": "b", "text": "Ottawa"}, {"id": "c", "text": "Vancouver"}, {"id": "d", "text": "Montreal"}], "correctId": "b", "points": 10},
    {"id": "166", "category": "Geografia", "text": "Qual o idioma oficial da Austrália?", "options": [{"id": "a", "text": "Francês"}, {"id": "b", "text": "Inglês"}, {"id": "c", "text": "Alemão"}, {"id": "d", "text": "Espanhol"}], "correctId": "b", "points": 10},
    {"id": "167", "category": "Geografia", "text": "Onde fica o Canal do Panamá?", "options": [{"id": "a", "text": "América do Sul"}, {"id": "b", "text": "América Central"}, {"id": "c", "text": "América do Norte"}, {"id": "d", "text": "África"}], "correctId": "b", "points": 10},
    {"id": "168", "category": "Geografia", "text": "Qual a capital do México?", "options": [{"id": "a", "text": "Cancún"}, {"id": "b", "text": "Cidade do México"}, {"id": "c", "text": "Guadalajara"}, {"id": "d", "text": "Monterrey"}], "correctId": "b", "points": 10},
    {"id": "169", "category": "Geografia", "text": "Qual a moeda da União Europeia?", "options": [{"id": "a", "text": "Dólar"}, {"id": "b", "text": "Euro"}, {"id": "c", "text": "Libra"}, {"id": "d", "text": "Franco"}], "correctId": "b", "points": 10},
    {"id": "170", "category": "Geografia", "text": "Qual a capital da Rússia?", "options": [{"id": "a", "text": "São Petersburgo"}, {"id": "b", "text": "Moscou"}, {"id": "c", "text": "Kiev"}, {"id": "d", "text": "Minsk"}], "correctId": "b", "points": 10},
    {"id": "171", "category": "Geografia", "text": "Onde fica a Cordilheira dos Andes?", "options": [{"id": "a", "text": "América do Sul"}, {"id": "b", "text": "Europa"}, {"id": "c", "text": "Ásia"}, {"id": "d", "text": "África"}], "correctId": "a", "points": 10},
    {"id": "172", "category": "Geografia", "text": "Qual a capital da China?", "options": [{"id": "a", "text": "Xangai"}, {"id": "b", "text": "Pequim"}, {"id": "c", "text": "Hong Kong"}, {"id": "d", "text": "Cantão"}], "correctId": "b", "points": 10},
    {"id": "173", "category": "Geografia", "text": "Qual o maior oceano?", "options": [{"id": "a", "text": "Atlântico"}, {"id": "b", "text": "Pacífico"}, {"id": "c", "text": "Índico"}, {"id": "d", "text": "Ártico"}], "correctId": "b", "points": 10},
    {"id": "174", "category": "Geografia", "text": "Qual a capital do Chile?", "options": [{"id": "a", "text": "Bogotá"}, {"id": "b", "text": "Santiago"}, {"id": "c", "text": "Quito"}, {"id": "d", "text": "Assunção"}], "correctId": "b", "points": 10},
    {"id": "175", "category": "Geografia", "text": "Qual país tem formato de bota?", "options": [{"id": "a", "text": "Grécia"}, {"id": "b", "text": "Itália"}, {"id": "c", "text": "Espanha"}, {"id": "d", "text": "Portugal"}], "correctId": "b", "points": 10},
    {"id": "176", "category": "Geografia", "text": "Qual a capital da Grécia?", "options": [{"id": "a", "text": "Esparta"}, {"id": "b", "text": "Atenas"}, {"id": "c", "text": "Tessalônica"}, {"id": "d", "text": "Heraklion"}], "correctId": "b", "points": 10},
    {"id": "177", "category": "Geografia", "text": "Onde fica a Grande Muralha?", "options": [{"id": "a", "text": "Índia"}, {"id": "b", "text": "China"}, {"id": "c", "text": "Japão"}, {"id": "d", "text": "Coreia"}], "correctId": "b", "points": 10},
    {"id": "178", "category": "Geografia", "text": "Qual a capital da Colômbia?", "options": [{"id": "a", "text": "Caracas"}, {"id": "b", "text": "Bogotá"}, {"id": "c", "text": "Lima"}, {"id": "d", "text": "Quito"}], "correctId": "b", "points": 10},
    {"id": "179", "category": "Geografia", "text": "Qual o país mais frio?", "options": [{"id": "a", "text": "Brasil"}, {"id": "b", "text": "Rússia"}, {"id": "c", "text": "Egito"}, {"id": "d", "text": "Tailândia"}], "correctId": "b", "points": 10},
    {"id": "180", "category": "Geografia", "text": "Qual a capital do Egito?", "options": [{"id": "a", "text": "Alexandria"}, {"id": "b", "text": "Cairo"}, {"id": "c", "text": "Luxor"}, {"id": "d", "text": "Giza"}], "correctId": "b", "points": 10},
    {"id": "181", "category": "Geografia", "text": "Qual linha divide a Terra em Norte e Sul?", "options": [{"id": "a", "text": "Meridiano de Greenwich"}, {"id": "b", "text": "Equador"}, {"id": "c", "text": "Trópico de Câncer"}, {"id": "d", "text": "Capricórnio"}], "correctId": "b", "points": 10},
    {"id": "182", "category": "Geografia", "text": "Qual a capital da Turquia?", "options": [{"id": "a", "text": "Istambul"}, {"id": "b", "text": "Ancara"}, {"id": "c", "text": "Izmir"}, {"id": "d", "text": "Antalya"}], "correctId": "b", "points": 10},
    {"id": "183", "category": "Geografia", "text": "Onde fica a Torre Eiffel?", "options": [{"id": "a", "text": "Londres"}, {"id": "b", "text": "Paris"}, {"id": "c", "text": "Berlim"}, {"id": "d", "text": "Roma"}], "correctId": "b", "points": 10},
    {"id": "184", "category": "Geografia", "text": "Qual a capital da Índia?", "options": [{"id": "a", "text": "Mumbai"}, {"id": "b", "text": "Nova Deli"}, {"id": "c", "text": "Calcutá"}, {"id": "d", "text": "Bangalore"}], "correctId": "b", "points": 10},
    {"id": "185", "category": "Geografia", "text": "Qual o país do Sol Nascente?", "options": [{"id": "a", "text": "China"}, {"id": "b", "text": "Japão"}, {"id": "c", "text": "Coreia"}, {"id": "d", "text": "Tailândia"}], "correctId": "b", "points": 10},
    {"id": "186", "category": "Geografia", "text": "Qual a capital da Suíça?", "options": [{"id": "a", "text": "Zurique"}, {"id": "b", "text": "Berna"}, {"id": "c", "text": "Genebra"}, {"id": "d", "text": "Basileia"}], "correctId": "b", "points": 10},
    {"id": "187", "category": "Geografia", "text": "Onde fica o deserto do Atacama?", "options": [{"id": "a", "text": "Brasil"}, {"id": "b", "text": "Chile"}, {"id": "c", "text": "México"}, {"id": "d", "text": "África"}], "correctId": "b", "points": 10},
    {"id": "188", "category": "Geografia", "text": "Qual a capital da Suécia?", "options": [{"id": "a", "text": "Oslo"}, {"id": "b", "text": "Estocolmo"}, {"id": "c", "text": "Helsinque"}, {"id": "d", "text": "Copenhague"}], "correctId": "b", "points": 10},
    {"id": "189", "category": "Geografia", "text": "Qual o maior arquipélago do mundo?", "options": [{"id": "a", "text": "Japão"}, {"id": "b", "text": "Indonésia"}, {"id": "c", "text": "Filipinas"}, {"id": "d", "text": "Maldivas"}], "correctId": "b", "points": 10},
    {"id": "190", "category": "Geografia", "text": "Qual a capital da Coreia do Sul?", "options": [{"id": "a", "text": "Pequim"}, {"id": "b", "text": "Seul"}, {"id": "c", "text": "Tóquio"}, {"id": "d", "text": "Pyongyang"}], "correctId": "b", "points": 10},
    {"id": "191", "category": "Geografia", "text": "Onde fica a Floresta Amazônica?", "options": [{"id": "a", "text": "África"}, {"id": "b", "text": "América do Sul"}, {"id": "c", "text": "Ásia"}, {"id": "d", "text": "Europa"}], "correctId": "b", "points": 10},
    {"id": "192", "category": "Geografia", "text": "Qual a capital da Holanda?", "options": [{"id": "a", "text": "Roterdã"}, {"id": "b", "text": "Amsterdã"}, {"id": "c", "text": "Haia"}, {"id": "d", "text": "Utrecht"}], "correctId": "b", "points": 10},
    {"id": "193", "category": "Geografia", "text": "Qual o ponto mais baixo da Terra?", "options": [{"id": "a", "text": "Mar Morto"}, {"id": "b", "text": "Fossa das Marianas"}, {"id": "c", "text": "Vale da Morte"}, {"id": "d", "text": "Caspio"}], "correctId": "b", "points": 10},
    {"id": "194", "category": "Geografia", "text": "Qual a capital da Noruega?", "options": [{"id": "a", "text": "Estocolmo"}, {"id": "b", "text": "Oslo"}, {"id": "c", "text": "Copenhague"}, {"id": "d", "text": "Helsinque"}], "correctId": "b", "points": 10},
    {"id": "195", "category": "Geografia", "text": "Onde fica o Big Ben?", "options": [{"id": "a", "text": "Nova York"}, {"id": "b", "text": "Londres"}, {"id": "c", "text": "Paris"}, {"id": "d", "text": "Berlim"}], "correctId": "b", "points": 10},


  // CIÊNCIAS
  { id: '16', category: 'Ciências', text: 'Qual é o principal gás que respiramos?', options: [{id:'a', text:'Oxigénio'}, {id:'b', text:'Nitrogénio'}, {id:'c', text:'Dióxido de Carbono'}, {id:'d', text:'Hélio'}], correctId: 'b', points: 10 },
  { id: '17', category: 'Ciências', text: 'Qual é a célula responsável pela defesa do corpo?', options: [{id:'a', text:'Hemácias'}, {id:'b', text:'Leucócitos'}, {id:'c', text:'Plaquetas'}, {id:'d', text:'Neurónios'}], correctId: 'b', points: 10 },
  { id: '18', category: 'Ciências', text: 'Qual é o planeta mais próximo do Sol?', options: [{id:'a', text:'Vénus'}, {id:'b', text:'Marte'}, {id:'c', text:'Mercúrio'}, {id:'d', text:'Terra'}], correctId: 'c', points: 10 },
  { id: '19', category: 'Ciências', text: 'Qual é o símbolo químico do Ouro?', options: [{id:'a', text:'Ag'}, {id:'b', text:'Au'}, {id:'c', text:'Fe'}, {id:'d', text:'O'}], correctId: 'b', points: 10 },
  { id: '20', category: 'Ciências', text: 'O que é a fotossíntese?', options: [{id:'a', text:'Produção de energia pelas plantas'}, {id:'b', text:'Respiração animal'}, {id:'c', text:'Degradação de rochas'}, {id:'d', text:'Ciclo da água'}], correctId: 'a', points: 10 },
    // NOVAS QUESTÕES DE CIÊNCIAS
    {"id": "196", "category": "Ciências", "text": "Qual o planeta vermelho?", "options": [{"id": "a", "text": "Vênus"}, {"id": "b", "text": "Marte"}, {"id": "c", "text": "Júpiter"}, {"id": "d", "text": "Saturno"}], "correctId": "b", "points": 10},
    {"id": "197", "category": "Ciências", "text": "Quantos ossos tem um adulto?", "options": [{"id": "a", "text": "106"}, {"id": "b", "text": "206"}, {"id": "c", "text": "306"}, {"id": "d", "text": "406"}], "correctId": "b", "points": 10},
    {"id": "198", "category": "Ciências", "text": "Qual a fórmula da água?", "options": [{"id": "a", "text": "CO2"}, {"id": "b", "text": "H2O"}, {"id": "c", "text": "O2"}, {"id": "d", "text": "NaCl"}], "correctId": "b", "points": 10},
    {"id": "199", "category": "Ciências", "text": "Qual o maior órgão do corpo?", "options": [{"id": "a", "text": "Fígado"}, {"id": "b", "text": "Pele"}, {"id": "c", "text": "Coração"}, {"id": "d", "text": "Pulmão"}], "correctId": "b", "points": 10},
    {"id": "200", "category": "Ciências", "text": "Quem propôs a teoria da evolução?", "options": [{"id": "a", "text": "Einstein"}, {"id": "b", "text": "Darwin"}, {"id": "c", "text": "Newton"}, {"id": "d", "text": "Mendel"}], "correctId": "b", "points": 10},
    {"id": "201", "category": "Ciências", "text": "Qual gás as plantas absorvem?", "options": [{"id": "a", "text": "Oxigênio"}, {"id": "b", "text": "Gás Carbônico"}, {"id": "c", "text": "Nitrogênio"}, {"id": "d", "text": "Hélio"}], "correctId": "b", "points": 10},
    {"id": "202", "category": "Ciências", "text": "Qual a estrela do nosso sistema?", "options": [{"id": "a", "text": "Lua"}, {"id": "b", "text": "Sol"}, {"id": "c", "text": "Sirius"}, {"id": "d", "text": "Vega"}], "correctId": "b", "points": 10},
    {"id": "203", "category": "Ciências", "text": "Quantos planetas tem o sistema solar?", "options": [{"id": "a", "text": "7"}, {"id": "b", "text": "8"}, {"id": "c", "text": "9"}, {"id": "d", "text": "10"}], "correctId": "b", "points": 10},
    {"id": "204", "category": "Ciências", "text": "Qual a unidade básica da vida?", "options": [{"id": "a", "text": "Átomo"}, {"id": "b", "text": "Célula"}, {"id": "c", "text": "Molécula"}, {"id": "d", "text": "Órgão"}], "correctId": "b", "points": 10},
    {"id": "205", "category": "Ciências", "text": "Qual metal é líquido?", "options": [{"id": "a", "text": "Ouro"}, {"id": "b", "text": "Mercúrio"}, {"id": "c", "text": "Prata"}, {"id": "d", "text": "Cobre"}], "correctId": "b", "points": 10},
    {"id": "206", "category": "Ciências", "text": "Qual a cor do sangue oxigenado?", "options": [{"id": "a", "text": "Azul"}, {"id": "b", "text": "Vermelho"}, {"id": "c", "text": "Verde"}, {"id": "d", "text": "Amarelo"}], "correctId": "b", "points": 10},
    {"id": "207", "category": "Ciências", "text": "Qual o satélite natural da Terra?", "options": [{"id": "a", "text": "Marte"}, {"id": "b", "text": "Lua"}, {"id": "c", "text": "Sol"}, {"id": "d", "text": "Vênus"}], "correctId": "b", "points": 10},
    {"id": "208", "category": "Ciências", "text": "O que estuda a botânica?", "options": [{"id": "a", "text": "Animais"}, {"id": "b", "text": "Plantas"}, {"id": "c", "text": "Rochas"}, {"id": "d", "text": "Estrelas"}], "correctId": "b", "points": 10},
    {"id": "209", "category": "Ciências", "text": "Qual o centro do átomo?", "options": [{"id": "a", "text": "Elétron"}, {"id": "b", "text": "Núcleo"}, {"id": "c", "text": "Órbita"}, {"id": "d", "text": "Vácuo"}], "correctId": "b", "points": 10},
    {"id": "210", "category": "Ciências", "text": "Qual a força que nos puxa para o chão?", "options": [{"id": "a", "text": "Magnetismo"}, {"id": "b", "text": "Gravidade"}, {"id": "c", "text": "Inércia"}, {"id": "d", "text": "Fricção"}], "correctId": "b", "points": 10},
    {"id": "211", "category": "Ciências", "text": "O que é o H2O2?", "options": [{"id": "a", "text": "Água"}, {"id": "b", "text": "Água Oxigenada"}, {"id": "c", "text": "Ozônio"}, {"id": "d", "text": "Ácido"}], "correctId": "b", "points": 10},
    {"id": "212", "category": "Ciências", "text": "Qual animal é o rei da selva?", "options": [{"id": "a", "text": "Tigre"}, {"id": "b", "text": "Leão"}, {"id": "c", "text": "Elefante"}, {"id": "d", "text": "Gorila"}], "correctId": "b", "points": 10},
    {"id": "213", "category": "Ciências", "text": "Qual o processo de mudança do gelo para água?", "options": [{"id": "a", "text": "Evaporação"}, {"id": "b", "text": "Fusão"}, {"id": "c", "text": "Solidificação"}, {"id": "d", "text": "Condensação"}], "correctId": "b", "points": 10},
    {"id": "214", "category": "Ciências", "text": "Qual vitamina vem do Sol?", "options": [{"id": "a", "text": "Vitamina A"}, {"id": "b", "text": "Vitamina D"}, {"id": "c", "text": "Vitamina C"}, {"id": "d", "text": "Vitamina B"}], "correctId": "b", "points": 10},
    {"id": "215", "category": "Ciências", "text": "Qual o osso mais longo?", "options": [{"id": "a", "text": "Costela"}, {"id": "b", "text": "Fêmur"}, {"id": "c", "text": "Crânio"}, {"id": "d", "text": "Rádio"}], "correctId": "b", "points": 10},
    {"id": "216", "category": "Ciências", "text": "O que é um animal onívoro?", "options": [{"id": "a", "text": "Come carne"}, {"id": "b", "text": "Come tudo"}, {"id": "c", "text": "Come plantas"}, {"id": "d", "text": "Come insetos"}], "correctId": "b", "points": 10},
    {"id": "217", "category": "Ciências", "text": "Qual o planeta com anéis?", "options": [{"id": "a", "text": "Marte"}, {"id": "b", "text": "Saturno"}, {"id": "c", "text": "Vênus"}, {"id": "d", "text": "Plutão"}], "correctId": "b", "points": 10},
    {"id": "218", "category": "Ciências", "text": "Qual o gás mais abundante no ar?", "options": [{"id": "a", "text": "Oxigênio"}, {"id": "b", "text": "Nitrogênio"}, {"id": "c", "text": "Argônio"}, {"id": "d", "text": "Hidrogênio"}], "correctId": "b", "points": 10},
    {"id": "219", "category": "Ciências", "text": "Qual a função do coração?", "options": [{"id": "a", "text": "Respirar"}, {"id": "b", "text": "Bombear sangue"}, {"id": "c", "text": "Pensar"}, {"id": "d", "text": "Digerir"}], "correctId": "b", "points": 10},
    {"id": "220", "category": "Ciências", "text": "O que é o DNA?", "options": [{"id": "a", "text": "Proteína"}, {"id": "b", "text": "Material genético"}, {"id": "c", "text": "Célula"}, {"id": "d", "text": "Vírus"}], "correctId": "b", "points": 10},
    {"id": "221", "category": "Ciências", "text": "Qual o maior animal do mundo?", "options": [{"id": "a", "text": "Elefante"}, {"id": "b", "text": "Baleia Azul"}, {"id": "c", "text": "Tubarão"}, {"id": "d", "text": "Girafa"}], "correctId": "b", "points": 10},
    {"id": "222", "category": "Ciências", "text": "Quantos estados da matéria existem?", "options": [{"id": "a", "text": "2"}, {"id": "b", "text": "3"}, {"id": "c", "text": "4"}, {"id": "d", "text": "5"}], "correctId": "b", "points": 10},
    {"id": "223", "category": "Ciências", "text": "Qual o órgão da visão?", "options": [{"id": "a", "text": "Ouvido"}, {"id": "b", "text": "Olho"}, {"id": "c", "text": "Nariz"}, {"id": "d", "text": "Língua"}], "correctId": "b", "points": 10},
    {"id": "224", "category": "Ciências", "text": "O que é a Via Láctea?", "options": [{"id": "a", "text": "Um planeta"}, {"id": "b", "text": "Uma galáxia"}, {"id": "c", "text": "Uma estrela"}, {"id": "d", "text": "Um cometa"}], "correctId": "b", "points": 10},
    {"id": "225", "category": "Ciências", "text": "Qual o pH da água pura?", "options": [{"id": "a", "text": "5"}, {"id": "b", "text": "7"}, {"id": "c", "text": "9"}, {"id": "d", "text": "14"}], "correctId": "b", "points": 10},
    {"id": "226", "category": "Ciências", "text": "Qual animal põe ovos?", "options": [{"id": "a", "text": "Cachorro"}, {"id": "b", "text": "Galinha"}, {"id": "c", "text": "Gato"}, {"id": "d", "text": "Leão"}], "correctId": "b", "points": 10},
    {"id": "227", "category": "Ciências", "text": "O que é um terremoto?", "options": [{"id": "a", "text": "Vento forte"}, {"id": "b", "text": "Tremor de terra"}, {"id": "c", "text": "Chuva"}, {"id": "d", "text": "Erupção"}], "correctId": "b", "points": 10},
    {"id": "228", "category": "Ciências", "text": "Qual a temperatura de ebulição da água?", "options": [{"id": "a", "text": "50°C"}, {"id": "b", "text": "100°C"}, {"id": "c", "text": "150°C"}, {"id": "d", "text": "200°C"}], "correctId": "b", "points": 10},
    {"id": "229", "category": "Ciências", "text": "Qual o planeta mais quente?", "options": [{"id": "a", "text": "Mercúrio"}, {"id": "b", "text": "Vênus"}, {"id": "c", "text": "Marte"}, {"id": "d", "text": "Júpiter"}], "correctId": "b", "points": 10},
    {"id": "230", "category": "Ciências", "text": "O que é a fotossíntese?", "options": [{"id": "a", "text": "Respiração"}, {"id": "b", "text": "Produção de alimento"}, {"id": "c", "text": "Crescimento"}, {"id": "d", "text": "Morte"}], "correctId": "b", "points": 10},
    {"id": "231", "category": "Ciências", "text": "Qual o menor planeta?", "options": [{"id": "a", "text": "Vênus"}, {"id": "b", "text": "Mercúrio"}, {"id": "c", "text": "Marte"}, {"id": "d", "text": "Netuno"}], "correctId": "b", "points": 10},
    {"id": "232", "category": "Ciências", "text": "O que é um ecossistema?", "options": [{"id": "a", "text": "Uma planta"}, {"id": "b", "text": "Conjunto de seres e meio"}, {"id": "c", "text": "Um animal"}, {"id": "d", "text": "Uma rocha"}], "correctId": "b", "points": 10},
    {"id": "233", "category": "Ciências", "text": "Qual a função dos pulmões?", "options": [{"id": "a", "text": "Digerir"}, {"id": "b", "text": "Respirar"}, {"id": "c", "text": "Circular"}, {"id": "d", "text": "Excretar"}], "correctId": "b", "points": 10},
    {"id": "234", "category": "Ciências", "text": "O que é um átomo?", "options": [{"id": "a", "text": "Célula"}, {"id": "b", "text": "Menor parte da matéria"}, {"id": "c", "text": "Um vírus"}, {"id": "d", "text": "Uma bactéria"}], "correctId": "b", "points": 10},
    {"id": "235", "category": "Ciências", "text": "Qual o animal mais rápido?", "options": [{"id": "a", "text": "Leão"}, {"id": "b", "text": "Guepardo"}, {"id": "c", "text": "Cavalo"}, {"id": "d", "text": "Águia"}], "correctId": "b", "points": 10},
    {"id": "236", "category": "Ciências", "text": "O que é a atmosfera?", "options": [{"id": "a", "text": "Camada de água"}, {"id": "b", "text": "Camada de gases"}, {"id": "c", "text": "Camada de rochas"}, {"id": "d", "text": "Camada de gelo"}], "correctId": "b", "points": 10},
    {"id": "237", "category": "Ciências", "text": "Qual a função dos rins?", "options": [{"id": "a", "text": "Bombear"}, {"id": "b", "text": "Filtrar o sangue"}, {"id": "c", "text": "Digerir"}, {"id": "d", "text": "Respirar"}], "correctId": "b", "points": 10},
    {"id": "238", "category": "Ciências", "text": "O que é um cometa?", "options": [{"id": "a", "text": "Estrela"}, {"id": "b", "text": "Bola de gelo e poeira"}, {"id": "c", "text": "Planeta"}, {"id": "d", "text": "Satélite"}], "correctId": "b", "points": 10},
    {"id": "239", "category": "Ciências", "text": "Qual a cor da clorofila?", "options": [{"id": "a", "text": "Azul"}, {"id": "b", "text": "Verde"}, {"id": "c", "text": "Amarelo"}, {"id": "d", "text": "Vermelho"}], "correctId": "b", "points": 10},
    {"id": "240", "category": "Ciências", "text": "O que é um vulcão?", "options": [{"id": "a", "text": "Montanha de gelo"}, {"id": "b", "text": "Abertura na crosta"}, {"id": "c", "text": "Buraco"}, {"id": "d", "text": "Rio"}], "correctId": "b", "points": 10},
    {"id": "241", "category": "Ciências", "text": "Qual o sentido do paladar?", "options": [{"id": "a", "text": "Ouvido"}, {"id": "b", "text": "Língua"}, {"id": "c", "text": "Nariz"}, {"id": "d", "text": "Mão"}], "correctId": "b", "points": 10},
    {"id": "242", "category": "Ciências", "text": "O que é o vácuo?", "options": [{"id": "a", "text": "Lugar com ar"}, {"id": "b", "text": "Ausência de matéria"}, {"id": "c", "text": "Lugar sujo"}, {"id": "d", "text": "Um gás"}], "correctId": "b", "points": 10},
    {"id": "243", "category": "Ciências", "text": "Qual a velocidade da luz?", "options": [{"id": "a", "text": "300 km/h"}, {"id": "b", "text": "300.000 km/s"}, {"id": "c", "text": "1000 km/s"}, {"id": "d", "text": "Som"}], "correctId": "b", "points": 10},
    {"id": "244", "category": "Ciências", "text": "O que é a biosfera?", "options": [{"id": "a", "text": "Vida na Terra"}, {"id": "b", "text": "Vida em Marte"}, {"id": "c", "text": "Vida no Sol"}, {"id": "d", "text": "Vida na Lua"}], "correctId": "a", "points": 10},
    {"id": "245", "category": "Ciências", "text": "Qual o maior planeta?", "options": [{"id": "a", "text": "Saturno"}, {"id": "b", "text": "Júpiter"}, {"id": "c", "text": "Urano"}, {"id": "d", "text": "Netuno"}], "correctId": "b", "points": 10},


  // CONHECIMENTOS GERAIS
  { id: '21', category: 'Conhecimentos Gerais', text: 'Quem escreveu "Dom Casmurro"?', options: [{id:'a', text:'José de Alencar'}, {id:'b', text:'Machado de Assis'}, {id:'c', text:'Clarice Lispector'}, {id:'d', text:'Monteiro Lobato'}], correctId: 'b', points: 10 },
  { id: '22', category: 'Conhecimentos Gerais', text: 'Qual é o país do futebol?', options: [{id:'a', text:'Argentina'}, {id:'b', text:'Itália'}, {id:'c', text:'Brasil'}, {id:'d', text:'Alemanha'}], correctId: 'c', points: 10 },
  { id: '23', category: 'Conhecimentos Gerais', text: 'Qual é a moeda oficial do Japão?', options: [{id:'a', text:'Yuan'}, {id:'b', text:'Won'}, {id:'c', text:'Iene'}, {id:'d', text:'Dólar'}], correctId: 'c', points: 10 },
  { id: '24', category: 'Conhecimentos Gerais', text: 'Qual destes animais é um mamífero?', options: [{id:'a', text:'Tubarão'}, {id:'b', text:'Baleia'}, {id:'c', text:'Pinguim'}, {id:'d', text:'Crocodilo'}], correctId: 'b', points: 10 },
  { id: '25', category: 'Conhecimentos Gerais', text: 'Qual é a cor da bandeira da ONU?', options: [{id:'a', text:'Vermelha'}, {id:'b', text:'Azul'}, {id:'c', text:'Verde'}, {id:'d', text:'Amarela'}], correctId: 'b', points: 10 },
    // NOVAS QUESTÕES DE CONHECIMENTOS GERAIS
    {"id": "246", "category": "Conhecimentos Gerais", "text": "Qual a cor do cavalo branco de Napoleão?", "options": [{"id": "a", "text": "Preto"}, {"id": "b", "text": "Branco"}, {"id": "c", "text": "Marrom"}, {"id": "d", "text": "Cinza"}], "correctId": "b", "points": 10},
    {"id": "247", "category": "Conhecimentos Gerais", "text": "Quem pintou o teto da Capela Sistina?", "options": [{"id": "a", "text": "Da Vinci"}, {"id": "b", "text": "Michelangelo"}, {"id": "c", "text": "Picasso"}, {"id": "d", "text": "Dalí"}], "correctId": "b", "points": 10},
    {"id": "248", "category": "Conhecimentos Gerais", "text": "Qual o esporte de Guga?", "options": [{"id": "a", "text": "Futebol"}, {"id": "b", "text": "Tênis"}, {"id": "c", "text": "Vôlei"}, {"id": "d", "text": "Basquete"}], "correctId": "b", "points": 10},
    {"id": "249", "category": "Conhecimentos Gerais", "text": "Quem é o Rei do Futebol?", "options": [{"id": "a", "text": "Zico"}, {"id": "b", "text": "Pelé"}, {"id": "c", "text": "Romário"}, {"id": "d", "text": "Neymar"}], "correctId": "b", "points": 10},
    {"id": "250", "category": "Conhecimentos Gerais", "text": "Qual a capital dos EUA?", "options": [{"id": "a", "text": "Nova York"}, {"id": "b", "text": "Washington"}, {"id": "c", "text": "Miami"}, {"id": "d", "text": "Chicago"}], "correctId": "b", "points": 10},
    {"id": "251", "category": "Conhecimentos Gerais", "text": "Quem escreveu Harry Potter?", "options": [{"id": "a", "text": "Tolkien"}, {"id": "b", "text": "J.K. Rowling"}, {"id": "c", "text": "Lewis"}, {"id": "d", "text": "George Martin"}], "correctId": "b", "points": 10},
    {"id": "252", "category": "Conhecimentos Gerais", "text": "Qual a maior rede social?", "options": [{"id": "a", "text": "Twitter"}, {"id": "b", "text": "Facebook"}, {"id": "c", "text": "Instagram"}, {"id": "d", "text": "TikTok"}], "correctId": "b", "points": 10},
    {"id": "253", "category": "Conhecimentos Gerais", "text": "Qual a moeda do Brasil?", "options": [{"id": "a", "text": "Cruzeiro"}, {"id": "b", "text": "Real"}, {"id": "c", "text": "Dólar"}, {"id": "d", "text": "Euro"}], "correctId": "b", "points": 10},
    {"id": "254", "category": "Conhecimentos Gerais", "text": "Quem descobriu o Brasil?", "options": [{"id": "a", "text": "Colombo"}, {"id": "b", "text": "Cabral"}, {"id": "c", "text": "Vespúcio"}, {"id": "d", "text": "Magalhães"}], "correctId": "b", "points": 10},
    {"id": "255", "category": "Conhecimentos Gerais", "text": "Qual a cor da esmeralda?", "options": [{"id": "a", "text": "Azul"}, {"id": "b", "text": "Verde"}, {"id": "c", "text": "Vermelho"}, {"id": "d", "text": "Amarelo"}], "correctId": "b", "points": 10},
    {"id": "256", "category": "Conhecimentos Gerais", "text": "Quantos meses tem o ano?", "options": [{"id": "a", "text": "10"}, {"id": "b", "text": "12"}, {"id": "c", "text": "11"}, {"id": "d", "text": "13"}], "correctId": "b", "points": 10},
    {"id": "257", "category": "Conhecimentos Gerais", "text": "Qual o coletivo de cães?", "options": [{"id": "a", "text": "Alcateia"}, {"id": "b", "text": "Matilha"}, {"id": "c", "text": "Enxame"}, {"id": "d", "text": "Manada"}], "correctId": "b", "points": 10},
    {"id": "258", "category": "Conhecimentos Gerais", "text": "Quem é o criador do Facebook?", "options": [{"id": "a", "text": "Bill Gates"}, {"id": "b", "text": "Mark Zuckerberg"}, {"id": "c", "text": "Steve Jobs"}, {"id": "d", "text": "Elon Musk"}], "correctId": "b", "points": 10},
    {"id": "259", "category": "Conhecimentos Gerais", "text": "Qual o país da Ferrari?", "options": [{"id": "a", "text": "Alemanha"}, {"id": "b", "text": "Itália"}, {"id": "c", "text": "França"}, {"id": "d", "text": "Espanha"}], "correctId": "b", "points": 10},
    {"id": "260", "category": "Conhecimentos Gerais", "text": "Qual o maior prêmio do cinema?", "options": [{"id": "a", "text": "Grammy"}, {"id": "b", "text": "Oscar"}, {"id": "c", "text": "Emmy"}, {"id": "d", "text": "Tony"}], "correctId": "b", "points": 10},
    {"id": "261", "category": "Conhecimentos Gerais", "text": "Qual a língua mais falada?", "options": [{"id": "a", "text": "Inglês"}, {"id": "b", "text": "Mandarim"}, {"id": "c", "text": "Espanhol"}, {"id": "d", "text": "Hindi"}], "correctId": "b", "points": 10},
    {"id": "262", "category": "Conhecimentos Gerais", "text": "Quem foi o criador da Apple?", "options": [{"id": "a", "text": "Bill Gates"}, {"id": "b", "text": "Steve Jobs"}, {"id": "c", "text": "Elon Musk"}, {"id": "d", "text": "Jeff Bezos"}], "correctId": "b", "points": 10},
    {"id": "263", "category": "Conhecimentos Gerais", "text": "Qual a cor do Batman?", "options": [{"id": "a", "text": "Azul"}, {"id": "b", "text": "Preto"}, {"id": "c", "text": "Cinza"}, {"id": "d", "text": "Amarelo"}], "correctId": "b", "points": 10},
    {"id": "264", "category": "Conhecimentos Gerais", "text": "Qual o nome do Mickey?", "options": [{"id": "a", "text": "Rato"}, {"id": "b", "text": "Mickey Mouse"}, {"id": "c", "text": "Donald"}, {"id": "d", "text": "Pateta"}], "correctId": "b", "points": 10},
    {"id": "265", "category": "Conhecimentos Gerais", "text": "Qual o feriado de 25 de dezembro?", "options": [{"id": "a", "text": "Páscoa"}, {"id": "b", "text": "Natal"}, {"id": "c", "text": "Ano Novo"}, {"id": "d", "text": "Carnaval"}], "correctId": "b", "points": 10},
    {"id": "266", "category": "Conhecimentos Gerais", "text": "Qual o esporte de Michael Jordan?", "options": [{"id": "a", "text": "Beisebol"}, {"id": "b", "text": "Basquete"}, {"id": "c", "text": "Futebol"}, {"id": "d", "text": "Tênis"}], "correctId": "b", "points": 10},
    {"id": "267", "category": "Conhecimentos Gerais", "text": "Qual o nome da boneca de pano do Monteiro Lobato?", "options": [{"id": "a", "text": "Narizinho"}, {"id": "b", "text": "Emília"}, {"id": "c", "text": "Dona Benta"}, {"id": "d", "text": "Cuca"}], "correctId": "b", "points": 10},
    {"id": "268", "category": "Conhecimentos Gerais", "text": "Qual o país da tequila?", "options": [{"id": "a", "text": "Brasil"}, {"id": "b", "text": "México"}, {"id": "c", "text": "Espanha"}, {"id": "d", "text": "Cuba"}], "correctId": "b", "points": 10},
    {"id": "269", "category": "Conhecimentos Gerais", "text": "Quem é o homem de aço?", "options": [{"id": "a", "text": "Batman"}, {"id": "b", "text": "Superman"}, {"id": "c", "text": "Homem de Ferro"}, {"id": "d", "text": "Thor"}], "correctId": "b", "points": 10},
    {"id": "270", "category": "Conhecimentos Gerais", "text": "Qual a cor do sol?", "options": [{"id": "a", "text": "Vermelho"}, {"id": "b", "text": "Amarelo"}, {"id": "c", "text": "Branco"}, {"id": "d", "text": "Laranja"}], "correctId": "b", "points": 10},
    {"id": "271", "category": "Conhecimentos Gerais", "text": "Qual o nome do criador da Microsoft?", "options": [{"id": "a", "text": "Steve Jobs"}, {"id": "b", "text": "Bill Gates"}, {"id": "c", "text": "Mark Zuckerberg"}, {"id": "d", "text": "Elon Musk"}], "correctId": "b", "points": 10},
    {"id": "272", "category": "Conhecimentos Gerais", "text": "Qual a capital do Japão?", "options": [{"id": "a", "text": "Seul"}, {"id": "b", "text": "Tóquio"}, {"id": "c", "text": "Pequim"}, {"id": "d", "text": "Bangcoc"}], "correctId": "b", "points": 10},
    {"id": "273", "category": "Conhecimentos Gerais", "text": "Qual o animal que representa a paz?", "options": [{"id": "a", "text": "Leão"}, {"id": "b", "text": "Pomba"}, {"id": "c", "text": "Águia"}, {"id": "d", "text": "Cobra"}], "correctId": "b", "points": 10},
    {"id": "274", "category": "Conhecimentos Gerais", "text": "Qual o nome do navio que afundou em 1912?", "options": [{"id": "a", "text": "Titanic"}, {"id": "b", "text": "Britannic"}, {"id": "c", "text": "Olympic"}, {"id": "d", "text": "Lusitania"}], "correctId": "a", "points": 10},
    {"id": "275", "category": "Conhecimentos Gerais", "text": "Qual a cor da bandeira do Brasil?", "options": [{"id": "a", "text": "Verde, Amarelo, Azul, Branco"}, {"id": "b", "text": "Verde, Vermelho"}, {"id": "c", "text": "Azul, Branco"}, {"id": "d", "text": "Amarelo, Preto"}], "correctId": "a", "points": 10},
    {"id": "276", "category": "Conhecimentos Gerais", "text": "Quem é o autor de 'O Pequeno Príncipe'?", "options": [{"id": "a", "text": "Machado de Assis"}, {"id": "b", "text": "Saint-Exupéry"}, {"id": "c", "text": "Monteiro Lobato"}, {"id": "d", "text": "Ziraldo"}], "correctId": "b", "points": 10},
    {"id": "277", "category": "Conhecimentos Gerais", "text": "Qual o nome do robô da Disney que limpa a Terra?", "options": [{"id": "a", "text": "R2D2"}, {"id": "b", "text": "Wall-E"}, {"id": "c", "text": "Baymax"}, {"id": "d", "text": "C3PO"}], "correctId": "b", "points": 10},
    {"id": "278", "category": "Conhecimentos Gerais", "text": "Qual o esporte de Usain Bolt?", "options": [{"id": "a", "text": "Natação"}, {"id": "b", "text": "Atletismo"}, {"id": "c", "text": "Ciclismo"}, {"id": "d", "text": "Futebol"}], "correctId": "b", "points": 10},
    {"id": "279", "category": "Conhecimentos Gerais", "text": "Qual a capital da Argentina?", "options": [{"id": "a", "text": "Santiago"}, {"id": "b", "text": "Buenos Aires"}, {"id": "c", "text": "Montevidéu"}, {"id": "d", "text": "Lima"}], "correctId": "b", "points": 10},
    {"id": "280", "category": "Conhecimentos Gerais", "text": "Qual o nome da cidade de Os Simpsons?", "options": [{"id": "a", "text": "Quahog"}, {"id": "b", "text": "Springfield"}, {"id": "c", "text": "South Park"}, {"id": "d", "text": "Gotham"}], "correctId": "b", "points": 10},
    {"id": "281", "category": "Conhecimentos Gerais", "text": "Qual a cor do Hulk?", "options": [{"id": "a", "text": "Azul"}, {"id": "b", "text": "Verde"}, {"id": "c", "text": "Vermelho"}, {"id": "d", "text": "Cinza"}], "correctId": "b", "points": 10},
    {"id": "282", "category": "Conhecimentos Gerais", "text": "Quem é o pai do Cascão?", "options": [{"id": "a", "text": "Antenor"}, {"id": "b", "text": "Maurício"}, {"id": "c", "text": "Cebolão"}, {"id": "d", "text": "Sousa"}], "correctId": "a", "points": 10},
    {"id": "283", "category": "Conhecimentos Gerais", "text": "Qual o nome do martelo do Thor?", "options": [{"id": "a", "text": "Mjolnir"}, {"id": "b", "text": "Stormbreaker"}, {"id": "c", "text": "Excalibur"}, {"id": "d", "text": "Aegis"}], "correctId": "a", "points": 10},
    {"id": "284", "category": "Conhecimentos Gerais", "text": "Qual a capital da França?", "options": [{"id": "a", "text": "Londres"}, {"id": "b", "text": "Paris"}, {"id": "c", "text": "Roma"}, {"id": "d", "text": "Madri"}], "correctId": "b", "points": 10},
    {"id": "285", "category": "Conhecimentos Gerais", "text": "Qual o nome do melhor amigo do Bob Esponja?", "options": [{"id": "a", "text": "Lula Molusco"}, {"id": "b", "text": "Patrick"}, {"id": "c", "text": "Sandy"}, {"id": "d", "text": "Sr. Siriguejo"}], "correctId": "b", "points": 10},
    {"id": "286", "category": "Conhecimentos Gerais", "text": "Qual o país do sushi?", "options": [{"id": "a", "text": "China"}, {"id": "b", "text": "Japão"}, {"id": "c", "text": "Coreia"}, {"id": "d", "text": "Tailândia"}], "correctId": "b", "points": 10},
    {"id": "287", "category": "Conhecimentos Gerais", "text": "Quem pintou a Monalisa?", "options": [{"id": "a", "text": "Van Gogh"}, {"id": "b", "text": "Da Vinci"}, {"id": "c", "text": "Picasso"}, {"id": "d", "text": "Monet"}], "correctId": "b", "points": 10},
    {"id": "288", "category": "Conhecimentos Gerais", "text": "Qual o nome do vilão de Harry Potter?", "options": [{"id": "a", "text": "Vader"}, {"id": "b", "text": "Voldemort"}, {"id": "c", "text": "Sauron"}, {"id": "d", "text": "Joker"}], "correctId": "b", "points": 10},
    {"id": "289", "category": "Conhecimentos Gerais", "text": "Qual a capital da Itália?", "options": [{"id": "a", "text": "Veneza"}, {"id": "b", "text": "Roma"}, {"id": "c", "text": "Milão"}, {"id": "d", "text": "Florença"}], "correctId": "b", "points": 10},
    {"id": "290", "category": "Conhecimentos Gerais", "text": "Qual o nome do primeiro satélite artificial?", "options": [{"id": "a", "text": "Apollo"}, {"id": "b", "text": "Sputnik"}, {"id": "c", "text": "Explorer"}, {"id": "d", "text": "Vanguard"}], "correctId": "b", "points": 10},
    {"id": "291", "category": "Conhecimentos Gerais", "text": "Qual a cor da safira?", "options": [{"id": "a", "text": "Verde"}, {"id": "b", "text": "Azul"}, {"id": "c", "text": "Vermelho"}, {"id": "d", "text": "Amarelo"}], "correctId": "b", "points": 10},
    {"id": "292", "category": "Conhecimentos Gerais", "text": "Quem é a rainha do pop?", "options": [{"id": "a", "text": "Beyoncé"}, {"id": "b", "text": "Madonna"}, {"id": "c", "text": "Lady Gaga"}, {"id": "d", "text": "Rihanna"}], "correctId": "b", "points": 10},
    {"id": "293", "category": "Conhecimentos Gerais", "text": "Qual o país da Torre de Pisa?", "options": [{"id": "a", "text": "França"}, {"id": "b", "text": "Itália"}, {"id": "c", "text": "Espanha"}, {"id": "d", "text": "Grécia"}], "correctId": "b", "points": 10},
    {"id": "294", "category": "Conhecimentos Gerais", "text": "Qual o nome do criador da Turma da Mônica?", "options": [{"id": "a", "text": "Ziraldo"}, {"id": "b", "text": "Maurício de Sousa"}, {"id": "c", "text": "Monteiro Lobato"}, {"id": "d", "text": "Ruth Rocha"}], "correctId": "b", "points": 10},
    {"id": "295", "category": "Conhecimentos Gerais", "text": "Qual a capital de Portugal?", "options": [{"id": "a", "text": "Porto"}, {"id": "b", "text": "Lisboa"}, {"id": "c", "text": "Coimbra"}, {"id": "d", "text": "Braga"}], "correctId": "b", "points": 10},

  
  // LÍNGUA PORTUGUESA
  { id: '26', category: 'Língua Portuguesa', text: 'Qual o plural de "balão"?', options: [{id:'a', text:'Balões'}, {id:'b', text:'Balãos'}, {id:'c', text:'Balonetes'}, {id:'d', text:'Balães'}], correctId: 'a', points: 10 },
  { id: '27', category: 'Língua Portuguesa', text: 'O que é um antónimo?', options: [{id:'a', text:'Palavra com significado igual'}, {id:'b', text:'Palavra com significado oposto'}, {id:'c', text:'Palavra que rima'}, {id:'d', text:'Um tipo de verbo'}], correctId: 'b', points: 10 },
  { id: '28', category: 'Língua Portuguesa', text: 'Como se separa "pássaro"?', options: [{id:'a', text:'pás-sa-ro'}, {id:'b', text:'pás-saro'}, {id:'c', text:'pás-sa-ro'}, {id:'d', text:'pás-sar-o'}], correctId: 'a', points: 10 },
  { id: '29', category: 'Língua Portuguesa', text: 'Qual a classe da palavra "rapidamente"?', options: [{id:'a', text:'Substantivo'}, {id:'b', text:'Adjetivo'}, {id:'c', text:'Advérbio'}, {id:'d', text:'Verbo'}], correctId: 'c', points: 10 },
  { id: '30', category: 'Língua Portuguesa', text: 'O que é um sujeito na frase?', options: [{id:'a', text:'A ação'}, {id:'b', text:'Quem faz a ação'}, {id:'c', text:'O local'}, {id:'d', text:'O tempo'}], correctId: 'b', points: 10 },
    // NOVAS QUESTÕES DE LÍNGUA PORTUGUESA
    {"id": "296", "category": "Língua Portuguesa", "text": "Qual o plural de pão?", "options": [{"id": "a", "text": "Pãos"}, {"id": "b", "text": "Pães"}, {"id": "c", "text": "Pões"}, {"id": "d", "text": "Pãezinhos"}], "correctId": "b", "points": 10},
    {"id": "297", "category": "Língua Portuguesa", "text": "Qual o antônimo de alto?", "options": [{"id": "a", "text": "Grande"}, {"id": "b", "text": "Baixo"}, {"id": "c", "text": "Largo"}, {"id": "d", "text": "Fino"}], "correctId": "b", "points": 10},
    {"id": "298", "category": "Língua Portuguesa", "text": "Qual a classe de 'correr'?", "options": [{"id": "a", "text": "Substantivo"}, {"id": "b", "text": "Verbo"}, {"id": "c", "text": "Adjetivo"}, {"id": "d", "text": "Advérbio"}], "correctId": "b", "points": 10},
    {"id": "299", "category": "Língua Portuguesa", "text": "Qual a sílaba tônica de 'café'?", "options": [{"id": "a", "text": "ca"}, {"id": "b", "text": "fé"}, {"id": "c", "text": "Nenhuma"}, {"id": "d", "text": "Ambas"}], "correctId": "b", "points": 10},
    {"id": "300", "category": "Língua Portuguesa", "text": "O que é um adjetivo?", "options": [{"id": "a", "text": "Dá nome"}, {"id": "b", "text": "Dá característica"}, {"id": "c", "text": "Indica ação"}, {"id": "d", "text": "Substitui nome"}], "correctId": "b", "points": 10},
    {"id": "301", "category": "Língua Portuguesa", "text": "Qual o coletivo de lobos?", "options": [{"id": "a", "text": "Matilha"}, {"id": "b", "text": "Alcateia"}, {"id": "c", "text": "Enxame"}, {"id": "d", "text": "Cardume"}], "correctId": "b", "points": 10},
    {"id": "302", "category": "Língua Portuguesa", "text": "Qual a forma correta?", "options": [{"id": "a", "text": "Mais"}, {"id": "b", "text": "Mas"}, {"id": "c", "text": "Mais ou Mas"}, {"id": "d", "text": "Nenhuma"}], "correctId": "c", "points": 10},
    {"id": "303", "category": "Língua Portuguesa", "text": "Qual o feminino de cavalo?", "options": [{"id": "a", "text": "Égua"}, {"id": "b", "text": "Cavala"}, {"id": "c", "text": "Mula"}, {"id": "d", "text": "Zebra"}], "correctId": "a", "points": 10},
    {"id": "304", "category": "Língua Portuguesa", "text": "Qual o plural de cidadão?", "options": [{"id": "a", "text": "Cidadãos"}, {"id": "b", "text": "Cidadões"}, {"id": "c", "text": "Cidadães"}, {"id": "d", "text": "Cidadãozinhos"}], "correctId": "a", "points": 10},
    {"id": "305", "category": "Língua Portuguesa", "text": "O que é um substantivo?", "options": [{"id": "a", "text": "Dá nome"}, {"id": "b", "text": "Dá característica"}, {"id": "c", "text": "Indica ação"}, {"id": "d", "text": "Liga palavras"}], "correctId": "a", "points": 10},
    {"id": "306", "category": "Língua Portuguesa", "text": "Qual o antônimo de bom?", "options": [{"id": "a", "text": "Mau"}, {"id": "b", "text": "Mal"}, {"id": "c", "text": "Ruim"}, {"id": "d", "text": "Péssimo"}], "correctId": "a", "points": 10},
    {"id": "307", "category": "Língua Portuguesa", "text": "Qual a separação de 'carro'?", "options": [{"id": "a", "text": "ca-rro"}, {"id": "b", "text": "car-ro"}, {"id": "c", "text": "c-a-r-r-o"}, {"id": "d", "text": "carr-o"}], "correctId": "b", "points": 10},
    {"id": "308", "category": "Língua Portuguesa", "text": "O que é um pronome?", "options": [{"id": "a", "text": "Dá nome"}, {"id": "b", "text": "Substitui ou acompanha o nome"}, {"id": "c", "text": "Indica ação"}, {"id": "d", "text": "Modifica o verbo"}], "correctId": "b", "points": 10},
    {"id": "309", "category": "Língua Portuguesa", "text": "Qual o plural de flor?", "options": [{"id": "a", "text": "Flors"}, {"id": "b", "text": "Flores"}, {"id": "c", "text": "Florzinhas"}, {"id": "d", "text": "Flos"}], "correctId": "b", "points": 10},
    {"id": "310", "category": "Língua Portuguesa", "text": "Qual a classe de 'feliz'?", "options": [{"id": "a", "text": "Verbo"}, {"id": "b", "text": "Adjetivo"}, {"id": "c", "text": "Substantivo"}, {"id": "d", "text": "Preposição"}], "correctId": "b", "points": 10},
    {"id": "311", "category": "Língua Portuguesa", "text": "O que é uma proparoxítona?", "options": [{"id": "a", "text": "Última tônica"}, {"id": "b", "text": "Penúltima tônica"}, {"id": "c", "text": "Antepenúltima tônica"}, {"id": "d", "text": "Sem tônica"}], "correctId": "c", "points": 10},
    {"id": "312", "category": "Língua Portuguesa", "text": "Qual o aumentativo de casa?", "options": [{"id": "a", "text": "Casinha"}, {"id": "b", "text": "Casarão"}, {"id": "c", "text": "Casebre"}, {"id": "d", "text": "Casota"}], "correctId": "b", "points": 10},
    {"id": "313", "category": "Língua Portuguesa", "text": "Qual o sinônimo de feliz?", "options": [{"id": "a", "text": "Triste"}, {"id": "b", "text": "Contente"}, {"id": "c", "text": "Bravo"}, {"id": "d", "text": "Cansado"}], "correctId": "b", "points": 10},
    {"id": "314", "category": "Língua Portuguesa", "text": "O que indica o ponto de interrogação?", "options": [{"id": "a", "text": "Fim de frase"}, {"id": "b", "text": "Pergunta"}, {"id": "c", "text": "Surpresa"}, {"id": "d", "text": "Pausa"}], "correctId": "b", "points": 10},
    {"id": "315", "category": "Língua Portuguesa", "text": "Qual o plural de papel?", "options": [{"id": "a", "text": "Papels"}, {"id": "b", "text": "Papéis"}, {"id": "c", "text": "Papelzinhos"}, {"id": "d", "text": "Papeis"}], "correctId": "b", "points": 10},
    {"id": "316", "category": "Língua Portuguesa", "text": "Qual a classe de 'muito'?", "options": [{"id": "a", "text": "Verbo"}, {"id": "b", "text": "Advérbio"}, {"id": "c", "text": "Adjetivo"}, {"id": "d", "text": "Conjunção"}], "correctId": "b", "points": 10},
    {"id": "317", "category": "Língua Portuguesa", "text": "O que é um ditongo?", "options": [{"id": "a", "text": "Dois sons vocálicos"}, {"id": "b", "text": "Três sons"}, {"id": "c", "text": "Um som"}, {"id": "d", "text": "Nenhum"}], "correctId": "a", "points": 10},
    {"id": "318", "category": "Língua Portuguesa", "text": "Qual o feminino de boi?", "options": [{"id": "a", "text": "Vaca"}, {"id": "b", "text": "Boia"}, {"id": "c", "text": "Bezerra"}, {"id": "d", "text": "Novilha"}], "correctId": "a", "points": 10},
    {"id": "319", "category": "Língua Portuguesa", "text": "Qual a classe de 'eu'?", "options": [{"id": "a", "text": "Substantivo"}, {"id": "b", "text": "Pronome"}, {"id": "c", "text": "Verbo"}, {"id": "d", "text": "Artigo"}], "correctId": "b", "points": 10},
    {"id": "320", "category": "Língua Portuguesa", "text": "O que é um hiato?", "options": [{"id": "a", "text": "Vogais juntas"}, {"id": "b", "text": "Vogais separadas"}, {"id": "c", "text": "Consoantes juntas"}, {"id": "d", "text": "Sem vogais"}], "correctId": "b", "points": 10},
    {"id": "321", "category": "Língua Portuguesa", "text": "Qual o plural de mar?", "options": [{"id": "a", "text": "Mars"}, {"id": "b", "text": "Mares"}, {"id": "c", "text": "Marzinhos"}, {"id": "d", "text": "Maris"}], "correctId": "b", "points": 10},
    {"id": "322", "category": "Língua Portuguesa", "text": "Qual a classe de 'belo'?", "options": [{"id": "a", "text": "Verbo"}, {"id": "b", "text": "Adjetivo"}, {"id": "c", "text": "Advérbio"}, {"id": "d", "text": "Substantivo"}], "correctId": "b", "points": 10},
    {"id": "323", "category": "Língua Portuguesa", "text": "O que indica a vírgula?", "options": [{"id": "a", "text": "Pergunta"}, {"id": "b", "text": "Pausa curta"}, {"id": "c", "text": "Fim"}, {"id": "d", "text": "Grito"}], "correctId": "b", "points": 10},
    {"id": "324", "category": "Língua Portuguesa", "text": "Qual o antônimo de gordo?", "options": [{"id": "a", "text": "Forte"}, {"id": "b", "text": "Magro"}, {"id": "c", "text": "Baixo"}, {"id": "d", "text": "Alto"}], "correctId": "b", "points": 10},
    {"id": "325", "category": "Língua Portuguesa", "text": "Qual a separação de 'escola'?", "options": [{"id": "a", "text": "e-sco-la"}, {"id": "b", "text": "es-co-la"}, {"id": "c", "text": "esc-o-la"}, {"id": "d", "text": "e-s-c-o-l-a"}], "correctId": "b", "points": 10},
    {"id": "326", "category": "Língua Portuguesa", "text": "Qual o plural de luz?", "options": [{"id": "a", "text": "Luzs"}, {"id": "b", "text": "Luzes"}, {"id": "c", "text": "Luzinhas"}, {"id": "d", "text": "Luces"}], "correctId": "b", "points": 10},
    {"id": "327", "category": "Língua Portuguesa", "text": "Qual a classe de 'cantar'?", "options": [{"id": "a", "text": "Substantivo"}, {"id": "b", "text": "Verbo"}, {"id": "c", "text": "Adjetivo"}, {"id": "d", "text": "Pronome"}], "correctId": "b", "points": 10},
    {"id": "328", "category": "Língua Portuguesa", "text": "O que é um numeral?", "options": [{"id": "a", "text": "Indica ação"}, {"id": "b", "text": "Indica quantidade"}, {"id": "c", "text": "Dá nome"}, {"id": "d", "text": "Dá qualidade"}], "correctId": "b", "points": 10},
    {"id": "329", "category": "Língua Portuguesa", "text": "Qual o sinônimo de casa?", "options": [{"id": "a", "text": "Escola"}, {"id": "b", "text": "Lar"}, {"id": "c", "text": "Rua"}, {"id": "d", "text": "Trabalho"}], "correctId": "b", "points": 10},
    {"id": "330", "category": "Língua Portuguesa", "text": "O que indica o ponto final?", "options": [{"id": "a", "text": "Continuação"}, {"id": "b", "text": "Encerramento"}, {"id": "c", "text": "Dúvida"}, {"id": "d", "text": "Emoção"}], "correctId": "b", "points": 10},
    {"id": "331", "category": "Língua Portuguesa", "text": "Qual o plural de canal?", "options": [{"id": "a", "text": "Canals"}, {"id": "b", "text": "Canais"}, {"id": "c", "text": "Canalzinhas"}, {"id": "d", "text": "Canales"}], "correctId": "b", "points": 10},
    {"id": "332", "category": "Língua Portuguesa", "text": "Qual a classe de 'rapidamente'?", "options": [{"id": "a", "text": "Adjetivo"}, {"id": "b", "text": "Advérbio"}, {"id": "c", "text": "Verbo"}, {"id": "d", "text": "Substantivo"}], "correctId": "b", "points": 10},
    {"id": "333", "category": "Língua Portuguesa", "text": "O que é um artigo?", "options": [{"id": "a", "text": "Dá nome"}, {"id": "b", "text": "Define ou indefina o substantivo"}, {"id": "c", "text": "Indica ação"}, {"id": "d", "text": "Liga orações"}], "correctId": "b", "points": 10},
    {"id": "334", "category": "Língua Portuguesa", "text": "Qual o antônimo de dia?", "options": [{"id": "a", "text": "Tarde"}, {"id": "b", "text": "Noite"}, {"id": "c", "text": "Manhã"}, {"id": "d", "text": "Sol"}], "correctId": "b", "points": 10},
    {"id": "335", "category": "Língua Portuguesa", "text": "Qual a separação de 'janela'?", "options": [{"id": "a", "text": "ja-ne-la"}, {"id": "b", "text": "jan-e-la"}, {"id": "c", "text": "jane-la"}, {"id": "d", "text": "j-a-n-e-l-a"}], "correctId": "a", "points": 10},
    {"id": "336", "category": "Língua Portuguesa", "text": "Qual o plural de balão?", "options": [{"id": "a", "text": "Balãos"}, {"id": "b", "text": "Balões"}, {"id": "c", "text": "Balães"}, {"id": "d", "text": "Balonetes"}], "correctId": "b", "points": 10},
    {"id": "337", "category": "Língua Portuguesa", "text": "Qual a classe de 'nós'?", "options": [{"id": "a", "text": "Substantivo"}, {"id": "b", "text": "Pronome"}, {"id": "c", "text": "Verbo"}, {"id": "d", "text": "Artigo"}], "correctId": "b", "points": 10},
    {"id": "338", "category": "Língua Portuguesa", "text": "O que é uma oxítona?", "options": [{"id": "a", "text": "Última tônica"}, {"id": "b", "text": "Penúltima tônica"}, {"id": "c", "text": "Antepenúltima tônica"}, {"id": "d", "text": "Sem tônica"}], "correctId": "a", "points": 10},
    {"id": "339", "category": "Língua Portuguesa", "text": "Qual o sinônimo de bonito?", "options": [{"id": "a", "text": "Feio"}, {"id": "b", "text": "Lindo"}, {"id": "c", "text": "Grande"}, {"id": "d", "text": "Pequeno"}], "correctId": "b", "points": 10},
    {"id": "340", "category": "Língua Portuguesa", "text": "O que indica o ponto de exclamação?", "options": [{"id": "a", "text": "Pergunta"}, {"id": "b", "text": "Emoção/Surpresa"}, {"id": "c", "text": "Pausa"}, {"id": "d", "text": "Fim"}], "correctId": "b", "points": 10},
    {"id": "341", "category": "Língua Portuguesa", "text": "Qual o plural de animal?", "options": [{"id": "a", "text": "Animals"}, {"id": "b", "text": "Animais"}, {"id": "c", "text": "Animaiszinhos"}, {"id": "d", "text": "Animales"}], "correctId": "b", "points": 10},
    {"id": "342", "category": "Língua Portuguesa", "text": "Qual a classe de 'ontem'?", "options": [{"id": "a", "text": "Verbo"}, {"id": "b", "text": "Advérbio"}, {"id": "c", "text": "Adjetivo"}, {"id": "d", "text": "Substantivo"}], "correctId": "b", "points": 10},
    {"id": "343", "category": "Língua Portuguesa", "text": "O que é uma paroxítona?", "options": [{"id": "a", "text": "Última tônica"}, {"id": "b", "text": "Penúltima tônica"}, {"id": "c", "text": "Antepenúltima tônica"}, {"id": "d", "text": "Sem tônica"}], "correctId": "b", "points": 10},
    {"id": "344", "category": "Língua Portuguesa", "text": "Qual o antônimo de frio?", "options": [{"id": "a", "text": "Gelado"}, {"id": "b", "text": "Quente"}, {"id": "c", "text": "Morno"}, {"id": "d", "text": "Fresco"}], "correctId": "b", "points": 10},
    {"id": "345", "category": "Língua Portuguesa", "text": "Qual a separação de 'livro'?", "options": [{"id": "a", "text": "li-vro"}, {"id": "b", "text": "liv-ro"}, {"id": "c", "text": "livr-o"}, {"id": "d", "text": "l-i-v-r-o"}], "correctId": "a", "points": 10},


  // LITERATURA
  { id: '31', category: 'Literatura', text: 'Qual autor escreveu "Os Lusíadas"?', options: [{id:'a', text:'Fernando Pessoa'}, {id:'b', text:'Luís de Camões'}, {id:'c', text:'Machado de Assis'}, {id:'d', text:'José Saramago'}], correctId: 'b', points: 10 },
  { id: '32', category: 'Literatura', text: 'Quem é o autor do romance "O Guarani"?', options: [{id:'a', text:'José de Alencar'}, {id:'b', text:'Jorge Amado'}, {id:'c', text:'Graciliano Ramos'}, {id:'d', text:'Álvares de Azevedo'}], correctId: 'a', points: 10 },
  { id: '33', category: 'Literatura', text: 'Qual destes livros é de Clarice Lispector?', options: [{id:'a', text:'A Moreninha'}, {id:'b', text:'O Cortiço'}, {id:'c', text:'A Hora da Estrela'}, {id:'d', text:'Capitães da Areia'}], correctId: 'c', points: 10 },
  { id: '34', category: 'Literatura', text: 'O livro "Memórias Póstumas de Brás Cubas" inaugurou qual movimento no Brasil?', options: [{id:'a', text:'Romantismo'}, {id:'b', text:'Modernismo'}, {id:'c', text:'Realismo'}, {id:'d', text:'Arcadismo'}], correctId: 'c', points: 10 },
  { id: '35', category: 'Literatura', text: 'Quem escreveu a obra "Grande Sertão: Veredas"?', options: [{id:'a', text:'Euclides da Cunha'}, {id:'b', text:'Monteiro Lobato'}, {id:'c', text:'João Guimarães Rosa'}, {id:'d', text:'Carlos Drummond de Andrade'}], correctId: 'c', points: 10 },
    // NOVAS QUESTÕES DE LITERATURA
    {"id": "346", "category": "Literatura", "text": "Quem escreveu 'Dom Casmurro'?", "options": [{"id": "a", "text": "Alencar"}, {"id": "b", "text": "Machado de Assis"}, {"id": "c", "text": "Clarice"}, {"id": "d", "text": "Jorge Amado"}], "correctId": "b", "points": 10},
    {"id": "347", "category": "Literatura", "text": "Qual o nome do autor de 'O Sítio do Picapau Amarelo'?", "options": [{"id": "a", "text": "Ziraldo"}, {"id": "b", "text": "Monteiro Lobato"}, {"id": "c", "text": "Maurício"}, {"id": "d", "text": "Ruth Rocha"}], "correctId": "b", "points": 10},
    {"id": "348", "category": "Literatura", "text": "Quem escreveu 'Os Lusíadas'?", "options": [{"id": "a", "text": "Fernando Pessoa"}, {"id": "b", "text": "Luís de Camões"}, {"id": "c", "text": "Saramago"}, {"id": "d", "text": "Eça"}], "correctId": "b", "points": 10},
    {"id": "349", "category": "Literatura", "text": "Qual autor criou a personagem Capitu?", "options": [{"id": "a", "text": "José de Alencar"}, {"id": "b", "text": "Machado de Assis"}, {"id": "c", "text": "Graciliano"}, {"id": "d", "text": "Jorge Amado"}], "correctId": "b", "points": 10},
    {"id": "350", "category": "Literatura", "text": "Quem escreveu 'A Hora da Estrela'?", "options": [{"id": "a", "text": "Cecília Meireles"}, {"id": "b", "text": "Clarice Lispector"}, {"id": "c", "text": "Lygia Fagundes"}, {"id": "d", "text": "Cora Coralina"}], "correctId": "b", "points": 10},
    {"id": "351", "category": "Literatura", "text": "Qual obra marca o início do Romantismo no Brasil?", "options": [{"id": "a", "text": "O Guarani"}, {"id": "b", "text": "Suspiros Poéticos e Saudades"}, {"id": "c", "text": "Iracema"}, {"id": "d", "text": "Moreninha"}], "correctId": "b", "points": 10},
    {"id": "352", "category": "Literatura", "text": "Quem escreveu 'Grande Sertão: Veredas'?", "options": [{"id": "a", "text": "Guimarães Rosa"}, {"id": "b", "text": "Euclides da Cunha"}, {"id": "c", "text": "Graciliano"}, {"id": "d", "text": "Jorge Amado"}], "correctId": "a", "points": 10},
    {"id": "353", "category": "Literatura", "text": "Qual autor é conhecido como 'O Poeta dos Escravos'?", "options": [{"id": "a", "text": "Gonçalves Dias"}, {"id": "b", "text": "Castro Alves"}, {"id": "c", "text": "Casimiro de Abreu"}, {"id": "d", "text": "Álvares de Azevedo"}], "correctId": "b", "points": 10},
    {"id": "354", "category": "Literatura", "text": "Quem escreveu 'O Cortiço'?", "options": [{"id": "a", "text": "Aluísio Azevedo"}, {"id": "b", "text": "Raul Pompeia"}, {"id": "c", "text": "Machado"}, {"id": "d", "text": "Alencar"}], "correctId": "a", "points": 10},
    {"id": "355", "category": "Literatura", "text": "Qual movimento literário buscava a perfeição formal?", "options": [{"id": "a", "text": "Romantismo"}, {"id": "b", "text": "Parnasianismo"}, {"id": "c", "text": "Modernismo"}, {"id": "d", "text": "Barroco"}], "correctId": "b", "points": 10},
    {"id": "356", "category": "Literatura", "text": "Quem escreveu 'Memórias Póstumas de Brás Cubas'?", "options": [{"id": "a", "text": "Alencar"}, {"id": "b", "text": "Machado de Assis"}, {"id": "c", "text": "Lima Barreto"}, {"id": "d", "text": "Graça Aranha"}], "correctId": "b", "points": 10},
    {"id": "357", "category": "Literatura", "text": "Qual autor escreveu 'Gabriela, Cravo e Canela'?", "options": [{"id": "a", "text": "Graciliano Ramos"}, {"id": "b", "text": "Jorge Amado"}, {"id": "c", "text": "Érico Veríssimo"}, {"id": "d", "text": "Rachel de Queiroz"}], "correctId": "b", "points": 10},
    {"id": "358", "category": "Literatura", "text": "Quem escreveu 'Vidas Secas'?", "options": [{"id": "a", "text": "Jorge Amado"}, {"id": "b", "text": "Graciliano Ramos"}, {"id": "c", "text": "José Lins do Rego"}, {"id": "d", "text": "João Cabral"}], "correctId": "b", "points": 10},
    {"id": "359", "category": "Literatura", "text": "Qual o nome do autor de 'Iracema'?", "options": [{"id": "a", "text": "Machado"}, {"id": "b", "text": "José de Alencar"}, {"id": "c", "text": "Gonçalves Dias"}, {"id": "d", "text": "Castro Alves"}], "correctId": "b", "points": 10},
    {"id": "360", "category": "Literatura", "text": "Quem escreveu 'Morte e Vida Severina'?", "options": [{"id": "a", "text": "Carlos Drummond"}, {"id": "b", "text": "João Cabral de Melo Neto"}, {"id": "c", "text": "Vinícius de Moraes"}, {"id": "d", "text": "Manuel Bandeira"}], "correctId": "b", "points": 10},
    {"id": "361", "category": "Literatura", "text": "Qual autor escreveu 'O Tempo e o Vento'?", "options": [{"id": "a", "text": "Jorge Amado"}, {"id": "b", "text": "Érico Veríssimo"}, {"id": "c", "text": "Graciliano Ramos"}, {"id": "d", "text": "Clarice"}], "correctId": "b", "points": 10},
    {"id": "362", "category": "Literatura", "text": "Quem escreveu 'Auto da Compadecida'?", "options": [{"id": "a", "text": "Ariano Suassuna"}, {"id": "b", "text": "Dias Gomes"}, {"id": "c", "text": "Nelson Rodrigues"}, {"id": "d", "text": "Guimarães Rosa"}], "correctId": "a", "points": 10},
    {"id": "363", "category": "Literatura", "text": "Qual obra é de autoria de Euclides da Cunha?", "options": [{"id": "a", "text": "Os Sertões"}, {"id": "b", "text": "O Cortiço"}, {"id": "c", "text": "Iracema"}, {"id": "d", "text": "Dom Casmurro"}], "correctId": "a", "points": 10},
    {"id": "364", "category": "Literatura", "text": "Quem escreveu 'Quincas Borba'?", "options": [{"id": "a", "text": "Alencar"}, {"id": "b", "text": "Machado de Assis"}, {"id": "c", "text": "Lima Barreto"}, {"id": "d", "text": "Aluísio Azevedo"}], "correctId": "b", "points": 10},
    {"id": "365", "category": "Literatura", "text": "Qual o nome do autor de 'Menino do Engenho'?", "options": [{"id": "a", "text": "Graciliano Ramos"}, {"id": "b", "text": "José Lins do Rego"}, {"id": "c", "text": "Jorge Amado"}, {"id": "d", "text": "Rachel de Queiroz"}], "correctId": "b", "points": 10},
    {"id": "366", "category": "Literatura", "text": "Quem escreveu 'A Moreninha'?", "options": [{"id": "a", "text": "Macedo"}, {"id": "b", "text": "Alencar"}, {"id": "c", "text": "Machado"}, {"id": "d", "text": "Aluísio"}], "correctId": "a", "points": 10},
    {"id": "367", "category": "Literatura", "text": "Qual autor escreveu 'Sargento de Milícias'?", "options": [{"id": "a", "text": "Manuel Antônio de Almeida"}, {"id": "b", "text": "Macedo"}, {"id": "c", "text": "Alencar"}, {"id": "d", "text": "Machado"}], "correctId": "a", "points": 10},
    {"id": "368", "category": "Literatura", "text": "Quem escreveu 'O Quinze'?", "options": [{"id": "a", "text": "Jorge Amado"}, {"id": "b", "text": "Rachel de Queiroz"}, {"id": "c", "text": "Graciliano Ramos"}, {"id": "d", "text": "Clarice"}], "correctId": "b", "points": 10},
    {"id": "369", "category": "Literatura", "text": "Qual obra inaugurou o Realismo no Brasil?", "options": [{"id": "a", "text": "Dom Casmurro"}, {"id": "b", "text": "Memórias Póstumas de Brás Cubas"}, {"id": "c", "text": "O Cortiço"}, {"id": "d", "text": "A Relíquia"}], "correctId": "b", "points": 10},
    {"id": "370", "category": "Literatura", "text": "Quem escreveu 'Urupês'?", "options": [{"id": "a", "text": "Monteiro Lobato"}, {"id": "b", "text": "Lima Barreto"}, {"id": "c", "text": "Euclides da Cunha"}, {"id": "d", "text": "Graça Aranha"}], "correctId": "a", "points": 10},
    {"id": "371", "category": "Literatura", "text": "Qual autor escreveu 'Macunaíma'?", "options": [{"id": "a", "text": "Oswald de Andrade"}, {"id": "b", "text": "Mário de Andrade"}, {"id": "c", "text": "Manuel Bandeira"}, {"id": "d", "text": "Cassiano Ricardo"}], "correctId": "b", "points": 10},
    {"id": "372", "category": "Literatura", "text": "Quem escreveu 'Pauliceia Desvairada'?", "options": [{"id": "a", "text": "Mário de Andrade"}, {"id": "b", "text": "Oswald de Andrade"}, {"id": "c", "text": "Menotti Del Picchia"}, {"id": "d", "text": "Graça Aranha"}], "correctId": "a", "points": 10},
    {"id": "373", "category": "Literatura", "text": "Qual o nome do autor de 'Triste Fim de Policarpo Quaresma'?", "options": [{"id": "a", "text": "Machado"}, {"id": "b", "text": "Lima Barreto"}, {"id": "c", "text": "Aluísio Azevedo"}, {"id": "d", "text": "Raul Pompeia"}], "correctId": "b", "points": 10},
    {"id": "374", "category": "Literatura", "text": "Quem escreveu 'O Ateneu'?", "options": [{"id": "a", "text": "Aluísio Azevedo"}, {"id": "b", "text": "Raul Pompeia"}, {"id": "c", "text": "Machado"}, {"id": "d", "text": "Alencar"}], "correctId": "b", "points": 10},
    {"id": "375", "category": "Literatura", "text": "Qual obra é de autoria de Álvares de Azevedo?", "options": [{"id": "a", "text": "Noite na Taverna"}, {"id": "b", "text": "Iracema"}, {"id": "c", "text": "O Guarani"}, {"id": "d", "text": "A Moreninha"}], "correctId": "a", "points": 10},
    {"id": "376", "category": "Literatura", "text": "Quem escreveu 'Canção do Exílio'?", "options": [{"id": "a", "text": "Castro Alves"}, {"id": "b", "text": "Gonçalves Dias"}, {"id": "c", "text": "Casimiro de Abreu"}, {"id": "d", "text": "Fagundes Varela"}], "correctId": "b", "points": 10},
    {"id": "377", "category": "Literatura", "text": "Qual autor escreveu 'Libertinagem'?", "options": [{"id": "a", "text": "Carlos Drummond"}, {"id": "b", "text": "Manuel Bandeira"}, {"id": "c", "text": "Vinícius de Moraes"}, {"id": "d", "text": "João Cabral"}], "correctId": "b", "points": 10},
    {"id": "378", "category": "Literatura", "text": "Quem escreveu 'Sentimento do Mundo'?", "options": [{"id": "a", "text": "Manuel Bandeira"}, {"id": "b", "text": "Carlos Drummond de Andrade"}, {"id": "c", "text": "Cecília Meireles"}, {"id": "d", "text": "Mário de Andrade"}], "correctId": "b", "points": 10},
    {"id": "379", "category": "Literatura", "text": "Qual obra é de autoria de Cecília Meireles?", "options": [{"id": "a", "text": "Romanceiro da Inconfidência"}, {"id": "b", "text": "A Rosa do Povo"}, {"id": "c", "text": "Estrela da Manhã"}, {"id": "d", "text": "Morte e Vida Severina"}], "correctId": "a", "points": 10},
    {"id": "380", "category": "Literatura", "text": "Quem escreveu 'A Bagaceira'?", "options": [{"id": "a", "text": "José Américo de Almeida"}, {"id": "b", "text": "Graciliano Ramos"}, {"id": "c", "text": "Jorge Amado"}, {"id": "d", "text": "Rachel de Queiroz"}], "correctId": "a", "points": 10},
    {"id": "381", "category": "Literatura", "text": "Qual autor escreveu 'Fogo Morto'?", "options": [{"id": "a", "text": "Jorge Amado"}, {"id": "b", "text": "José Lins do Rego"}, {"id": "c", "text": "Graciliano Ramos"}, {"id": "d", "text": "Rachel de Queiroz"}], "correctId": "b", "points": 10},
    {"id": "382", "category": "Literatura", "text": "Quem escreveu 'Canaã'?", "options": [{"id": "a", "text": "Lima Barreto"}, {"id": "b", "text": "Graça Aranha"}, {"id": "c", "text": "Euclides da Cunha"}, {"id": "d", "text": "Monteiro Lobato"}], "correctId": "b", "points": 10},
    {"id": "383", "category": "Literatura", "text": "Qual obra é de autoria de Nelson Rodrigues?", "options": [{"id": "a", "text": "Vestido de Noiva"}, {"id": "b", "text": "O Pagador de Promessas"}, {"id": "c", "text": "Auto da Compadecida"}, {"id": "d", "text": "O Bem Amado"}], "correctId": "a", "points": 10},
    {"id": "384", "category": "Literatura", "text": "Quem escreveu 'O Pagador de Promessas'?", "options": [{"id": "a", "text": "Ariano Suassuna"}, {"id": "b", "text": "Dias Gomes"}, {"id": "c", "text": "Nelson Rodrigues"}, {"id": "d", "text": "Jorge Amado"}], "correctId": "b", "points": 10},
    {"id": "385", "category": "Literatura", "text": "Qual autor escreveu 'Tieta do Agreste'?", "options": [{"id": "a", "text": "Graciliano Ramos"}, {"id": "b", "text": "Jorge Amado"}, {"id": "c", "text": "Érico Veríssimo"}, {"id": "d", "text": "Clarice"}], "correctId": "b", "points": 10},
    {"id": "386", "category": "Literatura", "text": "Quem escreveu 'Laços de Família'?", "options": [{"id": "a", "text": "Lygia Fagundes"}, {"id": "b", "text": "Clarice Lispector"}, {"id": "c", "text": "Cecília Meireles"}, {"id": "d", "text": "Cora Coralina"}], "correctId": "b", "points": 10},
    {"id": "387", "category": "Literatura", "text": "Qual obra é de autoria de Lygia Fagundes Telles?", "options": [{"id": "a", "text": "As Meninas"}, {"id": "b", "text": "A Hora da Estrela"}, {"id": "c", "text": "O Quinze"}, {"id": "d", "text": "Gabriela"}], "correctId": "a", "points": 10},
    {"id": "388", "category": "Literatura", "text": "Quem escreveu 'Poema Sujo'?", "options": [{"id": "a", "text": "Carlos Drummond"}, {"id": "b", "text": "Ferreira Gullar"}, {"id": "c", "text": "João Cabral"}, {"id": "d", "text": "Vinícius de Moraes"}], "correctId": "b", "points": 10},
    {"id": "389", "category": "Literatura", "text": "Qual autor escreveu 'A Paixão Segundo G.H.'?", "options": [{"id": "a", "text": "Lygia Fagundes"}, {"id": "b", "text": "Clarice Lispector"}, {"id": "c", "text": "Hilda Hilst"}, {"id": "d", "text": "Rachel de Queiroz"}], "correctId": "b", "points": 10},
    {"id": "390", "category": "Literatura", "text": "Quem escreveu 'O Alienista'?", "options": [{"id": "a", "text": "Alencar"}, {"id": "b", "text": "Machado de Assis"}, {"id": "c", "text": "Lima Barreto"}, {"id": "d", "text": "Aluísio Azevedo"}], "correctId": "b", "points": 10},
    {"id": "391", "category": "Literatura", "text": "Qual obra é de autoria de Augusto dos Anjos?", "options": [{"id": "a", "text": "Eu"}, {"id": "b", "text": "Nós"}, {"id": "c", "text": "Eles"}, {"id": "d", "text": "Vós"}], "correctId": "a", "points": 10},
    {"id": "392", "category": "Literatura", "text": "Quem escreveu 'Sagarana'?", "options": [{"id": "a", "text": "Euclides da Cunha"}, {"id": "b", "text": "Guimarães Rosa"}, {"id": "c", "text": "Graciliano Ramos"}, {"id": "d", "text": "Jorge Amado"}], "correctId": "b", "points": 10},
    {"id": "393", "category": "Literatura", "text": "Qual autor escreveu 'Claro Enigma'?", "options": [{"id": "a", "text": "Manuel Bandeira"}, {"id": "b", "text": "Carlos Drummond de Andrade"}, {"id": "c", "text": "João Cabral"}, {"id": "d", "text": "Vinícius"}], "correctId": "b", "points": 10},
    {"id": "394", "category": "Literatura", "text": "Quem escreveu 'A Arca de Noé'?", "options": [{"id": "a", "text": "Cecília Meireles"}, {"id": "b", "text": "Vinícius de Moraes"}, {"id": "c", "text": "Monteiro Lobato"}, {"id": "d", "text": "Ziraldo"}], "correctId": "b", "points": 10},
    {"id": "395", "category": "Literatura", "text": "Qual obra é de autoria de Cora Coralina?", "options": [{"id": "a", "text": "Poemas dos Becos de Goiás"}, {"id": "b", "text": "A Rosa do Povo"}, {"id": "c", "text": "Libertinagem"}, {"id": "d", "text": "Suspiros Poéticos"}], "correctId": "a", "points": 10},


  // ARTE
  { id: '36', category: 'Arte', text: 'Quem pintou a obra "Monalisa"?', options: [{id:'a', text:'Vincent van Gogh'}, {id:'b', text:'Leonardo da Vinci'}, {id:'c', text:'Pablo Picasso'}, {id:'d', text:'Michelangelo'}], correctId: 'b', points: 10 },
  { id: '37', category: 'Arte', text: 'Qual famosa pintora brasileira é autora do quadro "Abaporu"?', options: [{id:'a', text:'Anita Malfatti'}, {id:'b', text:'Lygia Clark'}, {id:'c', text:'Tarsila do Amaral'}, {id:'d', text:'Djanira'}], correctId: 'c', points: 10 },
  { id: '38', category: 'Arte', text: 'A qual movimento artístico pertenceu Salvador Dalí?', options: [{id:'a', text:'Cubismo'}, {id:'b', text:'Impressionismo'}, {id:'c', text:'Surrealismo'}, {id:'d', text:'Expressionismo'}], correctId: 'c', points: 10 },
  { id: '39', category: 'Arte', text: 'Quem pintou o teto da Capela Sistina?', options: [{id:'a', text:'Raphael'}, {id:'b', text:'Sandro Botticelli'}, {id:'c', text:'Donatello'}, {id:'d', text:'Michelangelo'}], correctId: 'd', points: 10 },
  { id: '40', category: 'Arte', text: 'Qual o estilo arquitetônico conhecido por grandes vitrais coloridos e arcos ogivais?', options: [{id:'a', text:'Barroco'}, {id:'b', text:'Renascentista'}, {id:'c', text:'Gótico'}, {id:'d', text:'Românico'}], correctId: 'c', points: 10 },
    // NOVAS QUESTÕES DE ARTE
    {"id": "396", "category": "Arte", "text": "Quem pintou a 'Monalisa'?", "options": [{"id": "a", "text": "Van Gogh"}, {"id": "b", "text": "Da Vinci"}, {"id": "c", "text": "Picasso"}, {"id": "d", "text": "Monet"}], "correctId": "b", "points": 10},
    {"id": "397", "category": "Arte", "text": "Qual a cor primária?", "options": [{"id": "a", "text": "Verde"}, {"id": "b", "text": "Azul"}, {"id": "c", "text": "Laranja"}, {"id": "d", "text": "Roxo"}], "correctId": "b", "points": 10},
    {"id": "398", "category": "Arte", "text": "Quem pintou 'O Grito'?", "options": [{"id": "a", "text": "Munch"}, {"id": "b", "text": "Picasso"}, {"id": "c", "text": "Dalí"}, {"id": "d", "text": "Van Gogh"}], "correctId": "a", "points": 10},
    {"id": "399", "category": "Arte", "text": "Qual o movimento de Picasso?", "options": [{"id": "a", "text": "Impressionismo"}, {"id": "b", "text": "Cubismo"}, {"id": "c", "text": "Surrealismo"}, {"id": "d", "text": "Barroco"}], "correctId": "b", "points": 10},
    {"id": "400", "category": "Arte", "text": "Quem esculpiu 'Davi'?", "options": [{"id": "a", "text": "Donatello"}, {"id": "b", "text": "Michelangelo"}, {"id": "c", "text": "Bernini"}, {"id": "d", "text": "Rodin"}], "correctId": "b", "points": 10},
    {"id": "401", "category": "Arte", "text": "Qual a cor resultante de azul + amarelo?", "options": [{"id": "a", "text": "Laranja"}, {"id": "b", "text": "Verde"}, {"id": "c", "text": "Roxo"}, {"id": "d", "text": "Marrom"}], "correctId": "b", "points": 10},
    {"id": "402", "category": "Arte", "text": "Quem pintou 'A Noite Estrelada'?", "options": [{"id": "a", "text": "Monet"}, {"id": "b", "text": "Van Gogh"}, {"id": "c", "text": "Cézanne"}, {"id": "d", "text": "Renoir"}], "correctId": "b", "points": 10},
    {"id": "403", "category": "Arte", "text": "O que é uma escultura?", "options": [{"id": "a", "text": "Desenho"}, {"id": "b", "text": "Obra 3D"}, {"id": "c", "text": "Pintura"}, {"id": "d", "text": "Filme"}], "correctId": "b", "points": 10},
    {"id": "404", "category": "Arte", "text": "Quem pintou o teto da Capela Sistina?", "options": [{"id": "a", "text": "Da Vinci"}, {"id": "b", "text": "Michelangelo"}, {"id": "c", "text": "Rafael"}, {"id": "d", "text": "Botticelli"}], "correctId": "b", "points": 10},
    {"id": "405", "category": "Arte", "text": "Qual o movimento de Salvador Dalí?", "options": [{"id": "a", "text": "Cubismo"}, {"id": "b", "text": "Surrealismo"}, {"id": "c", "text": "Futurismo"}, {"id": "d", "text": "Dadaísmo"}], "correctId": "b", "points": 10},
    {"id": "406", "category": "Arte", "text": "Quem pintou 'Abaporu'?", "options": [{"id": "a", "text": "Anita Malfatti"}, {"id": "b", "text": "Tarsila do Amaral"}, {"id": "c", "text": "Di Cavalcanti"}, {"id": "d", "text": "Portinari"}], "correctId": "b", "points": 10},
    {"id": "407", "category": "Arte", "text": "Qual a cor resultante de vermelho + azul?", "options": [{"id": "a", "text": "Verde"}, {"id": "b", "text": "Roxo"}, {"id": "c", "text": "Laranja"}, {"id": "d", "text": "Cinza"}], "correctId": "b", "points": 10},
    {"id": "408", "category": "Arte", "text": "Quem pintou 'Guernica'?", "options": [{"id": "a", "text": "Dalí"}, {"id": "b", "text": "Picasso"}, {"id": "c", "text": "Miró"}, {"id": "d", "text": "Velázquez"}], "correctId": "b", "points": 10},
    {"id": "409", "category": "Arte", "text": "O que é o grafite?", "options": [{"id": "a", "text": "Pintura em tela"}, {"id": "b", "text": "Arte urbana"}, {"id": "c", "text": "Escultura"}, {"id": "d", "text": "Dança"}], "correctId": "b", "points": 10},
    {"id": "410", "category": "Arte", "text": "Quem é o autor de 'O Pensador'?", "options": [{"id": "a", "text": "Michelangelo"}, {"id": "b", "text": "Rodin"}, {"id": "c", "text": "Bernini"}, {"id": "d", "text": "Donatello"}], "correctId": "b", "points": 10},
    {"id": "411", "category": "Arte", "text": "Qual a cor resultante de vermelho + amarelo?", "options": [{"id": "a", "text": "Verde"}, {"id": "b", "text": "Laranja"}, {"id": "c", "text": "Roxo"}, {"id": "d", "text": "Rosa"}], "correctId": "b", "points": 10},
    {"id": "412", "category": "Arte", "text": "Quem pintou 'A Última Ceia'?", "options": [{"id": "a", "text": "Michelangelo"}, {"id": "b", "text": "Da Vinci"}, {"id": "c", "text": "Rafael"}, {"id": "d", "text": "Caravaggio"}], "correctId": "b", "points": 10},
    {"id": "413", "category": "Arte", "text": "O que é o balé?", "options": [{"id": "a", "text": "Música"}, {"id": "b", "text": "Dança"}, {"id": "c", "text": "Teatro"}, {"id": "d", "text": "Pintura"}], "correctId": "b", "points": 10},
    {"id": "414", "category": "Arte", "text": "Quem pintou 'Os Retirantes'?", "options": [{"id": "a", "text": "Tarsila"}, {"id": "b", "text": "Portinari"}, {"id": "c", "text": "Di Cavalcanti"}, {"id": "d", "text": "Segall"}], "correctId": "b", "points": 10},
    {"id": "415", "category": "Arte", "text": "Qual o estilo de Gaudí?", "options": [{"id": "a", "text": "Barroco"}, {"id": "b", "text": "Modernismo/Art Nouveau"}, {"id": "c", "text": "Gótico"}, {"id": "d", "text": "Clássico"}], "correctId": "b", "points": 10},
    {"id": "416", "category": "Arte", "text": "Quem pintou 'A Persistência da Memória'?", "options": [{"id": "a", "text": "Picasso"}, {"id": "b", "text": "Dalí"}, {"id": "c", "text": "Magritte"}, {"id": "d", "text": "Miró"}], "correctId": "b", "points": 10},
    {"id": "417", "category": "Arte", "text": "O que é o cinema?", "options": [{"id": "a", "text": "7ª Arte"}, {"id": "b", "text": "1ª Arte"}, {"id": "c", "text": "3ª Arte"}, {"id": "d", "text": "5ª Arte"}], "correctId": "a", "points": 10},
    {"id": "418", "category": "Arte", "text": "Quem pintou 'O Nascimento de Vênus'?", "options": [{"id": "a", "text": "Da Vinci"}, {"id": "b", "text": "Botticelli"}, {"id": "c", "text": "Rafael"}, {"id": "d", "text": "Tiziano"}], "correctId": "b", "points": 10},
    {"id": "419", "category": "Arte", "text": "Qual a cor neutra?", "options": [{"id": "a", "text": "Vermelho"}, {"id": "b", "text": "Branco"}, {"id": "c", "text": "Azul"}, {"id": "d", "text": "Amarelo"}], "correctId": "b", "points": 10},
    {"id": "420", "category": "Arte", "text": "Quem pintou 'Operários'?", "options": [{"id": "a", "text": "Anita Malfatti"}, {"id": "b", "text": "Tarsila do Amaral"}, {"id": "c", "text": "Portinari"}, {"id": "d", "text": "Di Cavalcanti"}], "correctId": "b", "points": 10},
    {"id": "421", "category": "Arte", "text": "O que é a fotografia?", "options": [{"id": "a", "text": "Desenho"}, {"id": "b", "text": "Escrita com luz"}, {"id": "c", "text": "Escultura"}, {"id": "d", "text": "Som"}], "correctId": "b", "points": 10},
    {"id": "422", "category": "Arte", "text": "Quem pintou 'Moça com Brinco de Pérola'?", "options": [{"id": "a", "text": "Rembrandt"}, {"id": "b", "text": "Vermeer"}, {"id": "c", "text": "Rubens"}, {"id": "d", "text": "Van Dyck"}], "correctId": "b", "points": 10},
    {"id": "423", "category": "Arte", "text": "Qual o instrumento de Mozart?", "options": [{"id": "a", "text": "Violão"}, {"id": "b", "text": "Piano"}, {"id": "c", "text": "Bateria"}, {"id": "d", "text": "Flauta"}], "correctId": "b", "points": 10},
    {"id": "424", "category": "Arte", "text": "Quem pintou 'O Almoço dos Remadores'?", "options": [{"id": "a", "text": "Monet"}, {"id": "b", "text": "Renoir"}, {"id": "c", "text": "Degas"}, {"id": "d", "text": "Manet"}], "correctId": "b", "points": 10},
    {"id": "425", "category": "Arte", "text": "O que é o teatro?", "options": [{"id": "a", "text": "Arte da cena"}, {"id": "b", "text": "Arte da escrita"}, {"id": "c", "text": "Arte do som"}, {"id": "d", "text": "Arte da luz"}], "correctId": "a", "points": 10},
    {"id": "426", "category": "Arte", "text": "Quem pintou 'Impressão, Nascer do Sol'?", "options": [{"id": "a", "text": "Renoir"}, {"id": "b", "text": "Monet"}, {"id": "c", "text": "Manet"}, {"id": "d", "text": "Pissarro"}], "correctId": "b", "points": 10},
    {"id": "427", "category": "Arte", "text": "Qual o estilo de Aleijadinho?", "options": [{"id": "a", "text": "Renascentista"}, {"id": "b", "text": "Barroco"}, {"id": "c", "text": "Gótico"}, {"id": "d", "text": "Moderno"}], "correctId": "b", "points": 10},
    {"id": "428", "category": "Arte", "text": "Quem pintou 'A Escola de Atenas'?", "options": [{"id": "a", "text": "Da Vinci"}, {"id": "b", "text": "Rafael"}, {"id": "c", "text": "Michelangelo"}, {"id": "d", "text": "Donatello"}], "correctId": "b", "points": 10},
    {"id": "429", "category": "Arte", "text": "O que é a arquitetura?", "options": [{"id": "a", "text": "Arte de construir"}, {"id": "b", "text": "Arte de pintar"}, {"id": "c", "text": "Arte de cantar"}, {"id": "d", "text": "Arte de dançar"}], "correctId": "a", "points": 10},
    {"id": "430", "category": "Arte", "text": "Quem pintou 'American Gothic'?", "options": [{"id": "a", "text": "Grant Wood"}, {"id": "b", "text": "Edward Hopper"}, {"id": "c", "text": "Jackson Pollock"}, {"id": "d", "text": "Andy Warhol"}], "correctId": "a", "points": 10},
    {"id": "431", "category": "Arte", "text": "Qual o movimento de Andy Warhol?", "options": [{"id": "a", "text": "Surrealismo"}, {"id": "b", "text": "Pop Art"}, {"id": "c", "text": "Cubismo"}, {"id": "d", "text": "Expressionismo"}], "correctId": "b", "points": 10},
    {"id": "432", "category": "Arte", "text": "Quem pintou 'O Filho do Homem'?", "options": [{"id": "a", "text": "Dalí"}, {"id": "b", "text": "Magritte"}, {"id": "c", "text": "Miró"}, {"id": "d", "text": "Picasso"}], "correctId": "b", "points": 10},
    {"id": "433", "category": "Arte", "text": "O que é a música?", "options": [{"id": "a", "text": "Arte dos sons"}, {"id": "b", "text": "Arte das cores"}, {"id": "c", "text": "Arte das formas"}, {"id": "d", "text": "Arte das palavras"}], "correctId": "a", "points": 10},
    {"id": "434", "category": "Arte", "text": "Quem pintou 'A Liberdade Guiando o Povo'?", "options": [{"id": "a", "text": "David"}, {"id": "b", "text": "Delacroix"}, {"id": "c", "text": "Géricault"}, {"id": "d", "text": "Ingres"}], "correctId": "b", "points": 10},
    {"id": "435", "category": "Arte", "text": "Qual o estilo das pirâmides?", "options": [{"id": "a", "text": "Grego"}, {"id": "b", "text": "Egípcio"}, {"id": "c", "text": "Romano"}, {"id": "d", "text": "Maia"}], "correctId": "b", "points": 10},
    {"id": "436", "category": "Arte", "text": "Quem pintou 'O Jardim das Delícias'?", "options": [{"id": "a", "text": "Bruegel"}, {"id": "b", "text": "Bosch"}, {"id": "c", "text": "Dürer"}, {"id": "d", "text": "Holbein"}], "correctId": "b", "points": 10},
    {"id": "437", "category": "Arte", "text": "O que é a literatura?", "options": [{"id": "a", "text": "Arte da palavra"}, {"id": "b", "text": "Arte do som"}, {"id": "c", "text": "Arte da cor"}, {"id": "d", "text": "Arte da forma"}], "correctId": "a", "points": 10},
    {"id": "438", "category": "Arte", "text": "Quem pintou 'As Meninas'?", "options": [{"id": "a", "text": "Goya"}, {"id": "b", "text": "Velázquez"}, {"id": "c", "text": "El Greco"}, {"id": "d", "text": "Murillo"}], "correctId": "b", "points": 10},
    {"id": "439", "category": "Arte", "text": "Qual o instrumento de Jimi Hendrix?", "options": [{"id": "a", "text": "Piano"}, {"id": "b", "text": "Guitarra"}, {"id": "c", "text": "Baixo"}, {"id": "d", "text": "Bateria"}], "correctId": "b", "points": 10},
    {"id": "440", "category": "Arte", "text": "Quem pintou 'Composição VIII'?", "options": [{"id": "a", "text": "Mondrian"}, {"id": "b", "text": "Kandinsky"}, {"id": "c", "text": "Malevich"}, {"id": "d", "text": "Klee"}], "correctId": "b", "points": 10},
    {"id": "441", "category": "Arte", "text": "O que é o mosaico?", "options": [{"id": "a", "text": "Pintura"}, {"id": "b", "text": "Arte com pequenos pedaços"}, {"id": "c", "text": "Escultura"}, {"id": "d", "text": "Gravura"}], "correctId": "b", "points": 10},
    {"id": "442", "category": "Arte", "text": "Quem pintou 'A Ronda Noturna'?", "options": [{"id": "a", "text": "Vermeer"}, {"id": "b", "text": "Rembrandt"}, {"id": "c", "text": "Hals"}, {"id": "d", "text": "Steen"}], "correctId": "b", "points": 10},
    {"id": "443", "category": "Arte", "text": "Qual o estilo da Torre Eiffel?", "options": [{"id": "a", "text": "Gótico"}, {"id": "b", "text": "Ferro/Engenharia"}, {"id": "c", "text": "Barroco"}, {"id": "d", "text": "Clássico"}], "correctId": "b", "points": 10},
    {"id": "444", "category": "Arte", "text": "Quem pintou 'O Carnaval de Arlequim'?", "options": [{"id": "a", "text": "Picasso"}, {"id": "b", "text": "Miró"}, {"id": "c", "text": "Dalí"}, {"id": "d", "text": "Magritte"}], "correctId": "b", "points": 10},
    {"id": "445", "category": "Arte", "text": "O que é a cerâmica?", "options": [{"id": "a", "text": "Arte com metal"}, {"id": "b", "text": "Arte com argila"}, {"id": "c", "text": "Arte com madeira"}, {"id": "d", "text": "Arte com vidro"}], "correctId": "b", "points": 10},


  // INGLÊS
  { id: '41', category: 'Inglês', text: 'O que significa a palavra "Apple"?', options: [{id:'a', text:'Abacaxi'}, {id:'b', text:'Maçã'}, {id:'c', text:'Laranja'}, {id:'d', text:'Uva'}], correctId: 'b', points: 10 },
  { id: '42', category: 'Inglês', text: 'Qual é o plural correto de "Child" (criança)?', options: [{id:'a', text:'Childs'}, {id:'b', text:'Children'}, {id:'c', text:'Childrens'}, {id:'d', text:'Childes'}], correctId: 'b', points: 10 },
  { id: '43', category: 'Inglês', text: 'Como se diz "Bom dia" em inglês?', options: [{id:'a', text:'Good evening'}, {id:'b', text:'Good night'}, {id:'c', text:'Good morning'}, {id:'d', text:'Good afternoon'}], correctId: 'c', points: 10 },
  { id: '44', category: 'Inglês', text: 'Qual é o passado do verbo "Go" (ir)?', options: [{id:'a', text:'Goed'}, {id:'b', text:'Gone'}, {id:'c', text:'Going'}, {id:'d', text:'Went'}], correctId: 'd', points: 10 },
  { id: '45', category: 'Inglês', text: 'Qual destas palavras é um sinônimo de "Fast" (rápido)?', options: [{id:'a', text:'Slow'}, {id:'b', text:'Quick'}, {id:'c', text:'Heavy'}, {id:'d', text:'Sad'}], correctId: 'b', points: 10 },
    // NOVAS QUESTÕES DE INGLÊS
    {"id": "446", "category": "Inglês", "text": "O que significa 'Red'?", "options": [{"id": "a", "text": "Azul"}, {"id": "b", "text": "Vermelho"}, {"id": "c", "text": "Verde"}, {"id": "d", "text": "Preto"}], "correctId": "b", "points": 10},
    {"id": "447", "category": "Inglês", "text": "Como se diz 'Oi'?", "options": [{"id": "a", "text": "Bye"}, {"id": "b", "text": "Hi"}, {"id": "c", "text": "Thanks"}, {"id": "d", "text": "Please"}], "correctId": "b", "points": 10},
    {"id": "448", "category": "Inglês", "text": "O que é 'Book'?", "options": [{"id": "a", "text": "Caneta"}, {"id": "b", "text": "Livro"}, {"id": "c", "text": "Caderno"}, {"id": "d", "text": "Lápis"}], "correctId": "b", "points": 10},
    {"id": "449", "category": "Inglês", "text": "Como se diz 'Obrigado'?", "options": [{"id": "a", "text": "Sorry"}, {"id": "b", "text": "Thank you"}, {"id": "c", "text": "Welcome"}, {"id": "d", "text": "Excuse me"}], "correctId": "b", "points": 10},
    {"id": "450", "category": "Inglês", "text": "O que significa 'Water'?", "options": [{"id": "a", "text": "Comida"}, {"id": "b", "text": "Água"}, {"id": "c", "text": "Suco"}, {"id": "d", "text": "Leite"}], "correctId": "b", "points": 10},
    {"id": "451", "category": "Inglês", "text": "Qual o plural de 'Boy'?", "options": [{"id": "a", "text": "Boys"}, {"id": "b", "text": "Boies"}, {"id": "c", "text": "Boyes"}, {"id": "d", "text": "Boyz"}], "correctId": "a", "points": 10},
    {"id": "452", "category": "Inglês", "text": "Como se diz 'Bom dia'?", "options": [{"id": "a", "text": "Good night"}, {"id": "b", "text": "Good morning"}, {"id": "c", "text": "Good afternoon"}, {"id": "d", "text": "Good evening"}], "correctId": "b", "points": 10},
    {"id": "453", "category": "Inglês", "text": "O que é 'Dog'?", "options": [{"id": "a", "text": "Gato"}, {"id": "b", "text": "Cachorro"}, {"id": "c", "text": "Pássaro"}, {"id": "d", "text": "Peixe"}], "correctId": "b", "points": 10},
    {"id": "454", "category": "Inglês", "text": "Qual a cor 'Blue'?", "options": [{"id": "a", "text": "Amarelo"}, {"id": "b", "text": "Azul"}, {"id": "c", "text": "Vermelho"}, {"id": "d", "text": "Rosa"}], "correctId": "b", "points": 10},
    {"id": "455", "category": "Inglês", "text": "Como se diz 'Adeus'?", "options": [{"id": "a", "text": "Hello"}, {"id": "b", "text": "Goodbye"}, {"id": "c", "text": "See you"}, {"id": "d", "text": "Hi"}], "correctId": "b", "points": 10},
    {"id": "456", "category": "Inglês", "text": "O que significa 'School'?", "options": [{"id": "a", "text": "Igreja"}, {"id": "b", "text": "Escola"}, {"id": "c", "text": "Hospital"}, {"id": "d", "text": "Parque"}], "correctId": "b", "points": 10},
    {"id": "457", "category": "Inglês", "text": "Como se diz 'Um'?", "options": [{"id": "a", "text": "Two"}, {"id": "b", "text": "One"}, {"id": "c", "text": "Three"}, {"id": "d", "text": "Four"}], "correctId": "b", "points": 10},
    {"id": "458", "category": "Inglês", "text": "O que é 'Table'?", "options": [{"id": "a", "text": "Cadeira"}, {"id": "b", "text": "Mesa"}, {"id": "c", "text": "Cama"}, {"id": "d", "text": "Sofá"}], "correctId": "b", "points": 10},
    {"id": "459", "category": "Inglês", "text": "Qual a cor 'Yellow'?", "options": [{"id": "a", "text": "Verde"}, {"id": "b", "text": "Amarelo"}, {"id": "c", "text": "Laranja"}, {"id": "d", "text": "Branco"}], "correctId": "b", "points": 10},
    {"id": "460", "category": "Inglês", "text": "Como se diz 'Por favor'?", "options": [{"id": "a", "text": "Thanks"}, {"id": "b", "text": "Please"}, {"id": "c", "text": "Sorry"}, {"id": "d", "text": "Hello"}], "correctId": "b", "points": 10},
    {"id": "461", "category": "Inglês", "text": "O que significa 'House'?", "options": [{"id": "a", "text": "Carro"}, {"id": "b", "text": "Casa"}, {"id": "c", "text": "Rua"}, {"id": "d", "text": "Cidade"}], "correctId": "b", "points": 10},
    {"id": "462", "category": "Inglês", "text": "Qual o plural de 'Girl'?", "options": [{"id": "a", "text": "Girls"}, {"id": "b", "text": "Girles"}, {"id": "c", "text": "Girlies"}, {"id": "d", "text": "Girlz"}], "correctId": "a", "points": 10},
    {"id": "463", "category": "Inglês", "text": "Como se diz 'Boa noite' (ao chegar)?", "options": [{"id": "a", "text": "Good night"}, {"id": "b", "text": "Good evening"}, {"id": "c", "text": "Good morning"}, {"id": "d", "text": "Good day"}], "correctId": "b", "points": 10},
    {"id": "464", "category": "Inglês", "text": "O que é 'Apple'?", "options": [{"id": "a", "text": "Banana"}, {"id": "b", "text": "Maçã"}, {"id": "c", "text": "Laranja"}, {"id": "d", "text": "Uva"}], "correctId": "b", "points": 10},
    {"id": "465", "category": "Inglês", "text": "Qual a cor 'Green'?", "options": [{"id": "a", "text": "Azul"}, {"id": "b", "text": "Verde"}, {"id": "c", "text": "Cinza"}, {"id": "d", "text": "Preto"}], "correctId": "b", "points": 10},
    {"id": "466", "category": "Inglês", "text": "Como se diz 'Sim'?", "options": [{"id": "a", "text": "No"}, {"id": "b", "text": "Yes"}, {"id": "c", "text": "Maybe"}, {"id": "d", "text": "Never"}], "correctId": "b", "points": 10},
    {"id": "467", "category": "Inglês", "text": "O que significa 'Friend'?", "options": [{"id": "a", "text": "Inimigo"}, {"id": "b", "text": "Amigo"}, {"id": "c", "text": "Irmão"}, {"id": "d", "text": "Pai"}], "correctId": "b", "points": 10},
    {"id": "468", "category": "Inglês", "text": "Como se diz 'Mãe'?", "options": [{"id": "a", "text": "Father"}, {"id": "b", "text": "Mother"}, {"id": "c", "text": "Brother"}, {"id": "d", "text": "Sister"}], "correctId": "b", "points": 10},
    {"id": "469", "category": "Inglês", "text": "O que é 'Car'?", "options": [{"id": "a", "text": "Avião"}, {"id": "b", "text": "Carro"}, {"id": "c", "text": "Bicicleta"}, {"id": "d", "text": "Trem"}], "correctId": "b", "points": 10},
    {"id": "470", "category": "Inglês", "text": "Qual a cor 'Black'?", "options": [{"id": "a", "text": "Branco"}, {"id": "b", "text": "Preto"}, {"id": "c", "text": "Marrom"}, {"id": "d", "text": "Cinza"}], "correctId": "b", "points": 10},
    {"id": "471", "category": "Inglês", "text": "Como se diz 'Não'?", "options": [{"id": "a", "text": "Yes"}, {"id": "b", "text": "No"}, {"id": "c", "text": "Always"}, {"id": "d", "text": "Often"}], "correctId": "b", "points": 10},
    {"id": "472", "category": "Inglês", "text": "O que significa 'Day'?", "options": [{"id": "a", "text": "Noite"}, {"id": "b", "text": "Dia"}, {"id": "c", "text": "Semana"}, {"id": "d", "text": "Mês"}], "correctId": "b", "points": 10},
    {"id": "473", "category": "Inglês", "text": "Como se diz 'Pai'?", "options": [{"id": "a", "text": "Mother"}, {"id": "b", "text": "Father"}, {"id": "c", "text": "Son"}, {"id": "d", "text": "Daughter"}], "correctId": "b", "points": 10},
    {"id": "474", "category": "Inglês", "text": "O que é 'Bread'?", "options": [{"id": "a", "text": "Leite"}, {"id": "b", "text": "Pão"}, {"id": "c", "text": "Queijo"}, {"id": "d", "text": "Manteiga"}], "correctId": "b", "points": 10},
    {"id": "475", "category": "Inglês", "text": "Qual a cor 'White'?", "options": [{"id": "a", "text": "Preto"}, {"id": "b", "text": "Branco"}, {"id": "c", "text": "Cinza"}, {"id": "d", "text": "Azul"}], "correctId": "b", "points": 10},
    {"id": "476", "category": "Inglês", "text": "Como se diz 'Olá'?", "options": [{"id": "a", "text": "Goodbye"}, {"id": "b", "text": "Hello"}, {"id": "c", "text": "Bye"}, {"id": "d", "text": "Thanks"}], "correctId": "b", "points": 10},
    {"id": "477", "category": "Inglês", "text": "O que significa 'Night'?", "options": [{"id": "a", "text": "Dia"}, {"id": "b", "text": "Noite"}, {"id": "c", "text": "Manhã"}, {"id": "d", "text": "Tarde"}], "correctId": "b", "points": 10},
    {"id": "478", "category": "Inglês", "text": "Como se diz 'Irmão'?", "options": [{"id": "a", "text": "Sister"}, {"id": "b", "text": "Brother"}, {"id": "c", "text": "Cousin"}, {"id": "d", "text": "Uncle"}], "correctId": "b", "points": 10},
    {"id": "479", "category": "Inglês", "text": "O que é 'Milk'?", "options": [{"id": "a", "text": "Água"}, {"id": "b", "text": "Leite"}, {"id": "c", "text": "Café"}, {"id": "d", "text": "Chá"}], "correctId": "b", "points": 10},
    {"id": "480", "category": "Inglês", "text": "Qual a cor 'Orange'?", "options": [{"id": "a", "text": "Roxo"}, {"id": "b", "text": "Laranja"}, {"id": "c", "text": "Rosa"}, {"id": "d", "text": "Marrom"}], "correctId": "b", "points": 10},
    {"id": "481", "category": "Inglês", "text": "Como se diz 'De nada'?", "options": [{"id": "a", "text": "Sorry"}, {"id": "b", "text": "You're welcome"}, {"id": "c", "text": "Please"}, {"id": "d", "text": "Thanks"}], "correctId": "b", "points": 10},
    {"id": "482", "category": "Inglês", "text": "O que significa 'Time'?", "options": [{"id": "a", "text": "Espaço"}, {"id": "b", "text": "Tempo"}, {"id": "c", "text": "Lugar"}, {"id": "d", "text": "Pessoa"}], "correctId": "b", "points": 10},
    {"id": "483", "category": "Inglês", "text": "Como se diz 'Irmã'?", "options": [{"id": "a", "text": "Brother"}, {"id": "b", "text": "Sister"}, {"id": "c", "text": "Aunt"}, {"id": "d", "text": "Mother"}], "correctId": "b", "points": 10},
    {"id": "484", "category": "Inglês", "text": "O que é 'Sun'?", "options": [{"id": "a", "text": "Lua"}, {"id": "b", "text": "Sol"}, {"id": "c", "text": "Estrela"}, {"id": "d", "text": "Nuvem"}], "correctId": "b", "points": 10},
    {"id": "485", "category": "Inglês", "text": "Qual a cor 'Pink'?", "options": [{"id": "a", "text": "Vermelho"}, {"id": "b", "text": "Rosa"}, {"id": "c", "text": "Roxo"}, {"id": "d", "text": "Azul"}], "correctId": "b", "points": 10},
    {"id": "486", "category": "Inglês", "text": "Como se diz 'Desculpe'?", "options": [{"id": "a", "text": "Thanks"}, {"id": "b", "text": "I'm sorry"}, {"id": "c", "text": "Hello"}, {"id": "d", "text": "Please"}], "correctId": "b", "points": 10},
    {"id": "487", "category": "Inglês", "text": "O que significa 'Love'?", "options": [{"id": "a", "text": "Ódio"}, {"id": "b", "text": "Amor"}, {"id": "c", "text": "Raiva"}, {"id": "d", "text": "Medo"}], "correctId": "b", "points": 10},
    {"id": "488", "category": "Inglês", "text": "Como se diz 'Filho'?", "options": [{"id": "a", "text": "Daughter"}, {"id": "b", "text": "Son"}, {"id": "c", "text": "Child"}, {"id": "d", "text": "Baby"}], "correctId": "b", "points": 10},
    {"id": "489", "category": "Inglês", "text": "O que é 'Moon'?", "options": [{"id": "a", "text": "Sol"}, {"id": "b", "text": "Lua"}, {"id": "c", "text": "Terra"}, {"id": "d", "text": "Marte"}], "correctId": "b", "points": 10},
    {"id": "490", "category": "Inglês", "text": "Qual a cor 'Brown'?", "options": [{"id": "a", "text": "Preto"}, {"id": "b", "text": "Marrom"}, {"id": "c", "text": "Cinza"}, {"id": "d", "text": "Branco"}], "correctId": "b", "points": 10},
    {"id": "491", "category": "Inglês", "text": "Como se diz 'Com licença'?", "options": [{"id": "a", "text": "Sorry"}, {"id": "b", "text": "Excuse me"}, {"id": "c", "text": "Please"}, {"id": "d", "text": "Hi"}], "correctId": "b", "points": 10},
    {"id": "492", "category": "Inglês", "text": "O que significa 'Work'?", "options": [{"id": "a", "text": "Brincar"}, {"id": "b", "text": "Trabalhar"}, {"id": "c", "text": "Dormir"}, {"id": "d", "text": "Comer"}], "correctId": "b", "points": 10},
    {"id": "493", "category": "Inglês", "text": "Como se diz 'Filha'?", "options": [{"id": "a", "text": "Son"}, {"id": "b", "text": "Daughter"}, {"id": "c", "text": "Sister"}, {"id": "d", "text": "Mother"}], "correctId": "b", "points": 10},
    {"id": "494", "category": "Inglês", "text": "O que é 'Star'?", "options": [{"id": "a", "text": "Planeta"}, {"id": "b", "text": "Estrela"}, {"id": "c", "text": "Cometa"}, {"id": "d", "text": "Galáxia"}], "correctId": "b", "points": 10},
    {"id": "495", "category": "Inglês", "text": "Qual a cor 'Purple'?", "options": [{"id": "a", "text": "Laranja"}, {"id": "b", "text": "Roxo"}, {"id": "c", "text": "Rosa"}, {"id": "d", "text": "Verde"}], "correctId": "b", "points": 10},

];

const ACTION_TYPES = {
  QUESTION: 'QUESTION',
  PRENDA: 'PRENDA',
  WIN_POINTS: 'WIN_POINTS',
  LOSE_POINTS: 'LOSE_POINTS',
  SPIN_AGAIN: 'SPIN_AGAIN'
};

const DEFAULT_SLICES = [
  { id: '1', label: 'Pergunta (10 pts)', type: ACTION_TYPES.QUESTION, value: 10, color: '#3b82f6' },
  { id: '2', label: 'Pague uma Prenda!', type: ACTION_TYPES.PRENDA, value: 0, color: '#f59e0b' },
  { id: '3', label: 'Ganhe 20 Pontos', type: ACTION_TYPES.WIN_POINTS, value: 20, color: '#10b981' },
  { id: '4', label: 'Perca 10 Pontos', type: ACTION_TYPES.LOSE_POINTS, value: -10, color: '#ef4444' },
  { id: '5', label: 'Gire Novamente', type: ACTION_TYPES.SPIN_AGAIN, value: 0, color: '#8b5cf6' },
  { id: '6', label: 'Pergunta (20 pts)', type: ACTION_TYPES.QUESTION, value: 20, color: '#06b6d4' },
];

const COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316'];

const DEFAULT_Q_FORM = { id: null, category: '', text: '', optA: '', optB: '', optC: '', optD: '', correct: 'a' };

export default function App() {
  const [activeTab, setActiveTab] = useState('game');
  
  const wheelRef = useRef(null);
  const pinRef = useRef(null);

  // --- ESTADOS COM LOCALSTORAGE (PERSISTÊNCIA) ---
  const [appTitle, setAppTitle] = useState(() => localStorage.getItem('gincana_title') || 'GincanaRoleta');
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('gincana_categories');
    return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
  });

  const [teams, setTeams] = useState(() => {
    const saved = localStorage.getItem('gincana_teams');
    return saved ? JSON.parse(saved) : DEFAULT_TEAMS;
  });
  
  const [questions, setQuestions] = useState(() => {
  const saved = localStorage.getItem('gincana_questions');
  const savedQuestions = saved ? JSON.parse(saved) : [];
  
  // Cria um mapa para evitar duplicatas pelo ID
  const allQuestions = [...DEFAULT_QUESTIONS, ...savedQuestions];
  const uniqueQuestions = Array.from(new Map(allQuestions.map(q => [q.id, q])).values());
  
  return uniqueQuestions;
});
  
  const [slices, setSlices] = useState(() => {
    const saved = localStorage.getItem('gincana_slices');
    return saved ? JSON.parse(saved) : DEFAULT_SLICES;
  });

  const [currentTeamIndex, setCurrentTeamIndex] = useState(() => {
    const saved = localStorage.getItem('gincana_currentTeamIndex');
    return saved ? parseInt(saved, 10) : 0;
  });
<div className="flex gap-2">
  <button onClick={exportQuestions} className="px-4 py-2 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 text-sm">
    Exportar JSON
  </button>
  <label className="px-4 py-2 bg-amber-600 text-white font-bold rounded-xl hover:bg-amber-700 text-sm cursor-pointer">
    Importar JSON
    <input type="file" onChange={importQuestions} className="hidden" accept=".json" />
  </label>
</div>

  // Filtros Combinados (Array)
  const [selectedCategories, setSelectedCategories] = useState([]);
  
  // Estado para adicionar nova disciplina
  const [newCategoryName, setNewCategoryName] = useState("");
  const [isAddingCategory, setIsAddingCategory] = useState(false);

  // Estado do formulário de perguntas
  const [qFormData, setQFormData] = useState(DEFAULT_Q_FORM);
  
  // Edição de equipes
  const [editingTeamId, setEditingTeamId] = useState(null);
  const [editNameValue, setEditNameValue] = useState("");

  // Edição de fatias da roleta (Textos)
  const [editingSliceId, setEditingSliceId] = useState(null);
  const [editSliceLabel, setEditSliceLabel] = useState("");
  
  // --- SALVAR AUTOMATICAMENTE ---
  useEffect(() => localStorage.setItem('gincana_title', appTitle), [appTitle]);
  useEffect(() => localStorage.setItem('gincana_categories', JSON.stringify(categories)), [categories]);
  useEffect(() => localStorage.setItem('gincana_teams', JSON.stringify(teams)), [teams]);
  useEffect(() => localStorage.setItem('gincana_questions', JSON.stringify(questions)), [questions]);
  useEffect(() => localStorage.setItem('gincana_slices', JSON.stringify(slices)), [slices]);
  useEffect(() => localStorage.setItem('gincana_currentTeamIndex', currentTeamIndex.toString()), [currentTeamIndex]);

  // Ajusta o formulário de perguntas para sempre ter uma categoria padrão válida
  useEffect(() => {
    if (!qFormData.category && categories.length > 0) {
      setQFormData(prev => ({ ...prev, category: categories[0] }));
    }
  }, [categories, qFormData.category]);


  // Estados do Jogo e Modais
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [activeAction, setActiveAction] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);

  // --- Funções: Equipes ---
  const addTeam = (e) => {
    e.preventDefault();
    const name = e.target.teamName.value;
    if (!name) return;
    
    const usedColors = teams.map(t => t.color);
    let nextColor = COLORS.find(c => !usedColors.includes(c));
    if (!nextColor) nextColor = COLORS[Math.floor(Math.random() * COLORS.length)];

    setTeams([...teams, { id: Date.now().toString(), name, score: 0, color: nextColor }]);
    e.target.reset();
  };

  const removeTeam = (id) => {
    setTeams(teams.filter(t => t.id !== id));
    if (currentTeamIndex >= teams.length - 1) {
      setCurrentTeamIndex(Math.max(0, teams.length - 2));
    }
  };

  const updateScore = (teamId, amount) => {
    setTeams(teams.map(t => t.id === teamId ? { ...t, score: t.score + amount } : t));
  };

  const nextTurn = () => {
    setCurrentTeamIndex((prev) => (prev + 1) % teams.length);
  };

  const startEditTeam = (team) => {
    setEditingTeamId(team.id);
    setEditNameValue(team.name);
  };

  const saveEditTeam = (id) => {
    if (editNameValue.trim() === "") return;
    setTeams(teams.map(t => t.id === id ? { ...t, name: editNameValue } : t));
    setEditingTeamId(null);
  };

  const cancelEditTeam = () => {
    setEditingTeamId(null);
    setEditNameValue("");
  };

  const startNewGame = () => {
    if (window.confirm("Iniciar um novo jogo? Isso vai zerar as pontuações e voltar para o primeiro time, mas manterá todas as perguntas e configurações intactas.")) {
      setTeams(teams.map(t => ({ ...t, score: 0 })));
      setCurrentTeamIndex(0);
    }
  };

  const resetGame = () => {
    if (window.confirm("Aviso: Isto vai APAGAR TODAS AS PERGUNTAS, ROLETAS E TIMES, voltando às configurações de fábrica. Deseja continuar?")) {
      localStorage.clear();
      setAppTitle('GincanaRoleta');
      setCategories(DEFAULT_CATEGORIES);
      setTeams(DEFAULT_TEAMS);
      setQuestions(DEFAULT_QUESTIONS);
      setSlices(DEFAULT_SLICES);
      setCurrentTeamIndex(0);
    }
  };

  // --- Funções: Categorias (Disciplinas) ---
  const addNewCategory = (e) => {
    e.preventDefault();
    const val = newCategoryName.trim();
    if (val && !categories.includes(val)) {
      setCategories([...categories, val]);
      setQFormData(prev => ({ ...prev, category: val })); // Já seleciona a nova disciplina no form
      setNewCategoryName("");
      setIsAddingCategory(false);
    } else if (categories.includes(val)) {
      alert("Esta disciplina já existe!");
    }
  };

  // --- Funções: Perguntas ---
  const handleQFormChange = (e) => {
    const { name, value } = e.target;
    setQFormData(prev => ({ ...prev, [name]: value }));
  };

  const submitQuestion = (e) => {
    e.preventDefault();
    const { id, category, text, optA, optB, optC, optD, correct } = qFormData;
    if (!text || !optA || !optB || !optC || !optD || !correct) return alert("Preencha todos os campos!");

    const formattedQ = {
      id: id || Date.now().toString(),
      category: category || categories[0],
      text,
      options: [
        { id: 'a', text: optA },
        { id: 'b', text: optB },
        { id: 'c', text: optC },
        { id: 'd', text: optD },
      ],
      correctId: correct,
    };

    if (id) {
      setQuestions(questions.map(q => q.id === id ? formattedQ : q));
    } else {
      setQuestions([...questions, formattedQ]);
    }
    setQFormData({ ...DEFAULT_Q_FORM, category: category || categories[0] });
  };

  const editQuestion = (q) => {
    setQFormData({
      id: q.id,
      category: q.category,
      text: q.text,
      optA: q.options.find(o => o.id === 'a').text,
      optB: q.options.find(o => o.id === 'b').text,
      optC: q.options.find(o => o.id === 'c').text,
      optD: q.options.find(o => o.id === 'd').text,
      correct: q.correctId
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEditQ = () => {
    setQFormData({ ...DEFAULT_Q_FORM, category: categories[0] });
  };

  const removeQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const toggleCategoryFilter = (cat) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const filteredQuestions = selectedCategories.length === 0 
    ? questions 
    : questions.filter(q => selectedCategories.includes(q.category));

  // --- Funções: Fatias da Roleta ---
  const addSlice = (e) => {
    e.preventDefault();
    const form = e.target;
    const label = form.sLabel.value;
    const type = form.sType.value;
    const value = parseInt(form.sValue.value) || 0;
    
    if (!label) return;
    
    let newColor = COLORS[0];
    if (slices.length > 0) {
      const lastColor = slices[slices.length - 1].color;
      const firstColor = slices[0].color;
      const startIndex = Math.max(0, COLORS.indexOf(lastColor));
      
      for (let i = 1; i <= COLORS.length; i++) {
        const checkIndex = (startIndex + i) % COLORS.length;
        const candidateColor = COLORS[checkIndex];
        if (candidateColor !== lastColor && candidateColor !== firstColor) {
          newColor = candidateColor;
          break;
        }
      }
    }
    
    setSlices([...slices, { id: Date.now().toString(), label, type, value, color: newColor }]);
    form.reset();
  };

  const removeSlice = (id) => {
    if (slices.length <= 2) return alert("A roleta precisa de pelo menos 2 opções.");
    setSlices(slices.filter(s => s.id !== id));
  };

  const startEditSlice = (slice) => {
    setEditingSliceId(slice.id);
    setEditSliceLabel(slice.label);
  };

  const saveEditSlice = (id) => {
    if (editSliceLabel.trim() === "") return;
    setSlices(slices.map(s => s.id === id ? { ...s, label: editSliceLabel } : s));
    setEditingSliceId(null);
  };

  const cancelEditSlice = () => {
    setEditingSliceId(null);
    setEditSliceLabel("");
  };

  // --- Lógica da Roleta ---
  const getConicGradient = () => {
    const angle = 360 / slices.length;
    let gradient = "conic-gradient(from 0deg, ";
    slices.forEach((slice, i) => {
      gradient += `${slice.color} ${i * angle}deg ${(i + 1) * angle}deg`;
      if (i < slices.length - 1) gradient += ", ";
    });
    gradient += ")";
    return gradient;
  };

  const spinRoulette = () => {
    if (teams.length === 0) return alert("Adicione pelo menos uma equipe antes de jogar!");
    if (isSpinning) return;
    
    setIsSpinning(true);
    
    const winnerIndex = Math.floor(Math.random() * slices.length);
    const sliceAngle = 360 / slices.length;
    const centerAngle = winnerIndex * sliceAngle + (sliceAngle / 2);
    
    const currentMod = rotation % 360;
    let neededRotation = (360 - centerAngle) - currentMod;
    if (neededRotation < 0) neededRotation += 360;
    
    const spins = 5; 
    const targetRotation = rotation + neededRotation + (360 * spins);
    
    setRotation(targetRotation);
    
    const startTime = performance.now();
    const duration = 4000;
    
    const checkPin = () => {
      if (!wheelRef.current || !pinRef.current) return;
      
      const style = window.getComputedStyle(wheelRef.current);
      const transform = style.transform || style.webkitTransform;
      
      if (transform && transform !== 'none') {
        const values = transform.split('(')[1].split(')')[0].split(',');
        const a = parseFloat(values[0]);
        const b = parseFloat(values[1]);
        let angle = Math.atan2(b, a) * (180 / Math.PI);
        if (angle < 0) angle += 360;
        
        const rem = angle % sliceAngle;
        let pinRotation = 0;
        
        const pushWindow = Math.min(10, sliceAngle * 0.4); 
        if (rem < pushWindow) {
          pinRotation = (rem / pushWindow) * 25; 
        }
        
        pinRef.current.style.transform = `translateX(-50%) rotate(${pinRotation}deg)`;
      }
      
      if (performance.now() - startTime < duration) {
        requestAnimationFrame(checkPin);
      } else {
        if (pinRef.current) pinRef.current.style.transform = 'translateX(-50%) rotate(0deg)';
      }
    };
    
    requestAnimationFrame(checkPin);
    
    setTimeout(() => {
      setIsSpinning(false);
      handleAction(slices[winnerIndex]);
    }, duration);
  };

  const handleAction = (slice) => {
    setActiveAction(slice);
    setShowResult(false);
    setSelectedOption(null);

    if (slice.type === ACTION_TYPES.QUESTION) {
      // Usa as categorias selecionadas se houver, ou todas caso o array esteja vazio
      const availableQuestions = selectedCategories.length === 0 
        ? questions 
        : questions.filter(q => selectedCategories.includes(q.category));
      
      if (availableQuestions.length === 0) {
        alert("Ops! Nenhuma pergunta cadastrada para os filtros ativos. Considere como um 'Gire Novamente'.");
        setActiveAction(null);
        return;
      }
      const randomQ = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
      setCurrentQuestion(randomQ);
    }
  };

  const processQuestionAnswer = (optId) => {
    setSelectedOption(optId);
    setShowResult(true);
  };

  const closeActionModal = (applyPoints = false) => {
    if (applyPoints && activeAction) {
      const currentTeam = teams[currentTeamIndex];
      if (activeAction.type === ACTION_TYPES.WIN_POINTS) {
        updateScore(currentTeam.id, activeAction.value);
      } else if (activeAction.type === ACTION_TYPES.LOSE_POINTS) {
        updateScore(currentTeam.id, activeAction.value); 
      } else if (activeAction.type === ACTION_TYPES.QUESTION && showResult && selectedOption === currentQuestion.correctId) {
        updateScore(currentTeam.id, activeAction.value);
      }
    }
    
    setActiveAction(null);
    setCurrentQuestion(null);
    setSelectedOption(null);
    setShowResult(false);
  };

  const currentTeam = teams[currentTeamIndex] || null;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans flex flex-col">
      <header className="bg-indigo-600 text-white shadow-md z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2 font-bold text-xl tracking-wide">
              <RotateCcw className="h-6 w-6" />
              {isEditingTitle ? (
                <input 
                  autoFocus 
                  value={appTitle} 
                  onChange={e => setAppTitle(e.target.value)} 
                  onBlur={() => setIsEditingTitle(false)}
                  onKeyDown={e => e.key === 'Enter' && setIsEditingTitle(false)}
                  className="text-gray-800 px-2 py-1 rounded outline-none text-lg font-bold w-48" 
                />
              ) : (
                <span className="flex items-center gap-2 group cursor-pointer" onDoubleClick={() => setIsEditingTitle(true)}>
                  {appTitle} 
                  <Edit2 size={16} onClick={() => setIsEditingTitle(true)} className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-indigo-200" title="Editar Nome do Jogo"/>
                </span>
              )}
            </div>
            <nav className="flex space-x-1 sm:space-x-4">
              <NavBtn active={activeTab === 'game'} onClick={() => setActiveTab('game')} icon={<Play size={18}/>} label="Jogo" />
              <NavBtn active={activeTab === 'teams'} onClick={() => setActiveTab('teams')} icon={<Users size={18}/>} label="Equipes" />
              <NavBtn active={activeTab === 'questions'} onClick={() => setActiveTab('questions')} icon={<HelpCircle size={18}/>} label="Perguntas" />
              <NavBtn active={activeTab === 'roulette'} onClick={() => setActiveTab('roulette')} icon={<Settings size={18}/>} label="Roleta" />
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col relative overflow-hidden">
        
        {/* ABA: JOGO */}
        {activeTab === 'game' && (
          <div className="flex-grow flex flex-col md:flex-row p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full gap-8">
            <div className="flex-1 flex flex-col items-center justify-center bg-white rounded-2xl shadow-lg p-6 relative">
              <h2 className="text-2xl font-bold mb-6 text-gray-700">Gire a Roleta</h2>
              
              {currentTeam && (
                <div className="mb-8 text-center bg-indigo-50 px-6 py-3 rounded-full border border-indigo-100">
                  <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Vez da Equipe:</p>
                  <p className="text-xl font-bold text-indigo-700 flex items-center justify-center gap-2">
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: currentTeam.color }}></span>
                    {currentTeam.name}
                  </p>
                </div>
              )}

              <div className="relative w-72 h-72 sm:w-96 sm:h-96 mt-4">
                <div ref={pinRef} className="absolute top-0 left-1/2 -translate-x-1/2 -mt-10 z-30 drop-shadow-xl" style={{ transformOrigin: '50% 18px', transform: 'translateX(-50%) rotate(0deg)' }}>
                  <svg width="40" height="60" viewBox="0 0 36 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 54C18 54 4 36 4 18C4 10.268 10.268 4 18 4C25.732 4 32 10.268 32 18C32 36 18 54 18 54Z" fill="#1f2937" stroke="#ffffff" strokeWidth="3"/>
                    <circle cx="18" cy="18" r="5" fill="#ffffff"/>
                  </svg>
                </div>

                <div ref={wheelRef} className="w-full h-full rounded-full shadow-2xl border-4 border-gray-800 overflow-hidden relative transition-transform duration-[4000ms] ease-[cubic-bezier(0.25,0.1,0.15,1)]" style={{ background: getConicGradient(), transform: `rotate(${rotation}deg)` }}>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gray-800 rounded-full z-10 shadow-inner"></div>

                  {slices.map((slice, i) => {
                    const angle = 360 / slices.length;
                    const centerAngle = (i * angle) + (angle / 2);
                    const isCrowded = slices.length > 6;
                    const textMaxWidth = Math.max(45, 180 - (slices.length * 10)); 

                    return (
                      <div key={`text-${slice.id}`} className="absolute inset-0 pointer-events-none" style={{ transform: `rotate(${centerAngle}deg)` }}>
                        <div className="absolute top-4 sm:top-5 left-1/2 -translate-x-1/2 flex flex-col items-center">
                          <span className={`text-white font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] text-center leading-tight break-words px-1 ${isCrowded ? 'text-[10px] sm:text-xs line-clamp-3' : 'text-xs sm:text-sm line-clamp-2'}`} style={{ width: `${textMaxWidth}px` }}>
                            {slice.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {slices.map((slice, i) => {
                    const angle = 360 / slices.length;
                    const pinAngle = i * angle; 
                    return (
                      <div key={`pin-${slice.id}`} className="absolute top-0 left-1/2 -translate-x-1/2 h-full z-20 pointer-events-none" style={{ transform: `rotate(${pinAngle}deg)` }}>
                        <div className="w-3.5 h-3.5 bg-gray-100 border-[3px] border-gray-700 rounded-full shadow-sm mt-1"></div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button onClick={spinRoulette} disabled={isSpinning || teams.length === 0} className={`mt-10 px-10 py-4 rounded-full font-bold text-xl text-white shadow-lg transition-all transform hover:scale-105 active:scale-95 ${isSpinning || teams.length === 0 ? 'bg-gray-400 cursor-not-allowed hover:scale-100' : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700'}`}>
                {isSpinning ? 'Rodando...' : 'Rodar a Roleta!'}
              </button>
            </div>

            <div className="w-full md:w-80 flex flex-col bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-700 border-b pb-4">
                <Users className="text-indigo-500"/> Pontuação
              </h3>
              
              <div className="flex-grow overflow-y-auto space-y-3 pr-2">
                {teams.length === 0 ? (
                  <p className="text-gray-400 text-center py-8">Nenhuma equipe cadastrada.</p>
                ) : (
                  teams.sort((a, b) => b.score - a.score).map((team, idx) => (
                    <div key={team.id} className={`p-4 rounded-xl border-2 transition-all ${team.id === currentTeam?.id ? 'border-indigo-400 bg-indigo-50 scale-105 shadow-md' : 'border-gray-100 bg-gray-50'}`}>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <span className={`w-8 h-8 flex items-center justify-center rounded-full text-white font-bold text-sm bg-gray-800`}>
                            {idx + 1}º
                          </span>
                          <span className="font-bold text-gray-700">{team.name}</span>
                        </div>
                        <span className="text-2xl font-black text-indigo-600">{team.score}</span>
                      </div>
                      <div className="flex justify-end gap-2 mt-2 opacity-50 hover:opacity-100 transition-opacity">
                        <button onClick={() => updateScore(team.id, -1)} className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded hover:bg-red-200">-1</button>
                        <button onClick={() => updateScore(team.id, 1)} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200">+1</button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col gap-2">
                <button onClick={nextTurn} disabled={teams.length < 2} className="w-full py-3 rounded-xl bg-gray-800 text-white font-bold flex items-center justify-center gap-2 hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  Passar a Vez <RotateCcw size={18}/>
                </button>
                <button onClick={startNewGame} className="w-full py-2 rounded-xl text-orange-500 font-bold flex items-center justify-center gap-2 hover:bg-orange-50 transition-colors text-sm mt-2">
                  <Play size={14}/> Iniciar Novo Jogo (Zerar Pontos)
                </button>
                <button onClick={resetGame} className="w-full py-2 rounded-xl text-red-500 font-bold flex items-center justify-center gap-2 hover:bg-red-50 transition-colors text-sm">
                  <Trash2 size={14}/> Resetar Tudo (Apagar Tudo)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL DE AÇÕES */}
        {activeAction && (
          <div className="absolute inset-0 bg-gray-900 bg-opacity-70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-[fadeIn_0.3s_ease-out]">
              <div className={`p-6 text-white text-center ${
                activeAction.type === ACTION_TYPES.QUESTION ? 'bg-blue-500' :
                activeAction.type === ACTION_TYPES.PRENDA ? 'bg-orange-500' :
                activeAction.type === ACTION_TYPES.WIN_POINTS ? 'bg-green-500' :
                activeAction.type === ACTION_TYPES.LOSE_POINTS ? 'bg-red-500' : 'bg-purple-500'
              }`}>
                <h3 className="text-2xl font-bold uppercase tracking-wider">{activeAction.label}</h3>
                {currentTeam && <p className="opacity-90 mt-2">Para: <strong>{currentTeam.name}</strong></p>}
              </div>
              <div className="p-6">
                {activeAction.type === ACTION_TYPES.QUESTION && currentQuestion && (
                  <div>
                    <div className="flex justify-center mb-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full uppercase tracking-wide border border-blue-200">
                        {currentQuestion.category}
                      </span>
                    </div>
                    <h4 className="text-lg font-medium text-gray-800 mb-6 text-center">{currentQuestion.text}</h4>
                    <div className="space-y-3">
                      {currentQuestion.options.map(opt => {
                        const isSelected = selectedOption === opt.id;
                        const isCorrect = opt.id === currentQuestion.correctId;
                        let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all ";
                        
                        if (!showResult) {
                          btnClass += "border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700";
                        } else {
                          if (isCorrect) btnClass += "border-green-500 bg-green-50 text-green-800 font-bold";
                          else if (isSelected) btnClass += "border-red-500 bg-red-50 text-red-800";
                          else btnClass += "border-gray-200 opacity-50 text-gray-500";
                        }
                        return (
                          <button key={opt.id} disabled={showResult} onClick={() => processQuestionAnswer(opt.id)} className={btnClass}>
                            <div className="flex justify-between items-center">
                              <span><span className="font-bold mr-2 uppercase">{opt.id})</span> {opt.text}</span>
                              {showResult && isCorrect && <CheckCircle2 className="text-green-500" size={20}/>}
                              {showResult && isSelected && !isCorrect && <XCircle className="text-red-500" size={20}/>}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    {showResult && (
                      <div className={`mt-6 p-4 rounded-xl text-center font-bold text-lg ${selectedOption === currentQuestion.correctId ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {selectedOption === currentQuestion.correctId ? `Correto! Ganhou ${activeAction.value} pontos.` : `Errado! Não ganhou pontos.`}
                      </div>
                    )}
                    <div className="mt-8 flex justify-end gap-3">
                      {!showResult && (
                        <button onClick={() => closeActionModal(false)} className="px-4 py-3 bg-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-300 transition-colors">Cancelar</button>
                      )}
                      <button onClick={() => closeActionModal(showResult)} disabled={!showResult} className="flex-grow px-6 py-3 bg-gray-800 text-white rounded-xl font-bold hover:bg-gray-700 disabled:opacity-50 transition-colors">Continuar</button>
                    </div>
                  </div>
                )}

                {activeAction.type === ACTION_TYPES.PRENDA && (
                  <div className="text-center py-8">
                    <AlertCircle className="w-20 h-20 text-orange-400 mx-auto mb-4" />
                    <p className="text-xl text-gray-700 mb-8">A equipe deve pagar uma prenda definida pelo organizador!</p>
                    <div className="flex flex-col gap-3">
                      <button onClick={() => closeActionModal(false)} className="w-full py-4 bg-orange-500 text-white rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors">Prenda Concluída</button>
                      <button onClick={() => closeActionModal(false)} className="w-full py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors">Cancelar</button>
                    </div>
                  </div>
                )}

                {(activeAction.type === ACTION_TYPES.WIN_POINTS || activeAction.type === ACTION_TYPES.LOSE_POINTS) && (
                  <div className="text-center py-8">
                    <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center mb-6 shadow-lg ${activeAction.type === ACTION_TYPES.WIN_POINTS ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                      <span className="text-4xl font-black">{activeAction.value > 0 ? `+${activeAction.value}` : activeAction.value}</span>
                    </div>
                    <p className="text-xl text-gray-700 mb-8">A pontuação será atualizada automaticamente.</p>
                    <div className="flex flex-col gap-3">
                      <button onClick={() => closeActionModal(true)} className="w-full py-4 bg-gray-800 text-white rounded-xl font-bold text-lg hover:bg-gray-700 transition-colors">Aplicar e Continuar</button>
                      <button onClick={() => closeActionModal(false)} className="w-full py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors">Cancelar</button>
                    </div>
                  </div>
                )}

                {activeAction.type === ACTION_TYPES.SPIN_AGAIN && (
                  <div className="text-center py-8">
                    <RotateCcw className="w-20 h-20 text-purple-400 mx-auto mb-4 animate-spin-slow" />
                    <p className="text-xl text-gray-700 mb-8">Sorte grande! Rode a roleta mais uma vez.</p>
                    <div className="flex flex-col gap-3">
                      <button onClick={() => closeActionModal(false)} className="w-full py-4 bg-purple-500 text-white rounded-xl font-bold text-lg hover:bg-purple-600 transition-colors">Rodar Novamente</button>
                      <button onClick={() => closeActionModal(false)} className="w-full py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors">Cancelar</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ABA: EQUIPES */}
        {activeTab === 'teams' && (
          <div className="p-6 max-w-3xl mx-auto w-full animate-[fadeIn_0.2s_ease-out] overflow-y-auto h-full">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Gerenciar Equipes</h2>
            <div className="bg-white p-6 rounded-2xl shadow-sm mb-8 border border-gray-100">
              <h3 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2"><Plus size={20}/> Nova Equipe</h3>
              <form onSubmit={addTeam} className="flex gap-4">
                <input name="teamName" type="text" placeholder="Nome da equipe..." className="flex-grow px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 outline-none" required />
                <button type="submit" className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700">Adicionar</button>
              </form>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="p-4 font-bold text-gray-600">Nome</th>
                    <th className="p-4 font-bold text-gray-600 text-center">Pontuação</th>
                    <th className="p-4 font-bold text-gray-600 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {teams.map(team => (
                    <tr key={team.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50">
                      <td className="p-4 font-medium text-gray-800">
                        <div className="flex items-center gap-3">
                          <span className="w-3 h-3 rounded-full block" style={{ backgroundColor: team.color }}></span>
                          {editingTeamId === team.id ? (
                            <div className="flex items-center gap-2 flex-grow">
                              <input 
                                autoFocus
                                type="text" 
                                value={editNameValue} 
                                onChange={(e) => setEditNameValue(e.target.value)}
                                onKeyDown={(e) => { if(e.key === 'Enter') saveEditTeam(team.id) }}
                                className="border-2 border-indigo-200 rounded px-2 py-1 outline-none focus:border-indigo-500 w-full"
                              />
                              <button onClick={() => saveEditTeam(team.id)} className="text-green-500 hover:text-green-700 bg-green-50 p-1 rounded"><CheckCircle2 size={18}/></button>
                              <button onClick={cancelEditTeam} className="text-red-500 hover:text-red-700 bg-red-50 p-1 rounded"><XCircle size={18}/></button>
                            </div>
                          ) : (
                            <span className="flex-grow">{team.name}</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-center font-bold text-indigo-600 text-lg">{team.score}</td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                          {!editingTeamId && (
                            <button onClick={() => startEditTeam(team)} className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" title="Editar Nome"><Edit2 size={20} /></button>
                          )}
                          <button onClick={() => removeTeam(team.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Apagar Equipe"><Trash2 size={20} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {teams.length === 0 && (
                    <tr><td colSpan="3" className="p-8 text-center text-gray-500">Nenhuma equipe cadastrada.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ABA: PERGUNTAS */}
        {activeTab === 'questions' && (
          <div className="p-6 max-w-6xl mx-auto w-full animate-[fadeIn_0.2s_ease-out] flex flex-col h-full">
            <div className="flex flex-col xl:flex-row justify-between xl:items-center mb-8 gap-4">
              <h2 className="text-3xl font-bold text-gray-800">Banco de Perguntas</h2>
              
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                {/* Botão de Adicionar Nova Disciplina */}
                {!isAddingCategory ? (
                  <button onClick={() => setIsAddingCategory(true)} className="flex items-center gap-1 px-4 py-2 bg-indigo-100 text-indigo-700 font-bold rounded-xl hover:bg-indigo-200 transition-colors text-sm border border-indigo-200">
                    <Plus size={16}/> Nova Disciplina
                  </button>
                ) : (
                  <form onSubmit={addNewCategory} className="flex items-center gap-2">
                    <input 
                      autoFocus
                      type="text" 
                      placeholder="Nome da disciplina..." 
                      value={newCategoryName} 
                      onChange={e => setNewCategoryName(e.target.value)} 
                      className="px-3 py-1.5 border-2 border-indigo-300 rounded-lg outline-none focus:border-indigo-600 text-sm w-40"
                    />
                    <button type="submit" className="text-green-600 hover:text-green-800 p-1 bg-green-50 rounded"><CheckCircle2 size={20}/></button>
                    <button type="button" onClick={() => {setIsAddingCategory(false); setNewCategoryName("")}} className="text-red-500 hover:text-red-700 p-1 bg-red-50 rounded"><XCircle size={20}/></button>
                  </form>
                )}

                {/* Filtros */}
                <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-200 flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-gray-600 flex items-center gap-1 pl-2"><Filter size={16}/> Filtrar:</span>
                  <button 
                    onClick={() => setSelectedCategories([])} 
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${selectedCategories.length === 0 ? 'bg-indigo-600 text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    Todas
                  </button>
                  {categories.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => toggleCategoryFilter(cat)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1 transition-colors ${selectedCategories.includes(cat) ? 'bg-indigo-600 text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      {selectedCategories.includes(cat) && <Check size={12} />}
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow overflow-hidden">
              {/* Formulário de Pergunta */}
              <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 self-start overflow-y-auto max-h-full transition-colors" style={{ backgroundColor: qFormData.id ? '#f8fafc' : 'white', borderColor: qFormData.id ? '#cbd5e1' : '#f3f4f6' }}>
                <h3 className="text-lg font-bold text-gray-700 mb-6 flex items-center gap-2">
                  {qFormData.id ? <><Edit2 size={20} className="text-blue-500"/> Editar Pergunta</> : <><Plus size={20}/> Nova Pergunta</>}
                </h3>
                <form onSubmit={submitQuestion} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-600 mb-1">Categoria (Disciplina)</label>
                    <select name="category" value={qFormData.category} onChange={handleQFormChange} className="w-full px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-indigo-500 outline-none bg-white font-medium">
                      {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-600 mb-1">Pergunta</label>
                    <textarea name="text" value={qFormData.text} onChange={handleQFormChange} rows="3" className="w-full px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-indigo-500 outline-none resize-none" required></textarea>
                  </div>
                  <div className="space-y-3">
                    <label className="block text-sm font-bold text-gray-600">Opções (Marque a correta)</label>
                    {['a', 'b', 'c', 'd'].map((letter) => (
                      <div key={letter} className="flex items-center gap-3">
                        <input type="radio" name="correct" value={letter} checked={qFormData.correct === letter} onChange={handleQFormChange} className="w-5 h-5 text-indigo-600 cursor-pointer" required />
                        <span className="font-bold text-gray-400 uppercase">{letter})</span>
                        <input type="text" name={`opt${letter.toUpperCase()}`} value={qFormData[`opt${letter.toUpperCase()}`]} onChange={handleQFormChange} className="flex-grow px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-indigo-500 outline-none" required />
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-4">
                    {qFormData.id && (
                      <button type="button" onClick={cancelEditQ} className="w-1/3 py-3 bg-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-300 transition-colors">Cancelar</button>
                    )}
                    <button type="submit" className={`flex-grow py-3 text-white font-bold rounded-xl transition-colors ${qFormData.id ? 'bg-blue-500 hover:bg-blue-600' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
                      {qFormData.id ? 'Salvar Edição' : 'Criar Pergunta'}
                    </button>
                  </div>
                </form>
              </div>

              {/* Lista de Perguntas */}
              <div className="lg:col-span-2 space-y-4 overflow-y-auto pr-2 pb-10 max-h-full">
                {filteredQuestions.map((q, idx) => (
                  <div key={q.id} className={`bg-white p-6 rounded-2xl shadow-sm border-2 flex gap-4 transition-all ${qFormData.id === q.id ? 'border-blue-300 bg-blue-50' : 'border-gray-100 hover:border-gray-200'}`}>
                    <div className="text-3xl font-black text-gray-200 pt-1">{idx + 1}</div>
                    <div className="flex-grow">
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded uppercase tracking-wide mb-2">
                        <Tag size={12}/> {q.category}
                      </span>
                      <h4 className="text-lg font-bold text-gray-800 mb-4">{q.text}</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {q.options.map(opt => (
                          <div key={opt.id} className={`p-3 rounded-lg border-2 flex items-start gap-2 ${q.correctId === opt.id ? 'border-green-200 bg-green-50 text-green-800' : 'border-gray-100 text-gray-600 bg-white'}`}>
                            <span className="font-bold uppercase opacity-50">{opt.id})</span>
                            <span className="leading-tight">{opt.text}</span>
                            {q.correctId === opt.id && <CheckCircle2 className="ml-auto text-green-500 flex-shrink-0" size={16}/>}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex-shrink-0 flex flex-col gap-2">
                      <button onClick={() => editQuestion(q)} className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" title="Editar Pergunta"><Edit2 size={20} /></button>
                      <button onClick={() => removeQuestion(q.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Apagar Pergunta"><Trash2 size={20} /></button>
                    </div>
                  </div>
                ))}
                {filteredQuestions.length === 0 && (
                  <div className="p-12 bg-white rounded-2xl border-2 border-dashed border-gray-200 text-center text-gray-500">Nenhuma pergunta encontrada com os filtros selecionados.</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ABA: CONFIGURAÇÃO DA ROLETA */}
        {activeTab === 'roulette' && (
          <div className="p-6 max-w-4xl mx-auto w-full animate-[fadeIn_0.2s_ease-out] overflow-y-auto h-full">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Configurar Roleta</h2>
            <div className="bg-white p-6 rounded-2xl shadow-sm mb-8 border border-gray-100">
              <h3 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2"><Plus size={20}/> Adicionar Opção na Roleta</h3>
              <form onSubmit={addSlice} className="flex flex-col sm:flex-row gap-4 items-end">
                <div className="flex-grow w-full">
                  <label className="block text-sm font-bold text-gray-600 mb-1">Texto exibido</label>
                  <input name="sLabel" type="text" placeholder="Ex: Perca 10 pontos" className="w-full px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-indigo-500 outline-none" required />
                </div>
                <div className="w-full sm:w-48">
                  <label className="block text-sm font-bold text-gray-600 mb-1">Ação</label>
                  <select name="sType" className="w-full px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-indigo-500 outline-none bg-white">
                    <option value={ACTION_TYPES.QUESTION}>Responder Pergunta</option>
                    <option value={ACTION_TYPES.PRENDA}>Pagar Prenda</option>
                    <option value={ACTION_TYPES.WIN_POINTS}>Ganhar Pontos</option>
                    <option value={ACTION_TYPES.LOSE_POINTS}>Perder Pontos</option>
                    <option value={ACTION_TYPES.SPIN_AGAIN}>Girar Novamente</option>
                  </select>
                </div>
                <div className="w-full sm:w-32">
                  <label className="block text-sm font-bold text-gray-600 mb-1">Pontos (se houver)</label>
                  <input name="sValue" type="number" defaultValue="10" className="w-full px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-indigo-500 outline-none" />
                </div>
                <button type="submit" className="w-full sm:w-auto px-6 py-2.5 h-[44px] bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors">Adicionar</button>
              </form>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {slices.map((slice) => (
                <div key={slice.id} className={`bg-white p-4 rounded-xl shadow-sm border-l-8 flex justify-between items-center group transition-all ${editingSliceId === slice.id ? 'scale-105 shadow-md z-10' : ''}`} style={{ borderLeftColor: slice.color }}>
                  {editingSliceId === slice.id ? (
                    <div className="flex items-center gap-2 flex-grow w-full">
                      <input 
                        autoFocus
                        type="text" 
                        value={editSliceLabel} 
                        onChange={(e) => setEditSliceLabel(e.target.value)}
                        onKeyDown={(e) => { if(e.key === 'Enter') saveEditSlice(slice.id) }}
                        className="border-2 border-indigo-200 rounded px-2 py-1 outline-none focus:border-indigo-500 w-full text-sm font-bold text-gray-800"
                      />
                      <div className="flex flex-col gap-1">
                        <button onClick={() => saveEditSlice(slice.id)} className="text-green-500 hover:text-green-700 bg-green-50 p-1 rounded"><CheckCircle2 size={16}/></button>
                        <button onClick={cancelEditSlice} className="text-red-500 hover:text-red-700 bg-red-50 p-1 rounded"><XCircle size={16}/></button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <h4 className="font-bold text-gray-800 break-words">{slice.label}</h4>
                        <p className="text-xs text-gray-500 uppercase font-medium mt-1">
                          {slice.type === ACTION_TYPES.QUESTION ? 'Pergunta' :
                           slice.type === ACTION_TYPES.PRENDA ? 'Prenda' :
                           slice.type === ACTION_TYPES.WIN_POINTS ? 'Ganha Pontos' :
                           slice.type === ACTION_TYPES.LOSE_POINTS ? 'Perde Pontos' : 'Gira Novamente'}
                          {slice.value !== 0 && ` (${slice.value > 0 ? '+' : ''}${slice.value})`}
                        </p>
                      </div>
                      <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => startEditSlice(slice)} className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" title="Editar Texto">
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => removeSlice(slice.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Apagar da Roleta">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <style dangerouslySetInnerHTML={{__html: `@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}} />
    </div>
  );
}

function NavBtn({ active, onClick, icon, label }) {
  return (
    <button onClick={onClick} className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-indigo-700 text-white shadow-inner' : 'text-indigo-100 hover:bg-indigo-500 hover:text-white'}`}>
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}