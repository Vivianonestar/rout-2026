import {
  Baby,
  BedDouble,
  CalendarDays,
  Camera,
  CheckCircle2,
  CloudSun,
  Compass,
  Download,
  MapPinned,
  MountainSnow,
  Plane,
  Printer,
  Sparkles,
  TrainFront,
  TreePine,
  Waves
} from "lucide-react";

const routeStops = [
  "阿姆斯特丹",
  "赫尔辛基",
  "北京",
  "呼和浩特",
  "中卫",
  "固原",
  "西安",
  "北京"
];

const itinerary = [
  {
    date: "7月25日",
    day: "周六",
    city: "阿姆斯特丹 → 赫尔辛基",
    type: "交通",
    icon: Plane,
    title: "出发，中转休息",
    plan: "从阿姆斯特丹出发，先飞到赫尔辛基。当天不安排正式游玩，把重点放在顺利出发、吃饭和睡眠。",
    kid: "给孩子准备飞机小玩具、耳机、零食和一套换洗衣服。",
    pace: "轻"
  },
  {
    date: "7月26日",
    day: "周日",
    city: "赫尔辛基 → 北京",
    type: "交通",
    icon: Plane,
    title: "抵达中国，酒店休整",
    plan: "从赫尔辛基飞北京。抵达后只做必要事项：入境、取行李、去酒店、简单吃饭。",
    kid: "不要安排景点，优先洗澡、补觉、恢复节奏。",
    pace: "轻"
  },
  {
    date: "7月27日",
    day: "周一",
    city: "北京",
    type: "城市适应",
    icon: TreePine,
    title: "倒时差和轻松北京",
    plan: "上午睡到自然醒，下午选择胡同、公园或商场轻松走走，晚上吃一顿舒服的北京菜。",
    kid: "这一天是缓冲日，不用追求打卡。",
    pace: "轻"
  },
  {
    date: "7月28日",
    day: "周二",
    city: "北京",
    type: "亲子室内",
    icon: Baby,
    title: "科技馆或自然博物馆",
    plan: "中国科技馆和国家自然博物馆二选一。上午进馆，中午或下午回酒店休息。",
    kid: "五岁半更适合互动、恐龙、机械和实验类内容，看 2-3 小时就很好。",
    pace: "中"
  },
  {
    date: "7月29日",
    day: "周三",
    city: "北京",
    type: "经典轻量",
    icon: Camera,
    title: "颐和园或故宫短线",
    plan: "如果想经典一点，可选故宫短线；如果想更松弛，选颐和园看水、坐船、散步。",
    kid: "避免正午户外，午后留酒店休息。",
    pace: "中"
  },
  {
    date: "7月30日",
    day: "周四",
    city: "北京 → 呼和浩特",
    type: "高铁",
    icon: TrainFront,
    title: "前往呼和浩特",
    plan: "坐高铁到呼和浩特。抵达后入住、吃饭、补给，不安排远途。",
    kid: "高铁当天给孩子留足零食和活动书。",
    pace: "轻"
  },
  {
    date: "7月31日",
    day: "周五",
    city: "呼和浩特",
    type: "博物馆",
    icon: Compass,
    title: "内蒙古博物院或自然博物馆",
    plan: "用半天认识草原、恐龙、动物和蒙古族文化，下午回酒店或附近吃饭。",
    kid: "给孩子设定寻找恐龙、马、狼、草原动物的小任务。",
    pace: "中"
  },
  {
    date: "8月1日",
    day: "周六",
    city: "呼和浩特",
    type: "儿童友好",
    icon: Baby,
    title: "儿童探索日",
    plan: "优先安排老牛儿童探索博物馆或类似儿童活动空间，让孩子真正放电。",
    kid: "这是孩子主场日，大人少安排其他任务。",
    pace: "中"
  },
  {
    date: "8月2日",
    day: "周日",
    city: "呼和浩特周边",
    type: "草原体验",
    icon: CloudSun,
    title: "近郊草原轻体验",
    plan: "选择车程不要太长的草原体验，看草地、马、蒙古包，傍晚前回城。",
    kid: "不追求很远很完整的草原线路，重点是新鲜感和轻松。",
    pace: "中"
  },
  {
    date: "8月3日",
    day: "周一",
    city: "呼和浩特",
    type: "慢日",
    icon: BedDouble,
    title: "休息、家人朋友和美食",
    plan: "安排洗衣、午睡、见人、吃烧麦或当地餐厅，给身体一个恢复日。",
    kid: "长途旅行中这种空白日很重要。",
    pace: "轻"
  },
  {
    date: "8月4日",
    day: "周二",
    city: "呼和浩特",
    type: "动物",
    icon: TreePine,
    title: "大青山野生动物园",
    plan: "上午或傍晚去动物园，避开最热时段，下午安排休息。",
    kid: "动物园通常比纯文化景点更稳定吸引五岁孩子。",
    pace: "中"
  },
  {
    date: "8月5日",
    day: "周三",
    city: "呼和浩特",
    type: "室内备选",
    icon: Sparkles,
    title: "伊利乳文化或室内轻松日",
    plan: "如果能预约，安排乳文化/工厂类参观；如果天气热，就换成商场、室内活动或咖啡休整。",
    kid: "有互动和观看流程的地方更适合孩子。",
    pace: "轻"
  },
  {
    date: "8月6日",
    day: "周四",
    city: "呼和浩特周边",
    type: "备用体验",
    icon: CloudSun,
    title: "草原体验备用日",
    plan: "前面的草原日如果因天气调整，可以放到今天；否则做轻松市区日。",
    kid: "保留弹性，不把每天塞满。",
    pace: "轻"
  },
  {
    date: "8月7日",
    day: "周五",
    city: "呼和浩特",
    type: "慢日",
    icon: BedDouble,
    title: "酒店、商场和补给",
    plan: "休息、洗衣、买路上用品，给中卫沙漠段做准备。",
    kid: "可以找儿童乐园、泳池或室内游乐。",
    pace: "轻"
  },
  {
    date: "8月8日",
    day: "周六",
    city: "呼和浩特",
    type: "收尾",
    icon: CheckCircle2,
    title: "呼和浩特收尾日",
    plan: "最后吃想吃的餐厅，整理行李，确认次日火车和中卫营地信息。",
    kid: "早点睡，为沙漠段留体力。",
    pace: "轻"
  },
  {
    date: "8月9日",
    day: "周日",
    city: "呼和浩特 → 中卫",
    type: "火车",
    icon: TrainFront,
    title: "前往中卫，入住沙漠营地",
    plan: "火车移动到中卫，入住沙漠 camping 第 1 晚，晚上看星空或营地活动。",
    kid: "沙子、星空和帐篷会是这趟旅行的大记忆点。",
    pace: "中"
  },
  {
    date: "8月10日",
    day: "周一",
    city: "中卫",
    type: "沙漠",
    icon: Waves,
    title: "沙坡头、黄河和沙漠",
    plan: "早晚体验沙漠和黄河项目，中午避暑休息，继续住沙漠营地第 2 晚。",
    kid: "注意防晒、防沙、补水，活动不要连续太久。",
    pace: "中"
  },
  {
    date: "8月11日",
    day: "周二",
    city: "中卫 → 固原",
    type: "交通",
    icon: TrainFront,
    title: "去固原，进入家乡段",
    plan: "从中卫到固原。晚上和家人吃饭，熟悉环境。",
    kid: "移动日尽量别再加景点。",
    pace: "轻"
  },
  {
    date: "8月12日",
    day: "周三",
    city: "固原",
    type: "家庭日",
    icon: BedDouble,
    title: "休整和家庭日",
    plan: "在固原慢下来，见家人，给孩子适应新环境的时间。",
    kid: "这天可以找附近公园或简单儿童活动。",
    pace: "轻"
  },
  {
    date: "8月13日",
    day: "周四",
    city: "固原",
    type: "博物馆",
    icon: Compass,
    title: "固原博物馆轻量版",
    plan: "上午看固原博物馆，午饭后休息。参观控制在 60-90 分钟。",
    kid: "用找马、找兵器、找动物的方式让孩子参与。",
    pace: "轻"
  },
  {
    date: "8月14日",
    day: "周五",
    city: "固原周边",
    type: "避暑自然",
    icon: MountainSnow,
    title: "六盘山或泾源短线",
    plan: "选短线、树荫、溪水和凉快的地方，不安排正式爬山。",
    kid: "只走孩子愿意走的距离，累了就撤。",
    pace: "中"
  },
  {
    date: "8月15日",
    day: "周六",
    city: "固原",
    type: "家庭日",
    icon: BedDouble,
    title: "家庭日和休息",
    plan: "不安排远途，留给家人聚餐、午睡、附近轻松走走。",
    kid: "连续旅行后需要这种无压力的一天。",
    pace: "轻"
  },
  {
    date: "8月16日",
    day: "周日",
    city: "固原周边",
    type: "二选一",
    icon: Camera,
    title: "须弥山石窟或火石寨",
    plan: "根据天气和孩子状态二选一。状态一般就改为市区休息，不硬去。",
    kid: "石窟对大人更有意思，孩子只当半天看大佛和山洞即可。",
    pace: "中"
  },
  {
    date: "8月17日",
    day: "周一",
    city: "固原",
    type: "弹性",
    icon: Sparkles,
    title: "周边轻松日",
    plan: "留给亲戚安排，或者做市区轻松活动。也可以补前面因天气取消的项目。",
    kid: "保持弹性比增加景点更重要。",
    pace: "轻"
  },
  {
    date: "8月18日",
    day: "周二",
    city: "固原",
    type: "收尾",
    icon: CheckCircle2,
    title: "收拾和最后聚餐",
    plan: "整理行李，确认去西安交通，晚上和家人聚餐。",
    kid: "早点睡，第二天移动。",
    pace: "轻"
  },
  {
    date: "8月19日",
    day: "周三",
    city: "固原 → 西安",
    type: "交通",
    icon: TrainFront,
    title: "去西安",
    plan: "从固原前往西安。抵达后入住，晚上只安排轻松吃饭或酒店附近散步。",
    kid: "不要在抵达当天加大唐不夜城这类人多项目。",
    pace: "轻"
  },
  {
    date: "8月20日",
    day: "周四",
    city: "西安",
    type: "经典亲子",
    icon: Camera,
    title: "兵马俑半日",
    plan: "上午或较早时间去兵马俑，下午回酒店休息。晚上只做简单吃饭。",
    kid: "小男孩通常会对士兵、战车和坑道有画面感。",
    pace: "中"
  },
  {
    date: "8月21日",
    day: "周五",
    city: "西安",
    type: "古城轻游",
    icon: MapPinned,
    title: "城墙、大雁塔和夜景轻量版",
    plan: "上午休息或室内，傍晚去城墙或大雁塔周边。大唐不夜城人多就短暂停留。",
    kid: "避开正午和过晚时间，保留体力。",
    pace: "中"
  },
  {
    date: "8月22日",
    day: "周六",
    city: "西安 → 北京",
    type: "高铁",
    icon: TrainFront,
    title: "回北京",
    plan: "坐高铁回北京，建议住机场或交通方便的位置，为国际航班做准备。",
    kid: "返程前一天不安排景点。",
    pace: "轻"
  },
  {
    date: "8月23日",
    day: "周日",
    city: "北京 → 赫尔辛基",
    type: "返程",
    icon: Plane,
    title: "国际返程第一段",
    plan: "从北京飞赫尔辛基。提前到机场，留足退税、托运和安检时间。",
    kid: "把最常用物品放随身包。",
    pace: "轻"
  },
  {
    date: "8月24日",
    day: "周一",
    city: "赫尔辛基 → 阿姆斯特丹",
    type: "到家",
    icon: Plane,
    title: "回到阿姆斯特丹",
    plan: "完成最后一段飞行，到家后给自己留一两天恢复时差。",
    kid: "回家当天不安排其他事情。",
    pace: "轻"
  }
];

const citySections = [
  {
    city: "北京",
    dates: "7月26日 - 7月30日",
    mood: "轻启动，倒时差，少量经典景点",
    notes: ["科技馆/自然博物馆优先", "故宫或颐和园二选一", "每天保留午休"]
  },
  {
    city: "呼和浩特",
    dates: "7月30日 - 8月9日",
    mood: "草原文化、动物、儿童探索和慢生活",
    notes: ["博物馆半天即可", "近郊草原轻体验", "安排洗衣和补给日"]
  },
  {
    city: "中卫",
    dates: "8月9日 - 8月11日",
    mood: "沙漠 camping 和黄河记忆点",
    notes: ["早晚玩沙", "中午避暑", "防晒防沙补水"]
  },
  {
    city: "固原",
    dates: "8月11日 - 8月19日",
    mood: "家乡停留，周边短线，不硬爬山",
    notes: ["六盘山选短线", "石窟/火石寨二选一", "家庭日比景点更重要"]
  },
  {
    city: "西安",
    dates: "8月19日 - 8月22日",
    mood: "短而亮的亲子收尾",
    notes: ["兵马俑半天", "城墙傍晚去", "人多就撤"]
  }
];

const practicalTips = [
  "暑假户外活动尽量放在上午或傍晚，中午留给午睡、酒店和室内。",
  "五岁半孩子每天一个主活动就够了，移动日不加景点。",
  "故宫、科技馆、博物馆、儿童馆、兵马俑等项目后续按开放日和预约规则再确认。",
  "呼和浩特和固原都留出弹性日，方便见家人、调整天气、洗衣和恢复体力。",
  "沙漠段单独准备防晒帽、墨镜、儿童防晒、补水用品和防沙袋。"
];

function App() {
  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "2026 暑假中国行",
        text: "北京、呼和浩特、中卫、固原、西安的一家三口旅行计划",
        url: window.location.href
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert("链接已复制");
    }
  };

  return (
    <main>
      <section className="hero">
        <img
          className="heroImage"
          src="/assets/china-family-route-hero.png"
          alt="一家三口从北京到草原、沙漠和西安的旅行插画"
        />
        <div className="heroShade" />
        <nav className="topbar" aria-label="页面导航">
          <a href="#route">路线</a>
          <a href="#cities">城市</a>
          <a href="#days">每日</a>
          <a href="#tips">提醒</a>
        </nav>
        <div className="heroContent">
          <p className="eyebrow">Family Summer Trip · July 25 - August 24, 2026</p>
          <h1>2026 暑假中国行</h1>
          <p className="heroLead">
            一家三口从欧洲出发，轻轻落地北京，穿过草原和沙漠，在固原留给家乡时间，再用西安收一个漂亮的尾。
          </p>
          <div className="heroActions">
            <button type="button" onClick={handleShare} aria-label="分享当前旅行计划链接">
              <Download size={18} />
              分享链接
            </button>
            <button type="button" onClick={() => window.print()} aria-label="打印旅行计划">
              <Printer size={18} />
              打印
            </button>
          </div>
        </div>
      </section>

      <section className="intro" id="route">
        <div>
          <p className="sectionKicker">路线总览</p>
          <h2>不是赶路，是一段有喘息的家庭旅行</h2>
        </div>
        <div className="routeStrip" aria-label="旅行路线">
          {routeStops.map((stop, index) => (
            <div className="routeStop" key={`${stop}-${index}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{stop}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="stats" aria-label="旅行摘要">
        <div>
          <CalendarDays size={22} />
          <strong>31 天</strong>
          <span>含国际往返和中转</span>
        </div>
        <div>
          <TrainFront size={22} />
          <strong>4 段国内移动</strong>
          <span>北京、呼和浩特、中卫、固原、西安串联</span>
        </div>
        <div>
          <Baby size={22} />
          <strong>五岁半友好</strong>
          <span>每天一个主活动，避免硬爬山</span>
        </div>
        <div>
          <CloudSun size={22} />
          <strong>暑假节奏</strong>
          <span>早晚户外，中午避暑休息</span>
        </div>
      </section>

      <section className="citySection" id="cities">
        <div className="sectionHeader">
          <p className="sectionKicker">城市分段</p>
          <h2>每一站的角色都不一样</h2>
        </div>
        <div className="cityGrid">
          {citySections.map((section) => (
            <article className="cityCard" key={section.city}>
              <p>{section.dates}</p>
              <h3>{section.city}</h3>
              <strong>{section.mood}</strong>
              <ul>
                {section.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="timelineSection" id="days">
        <div className="sectionHeader">
          <p className="sectionKicker">每日计划</p>
          <h2>一天一个主活动，给孩子和大人都留余地</h2>
        </div>
        <div className="timeline">
          {itinerary.map((item) => {
            const Icon = item.icon;
            return (
              <article className="dayCard" key={`${item.date}-${item.city}`}>
                <div className="dayDate">
                  <span>{item.date}</span>
                  <small>{item.day}</small>
                </div>
                <div className="dayBody">
                  <div className="dayMeta">
                    <span className={`pace pace-${item.pace === "中" ? "medium" : "light"}`}>
                      {item.pace}节奏
                    </span>
                    <span>{item.type}</span>
                  </div>
                  <div className="dayTitle">
                    <Icon size={22} />
                    <div>
                      <p>{item.city}</p>
                      <h3>{item.title}</h3>
                    </div>
                  </div>
                  <p>{item.plan}</p>
                  <div className="kidNote">
                    <Baby size={17} />
                    <span>{item.kid}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="tips" id="tips">
        <div>
          <p className="sectionKicker">亲子提醒</p>
          <h2>把体力用在真正值得记住的地方</h2>
        </div>
        <div className="tipList">
          {practicalTips.map((tip) => (
            <div className="tip" key={tip}>
              <CheckCircle2 size={20} />
              <p>{tip}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
