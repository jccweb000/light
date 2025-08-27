import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs-extra';
import { parse, builtinResolvers } from 'react-docgen';
import { glob } from 'glob';

// 获取当前文件的目录路径
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 配置
const SRC_DIR = path.join(__dirname, '../src/components');
const IGNORE_DIRS = ['__tests__', '__stories__'];

/**
 * 解析组件文档
 * @param {string} filePath 组件文件路径
 * @returns {object|null} 解析后的组件文档信息
 */
function parseComponentDoc(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    // 使用 FindAllDefinitionsResolver 解析器以找到所有组件定义
    const resolver = new builtinResolvers.FindAllDefinitionsResolver();

    const components = parse(content, {
      filename: filePath,
      resolver: resolver,
    });

    // 如果有多个组件，尝试找到主组件
    if (Array.isArray(components) && components.length > 0) {
      // 尝试找到默认导出的组件，通常是主组件
      const defaultExport = components.find(
        (comp) =>
          comp.displayName && comp.displayName.toLowerCase() === path.basename(path.dirname(filePath)).toLowerCase(),
      );

      // 如果没有找到与目录名匹配的组件，则使用第一个组件
      return defaultExport || components[0];
    }

    return null;
  } catch (error) {
    console.error(`Error parsing ${filePath}:`, error);
    return null;
  }
}

/**
 * 格式化属性描述，处理JSDoc标签和换行符
 * @param {string} description 原始描述文本
 * @returns {string} 格式化后的描述文本
 */
function formatPropDescription(description) {
  if (!description) return '-';

  // 将换行符替换为空格
  let formatted = description.replace(/\n/g, ' ');

  let mainDesc = '';

  /**
   * 描述文案为："@description 按钮类型\n@default 'contained'\n@enum {ButtonVariant}"
   * 或者为： "按钮类型\n@default 'contained'\n@enum {ButtonVariant}"
   * 需要提取出：按钮类型 或者 按钮颜色
   */
  // 处理两种可能的格式
  if (formatted.startsWith('@description')) {
    // 处理格式1: "@description 按钮类型 ..."
    const descMatch = formatted.match(/@description\s+([^@]+)/);
    mainDesc = descMatch && descMatch[1] ? descMatch[1].trim() : '';
  } else {
    // 处理格式2: "按钮类型 ..."
    mainDesc = formatted.split('@')[0].trim();
  }

  // 提取JSDoc标签
  // const tags = [];
  // const tagMatches = description.match(/@([a-zA-Z]+)(\s+\{[^}]+\})?(\s+[^\n@]+)?/g);

  // if (tagMatches) {
  //   tagMatches.forEach((tag) => {
  //     // 将标签格式化为更易读的格式
  //     const formattedTag = tag
  //       .trim()
  //       .replace(/\s+/g, ' ')
  //       .replace(/@([a-zA-Z]+)(\s+\{([^}]+)\})?(\s+)?(.+)?/, (_, name, __, type, ___, value) => {
  //         if (type && value) {
  //           return `**${name}**: \`${type}\` ${value}`;
  //         } else if (type) {
  //           return `**${name}**: \`${type}\``;
  //         } else if (value) {
  //           return `**${name}**: ${value}`;
  //         }
  //         return `**${name}**`;
  //       });

  //     tags.push(formattedTag);
  //   });
  // }

  // // 组合主要描述和标签
  // if (tags.length > 0) {
  //   return `${mainDesc} (${tags.join(', ')})`;
  // }

  return mainDesc;
}

/**
 * 从prop类型信息中获取可读的类型字符串
 * @param {object} propType prop类型信息
 * @param {string} componentName 组件名称
 * @param {string} propName 属性名称
 * @returns {string} 可读的类型字符串
 */
function getReadableType(propType, componentName, propName) {
  const { name, elements } = propType;

  switch (name) {
    case 'enum':
      if (Array.isArray(elements)) {
        return elements
          .map((v) => (v.value !== undefined ? `${v.value}` : ''))
          .filter(Boolean)
          .join(' | ');
      }
      return 'enum';

    case 'union':
      if (Array.isArray(elements)) {
        return elements
          .map((v) => (v.value !== undefined ? `${v.value}` : ''))
          .filter(Boolean)
          .join(' | ');
      }
      return 'union';

    case 'arrayOf':
      if (elements && elements.name) {
        return `${getReadableType(elements, componentName, propName)}[]`;
      }
      return 'array';

    case 'shape':
    case 'exact':
      if (elements && typeof elements === 'object') {
        return name === 'exact' ? 'object (exact)' : 'object';
      }
      return 'object';

    case 'instanceOf':
      if (elements) {
        return `${elements}`;
      }
      return 'instanceOf';

    case 'custom':
      return 'custom';

    default:
      return name;
  }
}

/**
 * 生成markdown格式的API文档
 * @param {object} componentDoc 组件文档信息
 * @param {string} componentName 组件名称
 * @returns {string} markdown格式的文档内容
 */
function generateMarkdown(componentDoc, componentName) {
  if (!componentDoc) return '';

  // let markdown = `# ${componentName} API\n\n`;
  let markdown = ``;

  // 组件描述
  // if (componentDoc.description) {
  //   markdown += `${componentDoc.description}\n\n`;
  // }

  // 属性表格
  // markdown += '## 属性 (Props)\n\n';
  markdown += '| 属性 | 说明 | 类型 | 默认值 |\n';
  markdown += '| ------ | ---- | ------ | ---- |\n';

  const props = componentDoc.props || {};

  Object.keys(props).forEach((propName) => {
    const prop = props[propName];

    // 获取可读类型
    const typeStr = getReadableType(prop.tsType, componentName, propName);

    const defaultValue = prop.defaultValue ? String(prop.defaultValue.value) : '-';
    const description = formatPropDescription(prop.description || '-');

    // 表格内容可能含有Markdown需要正确转义管道符等特殊字符
    const escapedPropName = propName.replace(/\|/g, '\\|');
    const escapedTypeValue = typeStr.replace(/\|/g, '\\|');
    const escapedDefaultValue = defaultValue.replace(/\|/g, '\\|');
    const escapedDescription = description.replace(/\|/g, '\\|');

    markdown += `| ${escapedPropName} | ${escapedDescription} | ${escapedTypeValue} | ${escapedDefaultValue} |\n`;
  });

  // 如果没有props，添加说明
  if (Object.keys(props).length === 0) {
    markdown += '| - | - | - | 该组件没有props |\n';
  }

  return markdown;
}

/**
 * 处理单个组件
 * @param {string} componentDir 组件目录
 */
async function processComponent(componentDir) {
  const componentName = path.basename(componentDir);
  console.log(`Processing ${componentName}...`);

  // 查找组件入口文件
  const indexFile = path.join(componentDir, 'index.tsx');

  if (!fs.existsSync(indexFile)) {
    console.log(`Skipping ${componentName}: No index.tsx found`);
    return;
  }

  // 解析组件文档
  const componentDoc = parseComponentDoc(indexFile);

  if (!componentDoc) {
    console.log(`Skipping ${componentName}: Failed to parse component documentation`);
    return;
  }

  const docsDir = path.join(componentDir, 'docs');

  // 创建docs目录（如果不存在）
  await fs.ensureDir(docsDir);

  // 生成markdown文档
  const markdown = generateMarkdown(componentDoc, componentName);

  // 写入文件
  const apiMdPath = path.join(docsDir, 'api.md');
  await fs.writeFile(apiMdPath, markdown, 'utf8');

  console.log(`Generated API docs for ${componentName}`);
}

/**
 * 主函数
 */
async function main() {
  try {
    // 获取所有组件目录
    let componentDirs = await glob(`${SRC_DIR}/*/`, { ignore: IGNORE_DIRS.map((dir) => `${SRC_DIR}/${dir}/`) });

    // 如果组件 docs 目录存在,且 api.md 文件存在,则忽略
    componentDirs = componentDirs.filter((componentDir) => {
      // 如需启用过滤，可取消下方代码的注释
      const docsDir = path.join(componentDir, 'docs');
      if (fs.existsSync(docsDir) && fs.existsSync(path.join(docsDir, 'api.md'))) {
        console.log(`Skipping ${componentDir}: API docs already exists`);
        return false;
      }
      return true;
    });

    // 处理每个组件
    for (const componentDir of componentDirs) {
      await processComponent(componentDir.replace(/\/$/, '')); // 移除尾部斜杠
    }

    console.log('API docs generation completed!');
  } catch (error) {
    console.error('Error generating API docs:', error);
    process.exit(1);
  }
}

// 执行主函数
main();
