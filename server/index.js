import express from 'express';
import cors from 'cors';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const siteContent = {
  site: {
    nav: [
      { path: '/', label: '首页' },
      { path: '/about', label: '品牌历程' },
      { path: '/products', label: '产品中心' },
      { path: '/technology', label: '核心科技' },
      { path: '/contact', label: '联系我们' }
    ],
    external: {
      label: 'CN',
      url: 'https://www.nanfu.com/'
    },
    footer: {
      logo: 'NANFU Global',
      copyright: 'NANFU Battery. All rights reserved.'
    }
  },
  pages: {
    home: {
      hero: {
        brandTag: '南孚电池 · 连续31年全国销量领先',
        titleHighlight: '聚能环科技',
        titleSuffix: '驱动持久动力',
        subtitle: '拥有220件创新专利，全球最大的碱性电池单体工厂，以科技成就民族品牌。',
        scrollText: '向下滑动探索'
      },
      overview: {
        kicker: 'NANFU BATTERY',
        title: '民族品牌的科技跃迁',
        desc: '从 1989 年成立至今，南孚凭借对技术的极致追求，连续31年全国销量领先。我们不仅是中国电池市场的领导者，更是智能时代全品类电源解决方案的提供商。',
        cards: [
          { year: '1989', title: '品牌建立', desc: '南平南孚电池有限公司成立，奠定中国碱性电池工业基因。' },
          { year: '2002', title: '聚能环诞生', desc: '首创“聚能环”科技，一举打破外资技术垄断，成为国民电池代名词。' },
          { year: '2024', title: '全矩阵发展', desc: '聚能环4代、传应纽扣电池、丰蓝1号、TENAVOLTS 共同构建多品类矩阵。' }
        ]
      },
      performanceChips: [
        '连续31年销量领先',
        '220件创新专利',
        '10年长效保质期',
        '全新聚能环4代技术'
      ],
      power: {
        kicker: 'CORE TECHNOLOGY',
        title: '聚能环4代 突破电量极限',
        desc: '采用高密度聚能材料与抗老化新型密封圈，防腐镀镍精钢外壳，电量大幅提升，专为智能时代高耗能设备打造，10年长效锁电。',
        action: { text: '查看全系产品', to: '/products' },
        cards: [
          { index: '01', title: '高能正极环', desc: '融合精导石墨和高比表面锌粉，增加有效反应面积，降低放电过程损耗。' },
          { index: '02', title: '金刚防腐外壳', desc: '采用防腐镀镍精钢外壳与抗老化密封圈，双重防漏液，保护您的贵重电器。' },
          { index: '03', title: '高密度聚能', desc: '突破结构限制，0.16mm极薄钢壳内填充更多高密度活性材料，持久输出。' }
        ]
      },
      applications: {
        kicker: 'SCENARIOS',
        title: '全场景电源解决方案',
        desc: '从碱性电池到燃气灶专用电池、从物联网纽扣电池到可充电锂电池，南孚为您生活的每一个角落提供源源不断的动力。',
        items: ['智能门锁', '汽车钥匙', '燃气灶具', '游戏手柄', '无线鼠标', '智能秤']
      },
      productFamilies: {
        kicker: 'PRODUCT FAMILIES',
        title: '从国民电池到多品类电源矩阵',
        desc: '结合国内官网产品中心与国际站品牌叙事，南孚逐步形成覆盖消费电池、厨房专用、物联网微型电源与可充电锂电的完整家族。',
        cards: [
          {
            brand: 'NANFU',
            title: '消费电池主力矩阵',
            desc: '围绕聚能环技术持续升级，覆盖家庭常备、高耗能与长续航等核心消费场景。',
            tags: ['聚能环', '家庭常备', '高耗能设备']
          },
          {
            brand: '丰蓝1号',
            title: '厨房专用电池方案',
            desc: '针对燃气灶高温高湿环境研发，强化点火效率、防漏液与稳定输出表现。',
            tags: ['燃气灶', '抗高温', '4500次点火']
          },
          {
            brand: '传应',
            title: '智能感应微型电源',
            desc: '面向汽车钥匙、智能秤与传感设备，突出超导石墨烯、高脉冲与长时待机能力。',
            tags: ['CR2032', '物联网', '智能家居']
          },
          {
            brand: 'TENAVOLTS',
            title: '高性能可充电锂电',
            desc: '主打 1.5V 全程恒压、快速充电与高循环寿命，适合外设与数码设备反复使用。',
            tags: ['1.5V恒压', '快充', '1000次循环']
          }
        ]
      },
      trust: {
        kicker: 'PERFORMANCE HISTORY',
        title: '关键节点，构成南孚的长期领先',
        desc: '从前身工厂成立，到中国首条碱性电池生产线、聚能环技术面世，再到国际化扩展，品牌叙事与技术实力始终同步增长。',
        cards: [
          { label: '品牌起点', value: '1954', note: '前身福州电池厂成立' },
          { label: '首条产线', value: '1990', note: '中国首条碱性电池生产线' },
          { label: '技术里程碑', value: '2002', note: '聚能环科技正式推出' },
          { label: '国际化节点', value: '2023', note: '第四代聚能环进入国际市场' }
        ]
      },
      bridge: {
        kicker: 'EXPLORE MORE',
        title: '把首页浏览继续延展为更完整的品牌体验',
        desc: '首页先建立品牌印象，再把用户引向历程、产品与服务支持页面，让内容链路更完整，也补足原先中后段的信息承接。',
        cards: [
          {
            kicker: 'HISTORY',
            title: '从制造起点到品牌跃迁',
            desc: '把时间线里的关键年份、技术节点和市场突破串联起来，快速理解南孚为什么能形成长期领先。',
            to: '/about',
            action: '查看完整历程'
          },
          {
            kicker: 'PRODUCTS',
            title: '多品牌矩阵覆盖多元场景',
            desc: '从聚能环、丰蓝1号到传应与 TENAVOLTS，首页之外还能继续深入每一条产品线的定位与卖点。',
            to: '/products',
            action: '进入产品中心'
          },
          {
            kicker: 'SERVICE',
            title: '渠道、服务与合作线索',
            desc: '继续衔接服务支持、在线商城和品牌合作入口，让首页承接浏览、咨询与转化需求。',
            to: '/contact',
            action: '联系南孚团队'
          }
        ]
      },
      cta: {
        kicker: 'LEADING BRAND',
        title: '以创新科技，铸就民族品牌骄傲',
        desc: '从中国第一到走向世界，南孚电池始终秉承“以人为本，科技创新”的理念，不断突破电池性能极限。',
        actions: [
          { text: '了解品牌历程', to: '/about', type: 'primary' },
          { text: '探索核心科技', to: '/technology', type: 'secondary' }
        ]
      }
    },
    about: {
      header: {
        titlePrefix: '推动中国',
        titleHighlight: '碱性电池',
        titleSuffix: '的发展',
        subtitle: '南孚的发展史就是中国碱性电池的进化史。'
      },
      milestones: {
        kicker: 'PERFORMANCE HISTORY',
        title: '把品牌历程转化为消费者可感知的信任',
        desc: '国际站强调“发展史即中国碱性电池的发展史”，国内官网则把品牌、产品、渠道与服务整合为完整体系，这两条叙事在此汇合为更清晰的品牌认知。',
        cards: [
          { label: '品牌源头', value: '1954', desc: '前身福州电池厂成立，构成南孚制造能力与工业体系的起点。' },
          { label: '行业突破', value: '1990', desc: '中国首条碱性电池生产线落地，推动本土产业进入新阶段。' },
          { label: '技术命名', value: '2002', desc: '聚能环技术正式推出，成为南孚长期领先的重要品牌资产。' },
          { label: '全球拓展', value: '2023', desc: '国际站启用后，品牌以更完整的技术叙事走向全球市场。' }
        ]
      },
      brandValues: {
        kicker: 'BRAND VALUES',
        title: '从历史优势，延伸到今天的品牌表达',
        items: [
          '以制造能力支撑长期稳定品质',
          '以技术命名形成消费者认知资产',
          '以多品牌矩阵覆盖不同用电场景',
          '以国际化表达延展中国品牌影响力'
        ]
      },
      timeline: {
        kicker: 'PERFORMANCE HISTORY',
        titlePrefix: '能量的',
        titleHighlight: '进化',
        desc: '从制造起点、技术命名到多品类矩阵成型，南孚的成长路径既是品牌历程，也是一条中国电池产业能力持续升级的轨迹。',
        stageSummary: [
          { title: '制造积累', desc: '从工厂时代开始沉淀材料、产线与质量体系。' },
          { title: '技术命名', desc: '把“聚能环”做成消费者心智里的技术资产。' },
          { title: '矩阵扩展', desc: '从消费电池走向厨房、物联与可充电锂电。' }
        ],
        historyData: [
          { year: '1954', label: '制造源点', title: '福州电池厂成立，构成南孚制造底盘', description: '从地方电池工业起步，积累起电池制造、供应体系与产业经验，为后续品牌化发展奠定根基。' },
          { year: '1990', label: '行业突破', title: '中国首条碱性电池生产线投入建设', description: '南孚率先把碱性电池能力带入本土产业链，让中国市场开始拥有更成熟的高性能消费电池制造基础。' },
          { year: '1993', label: '绿色升级', title: '中国首条无汞生产线落地', description: '更环保的制造标准开始成型，品牌在性能与环保两条主线上同步推进，逐步建立品质心智。' },
          { year: '1997', label: '市场领先', title: '成为中国碱性电池市场领导品牌', description: '南孚在激烈竞争中建立领先地位，也让“国民电池”这层认知逐渐转化为大众消费习惯。' },
          { year: '2002', label: '技术命名', title: '聚能环技术正式推出', description: '整合多项研发成果后，南孚把核心技术具象化为消费者可感知、可记忆的品牌符号。' },
          { year: '2003', label: '资本合作', title: '美国吉列入股南孚', description: '全球资本的进入进一步放大了南孚的产业影响力，也推动品牌进入更高维度的市场协同阶段。' },
          { year: '2005', label: '国际体系', title: '随吉列并入宝洁体系', description: '品牌在全球消费品体系中获得更广阔的视野，制造、渠道与品牌运营能力持续进化。' },
          { year: '2016', label: '竞争拐点', title: '以产品性能重塑中国市场格局', description: '南孚凭借更强的产品表现改变竞争格局，证明中国本土品牌也能在高性能电池市场建立统治力。' },
          { year: '2019', label: '二代升级', title: '第二代聚能环强化中国技术优势', description: '技术迭代不只服务单次营销，而是持续把材料、结构与损耗控制能力转化为真实体验差异。' },
          { year: '2021', label: '三代跃迁', title: '第三代聚能环打造更耐用产品力', description: '品牌围绕更耐用、更稳定的电量体验继续深化技术表达，也进一步巩固消费者长期信赖。' },
          { year: '2023', label: '全球表达', title: '第四代聚能环随国际化叙事进入全球市场', description: '以“中国第一电池品牌”的身份向国际市场输出完整的技术故事和品牌认知，开启全球化新阶段。' },
          { year: '2024', label: '矩阵成型', title: '多品牌、多场景电源矩阵进一步完善', description: '传应、丰蓝1号、TENAVOLTS 等品牌协同发展，南孚从单一品类领先者成长为综合电源方案品牌。' }
        ]
      }
    },
    products: {
      header: {
        titlePrefix: '卓越产品',
        titleHighlight: '矩阵',
        subtitle: '为您提供更持久、更安全、更环保的电力解决方案。'
      },
      overview: {
        kicker: 'PRODUCT PORTFOLIO',
        title: '以场景划分产品，以技术支撑体验',
        desc: '参考南孚官网产品中心的品牌分类方式，当前产品矩阵由南孚、丰蓝、传应与 TENAVOLTS 共同构成，覆盖从家庭日用到智能设备的多元供电需求。',
        cards: [
          { name: '南孚', desc: '覆盖日常消费电池主流需求，强调容量、耐力与国民认知度。', points: ['聚能环系列', '5号 / 7号', '家庭常备'] },
          { name: '丰蓝', desc: '围绕厨房能源场景延展，强化高温高湿环境下的专用表现。', points: ['燃气灶专用', '抗高温', '防漏液'] },
          { name: '传应', desc: '面向物联网与感应设备，突出脉冲电流和长期在线稳定性。', points: ['CR2032', '石墨烯', '智能感应'] },
          { name: 'TENAVOLTS', desc: '高性能可充电锂电方案，突出恒压、快充与长循环寿命。', points: ['1.5V恒压', '2775mWh', '1000次循环'] }
        ]
      },
      categories: [
        { id: 'all', name: '全部产品' },
        { id: 'alkaline', name: '碱性电池' },
        { id: 'specialty', name: '专用电池' },
        { id: 'iot', name: '物联电池' },
        { id: 'rechargeable', name: '充电电池' }
      ],
      categorySummaries: {
        all: '覆盖消费电池、厨房专用、物联纽扣与可充电锂电四大主线。',
        alkaline: '以聚能环系列为核心，适合家庭常备与高频耗电设备。',
        specialty: '专注专用环境解决方案，强调稳定点火与设备保护。',
        iot: '服务汽车钥匙、智能感应与低功耗设备的微型电源需求。',
        rechargeable: '针对高性能外设与数码设备，强调恒压输出与循环使用。'
      },
      labels: {
        loading: '加载产品中...',
        loadError: '加载产品失败，请确保后端服务正在运行。',
        application: '适用场景：'
      },
      shopping: {
        kicker: 'ONLINE CHANNELS',
        title: '延续官网“在线商城”逻辑',
        desc: '如果后续要继续补足购买链路，这里可以顺滑衔接官方电商渠道与产品详情页。',
        channels: ['天猫商城', '京东商城', '苏宁易购', '拼多多商城']
      }
    },
    technology: {
      hero: {
        kicker: 'MANUFACTURING POWER',
        titlePrefix: '世界领先的',
        titleHighlight: '制造工艺',
        desc: '探索全球最大的碱性电池单体工厂，见证每一节南孚电池背后的精密制造与创新实力。'
      },
      factory: {
        rank: 'No.1',
        title: '全球最大的碱性电池单体工厂',
        descPrefix: '拥有年产',
        highlightValue: '33亿',
        descSuffix: '节电池的超级产能，满足全球持续增长的能源需求。'
      },
      qualityStats: [
        { value: '33', suffix: '亿', label: '年产能表达' },
        { value: '220', suffix: '+', label: '创新专利积累' },
        { value: '10', suffix: '年', label: '长效锁电能力' }
      ],
      features: [
        {
          title: '聚能环4代科技',
          items: ['高能正极环融合精导石墨', '高比表面锌粉增加反应面积', '降低放电损耗，10年长效聚能']
        },
        {
          title: '防腐防漏液技术',
          items: ['抗老化新型密封圈设计', '防腐镀镍精钢外壳，耐用升级', '双重防漏液，全面保护昂贵电器']
        },
        {
          title: '石墨烯超导技术',
          items: ['传应纽扣电池专研黄金底结构', '超强脉冲电力，瞬间释放大电流', '专为物联网与智能家居设备定制']
        }
      ],
      process: {
        kicker: 'TECH SYSTEM',
        title: '从材料、结构到场景的三层技术逻辑',
        desc: '国际站强调制造实力，国内官网则更突出聚能环、丰蓝、传应与 TENAVOLTS 的产品表达。这里把二者合并为更清晰的技术体系说明。',
        cards: [
          { title: '材料体系升级', desc: '围绕高密度活性材料、导电体系与密封结构持续优化基础性能。', meta: '容量 / 损耗 / 稳定性' },
          { title: '结构与防护协同', desc: '通过防腐镀镍精钢外壳、抗老化密封圈与防漏液结构提升安全边界。', meta: '外壳 / 密封 / 防漏液' },
          { title: '场景化产品延展', desc: '从消费电池延展到燃气灶、纽扣电池与可充电锂电，形成差异化技术应用。', meta: '厨房 / 物联 / 充电锂电' }
        ]
      }
    },
    contact: {
      header: {
        titleHighlight: '联系',
        titleSuffix: '我们',
        subtitle: '我们很乐意听取您的意见'
      },
      info: {
        title: '保持联系',
        items: [
          { icon: '📞', title: '电话', value: '(0086)-599-873 3158' },
          { icon: '✉️', title: '邮箱', value: 'nanfuglobal@nanfu.com' },
          { icon: '📍', title: '地址 (上海)', value: '中国上海市徐汇区宜州路188号华鑫慧享城B8栋15楼' },
          { icon: '📍', title: '地址 (福建)', value: '中国福建省南平市工业路109号' }
        ]
      },
      form: {
        title: '留言',
        desc: '如果您对我们的品牌/产品感兴趣并想了解更多详情，请在此留言。',
        labels: {
          name: '姓名',
          email: '邮箱',
          message: '留言内容'
        },
        placeholders: {
          name: '您的姓名',
          email: 'your.email@example.com',
          message: '我们能为您提供什么帮助？'
        },
        submitText: '提交留言',
        sendingText: '发送中...',
        successFallback: '留言提交成功',
        errorFallback: '提交失败，请稍后重试。'
      },
      support: {
        kicker: 'SERVICE SUPPORT',
        title: '把品牌沟通、产品咨询与购买线索集中起来',
        desc: '参考国内官网“服务支持 + 在线商城”的信息结构，这里补充常见联系场景与渠道占位，方便后续继续接入真实客服或商城链接。',
        topics: ['品牌合作与渠道咨询', '产品参数与适配建议', '出口与 OEM 业务沟通', '售后与使用问题反馈'],
        channels: ['天猫商城', '京东商城', '苏宁易购', '拼多多商城']
      }
    }
  }
}

const products = [
  {
    id: 1,
    category: 'alkaline',
    brandName: 'NANFU',
    name: '南孚聚能环5代碱性电池',
    tagline: '立体扩容，容量更大更耐用',
    model: '5号 / 7号',
    description: '南孚主力消费电池系列，聚焦超大容量、超强耐力与超低损耗表现，适配家庭高频高耗能设备。',
    features: [
      { title: '立体扩容', desc: '在相同体积下装入更多高密度活性材料，容量更大。' },
      { title: '超低损耗', desc: '优化放电路径与材料配比，深度释放每一丝电量。' },
      { title: '耐久输出', desc: '为遥控器、玩具、鼠标等高频使用设备提供持久电力。' }
    ],
    specs: [
      { label: '产品型号', value: '5号 / 7号' },
      { label: '核心卖点', value: '超大容量 / 超强耐力 / 超低损耗' },
      { label: '适合设备', value: '遥控器、玩具、无线鼠标、门锁' }
    ],
    application: '智能门锁、无线鼠标键盘、电动玩具、遥控器',
    scenes: ['家庭常备', '高频耗电', '长时续航'],
    imageType: 'alkaline'
  },
  {
    id: 2,
    category: 'specialty',
    brandName: '丰蓝1号',
    name: '丰蓝1号 燃气灶专用电池',
    tagline: '专门针对燃气灶高温高湿环境研发',
    model: '1号',
    description: '丰蓝系列针对厨房高温、高湿、油烟环境开发，强调快速点火、防漏液与耐腐蚀表现。',
    features: [
      { title: '高温更耐用', desc: '专为灶台附近高温环境打造，稳定支持日常点火。' },
      { title: '点火次数高', desc: '官方信息显示点火次数可达 4500 次。' },
      { title: '多重防护', desc: '兼顾防爆、防漏液、防生锈与无汞环保表现。' }
    ],
    specs: [
      { label: '产品型号', value: '1号' },
      { label: '厨房适配', value: '高温 / 高湿 / 油烟环境' },
      { label: '重点优势', value: '4500次点火 / 防漏液 / 抗高温' }
    ],
    application: '各品牌家用燃气灶、燃气热水器',
    scenes: ['厨房环境', '快速点火', '长期待机'],
    imageType: 'fenglan'
  },
  {
    id: 3,
    category: 'iot',
    brandName: '传应',
    name: '传应超导石墨烯大容量纽扣电池',
    tagline: '超导石墨烯，一颗用三年',
    model: 'CR2032',
    description: '传应面向智能感应与物联网设备，采用超导石墨烯与大容量扩容仓结构，兼顾脉冲电流和长期续航。',
    features: [
      { title: '超导石墨烯', desc: '导电更快，适配智能感应与瞬时脉冲输出。' },
      { title: '240mAh容量', desc: '大容量扩容仓结构，提升单颗纽扣电池续航。' },
      { title: '长期可靠', desc: '适合低功耗设备长期在线运行，响应稳定。' }
    ],
    specs: [
      { label: '产品型号', value: 'CR2032' },
      { label: '产品简介', value: '黑科技石墨烯，导电快，遥控持久感应' },
      { label: '核心数据', value: '240mAh 大容量' }
    ],
    application: '汽车钥匙、防丢器、智能体脂秤、温湿度计',
    scenes: ['汽车钥匙', '感应设备', '智能家居'],
    imageType: 'chuanying'
  },
  {
    id: 4,
    category: 'rechargeable',
    brandName: 'TENAVOLTS',
    name: 'TENAVOLTS 新一代锂电池',
    tagline: '2775mWh强大能量，1.5V全程恒压',
    model: '5号',
    description: 'TENAVOLTS 面向高性能可充电市场，主打恒压输出、快速充电与高循环寿命，兼顾动力与环保性。',
    features: [
      { title: '1.5V全程恒压', desc: '在主要工作区间内保持稳定电压输出，动力更足。' },
      { title: '1.8小时快充', desc: '快速补能，缩短等待时间，适合高频重复使用。' },
      { title: '1000次循环', desc: '兼顾长期使用成本与环保需求。' }
    ],
    specs: [
      { label: '产品型号', value: '5号' },
      { label: '能量参数', value: '2775mWh' },
      { label: '附加优势', value: 'USB便捷充电 / 6项发明专利' }
    ],
    application: 'VR/游戏主机手柄、KTV无线麦克风、强光手电',
    scenes: ['游戏外设', '无线麦克风', '便携数码'],
    imageType: 'tenavolts'
  }
];

// Routes
app.get('/api/content', (req, res) => {
  res.json({ success: true, data: siteContent });
});

app.get('/api/products', (req, res) => {
  res.json({ success: true, data: products });
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: '请完整填写姓名、邮箱和留言内容。' });
  }
  
  // In a real app, save to DB or send email
  console.log(`New message from ${name} (${email}): ${message}`);
  
  res.json({ success: true, message: '留言已收到，我们会尽快与您联系。' });
});

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});
