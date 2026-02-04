#!/usr/bin/env node
/**
 * Session Start Hook v2.0
 * 会话开始时触发，显示项目信息和可用工具
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function getGitInfo() {
  try {
    const branch = execSync('git branch --show-current', {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore']
    }).trim();
    const status = execSync('git status --porcelain', {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore']
    });
    const changedFiles = status.split('\n').filter(Boolean).length;
    return { branch, changedFiles };
  } catch {
    return { branch: 'unknown', changedFiles: 0 };
  }
}

function countFiles(dir, ext) {
  // Windows 兼容性 - 暂时禁用文件统计
  return 0;
}

function main() {
  const gitInfo = getGitInfo();

  const welcomeMessage = `
╔══════════════════════════════════════════════════════════════════════════════╗
║                       🚀 AI Agent Skills                            ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  🌿 分支: ${gitInfo.branch.padEnd(20)}  📝 变更文件: ${String(gitInfo.changedFiles).padEnd(15)}║
╠══════════════════════════════════════════════════════════════════════════════╣
║  🛠️ 技术栈                                                                    ║
║  后端: FastAPI + SQLModel + MySQL + MinIO + LangGraph                        ║
║  前端: Vue 3 + Element Plus + Vuex + TailwindCSS                             ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  📋 可用工具                                                                  ║
║  ─────────────────────────────────────────────────────────────────────────   ║
║  Commands (14个)  │ /dev /crud /check /review /security /perf /deploy ...    ║
║  Skills (36个)    │ 自动激活，基于关键词匹配                                  ║
║  SubAgents (11个) │ /agent <name> 调用，独立上下文                            ║
║  MCP (10个)       │ GitHub、MySQL、PostgreSQL、Filesystem ...                 ║
║  Plugins (10个)   │ playwright、code-review、frontend-design ...             ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  ⚡ 快速开始                                                                  ║
║  ─────────────────────────────────────────────────────────────────────────   ║
║  /dev <需求>        智能开发流程（需求→设计→开发→测试）                       ║
║  /crud <模块>       一键生成 CRUD 代码                                        ║
║  /review            代码审查（支持 --mode security/full）                     ║
║  /agent <name>      调用专业 SubAgent                                         ║
╚══════════════════════════════════════════════════════════════════════════════╝
`;

  console.log(welcomeMessage);
  process.exit(0);
}

main();
