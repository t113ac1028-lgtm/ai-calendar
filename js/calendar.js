function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function safeEventKey(id){return encodeURIComponent(id).replace(/'/g,"%27");}

    // =====================================================================
    // 1. Constants, Palettes & Holiday Dictionary (2026–2028)
    // =====================================================================
    const STORAGE_KEY = CalendarStorage.key;
    let TODAY_STR = CalendarDates.today();

    const MONTH_NAMES_EN = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const MONTH_SHORT_EN = [
      'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
      'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'
    ];
    const DAY_NAMES_EN = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
    const DAY_NAMES_ZH = ['週一', '週二', '週三', '週四', '週五', '週六', '週日'];

    // Sticker colors for Week/Month events
    const STICKER_COLORS = {
      neonGreen: { name: '螢光綠貼片', bg: '#28F514', accent: '#0E9F00', text: '#111111', subText: '#143311' },
      magenta: { name: '洋紅粉貼片', bg: '#FF52D9', accent: '#B8008E', text: '#111111', subText: '#2E0A26' },
      electricBlue: { name: '電光藍貼片', bg: '#4D8BFF', accent: '#1849C6', text: '#111111', subText: '#0E1F4D' },
      brightYellow: { name: '亮黃色貼片', bg: '#FFEB14', accent: '#D69E00', text: '#111111', subText: '#332800' },
      mintGreen: { name: '薄荷綠貼片', bg: '#98FF98', accent: '#18A855', text: '#111111', subText: '#0D331B' },
      coralRed: { name: '珊瑚紅貼片', bg: '#FF5757', accent: '#C41616', text: '#111111', subText: '#2B0909' },
      slateGray: { name: '炭石灰貼片', bg: '#595D66', accent: '#111111', text: '#FFFFFF', subText: '#E5E7EB' },
    };

    // 12 Distinct Card-Deck & Puzzle-Block Themes (Matches Image 1 Wallet Colors & Image 2 Pastel-Neon Puzzle Blocks)
    const MONTH_DECK_THEMES = [
      { bg: '#F7FF5E', text: '#111111', accent: '#111111', badgeBg: '#111111', badgeText: '#F7FF5E', motif: 'circles' }, // JAN - Lemon Lime
      { bg: '#95E18A', text: '#111111', accent: '#0F172A', badgeBg: '#0F172A', badgeText: '#95E18A', motif: 'stripes' }, // FEB - Fresh Green
      { bg: '#B8F2E6', text: '#0F172A', accent: '#0F172A', badgeBg: '#0F172A', badgeText: '#B8F2E6', motif: 'dots' },    // MAR - Soft Mint
      { bg: '#B4B8F8', text: '#111111', accent: '#1E1B4B', badgeBg: '#1E1B4B', badgeText: '#B4B8F8', motif: 'circles' }, // APR - Periwinkle
      { bg: '#E5E3DC', text: '#111111', accent: '#E84C2B', badgeBg: '#E84C2B', badgeText: '#FFFFFF', motif: 'triple' },  // MAY - Warm Stone + Red Circles (Image 1 Hero!)
      { bg: '#6BB8FF', text: '#0F172A', accent: '#0F172A', badgeBg: '#0F172A', badgeText: '#6BB8FF', motif: 'stripes' }, // JUN - Sky Blue (Image 2)
      { bg: '#F9D5E5', text: '#0F172A', accent: '#0F172A', badgeBg: '#0F172A', badgeText: '#F9D5E5', motif: 'dots' },    // JUL - Blush Pink (Image 2)
      { bg: '#FF5B6E', text: '#111111', accent: '#111111', badgeBg: '#111111', badgeText: '#FFFFFF', motif: 'circles' }, // AUG - Watermelon Coral
      { bg: '#94A3B8', text: '#0F172A', accent: '#0F172A', badgeBg: '#0F172A', badgeText: '#FFFFFF', motif: 'stripes' }, // SEP - Cool Slate
      { bg: '#B86BFF', text: '#111111', accent: '#111111', badgeBg: '#111111', badgeText: '#F7FF5E', motif: 'triple' },  // OCT - Electric Violet
      { bg: '#FF66D8', text: '#111111', accent: '#111111', badgeBg: '#111111', badgeText: '#FFFFFF', motif: 'dots' },    // NOV - Bubblegum Magenta
      { bg: '#D2F832', text: '#0F172A', accent: '#0F172A', badgeBg: '#0F172A', badgeText: '#D2F832', motif: 'triple' },  // DEC - Acid Lime (Image 2 Hero!)
    ];

    const HOLIDAYS_2026_2028 = {
      '2026-01-01': '元旦 New Year',
      '2026-02-16': '除夕 CNY Eve',
      '2026-02-17': '春節 CNY',
      '2026-02-28': '和平紀念日',
      '2026-04-04': '兒童節',
      '2026-04-05': '清明節',
      '2026-05-01': '勞動節',
      '2026-06-19': '端午節',
      '2026-09-25': '中秋節',
      '2026-10-10': '國慶日',
      '2026-12-25': '聖誕節 Xmas',
      '2027-01-01': '元旦 New Year',
      '2027-02-05': '除夕 CNY Eve',
      '2027-02-06': '春節 CNY',
      '2027-02-28': '和平紀念日',
      '2027-04-04': '兒童節',
      '2027-04-05': '清明節',
      '2027-05-01': '勞動節',
      '2027-06-09': '端午節',
      '2027-09-15': '中秋節',
      '2027-10-10': '國慶日',
      '2027-12-25': '聖誕節 Xmas',
      '2028-01-01': '元旦 New Year',
      '2028-01-25': '除夕 CNY Eve',
      '2028-01-26': '春節 CNY',
      '2028-02-28': '和平紀念日',
      '2028-02-29': '閏日 Leap Day',
      '2028-04-04': '兒童/清明',
      '2028-05-01': '勞動節',
      '2028-05-28': '端午節',
      '2028-10-03': '中秋節',
      '2028-10-10': '國慶日',
      '2028-12-25': '聖誕節 Xmas',
    };

    const START_HOUR = 0;
    const END_HOUR = 24;
    const HOUR_HEIGHT = 60;

    // Varied monthly densities across 2026, 2027, 2028 so the Year Review Puzzle shows dramatic big/tall vs small/short blocks!
    const DEFAULT_SEED_EVENTS = [
      // === 2026 ===
      // JAN (2 events - compact)
      { id: 's-26-01a', date: '2026-01-08', startHour: 10, duration: 2, title: '開年策略會/Kickoff', colorKey: 'electricBlue', tilt: -0.8 },
      { id: 's-26-01b', date: '2026-01-22', startHour: 14, duration: 1.5, title: '供應商訪談/Vendor Sync', colorKey: 'brightYellow', tilt: 0.9 },
      // FEB (1 event - compact)
      { id: 's-26-02a', date: '2026-02-12', startHour: 11, duration: 2, title: '春節前封版/Pre-CNY Freeze', colorKey: 'coralRed', tilt: -0.7 },
      // MAR (4 events - medium)
      { id: 's-26-03a', date: '2026-03-05', startHour: 10, duration: 1.5, title: '春季設計衝刺/Spring Sprint', colorKey: 'neonGreen', tilt: 0.8 },
      { id: 's-26-03b', date: '2026-03-12', startHour: 15, duration: 2, title: '原型測試/User Lab', colorKey: 'magenta', tilt: -1.0 },
      { id: 's-26-03c', date: '2026-03-20', startHour: 13.5, duration: 2, title: '台北設計展/Design Expo', colorKey: 'electricBlue', tilt: 0.7 },
      { id: 's-26-03d', date: '2026-03-27', startHour: 16, duration: 1.5, title: 'Q1 覆盤會議/Q1 Retro', colorKey: 'mintGreen', tilt: -0.9 },
      // APR (2 events - compact)
      { id: 's-26-04a', date: '2026-04-10', startHour: 10.5, duration: 1.5, title: '品牌字體微調/Type Study', colorKey: 'brightYellow', tilt: 0.8 },
      { id: 's-26-04b', date: '2026-04-24', startHour: 14, duration: 2, title: '戶外寫生/Sketch Walk', colorKey: 'mintGreen', tilt: -0.8 },
      // MAY (6 events - large hero puzzle block!)
      { id: 's-26-05a', date: '2026-05-04', startHour: 9.5, duration: 1.5, title: '產品架構重構/Core Refactor', colorKey: 'electricBlue', tilt: -0.9 },
      { id: 's-26-05b', date: '2026-05-08', startHour: 14, duration: 2, title: '設計系統 2.0/DS v2.0', colorKey: 'magenta', tilt: 1.0 },
      { id: 's-26-05c', date: '2026-05-14', startHour: 11, duration: 1.5, title: '客戶提案彩排/Pitch Rehearsal', colorKey: 'brightYellow', tilt: -0.7 },
      { id: 's-26-05d', date: '2026-05-19', startHour: 15, duration: 2, title: '跨部門工作坊/Cross-Team', colorKey: 'neonGreen', tilt: 0.8 },
      { id: 's-26-05e', date: '2026-05-25', startHour: 10, duration: 1.5, title: '互動動效驗收/Motion QA', colorKey: 'coralRed', tilt: -1.1 },
      { id: 's-26-05f', date: '2026-05-29', startHour: 16, duration: 2, title: '五月慶功晚餐/Team Dinner', colorKey: 'mintGreen', tilt: 0.9 },
      // JUN (3 events - medium)
      { id: 's-26-06a', date: '2026-06-04', startHour: 10, duration: 1.5, title: '年中產品發表/Mid-Year Launch', colorKey: 'neonGreen', tilt: -0.8 },
      { id: 's-26-06b', date: '2026-06-15', startHour: 14, duration: 1.5, title: '數據指標檢視/Metrics Sync', colorKey: 'electricBlue', tilt: 0.9 },
      { id: 's-26-06c', date: '2026-06-26', startHour: 11, duration: 2, title: '夏日市集擺攤/Zine Booth', colorKey: 'magenta', tilt: -0.7 },
      // JUL (1 event - compact)
      { id: 's-26-07a', date: '2026-07-16', startHour: 13, duration: 2, title: '盛夏靈感充電日/Summer Offsite', colorKey: 'brightYellow', tilt: 0.8 },
      // AUG (4 events - medium)
      { id: 's-26-08a', date: '2026-08-06', startHour: 10, duration: 1.5, title: '秋季企劃啟動/Autumn Plan', colorKey: 'electricBlue', tilt: -0.9 },
      { id: 's-26-08b', date: '2026-08-14', startHour: 14.5, duration: 1.5, title: '插畫聯名討論/Collab Sync', colorKey: 'magenta', tilt: 1.0 },
      { id: 's-26-08c', date: '2026-08-21', startHour: 11, duration: 2, title: '前端效能優化/Perf Sprint', colorKey: 'mintGreen', tilt: -0.8 },
      { id: 's-26-08d', date: '2026-08-28', startHour: 16, duration: 1.5, title: '八月閱讀分享/Book Club', colorKey: 'slateGray', tilt: 0.7 },
      // SEP (2 events - compact)
      { id: 's-26-09a', date: '2026-09-10', startHour: 10, duration: 1.5, title: '包裝打樣確認/Print Proof', colorKey: 'coralRed', tilt: -0.8 },
      { id: 's-26-09b', date: '2026-09-22', startHour: 15, duration: 1.5, title: '中秋禮盒寄送/Gift Pack', colorKey: 'brightYellow', tilt: 0.9 },
      // OCT (5 events - large)
      { id: 's-26-10a', date: '2026-10-02', startHour: 10, duration: 2, title: '十月設計週/Design Week', colorKey: 'neonGreen', tilt: -0.9 },
      { id: 's-26-10b', date: '2026-10-12', startHour: 14, duration: 1.5, title: '品牌識別升級/Rebrand', colorKey: 'electricBlue', tilt: 0.8 },
      { id: 's-26-10c', date: '2026-10-19', startHour: 11, duration: 1.5, title: 'AI 助理內測/AI Beta Test', colorKey: 'magenta', tilt: -1.0 },
      { id: 's-26-10d', date: '2026-10-25', startHour: 15.5, duration: 2, title: '用戶訪談整理/UX Insights', colorKey: 'mintGreen', tilt: 0.7 },
      { id: 's-26-10e', date: '2026-10-30', startHour: 17, duration: 1.5, title: '萬聖節主題夜/Halloween', colorKey: 'coralRed', tilt: -0.8 },
      // NOV (3 events - medium)
      { id: 's-26-11a', date: '2026-11-06', startHour: 10, duration: 1.5, title: '雙十一活動上線/Campaign', colorKey: 'brightYellow', tilt: 0.8 },
      { id: 's-26-11b', date: '2026-11-18', startHour: 14, duration: 2, title: '年度刊物排版/Zine Layout', colorKey: 'electricBlue', tilt: -0.9 },
      { id: 's-26-11c', date: '2026-11-27', startHour: 11, duration: 1.5, title: '感恩節團隊早午餐/Brunch', colorKey: 'mintGreen', tilt: 0.7 },
      // DEC (11 events - tallest/largest hero puzzle block in 2026!)
      { id: 's-26-12a', date: '2026-12-03', startHour: 10, duration: 1.5, title: '十二月衝刺啟動/Dec Kickoff', colorKey: 'electricBlue', tilt: -0.8 },
      { id: 's-26-12b', date: '2026-12-09', startHour: 14, duration: 2, title: '年末展覽佈展/Gallery Setup', colorKey: 'magenta', tilt: 1.0 },
      { id: 's-26-12c', date: '2026-12-14', startHour: 10, duration: 1.5, title: '品牌視覺/Brand Sprint', colorKey: 'electricBlue', tilt: -0.9 },
      { id: 's-26-12d', date: '2026-12-14', startHour: 14, duration: 1.5, title: '午間小憩/Rest Nap', colorKey: 'slateGray', tilt: 1.0 },
      { id: 's-26-12e', date: '2026-12-15', startHour: 9.5, duration: 1.5, title: '每日同步/Daily Sync', colorKey: 'brightYellow', tilt: -0.7 },
      { id: 's-26-12f', date: '2026-12-15', startHour: 12, duration: 1, title: '午餐時段/Meal Lunch', colorKey: 'neonGreen', tilt: 0.9 },
      { id: 's-26-12g', date: '2026-12-15', startHour: 15.5, duration: 2, title: '客戶修改/Client Logo Fix', colorKey: 'magenta', tilt: -1.1 },
      { id: 's-26-12h', date: '2026-12-16', startHour: 10.5, duration: 1.5, title: '日常閱讀/Read 30m', colorKey: 'mintGreen', tilt: 0.8 },
      { id: 's-26-12i', date: '2026-12-17', startHour: 11, duration: 1.5, title: '設計對焦/Design Review', colorKey: 'brightYellow', tilt: 1.0 },
      { id: 's-26-12j', date: '2026-12-18', startHour: 15, duration: 1.5, title: '健身訓練/Workout Sets', colorKey: 'neonGreen', tilt: 1.1 },
      { id: 's-26-12k', date: '2026-12-31', startHour: 19, duration: 3, title: '跨年倒數派對/NYE 2026', colorKey: 'coralRed', tilt: -1.0 },

      // === 2027 (Varied densities for 2027 Year Puzzle) ===
      { id: 's-27-01a', date: '2027-01-04', startHour: 10, duration: 2, title: '2027 年度藍圖/Roadmap', colorKey: 'electricBlue', tilt: 0.8 },
      { id: 's-27-01b', date: '2027-01-14', startHour: 14, duration: 1.5, title: '新專案立項/Project Alpha', colorKey: 'neonGreen', tilt: -0.9 },
      { id: 's-27-01c', date: '2027-01-21', startHour: 11, duration: 1.5, title: '設計系統巡檢/DS Audit', colorKey: 'brightYellow', tilt: 0.7 },
      { id: 's-27-01d', date: '2027-01-28', startHour: 15, duration: 2, title: '尾牙晚宴/Year-End Party', colorKey: 'coralRed', tilt: -1.0 },
      { id: 's-27-02a', date: '2027-02-15', startHour: 10, duration: 1.5, title: '新春開工團拜/CNY Start', colorKey: 'coralRed', tilt: 0.8 },
      { id: 's-27-04a', date: '2027-04-08', startHour: 10, duration: 2, title: '東京設計週/Tokyo Trip', colorKey: 'magenta', tilt: -0.9 },
      { id: 's-27-04b', date: '2027-04-14', startHour: 14, duration: 1.5, title: '策展人對談/Curator Talk', colorKey: 'electricBlue', tilt: 1.0 },
      { id: 's-27-04c', date: '2027-04-19', startHour: 11, duration: 1.5, title: '獨立書店巡禮/Zine Tour', colorKey: 'brightYellow', tilt: -0.7 },
      { id: 's-27-04d', date: '2027-04-23', startHour: 15, duration: 2, title: '聯名系列發表/Collab Drop', colorKey: 'neonGreen', tilt: 0.9 },
      { id: 's-27-04e', date: '2027-04-29', startHour: 16, duration: 1.5, title: '四月成果回顧/Apr Wrap', colorKey: 'mintGreen', tilt: -0.8 },
      { id: 's-27-06a', date: '2027-06-18', startHour: 13, duration: 2, title: '夏日黑客松/Summer Hack', colorKey: 'neonGreen', tilt: 0.8 },
      { id: 's-27-07a', date: '2027-07-09', startHour: 10, duration: 1.5, title: '架構升級/Infra v3', colorKey: 'electricBlue', tilt: -0.8 },
      { id: 's-27-07b', date: '2027-07-23', startHour: 14, duration: 2, title: '海邊寫生營/Coastal Camp', colorKey: 'mintGreen', tilt: 0.9 },
      { id: 's-27-09a', date: '2027-09-10', startHour: 11, duration: 1.5, title: '秋季產品路線圖/Fall Plan', colorKey: 'brightYellow', tilt: -0.7 },
      { id: 's-27-10a', date: '2027-10-05', startHour: 10, duration: 2, title: '品牌十週年特展/Archive', colorKey: 'magenta', tilt: 0.9 },
      { id: 's-27-10b', date: '2027-10-12', startHour: 14, duration: 1.5, title: '特展VIP導覽/VIP Preview', colorKey: 'brightYellow', tilt: -0.8 },
      { id: 's-27-10c', date: '2027-10-18', startHour: 15, duration: 2, title: '國際論壇演講/Keynote', colorKey: 'electricBlue', tilt: 1.0 },
      { id: 's-27-10d', date: '2027-10-22', startHour: 11, duration: 1.5, title: '限量周邊開賣/Merch Drop', colorKey: 'neonGreen', tilt: -0.9 },
      { id: 's-27-10e', date: '2027-10-27', startHour: 16, duration: 1.5, title: '媒體專訪日/Press Day', colorKey: 'coralRed', tilt: 0.7 },
      { id: 's-27-10f', date: '2027-10-30', startHour: 18, duration: 2, title: '閉幕派對/Closing Party', colorKey: 'mintGreen', tilt: -1.0 },
      { id: 's-27-12a', date: '2027-12-10', startHour: 14, duration: 2, title: '年度財務與專案結算/Close', colorKey: 'slateGray', tilt: 0.8 },
      { id: 's-27-12b', date: '2027-12-24', startHour: 18, duration: 2.5, title: '平安夜交換禮物/Xmas Eve', colorKey: 'mintGreen', tilt: -1.0 },

      // === 2028 (Leap Year! Varied densities) ===
      { id: 's-28-01a', date: '2028-01-10', startHour: 10, duration: 2, title: '2028 願景啟動/Vision 28', colorKey: 'electricBlue', tilt: -0.8 },
      { id: 's-28-02a', date: '2028-02-08', startHour: 10, duration: 1.5, title: '二月衝刺/Feb Sprint', colorKey: 'neonGreen', tilt: 0.8 },
      { id: 's-28-02b', date: '2028-02-15', startHour: 14, duration: 1.5, title: '空間改造計畫/Studio Reno', colorKey: 'brightYellow', tilt: -0.9 },
      { id: 's-28-02c', date: '2028-02-22', startHour: 11, duration: 1.5, title: '閏年特企籌備/Leap Prep', colorKey: 'electricBlue', tilt: 0.7 },
      { id: 's-28-02d', date: '2028-02-29', startHour: 14, duration: 2.5, title: '四年一遇閏日特企/Leap Day!', colorKey: 'magenta', tilt: 1.1 },
      { id: 's-28-05a', date: '2028-05-12', startHour: 11, duration: 2, title: '初夏戶外寫生/Sketch Day', colorKey: 'mintGreen', tilt: -0.9 },
      { id: 's-28-05b', date: '2028-05-24', startHour: 14, duration: 1.5, title: '跨界聲音藝術展/Sound Art', colorKey: 'electricBlue', tilt: 0.8 },
      { id: 's-28-08a', date: '2028-08-04', startHour: 10, duration: 1.5, title: '八月創意營/Creative Camp', colorKey: 'neonGreen', tilt: -0.8 },
      { id: 's-28-08b', date: '2028-08-08', startHour: 16, duration: 2, title: '夏季音樂祭/Summer Fest', colorKey: 'brightYellow', tilt: 0.9 },
      { id: 's-28-08c', date: '2028-08-18', startHour: 14, duration: 1.5, title: '設計年鑑評選/Annual Jury', colorKey: 'magenta', tilt: -1.0 },
      { id: 's-28-08d', date: '2028-08-25', startHour: 11, duration: 2, title: '海外駐村簡報/Residency', colorKey: 'electricBlue', tilt: 0.7 },
      { id: 's-28-08e', date: '2028-08-30', startHour: 15, duration: 1.5, title: '八月成果展覽/Showcase', colorKey: 'coralRed', tilt: -0.7 },
      { id: 's-28-11a', date: '2028-11-11', startHour: 13, duration: 2, title: '獨立出版年會/Zine Con', colorKey: 'neonGreen', tilt: -0.7 },
      { id: 's-28-12a', date: '2028-12-06', startHour: 10, duration: 1.5, title: '三年計畫總回顧/3-Yr Recap', colorKey: 'electricBlue', tilt: 0.8 },
      { id: 's-28-12b', date: '2028-12-19', startHour: 14, duration: 2, title: '2029 藍圖預熱/Next Chapter', colorKey: 'brightYellow', tilt: -0.9 },
      { id: 's-28-12c', date: '2028-12-30', startHour: 17, duration: 3, title: '三年計畫慶功宴/Finale', colorKey: 'coralRed', tilt: 1.0 },
    ];

    const AI_MULTIYEAR_SUGGESTIONS = [
      {
        id: 'ai-2026-1',
        tag: '2026 信件偵測',
        timeHeader: '2026/12/17 (THU) · 14:00–15:30',
        title: '設計系統與拼貼版面確認',
        desc: '偵測到組員剛確認週四下午討論視覺方向，目前該時段為空檔，建議排入 90 分鐘。',
        conflictText: '✓ 2026/12/17 空檔 · 無衝突',
        date: '2026-12-17',
        startHour: 14,
        duration: 1.5,
        colorKey: 'neonGreen',
        tilt: 0.9,
      },
      {
        id: 'ai-2026-jan',
        tag: '充實空白月份',
        timeHeader: '2026/02/24 (TUE) · 14:00–16:00',
        title: '二月靈感工作坊/Feb Zine Lab',
        desc: '系統發現 2026 年 2 月目前只有 1 筆行程，排入這場工作坊可讓年度拼圖更均衡！',
        conflictText: '✓ 2026/02/24 空檔 · 無衝突',
        date: '2026-02-24',
        startHour: 14,
        duration: 2,
        colorKey: 'magenta',
        tilt: -0.9,
      },
      {
        id: 'ai-2028-leap',
        tag: '2028 閏年限定',
        timeHeader: '2028/02/29 (TUE) · 10:30–12:00',
        title: '閏日時間膠囊封存/Time Capsule',
        desc: '2028 年為閏年！系統偵測到 2 月 29 日上午有完整空檔，適合安排特別紀念活動。',
        conflictText: '✦ 2028 閏年限定日 · 無衝突',
        date: '2028-02-29',
        startHour: 10.5,
        duration: 1.5,
        colorKey: 'brightYellow',
        tilt: 1.1,
      },
      {
        id: 'ai-2027-mar',
        tag: '2027 年度補完',
        timeHeader: '2027/03/18 (THU) · 15:00–16:30',
        title: '春季產品體驗測試/Spring UX',
        desc: '2027 年 3 月目前為空檔月份，建議預留 90 分鐘進行春季體驗測試。',
        conflictText: '✓ 2027/03/18 空檔 · 無衝突',
        date: '2027-03-18',
        startHour: 15,
        duration: 1.5,
        colorKey: 'electricBlue',
        tilt: -0.8,
      },
    ];

    // =====================================================================
    // 2. Date Math Helpers (2026-01-01 ~ 2028-12-31)
    // =====================================================================
    function parseISODate(value) { return CalendarDates.parse(value); }

    function formatISODate(date) { return CalendarDates.iso(date); }

    function clampDateToRange(date) { if(!Number.isFinite(date.getTime()) || date.getFullYear()<100 || date.getFullYear()>9999) throw Error('日期超出支援範圍（0100～9999年）'); return date; }

    function isLeapYear(year) {
      return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
    }

    function getMondayOfWeek(dateObj) {
      const copy = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
      const dayOfWeek = copy.getDay();
      const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
      copy.setDate(copy.getDate() + diffToMonday);
      return copy;
    }

    function getISOWeekNumber(dateObj) {
      const d = new Date(Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate()));
      const dayNum = d.getUTCDay() || 7;
      d.setUTCDate(d.getUTCDate() + 4 - dayNum);
      const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
      return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    }

    // =====================================================================
    // 3. Application State & LocalStorage Persistence
    // =====================================================================
    let eventsList = [];
    let currentFocusDate = parseISODate(TODAY_STR);
    let activeViewMode = 'week'; // 'week' | 'month' | 'year'
    let deckSelectedMonthIdx = 11; // 0..11 inside the Wallet Card Deck
    let deckWheelLock = false;
    let aiSuggestionIdx = 0;
    let currentAiSuggestion = null;
    let lastUndoRecord = null;
    let freshlyAddedId = null;
    let editingEventId = null;
    let selectedModalColor = 'neonGreen';

    function loadEventsFromStorage() { const loaded=CalendarEvents.load(); eventsList=loaded.state.events; TODAY_STR=CalendarDates.today(); currentFocusDate=parseISODate(TODAY_STR); if(loaded.blocked)CalendarUI.error('儲存資料無法讀取；原資料未被覆寫'); }

    function saveEventsToStorage() { CalendarEvents.commit(state=>{state.events=structuredClone(eventsList);}); }

    function resetAllDemoData() { try { CalendarEvents.resetDemo(DEFAULT_SEED_EVENTS); CalendarNotifications.pump(); renderActiveView(); showToast('已重設測試區範例行程，正式資料不受影響',false); } catch(e) { CalendarUI.error(e.message); } }

    function initCalendarApp() {
      CalendarUI.initialize();
      loadEventsFromStorage();
      buildModalHourOptions();
      buildModalPaletteButtons();
      renderActiveView();

      CalendarNotifications.pump();
      CalendarUI.scrollToHour(CalendarDates.nowHour());

      document.addEventListener('keydown', (e) => {
        if(e.target.closest('input,textarea,select,[contenteditable]'))return;
        // 1. If Month Card Deck overlay is open, handle Up/Down/Enter/Esc
        const deckOpen = !document.getElementById('month-deck-overlay').classList.contains('hidden');
        if (deckOpen) {
          if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            stepDeckCard(-1);
          } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            stepDeckCard(1);
          } else if (e.key === 'Enter') {
            e.preventDefault();
            confirmDeckMonthSelection();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            closeMonthCardDeck();
          }
          return;
        }

        // 2. If Quick Event Modal is open
        const modalVisible = !document.getElementById('quick-event-modal').classList.contains('hidden');
        if (modalVisible) {
          if (e.key === 'Escape') closeQuickModal();
          return;
        }

        // 3. If AI Suggestion Card is visible
        const cardVisible = !document.getElementById('ai-card-container').classList.contains('hidden');
        if (cardVisible && currentAiSuggestion) {
          if (e.key === 'Enter') {
            e.preventDefault();
            handleJoinAiCard();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            handleIgnoreAiCard();
          }
        }
      });
    }

    // =====================================================================
    // 5. Navigation & View Switching
    // =====================================================================
    function selectYear(yearNum) {
      const m = currentFocusDate.getMonth();
      const maxDayInMonth = new Date(yearNum, m + 1, 0).getDate();
      const d = Math.min(currentFocusDate.getDate(), maxDayInMonth);
      currentFocusDate = clampDateToRange(new Date(yearNum, m, d));
      renderActiveView();
    }

    function selectMonth(monthIdx) {
      const y = currentFocusDate.getFullYear();
      const maxDayInMonth = new Date(y, monthIdx + 1, 0).getDate();
      const d = Math.min(currentFocusDate.getDate(), maxDayInMonth);
      currentFocusDate = clampDateToRange(new Date(y, monthIdx, d));
      if (activeViewMode === 'year') {
        activeViewMode = 'month';
      }
      renderActiveView();
    }

    function switchView(mode) {
      activeViewMode = mode;
      renderActiveView();
    }

    function togglePuzzleReviewShortcut() {
      if (activeViewMode === 'year') {
        switchView('week');
      } else {
        switchView('year');
      }
    }

    function stepPeriod(direction) {
      const y = currentFocusDate.getFullYear();
      const m = currentFocusDate.getMonth();
      const d = currentFocusDate.getDate();

      if (activeViewMode === 'week') {
        currentFocusDate = clampDateToRange(new Date(y, m, d + direction * 7));
      } else if (activeViewMode === 'month') {
        currentFocusDate = clampDateToRange(new Date(y, m + direction, 1));
      } else {
        const targetYear = Math.min(9999, Math.max(100, y + direction));
        currentFocusDate = new Date(targetYear, m, 1);
      }
      renderActiveView();
    }

    function jumpToToday() { TODAY_STR=CalendarDates.today(); currentFocusDate=parseISODate(TODAY_STR); if(activeViewMode==='year')activeViewMode='week'; renderActiveView(); CalendarUI.scrollToHour(CalendarDates.nowHour()); showToast('已回到今天 · '+TODAY_STR+' · '+CalendarDates.timeZone,false); }

    function openMonthCardDeck() {
      deckSelectedMonthIdx = currentFocusDate.getMonth();
      const overlay = document.getElementById('month-deck-overlay');
      overlay.classList.remove('hidden');
      overlay.classList.add('flex');
      renderMonthCardDeck();
    }

    function closeMonthCardDeck() {
      const overlay = document.getElementById('month-deck-overlay');
      overlay.classList.add('hidden');
      overlay.classList.remove('flex');
    }

    function stepDeckCard(delta) {
      deckSelectedMonthIdx = (deckSelectedMonthIdx + delta + 12) % 12;
      renderMonthCardDeck();
    }

    function handleDeckWheel(e) {
      e.preventDefault();
      if (deckWheelLock) return;
      deckWheelLock = true;
      const dir = e.deltaY > 0 ? 1 : -1;
      stepDeckCard(dir);
      setTimeout(() => { deckWheelLock = false; }, 160);
    }

    function confirmDeckMonthSelection() {
      selectMonth(deckSelectedMonthIdx);
      closeMonthCardDeck();
      showToast(`已切換至 ${currentFocusDate.getFullYear()} 年 ${deckSelectedMonthIdx + 1} 月`, false);
    }

    function renderMonthCardDeck() {
      const year = currentFocusDate.getFullYear();
      document.getElementById('deck-year-badge').textContent = String(year);
      document.getElementById('deck-confirm-caption').textContent =
        `進入 ${deckSelectedMonthIdx + 1}月 ${MONTH_SHORT_EN[deckSelectedMonthIdx]}`;

      const stage = document.getElementById('wallet-deck-stage');
      let cardsHtml = '';

      for (let mIdx = 0; mIdx < 12; mIdx++) {
        // Circular signed offset (-6 to +5) so cards fan smoothly both above and below the active card
        let offset = mIdx - deckSelectedMonthIdx;
        if (offset > 6) offset -= 12;
        if (offset < -6) offset += 12;

        const absOff = Math.abs(offset);
        const isActive = offset === 0;
        const theme = MONTH_DECK_THEMES[mIdx];

        const monthPrefix = `${year}-${String(mIdx + 1).padStart(2, '0')}`;
        const monthEvents = eventsList.filter((ev) => ev.date.startsWith(monthPrefix));
        const count = monthEvents.length;
        const previewTitle = count > 0 ? monthEvents[0].title : '尚無排程 · 點擊規劃';
        const daysInM = new Date(year, mIdx + 1, 0).getDate();

        // Apple Wallet style vertical fanning math:
        // Cards above (offset < 0) peek their top edges; cards below (offset > 0) peek their bottom edges
        let translateY = 0;
        let scale = 1;
        let zIndex = 30 - absOff;
        let opacity = 1;

        if (isActive) {
          translateY = 0;
          scale = 1;
          zIndex = 50;
        } else if (offset < 0) {
          // Stacked above active card
          translateY = -58 - (absOff - 1) * 26;
          scale = Math.max(0.76, 1 - absOff * 0.045);
          opacity = absOff > 5 ? 0 : 1;
        } else {
          // Stacked below active card
          translateY = 62 + (absOff - 1) * 26;
          scale = Math.max(0.76, 1 - absOff * 0.045);
          opacity = absOff > 5 ? 0 : 1;
        }

        // Geometric vector graphic inside card (inspired by Image 1's overlapping red circles & stripes)
        let artworkHtml = '';
        if (theme.motif === 'triple') {
          artworkHtml = `
            <div class="flex items-center -space-x-4 opacity-90 pointer-events-none my-1">
              <span class="w-16 h-16 rounded-r-full" style="background-color: ${theme.accent};"></span>
              <span class="w-16 h-16 rounded-r-full" style="background-color: ${theme.accent};"></span>
              <span class="w-16 h-16 rounded-full" style="background-color: ${theme.accent};"></span>
            </div>
          `;
        } else if (theme.motif === 'stripes') {
          artworkHtml = `
            <div class="w-24 h-12 rounded-xl opacity-25 pointer-events-none my-2" style="background-image: repeating-linear-gradient(-25deg, ${theme.accent}, ${theme.accent} 3px, transparent 3px, transparent 8px);"></div>
          `;
        } else if (theme.motif === 'circles') {
          artworkHtml = `
            <div class="flex items-center gap-2 opacity-85 pointer-events-none my-2">
              <span class="w-11 h-11 rounded-full border-2" style="border-color: ${theme.accent};"></span>
              <span class="w-11 h-11 rounded-full" style="background-color: ${theme.accent};"></span>
            </div>
          `;
        } else {
          artworkHtml = `
            <div class="grid grid-cols-5 gap-1.5 w-24 opacity-40 pointer-events-none my-2">
              ${Array.from({ length: 10 }).map(() => `<span class="w-2.5 h-2.5 rounded-full" style="background-color: ${theme.accent};"></span>`).join('')}
            </div>
          `;
        }

        const clickHandler = isActive
          ? `confirmDeckMonthSelection()`
          : `deckSelectedMonthIdx = ${mIdx}; renderMonthCardDeck();`;

        cardsHtml += `
          <div
            onclick="${clickHandler}"
            class="wallet-month-card p-5 flex flex-col justify-between cursor-pointer"
            style="
              background-color: ${theme.bg};
              color: ${theme.text};
              transform: translate(-50%, calc(-50% + ${translateY}px)) scale(${scale});
              z-index: ${zIndex};
              opacity: ${opacity};
              box-shadow: ${isActive ? '0 22px 44px rgba(15, 23, 42, 0.24)' : '0 4px 12px rgba(15, 23, 42, 0.08)'};
            "
          >
            <!-- Top Row: Month Name + Contactless / Count Pill -->
            <div class="flex items-center justify-between">
              <div class="flex items-baseline gap-2">
                <span class="font-black text-base tracking-tight">${MONTH_NAMES_EN[mIdx]}</span>
                <span class="text-xs font-extrabold opacity-75">${mIdx + 1}月</span>
              </div>

              <div class="flex items-center gap-1.5">
                <span
                  class="px-2.5 py-0.5 rounded-full text-[11px] font-black"
                  style="background-color: ${theme.badgeBg}; color: ${theme.badgeText};"
                >
                  ${count} 筆行程
                </span>
              </div>
            </div>

            <!-- Middle Graphic Artwork -->
            <div class="flex items-center justify-between">
              ${artworkHtml}
              <div class="text-right max-w-[165px]">
                <div class="text-[10px] font-extrabold uppercase opacity-65">重點預覽</div>
                <div class="text-xs font-black truncate">${escapeHtml(previewTitle)}</div>
              </div>
            </div>

            <!-- Bottom Row: Big Number (Matches "$72,738.20" prominence in Image 1) + Days/Year -->
            <div class="flex items-end justify-between border-t border-black/15 pt-2">
              <div class="flex items-baseline gap-1.5">
                <span class="poster-display text-3xl sm:text-4xl font-black leading-none">
                  ${String(mIdx + 1).padStart(2, '0')}
                </span>
                <span class="text-xs font-black uppercase tracking-wider opacity-80">
                  / ${MONTH_SHORT_EN[mIdx]}
                </span>
              </div>

              <div class="text-[11px] font-extrabold tracking-wider opacity-80">
                ${year} · ${daysInM} DAYS ${isActive ? '· 點擊進入 ↵' : ''}
              </div>
            </div>
          </div>
        `;
      }

      stage.innerHTML = cardsHtml;
    }

    // =====================================================================
    // 7. Master View Coordinator
    // =====================================================================
    function renderActiveView() {
      TODAY_STR=CalendarDates.today();
      CalendarUI.renderYearPills(currentFocusDate.getFullYear());
      const activeYear = currentFocusDate.getFullYear();
      const activeMonth = currentFocusDate.getMonth();

      // Update Year Pills
      document.querySelectorAll('.year-tab-btn').forEach((btn) => {
        const isSelected = Number(btn.getAttribute('data-year-btn')) === activeYear;
        btn.style.backgroundColor = isSelected ? '#111111' : 'transparent';
        btn.style.color = isSelected ? '#28F514' : '#111111';
      });

      // Update View Pills
      document.querySelectorAll('.view-tab-btn').forEach((btn) => {
        const isSelected = btn.getAttribute('data-view-btn') === activeViewMode;
        btn.style.backgroundColor = isSelected ? '#111111' : 'transparent';
        btn.style.color = isSelected ? '#FFFFFF' : '#111111';
      });

      // Update Card-Stack Month Button Label & Color
      const activeTheme = MONTH_DECK_THEMES[activeMonth];
      const deckBtnLabel = document.getElementById('header-month-deck-label');
      deckBtnLabel.textContent = `${activeMonth + 1}月 ${MONTH_SHORT_EN[activeMonth]} 卡夾`;
      deckBtnLabel.parentElement.style.backgroundColor = activeTheme.bg;

      // Update Quick Puzzle Review Shortcut Button
      const puzzleShortcutBtn = document.getElementById('btn-quick-puzzle-toggle');
      if (activeViewMode === 'year') {
        puzzleShortcutBtn.textContent = '← 返回週視圖時間軸';
        puzzleShortcutBtn.style.backgroundColor = '#111111';
        puzzleShortcutBtn.style.color = '#FFFFFF';
      } else {
        puzzleShortcutBtn.textContent = `🧩 查看 ${activeYear} 拼圖年度回顧`;
        puzzleShortcutBtn.style.backgroundColor = '#D2F832';
        puzzleShortcutBtn.style.color = '#111111';
      }

      // Update Masthead Year Sticker
      const yearSticker = document.getElementById('masthead-year-sticker');
      if (isLeapYear(activeYear)) {
        yearSticker.textContent = `YR ${activeYear} · 閏年 LEAP`;
        yearSticker.style.backgroundColor = '#FFEB14';
      } else {
        yearSticker.textContent = `YR ${activeYear}`;
        yearSticker.style.backgroundColor = '#FF52D9';
      }

      // Toggle View Sections
      document.getElementById('section-week-view').classList.toggle('hidden', activeViewMode !== 'week');
      document.getElementById('section-month-view').classList.toggle('hidden', activeViewMode !== 'month');
      document.getElementById('section-year-view').classList.toggle('hidden', activeViewMode !== 'year');

      if (activeViewMode === 'week') {
        renderWeekView();
      } else if (activeViewMode === 'month') {
        renderMonthView();
      } else {
        renderProportionalPuzzleYearReview();
      }
    }

    // =====================================================================
    // 8A. Render Week View (7 Days MON–SUN, 08:00–23:00)
    // =====================================================================
    function renderWeekView() {
      const searchQuery = document.getElementById('search-events-input').value.trim().toLowerCase();
      const mondayDate = getMondayOfWeek(currentFocusDate);
      const weekDates = Array.from({ length: 7 }, (_, i) => {
        const d = new Date(mondayDate.getFullYear(), mondayDate.getMonth(), mondayDate.getDate() + i);
        return {
          dateObj: d,
          iso: formatISODate(d),
          dayNum: d.getDate(),
          monthNum: d.getMonth() + 1,
          en: DAY_NAMES_EN[i],
          zh: DAY_NAMES_ZH[i],
          isToday: formatISODate(d) === TODAY_STR,
          holiday: HOLIDAYS_2026_2028[formatISODate(d)] || '',
        };
      });

      const sundayDate = weekDates[6].dateObj;
      const weekNum = getISOWeekNumber(currentFocusDate);
      document.getElementById('period-main-title').textContent =
        `${MONTH_NAMES_EN[currentFocusDate.getMonth()]} ${currentFocusDate.getFullYear()}`;
      document.getElementById('period-sub-badge').textContent =
        `${weekDates[0].monthNum}/${weekDates[0].dayNum} – ${sundayDate.getMonth() + 1}/${sundayDate.getDate()} · CW${String(weekNum).padStart(2, '0')}`;

      const gridCols = '56px repeat(7, minmax(112px, 1fr))';
      const headerEl = document.getElementById('week-day-header');
      headerEl.style.gridTemplateColumns = gridCols;
      headerEl.innerHTML = `
        <div class="py-2.5 px-1 text-center text-[10px] font-black text-[#6E737B] border-r border-[#E6E8EC] flex items-center justify-center">
          ${escapeHtml(CalendarDates.timeZone)}
        </div>
        ${weekDates.map((d) => `
          <div class="py-2 px-2.5 border-r border-[#E6E8EC] last:border-r-0 flex flex-col justify-between gap-1">
            <div class="flex items-center justify-between gap-1">
              <div class="flex items-baseline gap-1">
                <span class="poster-display text-sm sm:text-base font-black ${d.isToday ? 'text-[#E62E2D]' : 'text-[#111111]'}">
                  ${d.en}
                </span>
                <span class="text-[11px] font-extrabold text-[#6E737B]">${d.zh}</span>
              </div>
              <span class="w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center ${
                d.isToday ? 'bg-[#111111] text-[#28F514]' : 'text-[#111111]'
              }">
                ${d.dayNum}
              </span>
            </div>
            ${d.holiday ? `
              <span class="inline-block self-start px-1.5 py-0.2 rounded bg-[#FFEB14] border border-[#111111] text-[9px] font-black truncate max-w-full">
                ${d.holiday}
              </span>
            ` : ''}
          </div>
        `).join('')}
      `;

      const gridEl = document.getElementById('week-time-grid');
      const totalHours = END_HOUR - START_HOUR;
      gridEl.style.height = `${totalHours * HOUR_HEIGHT}px`;
      gridEl.style.gridTemplateColumns = gridCols;

      let rulerHtml = `<div class="relative border-r border-[#E6E8EC] bg-white select-none">`;
      for (let h = START_HOUR; h < END_HOUR; h++) {
        const y = (h - START_HOUR) * HOUR_HEIGHT;
        rulerHtml += `
          <div class="absolute w-full pr-1.5 text-right text-[10px] font-extrabold text-[#6E737B] -translate-y-2" style="top: ${y}px;">
            ${String(h).padStart(2, '0')}:00
          </div>
        `;
      }
      rulerHtml += `</div>`;

      const colsHtml = weekDates.map((d) => {
        let slotRows = '';
        for (let h = START_HOUR; h < END_HOUR; h++) {
          const y = (h - START_HOUR) * HOUR_HEIGHT;
          slotRows += `
            <div
              onclick="openQuickCreateModal('${d.iso}', ${h})"
              class="group absolute inset-x-0 border-b border-[#F0F1F4] hover:bg-[#FAFDF8] transition-colors cursor-pointer px-2 flex items-center"
              style="top: ${y}px; height: ${HOUR_HEIGHT}px;"
            >
              <span class="opacity-0 group-hover:opacity-100 text-[10px] font-black px-1.5 py-0.5 rounded-full bg-white border border-[#111111] text-[#111111] transition-opacity pointer-events-none">
                + ${String(h).padStart(2, '0')}:00
              </span>
            </div>
          `;
        }

        let nowMarker = '';
        if (d.isToday) {
          const nowY = (CalendarDates.nowHour() - START_HOUR) * HOUR_HEIGHT;
          nowMarker = `
            <div class="absolute inset-x-0 z-20 pointer-events-none flex items-center" style="top: ${nowY}px;">
              <span class="w-2.5 h-2.5 rounded-full bg-[#E62E2D] -ml-[5px]"></span>
              <div class="h-[1.5px] w-full bg-[#E62E2D]"></div>
            </div>
          `;
        }

        const dayEvents = CalendarEvents.segments(eventsList).filter((ev) => {
          if (ev.date !== d.iso) return false;
          if (!searchQuery) return true;
          return ev.title.toLowerCase().includes(searchQuery);
        });

        const blocksHtml = CalendarEvents.layout(dayEvents).map((ev) => {
          const top = (ev.startHour - START_HOUR) * HOUR_HEIGHT + 3;
          const height = Math.max(ev.duration * HOUR_HEIGHT - 6, 34);
          const palette = STICKER_COLORS[ev.colorKey] || STICKER_COLORS.neonGreen;
          const tiltDeg = typeof ev.tilt === 'number' ? ev.tilt : -0.8;
          const isLanded = ev.id === freshlyAddedId;

          return `
            <div
              onclick="event.stopPropagation(); openQuickEditModal(decodeURIComponent('${safeEventKey(ev.id)}'))"
              data-event-id="${escapeHtml(ev.id)}" title="${escapeHtml(ev.title)}" class="collage-event-block absolute inset-x-1.5 z-10 rounded-md cursor-pointer flex flex-col justify-between ${isLanded ? 'animate-event-land' : ''}"
              style="
                top: ${top}px;
                left: calc(${ev.lane/ev.lanes*100}% + 6px); right: auto; width: calc(${100/ev.lanes}% - 12px);
                height: ${height}px;
                background-color: ${palette.bg};
                color: ${palette.text};
                border-left: 5px solid ${palette.accent};
                --tilt: ${tiltDeg}deg;
              "
            >
              <div class="px-2 pt-1 pb-0.5">
                <div class="stretched-time-stamp text-[11px] leading-none mb-0.5" style="color: ${palette.text};">
                  ${formatClockRange(ev.startHour, ev.duration)}
                </div>
                <div class="text-xs font-black leading-tight line-clamp-2">
                  ${escapeHtml(ev.title)}
                </div>
              </div>
            </div>
          `;
        }).join('');

        return `
          <div class="relative border-r border-[#E6E8EC] last:border-r-0">
            ${slotRows}
            ${nowMarker}
            ${blocksHtml}
          </div>
        `;
      }).join('');

      gridEl.innerHTML = rulerHtml + colsHtml;

      if (freshlyAddedId) {
        setTimeout(() => { freshlyAddedId = null; }, 760);
      }
    }

    // =====================================================================
    // 8B. Render Month View (Editorial Grid MON–SUN)
    // =====================================================================
    function renderMonthView() {
      const searchQuery = document.getElementById('search-events-input').value.trim().toLowerCase();
      const year = currentFocusDate.getFullYear();
      const month = currentFocusDate.getMonth();

      document.getElementById('period-main-title').textContent = `${MONTH_NAMES_EN[month]} ${year}`;
      const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;
      const monthEventCount = eventsList.filter((ev) => ev.date.startsWith(monthPrefix)).length;
      document.getElementById('period-sub-badge').textContent = `${month + 1}月 · 共 ${monthEventCount} 筆排程`;

      const firstOfMonth = new Date(year, month, 1);
      const startDayCol = firstOfMonth.getDay() === 0 ? 6 : firstOfMonth.getDay() - 1;
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const totalCells = Math.ceil((startDayCol + daysInMonth) / 7) * 7;

      const gridEl = document.getElementById('month-days-grid');
      let cellsHtml = '';

      for (let idx = 0; idx < totalCells; idx++) {
        const cellDate = new Date(year, month, 1 - startDayCol + idx);
        const iso = formatISODate(cellDate);
        const isCurrentMonth = cellDate.getMonth() === month;
        const isToday = iso === TODAY_STR;
        const holiday = HOLIDAYS_2026_2028[iso] || '';
        const isLastCol = (idx + 1) % 7 === 0;

        const matchedEvents = CalendarEvents.segments(eventsList).filter((ev) => {
          if (ev.date !== iso) return false;
          if (!searchQuery) return true;
          return ev.title.toLowerCase().includes(searchQuery);
        });

        const chipsHtml = matchedEvents.slice(0, 3).map((ev) => {
          const palette = STICKER_COLORS[ev.colorKey] || STICKER_COLORS.neonGreen;
          const tiltDeg = typeof ev.tilt === 'number' ? ev.tilt : -0.6;
          return `
            <div
              onclick="event.stopPropagation(); openQuickEditModal(decodeURIComponent('${safeEventKey(ev.id)}'))"
              data-event-id="${escapeHtml(ev.id)}" title="${escapeHtml(ev.title)}" class="mini-sticker-chip px-1.5 py-0.5 rounded text-[10px] font-black truncate cursor-pointer"
              style="background-color: ${palette.bg}; color: ${palette.text}; border-left: 4px solid ${palette.accent}; --tilt: ${tiltDeg}deg;"
            >
              ${CalendarDates.clock(ev.startHour*60)} ${escapeHtml(ev.title)}
            </div>
          `;
        }).join('');

        const extraBadge = matchedEvents.length > 3
          ? `<button type="button" onclick="event.stopPropagation(); CalendarUI.showDailyAgenda('${iso}')" class="text-[10px] font-black text-[#6E737B] pl-1">+${matchedEvents.length - 3} 更多</button>`
          : '';

        cellsHtml += `
          <div
            onclick="openQuickCreateModal('${iso}', 10)"
            data-date="${iso}" data-current-month="${isCurrentMonth}" class="min-h-[112px] p-2 border-b border-[#E6E8EC] ${!isLastCol ? 'border-r border-[#E6E8EC]' : ''} flex flex-col justify-between transition-colors hover:bg-[#FAFDF8] cursor-pointer ${
              isCurrentMonth ? 'bg-white' : 'bg-[#FAFAFB] opacity-45'
            }"
          >
            <div>
              <div class="flex items-center justify-between gap-1 mb-1">
                <span
                  onclick="event.stopPropagation(); jumpToWeekOfDate('${iso}')"
                  title="切換至該週時間軸"
                  class="w-6 h-6 rounded-full text-xs font-black flex items-center justify-center hover:underline ${
                    isToday ? 'bg-[#111111] text-[#28F514]' : 'text-[#111111]'
                  }"
                >
                  ${cellDate.getDate()}
                </span>
                ${holiday ? `
                  <span class="px-1.5 py-0.2 rounded bg-[#FFEB14] border border-[#111111] text-[9px] font-black truncate max-w-[88px]">
                    ${holiday}
                  </span>
                ` : ''}
              </div>

              <div class="space-y-1">
                ${chipsHtml}
                ${extraBadge}
              </div>
            </div>
          </div>
        `;
      }

      gridEl.innerHTML = cellsHtml;
    }

    function jumpToWeekOfDate(isoStr) {
      currentFocusDate = clampDateToRange(parseISODate(isoStr));
      switchView('week');
    }

    // =====================================================================
    // 8C. Proportional Interlocking Puzzle Year Review (Image 2 Implementation)
    //     - Months with MORE events become LARGE / TALL hero puzzle blocks
    //     - Months with FEWER events become COMPACT / SHORT puzzle tiles
    //     - Features circular puzzle tabs & dark recessed notches!
    // =====================================================================
    function renderProportionalPuzzleYearReview() {
      const searchQuery = document.getElementById('search-events-input').value.trim().toLowerCase();
      const year = currentFocusDate.getFullYear();

      const yearEvents = eventsList.filter((ev) => {
        if (!ev.date.startsWith(String(year))) return false;
        if (!searchQuery) return true;
        return ev.title.toLowerCase().includes(searchQuery);
      });

      document.getElementById('period-main-title').textContent = `${year} YEAR PUZZLE`;
      document.getElementById('period-sub-badge').textContent =
        `${isLeapYear(year) ? '366 天 (閏年)' : '365 天'} · 比例拼圖年度回顧`;

      // Gather per-month metrics
      const monthStats = Array.from({ length: 12 }, (_, mIdx) => {
        const prefix = `${year}-${String(mIdx + 1).padStart(2, '0')}`;
        const mEvents = yearEvents.filter((e) => e.date.startsWith(prefix));
        const totalHours = mEvents.reduce((acc, cur) => acc + (cur.duration || 1), 0);
        return {
          mIdx,
          events: mEvents,
          count: mEvents.length,
          totalHours,
        };
      });

      const maxCount = Math.max(...monthStats.map((s) => s.count), 1);
      const busiestMonth = [...monthStats].sort((a, b) => b.count - a.count)[0];
      const quietestMonth = [...monthStats].sort((a, b) => a.count - b.count)[0];

      // Update top stats pills
      document.getElementById('year-review-stats-pills').innerHTML = `
        <span class="px-3 py-1 rounded-full bg-white border border-[#111111]">
          全年共 ${yearEvents.length} 筆
        </span>
        <span class="px-3 py-1 rounded-full bg-[#D2F832] border border-[#111111]">
          最忙碌：${busiestMonth.mIdx + 1}月 (${busiestMonth.count} 筆)
        </span>
        <span class="px-3 py-1 rounded-full bg-[#B8F2E6] border border-[#111111]">
          最悠閒：${quietestMonth.mIdx + 1}月 (${quietestMonth.count} 筆)
        </span>
      `;

      const puzzleGrid = document.getElementById('puzzle-year-grid');
      puzzleGrid.innerHTML = monthStats.map((stat) => {
        const { mIdx, events: mEvents, count, totalHours } = stat;
        const theme = MONTH_DECK_THEMES[mIdx];
        const ratio = count / maxCount;

        // Proportional Bento Sizing:
        // Tier 1 (High density: ratio >= 0.65): Wide & Tall Hero Puzzle Block (col-span-2 row-span-2)
        // Tier 2 (Medium density: ratio >= 0.30): Wide or Tall Medium Block (col-span-2 or row-span-2)
        // Tier 3 (Low density: ratio < 0.30): Compact Short Puzzle Tile (col-span-1 row-span-1)
        let spanClasses = 'col-span-1 row-span-1 min-h-[156px]';
        let tierLabel = '輕量月';
        let bigNumSize = 'text-3xl';

        if (ratio >= 0.65 && count >= 5) {
          spanClasses = 'sm:col-span-2 row-span-2 min-h-[328px]';
          tierLabel = '高峰焦點月';
          bigNumSize = 'text-5xl sm:text-6xl';
        } else if (ratio >= 0.32 && count >= 3) {
          spanClasses = mIdx % 2 === 0
            ? 'sm:col-span-2 row-span-1 min-h-[175px]'
            : 'col-span-1 row-span-2 min-h-[328px]';
          tierLabel = '充實推進月';
          bigNumSize = 'text-4xl sm:text-5xl';
        }

        // Proportional activity bar inside the block
        const barPercent = Math.max(12, Math.round(ratio * 100));

        // Event chips preview scaled to block size
        const previewLimit = (ratio >= 0.65 && count >= 5) ? 4 : (ratio >= 0.32 && count >= 3) ? 2 : 1;
        const eventPreviewHtml = mEvents.slice(0, previewLimit).map((ev) => `
          <div class="px-2.5 py-1 rounded-full bg-black/10 text-xs font-extrabold truncate flex items-center justify-between gap-2">
            <span class="truncate">${escapeHtml(ev.title)}</span>
            <span class="text-[10px] opacity-75 shrink-0">${ev.date.slice(5)}</span>
          </div>
        `).join('');

        // Interlocking puzzle connectors (circular tabs + dark recessed notches like Image 2)
        const hasBottomTab = mIdx < 8;
        const hasRightTab = (mIdx % 4) !== 3;
        const hasTopNotch = mIdx >= 4;
        const hasLeftNotch = (mIdx % 4) !== 0;

        return `
          <div
            onclick="selectMonth(${mIdx})"
            class="puzzle-piece-card ${spanClasses} p-4 sm:p-5 flex flex-col justify-between cursor-pointer"
            style="background-color: ${theme.bg}; color: ${theme.text};"
          >
            <!-- Interlocking Puzzle Connectors -->
            ${hasTopNotch ? `<span class="puzzle-notch-top"></span>` : ''}
            ${hasLeftNotch ? `<span class="puzzle-notch-left hidden lg:block"></span>` : ''}
            ${hasBottomTab ? `<span class="puzzle-tab-bottom" style="background-color: ${theme.bg};"></span>` : ''}
            ${hasRightTab ? `<span class="puzzle-tab-right hidden lg:block" style="background-color: ${theme.bg};"></span>` : ''}

            <!-- Top Row: Dark Circular Icon Badge + Month Title + Pill Action Button (Matches Image 2 "Join" / badge layout) -->
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2.5">
                <span
                  class="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black shrink-0"
                  style="background-color: ${theme.badgeBg}; color: ${theme.badgeText};"
                >
                  ${String(mIdx + 1).padStart(2, '0')}
                </span>
                <div>
                  <div class="text-xs font-black uppercase tracking-wider leading-none">${MONTH_SHORT_EN[mIdx]}</div>
                  <div class="text-xs font-bold opacity-75 mt-0.5">${mIdx + 1}月 · ${tierLabel}</div>
                </div>
              </div>

              <span class="px-3 py-1 rounded-full border border-[#0F172A] text-[11px] font-black hover:bg-[#0F172A] hover:text-white transition-colors shrink-0">
                查看 →
              </span>
            </div>

            <!-- Middle Hero Metric: Oversized Condensed Count + Proportional Length Bar -->
            <div class="my-3">
              <div class="flex items-baseline gap-2">
                <span class="poster-display ${bigNumSize} font-black leading-none">
                  ${count}
                </span>
                <span class="text-xs font-black opacity-80">
                  筆行程 · ${totalHours.toFixed(1)}h
                </span>
              </div>

              <!-- Proportional Length Indicator Bar -->
              <div class="mt-2 h-2.5 w-full rounded-full bg-black/12 overflow-hidden p-0.5">
                <div
                  class="h-full rounded-full transition-all duration-500"
                  style="width: ${barPercent}%; background-color: #0F172A;"
                ></div>
              </div>
            </div>

            <!-- Bottom Event Preview Chips -->
            <div class="space-y-1.5">
              ${eventPreviewHtml || `<div class="text-[11px] font-bold opacity-65">本月尚無行程 · 點擊新增</div>`}
            </div>
          </div>
        `;
      }).join('');
    }

    function formatClockRange(start,duration) { return CalendarDates.clock(start*60)+'–'+CalendarDates.clock((start+duration)*60)+(start+duration>24?' (次日)':''); }
    function showAiCard(item) { currentAiSuggestion=item; CalendarUI.renderSuggestion(item); }
    function triggerNextAiCard() { CalendarDemo.simulate(); }
    function handleJoinAiCard() { CalendarNotifications.join(); }
    function handleIgnoreAiCard() { CalendarNotifications.ignore(); }
    function dismissAiCardVisual(onDone) { const box=document.getElementById('ai-card-box'); box.style.animation='stickerPopOut 0.18s ease-in forwards'; setTimeout(()=>{document.getElementById('ai-card-container').classList.add('hidden');currentAiSuggestion=null;if(onDone)onDone();},185); }
    function showToast(message,canUndo) { CalendarUI.toast(message,canUndo); }
    function undoLastSuggestionAction() { CalendarNotifications.undo(); }
    function buildModalHourOptions() { /* Native time input preserves minute precision from AI and manual edits. */ }

    function buildModalPaletteButtons() {
      const grid = document.getElementById('qmodal-palette-grid');
      grid.innerHTML = Object.entries(STICKER_COLORS).map(([key, cfg]) => `
        <button
          type="button"
          data-color-choice="${key}"
          onclick="chooseModalColor('${key}')"
          class="py-1.5 px-2 rounded-lg border-[1.5px] border-[#111111] text-[10px] font-black truncate cursor-pointer"
          style="background-color: ${cfg.bg}; color: ${cfg.text};"
        >
          ${cfg.name.replace('貼片', '')}
        </button>
      `).join('');
    }

    function chooseModalColor(key) {
      selectedModalColor = key;
      document.querySelectorAll('[data-color-choice]').forEach((btn) => {
        const active = btn.getAttribute('data-color-choice') === key;
        btn.style.boxShadow = active ? '0 0 0 2px #FFFFFF, 0 0 0 3.5px #111111' : 'none';
      });
    }

    function openQuickCreateModal(isoDateStr, hourVal) {
      document.getElementById('qmodal-error').textContent='';
      document.getElementById('qmodal-description').value='';
      editingEventId = null;
      const defaultDate = isoDateStr || formatISODate(currentFocusDate);
      const defaultHour = typeof hourVal === 'number' ? hourVal : 10;

      document.getElementById('qmodal-heading').textContent = '新增日常色塊行程';
      document.getElementById('qmodal-title').value = '';
      document.getElementById('qmodal-date').value = defaultDate;
      document.getElementById('qmodal-start-hour').value = CalendarDates.clock(defaultHour*60);
      document.getElementById('qmodal-duration').value = '1.5';
      document.getElementById('qmodal-delete-btn').classList.add('hidden');
      chooseModalColor('neonGreen');

      const modal = document.getElementById('quick-event-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      setTimeout(() => document.getElementById('qmodal-title').focus(), 40);
    }

    function openQuickEditModal(eventId) {
      const ev = eventsList.find((item) => item.id === eventId);
      if (!ev) return;

      document.getElementById('qmodal-error').textContent='';
      document.getElementById('qmodal-description').value=ev.description||'';
      editingEventId = eventId;
      document.getElementById('qmodal-heading').textContent = '編輯日常色塊行程';
      document.getElementById('qmodal-title').value = ev.title;
      document.getElementById('qmodal-date').value = ev.date;
      document.getElementById('qmodal-start-hour').value = CalendarDates.clock(ev.startHour*60);
      document.getElementById('qmodal-duration').value = String(ev.duration);
      document.getElementById('qmodal-delete-btn').classList.remove('hidden');
      chooseModalColor(STICKER_COLORS[ev.colorKey] ? ev.colorKey : 'neonGreen');

      const modal = document.getElementById('quick-event-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeQuickModal() {
      const modal = document.getElementById('quick-event-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function saveQuickEvent() {
      try {
        const title=document.getElementById('qmodal-title').value.trim();
        const date=document.getElementById('qmodal-date').value;
        const minutes=CalendarDates.minutes(document.getElementById('qmodal-start-hour').value);
        const duration=Number(document.getElementById('qmodal-duration').value);
        if(!title||!CalendarDates.validDate(date)||minutes===null||!Number.isFinite(duration)||duration<=0||duration>48)throw Error('請填寫名稱、有效日期、時間及0～48小時內的時長');
        const patch={title,date,startHour:minutes/60,duration:Math.round(duration*60)/60,colorKey:selectedModalColor,description:document.getElementById('qmodal-description').value};
        if(editingEventId) CalendarEvents.update(editingEventId,patch);
        else { const id='manual:'+crypto.randomUUID();CalendarEvents.addManual({id,...patch,tilt:-0.8});freshlyAddedId=id; }
        currentFocusDate=parseISODate(date);closeQuickModal();renderActiveView();CalendarUI.scrollToHour(minutes/60);showToast('已儲存行程',false);
      } catch(e) {document.getElementById('qmodal-error').textContent=e.message;}
    }

    function deleteQuickEvent() { if(!editingEventId)return; try {CalendarEvents.remove(editingEventId);closeQuickModal();renderActiveView();showToast('已刪除行程',false);}catch(e){document.getElementById('qmodal-error').textContent=e.message;} }

    window.addEventListener('DOMContentLoaded', initCalendarApp);
  