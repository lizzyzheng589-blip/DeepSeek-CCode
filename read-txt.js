const fs = require('fs');
const path = require('path');

/**
 * 读取本地 txt 文件
 * @param {string} filePath - 文件路径（相对或绝对路径）
 * @returns {string} 文件内容
 */
function readTxtFile(filePath) {
  const absolutePath = path.resolve(filePath);
  const content = fs.readFileSync(absolutePath, 'utf-8');
  return content;
}

// 用法示例：从命令行参数获取文件路径，或使用默认路径
const targetFile = process.argv[2] || './example.txt';

try {
  const text = readTxtFile(targetFile);
  console.log('文件内容：');
  console.log('---');
  console.log(text);
} catch (err) {
  console.error('读取文件失败：', err.message);
}
