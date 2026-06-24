import { useState, useEffect } from "react";

const COLORS = {
  primary: "#1D9E75",
  primaryLight: "#E1F5EE",
  primaryDark: "#085041",
  accent: "#534AB7",
  accentLight: "#EEEDFE",
  gold: "#BA7517",
  goldLight: "#FAEEDA",
  bg: "var(--color-background-primary)",
  bgSec: "var(--color-background-secondary)",
  border: "var(--color-border-tertiary)",
  text: "var(--color-text-primary)",
  textSec: "var(--color-text-secondary)",
};

const morningAzkar = [
  {
    id: "m1",
    arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ",
    bangla: "আমরা সকালে উপনীত হয়েছি এবং সকল রাজত্ব আল্লাহর জন্য।",
    count: 1,
    fadila: "সকালে পড়লে সন্ধ্যা পর্যন্ত হেফাজতে থাকবেন।",
  },
  {
    id: "m2",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    bangla: "আল্লাহ পবিত্র এবং সকল প্রশংসা তাঁর।",
    count: 100,
    fadila: "১০০ বার পড়লে গুনাহ মাফ হয়।",
  },
  {
    id: "m3",
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
    bangla: "আল্লাহ ছাড়া কোনো ইলাহ নেই, তিনি একা, তাঁর কোনো শরীক নেই।",
    count: 10,
    fadila: "১০ বার পড়া ৪ গোলাম আজাদ করার সমান।",
  },
  {
    id: "m4",
    arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا",
    bangla: "হে আল্লাহ! তোমার নামে আমরা সকালে প্রবেশ করেছি এবং সন্ধ্যায়ও।",
    count: 1,
    fadila: "নবীজি (সা.) প্রতিদিন এটি পড়তেন।",
  },
  {
    id: "m5",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    bangla: "বিতাড়িত শয়তান থেকে আল্লাহর কাছে আশ্রয় চাই।",
    count: 3,
    fadila: "শয়তানের ওয়াসওয়াসা থেকে রক্ষা পাওয়া যায়।",
  },
];

const eveningAzkar = [
  {
    id: "e1",
    arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ",
    bangla: "আমরা সন্ধ্যায় উপনীত হয়েছি এবং সকল রাজত্ব আল্লাহর।",
    count: 1,
    fadila: "সন্ধ্যায় পড়লে সকাল পর্যন্ত হেফাজতে থাকবেন।",
  },
  {
    id: "e2",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    bangla: "আল্লাহ পবিত্র এবং সকল প্রশংসা তাঁর।",
    count: 100,
    fadila: "১০০ বার পড়লে গুনাহ মাফ হয়।",
  },
  {
    id: "e3",
    arabic: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ",
    bangla: "আল্লাহ আমার জন্য যথেষ্ট, তিনি ছাড়া কোনো ইলাহ নেই।",
    count: 7,
    fadila: "৭ বার পড়লে দুনিয়া ও আখিরাতের কাজ আল্লাহ করে দেবেন।",
  },
  {
    id: "e4",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ",
    bangla: "হে আল্লাহ! আমি তোমার কাছে ক্ষমা ও নিরাপত্তা চাই।",
    count: 3,
    fadila: "নবীজি (সা.) সন্ধ্যায় নিয়মিত পড়তেন।",
  },
  {
    id: "e5",
    arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ",
    bangla: "আল্লাহর নামে, যার নামের সাথে কোনো কিছু ক্ষতি করতে পারে না।",
    count: 3,
    fadila: "৩ বার পড়লে সকাল পর্যন্ত কোনো বিপদ আসবে না।",
  },
];

const salatAzkar = {
  fajr: [
    {
      id: "f1",
      arabic: "سُبْحَانَ اللَّهِ",
      bangla: "আল্লাহ পবিত্র।",
      count: 33,
    },
    {
      id: "f2",
      arabic: "الْحَمْدُ لِلَّهِ",
      bangla: "সকল প্রশংসা আল্লাহর।",
      count: 33,
    },
    {
      id: "f3",
      arabic: "اللَّهُ أَكْبَرُ",
      bangla: "আল্লাহ সবচেয়ে বড়।",
      count: 34,
    },
    {
      id: "f4",
      arabic: "آيَةُ الْكُرْسِيِّ",
      bangla: "আয়াতুল কুরসি (বাকারা ২:২৫৫) — ফজরের পর পড়া সুন্নত।",
      count: 1,
    },
  ],
  zuhr: [
    {
      id: "z1",
      arabic: "سُبْحَانَ اللَّهِ",
      bangla: "আল্লাহ পবিত্র।",
      count: 33,
    },
    {
      id: "z2",
      arabic: "الْحَمْدُ لِلَّهِ",
      bangla: "সকল প্রশংসা আল্লাহর।",
      count: 33,
    },
    {
      id: "z3",
      arabic: "اللَّهُ أَكْبَرُ",
      bangla: "আল্লাহ সবচেয়ে বড়।",
      count: 34,
    },
  ],
  asr: [
    {
      id: "a1",
      arabic: "سُبْحَانَ اللَّهِ",
      bangla: "আল্লাহ পবিত্র।",
      count: 33,
    },
    {
      id: "a2",
      arabic: "الْحَمْدُ لِلَّهِ",
      bangla: "সকল প্রশংসা আল্লাহর।",
      count: 33,
    },
    {
      id: "a3",
      arabic: "اللَّهُ أَكْبَرُ",
      bangla: "আল্লাহ সবচেয়ে বড়।",
      count: 34,
    },
  ],
  maghrib: [
    {
      id: "mg1",
      arabic: "سُبْحَانَ اللَّهِ",
      bangla: "আল্লাহ পবিত্র।",
      count: 33,
    },
    {
      id: "mg2",
      arabic: "الْحَمْدُ لِلَّهِ",
      bangla: "সকল প্রশংসা আল্লাহর।",
      count: 33,
    },
    {
      id: "mg3",
      arabic: "اللَّهُ أَكْبَرُ",
      bangla: "আল্লাহ সবচেয়ে বড়।",
      count: 34,
    },
    {
      id: "mg4",
      arabic: "آيَةُ الْكُرْسِيِّ",
      bangla: "আয়াতুল কুরসি — মাগরিবের পর পড়া সুন্নত।",
      count: 1,
    },
  ],
  isha: [
    {
      id: "i1",
      arabic: "سُبْحَانَ اللَّهِ",
      bangla: "আল্লাহ পবিত্র।",
      count: 33,
    },
    {
      id: "i2",
      arabic: "الْحَمْدُ لِلَّهِ",
      bangla: "সকল প্রশংসা আল্লাহর।",
      count: 33,
    },
    {
      id: "i3",
      arabic: "اللَّهُ أَكْبَرُ",
      bangla: "আল্লাহ সবচেয়ে বড়।",
      count: 34,
    },
  ],
};

const salatNames = {
  fajr: "ফজর",
  zuhr: "যোহর",
  asr: "আসর",
  maghrib: "মাগরিব",
  isha: "ইশা",
};

const todayKey = () => new Date().toISOString().split("T")[0];

function loadStorage(key, def) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : def;
  } catch {
    return def;
  }
}
function saveStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

export default function App() {
  const [tab, setTab] = useState("morning");
  const [salat, setSalat] = useState("fajr");
  const [progress, setProgress] = useState(() =>
    loadStorage("azkar_progress_" + todayKey(), {}),
  );
  const [history, setHistory] = useState(() =>
    loadStorage("azkar_history", {}),
  );
  const [showHistory, setShowHistory] = useState(false);
  const [expanded, setExpanded] = useState({});

  useEffect(() => {
    saveStorage("azkar_progress_" + todayKey(), progress);
    const h = loadStorage("azkar_history", {});
    h[todayKey()] = progress;
    saveStorage("azkar_history", h);
    setHistory(h);
  }, [progress]);

  const getKey = (section, id) => `${section}_${id}`;

  const tap = (section, id, total) => {
    const k = getKey(section, id);
    setProgress((p) => {
      const cur = p[k] || 0;
      if (cur >= total) return p;
      return { ...p, [k]: cur + 1 };
    });
  };

  const reset = (section, id) => {
    const k = getKey(section, id);
    setProgress((p) => ({ ...p, [k]: 0 }));
  };

  const isDone = (section, id, total) =>
    (progress[getKey(section, id)] || 0) >= total;
  const getCount = (section, id) => progress[getKey(section, id)] || 0;

  const toggleExpand = (id) => setExpanded((e) => ({ ...e, [id]: !e[id] }));

  const renderAzkarList = (items, section) =>
    items.map((item) => {
      const done = isDone(section, item.id, item.count);
      const cur = getCount(section, item.id);
      const pct = Math.min(100, Math.round((cur / item.count) * 100));
      return (
        <div
          key={item.id}
          style={{
            background: done ? "#E1F5EE" : COLORS.bg,
            border: `0.5px solid ${done ? "#1D9E75" : COLORS.border}`,
            borderRadius: 12,
            padding: "14px 16px",
            marginBottom: 10,
            transition: "all 0.2s",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 8,
            }}
          >
            <div style={{ flex: 1 }}>
              <p
                style={{
                  fontFamily: "serif",
                  fontSize: 20,
                  lineHeight: 1.7,
                  margin: "0 0 4px",
                  color: COLORS.text,
                  direction: "rtl",
                  textAlign: "right",
                }}
              >
                {item.arabic}
              </p>
              <p
                style={{
                  fontSize: 13,
                  color: COLORS.textSec,
                  margin: "0 0 6px",
                  lineHeight: 1.5,
                }}
              >
                {item.bangla}
              </p>
              {expanded[item.id] && (
                <p
                  style={{
                    fontSize: 12,
                    color: COLORS.gold,
                    background: COLORS.goldLight,
                    borderRadius: 6,
                    padding: "4px 8px",
                    margin: "4px 0",
                  }}
                >
                  ✦ {item.fadila}
                </p>
              )}
              {item.fadila && (
                <button
                  onClick={() => toggleExpand(item.id)}
                  style={{
                    fontSize: 11,
                    color: COLORS.primary,
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                  }}
                >
                  {expanded[item.id] ? "ফজিলত লুকান ▲" : "ফজিলত দেখুন ▼"}
                </button>
              )}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                minWidth: 64,
              }}
            >
              <button
                onClick={() => tap(section, item.id, item.count)}
                disabled={done}
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: done ? "#1D9E75" : COLORS.primaryLight,
                  border: `2px solid ${done ? "#085041" : "#1D9E75"}`,
                  color: done ? "#fff" : COLORS.primaryDark,
                  fontSize: done ? 22 : 15,
                  fontWeight: 500,
                  cursor: done ? "default" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {done ? "✓" : cur}
              </button>
              <span style={{ fontSize: 11, color: COLORS.textSec }}>
                {cur}/{item.count}
              </span>
              {cur > 0 && !done && (
                <button
                  onClick={() => reset(section, item.id)}
                  style={{
                    fontSize: 10,
                    color: "#E24B4A",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  রিসেট
                </button>
              )}
            </div>
          </div>
          {item.count > 1 && (
            <div
              style={{
                marginTop: 8,
                background: COLORS.border,
                borderRadius: 4,
                height: 4,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: pct + "%",
                  background: done ? "#1D9E75" : COLORS.accent,
                  height: "100%",
                  borderRadius: 4,
                  transition: "width 0.3s",
                }}
              />
            </div>
          )}
        </div>
      );
    });

  const renderHistory = () => {
    const days = Object.keys(history).sort().reverse().slice(0, 14);
    if (!days.length)
      return (
        <p
          style={{
            color: COLORS.textSec,
            fontSize: 13,
            textAlign: "center",
            padding: 20,
          }}
        >
          এখনো কোনো ইতিহাস নেই।
        </p>
      );
    return days.map((day) => {
      const dp = history[day] || {};
      const allItems = [
        ...morningAzkar.map((i) => ({ s: "morning", ...i })),
        ...eveningAzkar.map((i) => ({ s: "evening", ...i })),
        ...Object.entries(salatAzkar).flatMap(([s, arr]) =>
          arr.map((i) => ({ s, ...i })),
        ),
      ];
      const done = allItems.filter(
        (i) => (dp[getKey(i.s, i.id)] || 0) >= i.count,
      ).length;
      const total = allItems.length;
      const pct = Math.round((done / total) * 100);
      return (
        <div
          key={day}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "10px 0",
            borderBottom: `0.5px solid ${COLORS.border}`,
          }}
        >
          <div>
            <p
              style={{
                margin: 0,
                fontSize: 14,
                fontWeight: 500,
                color: COLORS.text,
              }}
            >
              {day}
            </p>
            <p style={{ margin: 0, fontSize: 12, color: COLORS.textSec }}>
              {done}/{total} আযকার সম্পন্ন
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 60,
                height: 6,
                background: COLORS.bgSec,
                borderRadius: 3,
              }}
            >
              <div
                style={{
                  width: pct + "%",
                  height: "100%",
                  background: pct === 100 ? "#1D9E75" : COLORS.accent,
                  borderRadius: 3,
                }}
              />
            </div>
            <span
              style={{
                fontSize: 12,
                color: pct === 100 ? "#1D9E75" : COLORS.textSec,
                fontWeight: 500,
              }}
            >
              {pct}%
            </span>
          </div>
        </div>
      );
    });
  };

  const tabs = [
    { id: "morning", label: "সকাল", icon: "🌅" },
    { id: "evening", label: "সন্ধ্যা", icon: "🌆" },
    { id: "salat", label: "নামাজ", icon: "🕌" },
    { id: "history", label: "ইতিহাস", icon: "📅" },
  ];

  return (
    <div
      style={{
        fontFamily: "var(--font-sans)",
        maxWidth: 420,
        margin: "0 auto",
        padding: "0 0 80px",
      }}
    >
      <div
        style={{
          background: "#085041",
          padding: "20px 16px 16px",
          borderRadius: "0 0 20px 20px",
          marginBottom: 16,
        }}
      >
        <h1
          style={{
            color: "#E1F5EE",
            fontSize: 20,
            margin: "0 0 2px",
            fontWeight: 500,
          }}
        >
          📿 আযকার ট্র্যাকার
        </h1>
        <p style={{ color: "#9FE1CB", fontSize: 13, margin: 0 }}>
          {new Date().toLocaleDateString("bn-BD", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <div
        style={{ display: "flex", gap: 6, padding: "0 12px", marginBottom: 16 }}
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => {
              setTab(t.id);
              if (t.id === "history") setShowHistory(true);
              else setShowHistory(false);
            }}
            style={{
              flex: 1,
              padding: "8px 4px",
              borderRadius: 10,
              background: tab === t.id ? COLORS.primaryLight : COLORS.bgSec,
              border: `0.5px solid ${tab === t.id ? "#1D9E75" : COLORS.border}`,
              color: tab === t.id ? COLORS.primaryDark : COLORS.textSec,
              fontSize: 12,
              fontWeight: tab === t.id ? 500 : 400,
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
          >
            <span style={{ fontSize: 16 }}>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "0 12px" }}>
        {tab === "morning" && (
          <>
            <h2
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: COLORS.primary,
                margin: "0 0 12px",
              }}
            >
              🌅 সকালের আযকার
            </h2>
            {renderAzkarList(morningAzkar, "morning")}
          </>
        )}
        {tab === "evening" && (
          <>
            <h2
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: COLORS.accent,
                margin: "0 0 12px",
              }}
            >
              🌆 সন্ধ্যার আযকার
            </h2>
            {renderAzkarList(eveningAzkar, "evening")}
          </>
        )}
        {tab === "salat" && (
          <>
            <h2
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: "#BA7517",
                margin: "0 0 10px",
              }}
            >
              🕌 নামাজের পরের আযকার
            </h2>
            <div
              style={{
                display: "flex",
                gap: 6,
                marginBottom: 14,
                flexWrap: "wrap",
              }}
            >
              {Object.keys(salatNames).map((s) => (
                <button
                  key={s}
                  onClick={() => setSalat(s)}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 20,
                    background: salat === s ? COLORS.goldLight : COLORS.bgSec,
                    border: `0.5px solid ${salat === s ? COLORS.gold : COLORS.border}`,
                    color: salat === s ? COLORS.gold : COLORS.textSec,
                    fontSize: 13,
                    fontWeight: salat === s ? 500 : 400,
                    cursor: "pointer",
                  }}
                >
                  {salatNames[s]}
                </button>
              ))}
            </div>
            {renderAzkarList(salatAzkar[salat], salat)}
          </>
        )}
        {tab === "history" && (
          <>
            <h2
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: COLORS.text,
                margin: "0 0 12px",
              }}
            >
              📅 গত ১৪ দিনের ইতিহাস
            </h2>
            {renderHistory()}
          </>
        )}
      </div>
    </div>
  );
}
