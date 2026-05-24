import { useState } from 'react'
import './App.css'

function App() {
    const today = new Date();
    const [date] = useState(today.getDate());
    const [month, setMonth] = useState(today.getMonth());
    const [year, setYear] = useState(today.getFullYear());

    const [imgs, setImgs] = useState(() => {
        const stored = localStorage.getItem('calendarImgs');
        return stored ? JSON.parse(stored) : {};
    });

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const prevMonth = () => {
        if (month === 0) { setMonth(11); setYear(year - 1); }
        else { setMonth(month - 1); }
    };

    const nextMonth = () => {
        if (month === 11) { setMonth(0); setYear(year + 1); }
        else { setMonth(month + 1); }
    };

    const handleImageChange = (e, day) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            const key = `${year}-${month}-${day}`;
            const updated = { ...imgs, [key]: reader.result };
            setImgs(updated);
            localStorage.setItem('calendarImgs', JSON.stringify(updated));
        };
        reader.readAsDataURL(file);
    };

    const getQuote = (day) => {
        const daysLeft = daysInMonth - day;
        if (daysLeft === 0) return "🎉 Last day — finish strong!";
        if (daysLeft === 1) return "⚡ 1 day left — give it all!";
        if (daysLeft === 2) return "🔥 2 days left — don't stop!";
        if (daysLeft === 3) return "💪 3 days left — push harder!";
        if (daysLeft === 4) return "🚀 4 days left — almost there!";
        if (daysLeft === 5) return "⏳ 5 days left — hurry up!";

        const quotes = [
            "One step more today.",
            "Make it count.",
            "Keep moving forward.",
            "You've got this.",
            "Progress, not perfection.",
            "Show up. Do the work.",
            "Small steps, big wins.",
            "Stay focused, stay sharp.",
            "Every day is a chance.",
            "Be better than yesterday.",
            "Do it with intention.",
            "Momentum starts here.",
            "Work hard, stay humble.",
            "Today shapes tomorrow.",
            "Make today matter.",
            "Push past the average.",
            "One day at a time.",
            "Rise and grind.",
            "Build something great.",
            "Consistency is key.",
            "Dream it. Do it.",
            "No days off from growth.",
            "Commit to the grind.",
            "Earn your rest.",
            "Actions over excuses.",
        ];
        return quotes[(day - 1) % quotes.length];
    };

    const isPast = (day) => {
        const cellDate = new Date(year, month, day);
        const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        return cellDate < todayDate;
    };

    const isFuture = (day) => {
        const cellDate = new Date(year, month, day);
        const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        return cellDate > todayDate;
    };

    const isUploadable = (day) => {
        return day === date &&
            month === today.getMonth() &&
            year === today.getFullYear();
    };

    const getStreakStats = () => {
    const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    let bestStreak = 0;
    let tempStreak = 0;
    let totalUploaded = 0;
    let totalMissed = 0;

    const checkDate = new Date(today.getFullYear(), today.getMonth(), 1);

    while (checkDate <= todayDate) {
        const d = checkDate.getDate();
        const m = checkDate.getMonth();  // ✅ real current month
        const y = checkDate.getFullYear();
        const key = `${y}-${m}-${d}`;
        const hasImg = !!imgs[key];

        if (hasImg) {
            totalUploaded++;             // ✅ only counts this month's uploads
            tempStreak++;
            if (tempStreak > bestStreak) bestStreak = tempStreak;
        } else if (checkDate < todayDate) {
            totalMissed++;
            tempStreak = 0;
        }

        checkDate.setDate(checkDate.getDate() + 1);
    }

    let currentStreak = 0;
    const cur = new Date(todayDate);
    while (true) {
        const key = `${cur.getFullYear()}-${cur.getMonth()}-${cur.getDate()}`;
        if (imgs[key]) {
            currentStreak++;
            cur.setDate(cur.getDate() - 1);
        } else break;
    }

    return { currentStreak, bestStreak, totalUploaded, totalMissed };
};

    const { currentStreak, bestStreak, totalUploaded, totalMissed } = getStreakStats();

    

    return (
        <div className="Main-container">

            {/* ── Header ── */}
            <div className="calendar-container">
                <button className="nav-btn" onClick={prevMonth}>‹</button>
                <div className="month-year-display">
                    <span className="month-name">
                        {new Date(year, month).toLocaleDateString('en-US', { month: 'long' })}
                    </span>
                    <span className="year-name">{year}</span>
                </div>
                <button className="nav-btn" onClick={nextMonth}>›</button>
            </div>

            {/* ── Streak Banner ── */}
            <div className="streak-banner">
                <div className="streak-main">
                    <span className="streak-fire">🔥</span>
                    <div>
                        <span className="streak-count">
                            {currentStreak} day{currentStreak !== 1 ? 's' : ''}
                        </span>
                        <span className="streak-label">current streak</span>
                    </div>
                </div>
                <div className="streak-divider" />
                <div className="streak-stat">
                    <span className="streak-stat-num">{totalUploaded}</span>
                    <span className="streak-stat-label">uploaded</span>
                </div>
                <div className="streak-divider" />
                <div className="streak-stat">
                    <span className="streak-stat-num" style={{ color: '#ef4444' }}>
                        {totalMissed}
                    </span>
                    <span className="streak-stat-label">missed</span>
                </div>
                <div className="streak-divider" />
                <div className="streak-stat">
                    <span className="streak-stat-num" style={{ color: '#f97316' }}>
                        {bestStreak}
                    </span>
                    <span className="streak-stat-label">best streak</span>
                </div>
            </div>

            {/* ── Days Grid ── */}
            <div className="days-container">
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                    const key = `${year}-${month}-${day}`;
                    const isToday = day === date &&
                        month === today.getMonth() &&
                        year === today.getFullYear();
                    const past = isPast(day);
                    const future = isFuture(day);
                    const uploadable = isUploadable(day);

                    return (
                        <div
                            key={day}
                            className={`day
                                ${isToday ? 'current-day' : ''}
                                ${past ? 'skipped-day' : ''}
                                ${future ? 'future-day' : ''}
                            `}
                        >
                            <span className="day-number">{day}</span>
                            <p className="day-quote">{getQuote(day)}</p>

                            {uploadable && (
                                <input
                                    type="file"
                                    accept="image/*"
                                    id={`file-${day}`}
                                    style={{ display: 'none' }}
                                    onChange={(e) => handleImageChange(e, day)}
                                />
                            )}

                            {past ? (
                                <span className="locked-label">🔒 missed</span>
                            ) : future ? (
                                <span className="locked-label">🔒 not yet</span>
                            ) : imgs[key] ? (
                                <img
                                    src={imgs[key]}
                                    alt={`day-${day}`}
                                    className="day-img"
                                    onClick={() =>
                                        document.getElementById(`file-${day}`).click()
                                    }
                                />
                            ) : (
                                <label htmlFor={`file-${day}`} className="upload-label">
                                    tap to add photo
                                </label>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default App;