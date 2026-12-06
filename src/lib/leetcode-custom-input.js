import { customCases } from './leetcode-custom-cases.js';

const cleanText = value => typeof value === 'string' && value.length <= 48 && !/[^ -~]/.test(value);
const integer = value => Number.isInteger(value) && Math.abs(value) <= 10000;
const isList = (value, predicate, min = 0, max = 24) =>
  Array.isArray(value) && value.length >= min && value.length <= max && value.every(predicate);
const sorted = list => list.every((value,i) => !i || list[i-1] <= value);
const nonnegative = list => list.every(value => value >= 0);
const between = (value,min,max) => value >= min && value <= max;
const rectangle = list => list.every(row => row.length === list[0].length);
const lowercase = text => /^[a-z]*$/.test(text);
const rules = {
  median: (a,b) => a.length+b.length > 0 && sorted(a) && sorted(b),
  positiveSecond: (_,value) => between(value,1,48),
  nonnegative: a => a.length > 0 && nonnegative(a),
  nonempty: a => a.length > 0,
  brackets: a => /^[()[\]{}]*$/.test(a),
  parentheses: a => /^[()]*$/.test(a),
  sorted,
  rotation: a => {
    if (!a.length || new Set(a).size !== a.length) return false;
    return a.filter((value,i) => value > a[(i+1)%a.length]).length <= 1;
  },
  reachable: a => {
    if (!a.length || !nonnegative(a)) return false;
    let end = 0;
    for (let i = 0; i <= end && i < a.length; i++) end = Math.max(end,i+a[i]);
    return end >= a.length-1;
  },
  square: a => a.length === a[0].length && rectangle(a),
  lowercaseWords: a => a.every(lowercase),
  intervals: a => a.every(row => row.length === 2 && sorted(row)),
  hasWord: a => /[A-Za-z]/.test(a) && /^[A-Za-z ]+$/.test(a),
  dimensions: (m,n) => between(m,1,12) && between(n,1,12),
  binaryGrid: a => rectangle(a) && a.every(row => row.every(value => value === 0 || value === 1)),
  nonnegativeGrid: a => rectangle(a) && a.every(nonnegative),
  digits: a => a.length > 0 && a.every(x => between(x,0,9)) && (a.length === 1 || a[0] > 0),
  binaryText: (a,b) => [a,b].every(x => /^(?:0|1[01]*)$/.test(x)),
  stairs: n => between(n,1,45),
  absolutePath: a => a.startsWith('/'),
  sortedGrid: a => rectangle(a) && sorted(a.flat()),
  colors: a => a.every(x => between(x,0,2)),
  nonemptySecond: (_,b) => b.length > 0,
  mergeBuffers: (a,m,b,n) => m >= 0 && n === b.length && m+n === a.length &&
    sorted(a.slice(0,m)) && sorted(b) && a.slice(m).every(value => value === 0),
  rowCount: n => between(n,1,12),
  triangle: a => a.every((row,i) => row.length === i+1),
  stations: (a,b) => a.length > 0 && a.length === b.length && [a,b].every(nonnegative),
  dictionary: (text,words) => lowercase(text) && words.length && words.every(word => word.length && lowercase(word)),
  peak: a => a.length > 0 && a.every((x,i) => !i || x !== a[i-1]),
  majority: a => {
    const counts = new Map();
    return a.some(x => {
      const count = (counts.get(x) ?? 0) + 1;
      counts.set(x,count);
      return count > a.length / 2;
    });
  },
  trades: (k,a) => between(k,0,12) && a.length > 0 && nonnegative(a),
  nonnegativeSecond: (a,k) => a.length > 0 && k >= 0,
  equalText: (a,b) => a.length === b.length,
  positiveWindow: (target,a) => target > 0 && a.length > 0 && a.every(x => x > 0),
  window: (a,k) => between(k,1,a.length),
  monotoneGrid: a => rectangle(a) && a.every((row,i) =>
    sorted(row) && (!i || row.every((value,j) => value >= a[i-1][j]))),
  lowercase: (...words) => words.every(lowercase),
  squares: n => between(n,1,80),
  wordPattern: (pattern,text) => /^[a-z]+$/.test(pattern) && /^[a-z]+(?: [a-z]+)*$/.test(text),
  coinChange: (coins,amount) => coins.length > 0 && coins.every(x => x > 0) && between(amount,0,60),
  partition: a => a.length > 0 && a.every(x => x > 0) && a.reduce((sum,x) => sum+x,0) <= 120,
  anagrams: (s,p) => p.length > 0 && [s,p].every(lowercase),
};

export const ruleDetails = {
  median: ['两个数组均须升序，至少一个有元素。','Both arrays must be sorted, with at least one element overall.'],
  positiveSecond: ['行数须为 1–48。','Use a row count from 1 to 48.'],
  nonnegative: ['请输入非空的非负整数数组。','Enter a nonempty array of nonnegative integers.'],
  nonempty: ['数组至少须有一个元素。','Enter at least one array element.'],
  brackets: ['只可使用 ()[]{}。','Use only ()[]{}.'],
  parentheses: ['只可使用圆括号。','Use only parentheses.'],
  sorted: ['数组须按非递减顺序排列。','Enter the array in nondecreasing order.'],
  rotation: ['请输入由严格升序、元素互异的非空数组旋转而来的序列。','Enter a nonempty rotation of a strictly increasing array.'],
  reachable: ['请输入可到达末尾的非负整数数组。','Enter nonnegative jumps that can reach the final element.'],
  square: ['矩阵须为方阵。','Use a square matrix.'],
  lowercaseWords: ['单词只可包含英文小写字母。','Words may contain only lowercase English letters.'],
  intervals: ['每个区间须写成 [起点, 终点]，终点不能小于起点。','Use [start, end] for each interval with end ≥ start.'],
  hasWord: ['请输入含英文单词的字符串，单词之间用空格分隔。','Enter English words separated by spaces.'],
  dimensions: ['行数和列数分别须为 1–12。','Rows and columns must each be from 1 to 12.'],
  binaryGrid: ['各行长度须相同，单元格只可为 0 或 1。','Use equal row widths and only 0 or 1.'],
  nonnegativeGrid: ['各行长度须相同，单元格须为非负整数。','Use equal row widths and nonnegative integers.'],
  digits: ['请输入数字 0–9 的非空数组，多位数不能以 0 开头。','Enter digits from 0 to 9, with no leading zero in a multi-digit number.'],
  binaryText: ['请输入不带前导零的二进制字符串，单个 0 可用。','Use binary strings without leading zeros. A single 0 is valid.'],
  stairs: ['台阶数须为 1–45。','Use a stair count from 1 to 45.'],
  absolutePath: ['路径须以 / 开头。','Start the path with /.'],
  sortedGrid: ['矩阵各行长度须相同，按从上到下、从左到右的顺序整体递增。','Use equal row widths and fill the grid in nondecreasing row-major order.'],
  colors: ['数组只可包含 0、1、2。','Use only 0, 1, and 2.'],
  nonemptySecond: ['第二个字符串不能为空。','The second string must have at least one character.'],
  mergeBuffers: ['a 的前 m 项和 b 须升序，b 须有 n 项，a 末尾须留出 n 个 0。','Sort the first m entries of a and all of b. Use n entries in b and n trailing zeroes in a.'],
  rowCount: ['行数须为 1–12。','Use a row count from 1 to 12.'],
  triangle: ['第 i 行须恰好有 i 个元素，首行从 1 算起。','Row i must contain exactly i entries, starting with one entry.'],
  stations: ['两组数据须非空、等长且全部非负。','Use two nonempty arrays of equal length with nonnegative entries.'],
  dictionary: ['文本和单词只可用英文小写字母，字典至少有一个非空单词。','Use lowercase English letters and at least one nonempty dictionary word.'],
  peak: ['数组须非空，且相邻元素不能相同。','Enter a nonempty array with distinct adjacent values.'],
  majority: ['数组中须有出现次数超过一半的元素。','Use an array with an element that occurs more than half the time.'],
  trades: ['交易次数须为 0–12，且价格数组须非空、全部非负。','Use 0 to 12 trades and a nonempty array of nonnegative prices.'],
  nonnegativeSecond: ['数组须非空，且 k 须为非负整数。','Use a nonempty array and a nonnegative k.'],
  equalText: ['两个字符串的长度须相同。','Use two strings of equal length.'],
  positiveWindow: ['目标值为正数，数组至少有一个元素且各项均为正数。','Use a positive target and a nonempty array of positive integers.'],
  window: ['窗口长度须至少为 1，且不能超过数组长度。','Use a window length between 1 and the length of the array.'],
  monotoneGrid: ['矩阵须为长方形，每行和每列均按非递减顺序排列。','Use a rectangular grid whose rows and columns are nondecreasing.'],
  lowercase: ['只可使用英文小写字母。','Use only lowercase English letters.'],
  squares: ['n 须为 1–80。','Use n from 1 to 80.'],
  wordPattern: ['模式只可用英文小写字母，文本须为以单个空格分隔的小写单词。','Use a lowercase pattern and lowercase words separated by single spaces.'],
  coinChange: ['面值须为正整数，目标金额须为 0–60。','Use positive denominations and an amount from 0 to 60.'],
  partition: ['请输入非空正整数数组，元素之和最多为 120。','Use a nonempty array of positive integers with a total up to 120.'],
  anagrams: ['只可使用英文小写字母，模式串不能为空。','Use lowercase English letters and a nonempty pattern.'],
};

const types = {
  int: integer,
  text: cleanText,
  list: a => isList(a,integer),
  words: a => isList(a,cleanText,0,12),
  matrix: a => isList(a,row => isList(row,integer,1,12),1,12),
  binaryMatrix: a => isList(a,row => isList(row,cell => cell === '0' || cell === '1',1,12),1,12) && rectangle(a),
};
const variedMatrices = new Set([56,120]);

export function validateInputs(id, params, data) {
  if (!Array.isArray(data) || data.length !== params.length) return {field:0};
  for (const [index,{type}] of params.entries()) {
    const value = data[index];
    if (!types[type]?.(value) || (type === 'matrix' && !variedMatrices.has(id) && !rectangle(value))) return {field:index};
  }
  const rule = customCases[id][1];
  if (rule && !rules[rule](...data)) return {rule};
  return null;
}

export function parseTraceField(type, value) {
  if (type === 'text') return value;
  if (type === 'int' && !/^[+-]?\d+$/.test(value.trim())) throw new Error('Expected a decimal integer');
  return type === 'int' ? Number(value.trim()) : JSON.parse(value);
}
