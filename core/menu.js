// 应用菜单
const {
  Menu,
  BrowserWindow
} = require('electron')

// 创建菜单
function createMenu() {
  const template = [{
      label: '打开网页端',
      submenu: [{
          label: 'Vercel部署(需要VPN)',
          click: async () => {
            const {
              shell
            } = require('electron')
            // 使用系统默认浏览器打开页面
            await shell.openExternal('https://jdk-docs-git-main-liyang-it.vercel.app/')
          }
        },
        {
          label: 'Vercel部署(国内DNS解析)',
          click: async () => {
            const {
              shell
            } = require('electron')
            // 使用系统默认浏览器打开页面
            await shell.openExternal('https://jdk.vercel.liyangme.top/')
          }
        }
      ],
    },
    {
      label: '快捷页面跳转',
      submenu: [{
        label: '首页',
        click: async () => {
          // 调用全局窗口数组获取主窗口,使用唯一标识获取
          const win = global.sharedData.wins.find(f => f.isKey == 'main')
          // 加载指定页面
          win.loadFile('index.html')
        }
      },
      {
        label: 'JDK8',
        click: async () => {
          // 调用全局窗口数组获取主窗口,使用唯一标识获取
          const win = global.sharedData.wins.find(f => f.isKey == 'main')
          // 加载指定页面
          win.loadFile('./jdk8/index.html')
        }
      },{
        label: 'JDK9',
        click: async () => {
          // 调用全局窗口数组获取主窗口,使用唯一标识获取
          const win = global.sharedData.wins.find(f => f.isKey == 'main')
          // 加载指定页面
          win.loadFile('./jdk9/index.html')
        }
      },{
        label: 'JDK11',
        click: async () => {
          // 调用全局窗口数组获取主窗口,使用唯一标识获取
          const win = global.sharedData.wins.find(f => f.isKey == 'main')
          // 加载指定页面
          win.loadFile('./jdk11/index.html')
        }
      }]
    },
    {
      label: '窗口',
      submenu: [{
          label: '最小化',
          accelerator: 'CmdOrCtrl+M',
          role: 'minimize'
        },
        {
          label: '关闭',
          accelerator: 'CmdOrCtrl+W',
          role: 'close'
        }
      ]
    }
  ]
  const menu = Menu.buildFromTemplate(template)
  Menu.setApplicationMenu(menu) // 设置主菜单栏的菜单  
}
module.exports = {
  createMenu
}