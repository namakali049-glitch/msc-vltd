// ==========================================
// HỆ THỐNG CẢNH GIỚI & ĐỘT PHÁ (MÔ-ĐUN ĐỘC LẬP) - BẢN LV 1-100
// ==========================================
window.highestAchievedRank = "Phàm Nhân";

// 1. KHỞI TẠO BẢNG KINH NGHIỆM (XP TABLE) TỪ LV 1 ĐẾN 100
window.LEVEL_XP_TABLE = [0, 0]; // Index 1 = 0 XP (Bắt đầu ở Lv 1)
let cumulativeXP = 0;
for (let lvl = 1; lvl < 100; lvl++) {
    let xpNeeded = 0;
    if (lvl <= 34) xpNeeded = Math.floor(100 * Math.pow(lvl, 1.5));
    else if (lvl <= 49) xpNeeded = Math.floor(100 * Math.pow(lvl, 2.5));
    else if (lvl <= 69) xpNeeded = Math.floor(100 * Math.pow(lvl, 3.5));
    else xpNeeded = Math.floor(100 * Math.pow(lvl, 4) * Math.pow(1.15, lvl - 70));

    cumulativeXP += xpNeeded;
    window.LEVEL_XP_TABLE[lvl + 1] = cumulativeXP; // Lưu mốc tổng XP để đạt cấp tiếp theo
}

// Hàm tiện ích: Đổi Tổng XP ra Cấp Độ (Level) hiện tại
window.getLevelFromXP = function(xp) {
    let currentXP = Number(xp) || 0;
    let level = 1;
    for (let i = 2; i <= 100; i++) {
        if (currentXP >= window.LEVEL_XP_TABLE[i]) {
            level = i;
        } else {
            break;
        }
    }
    return level;
};

// Hàm định nghĩa Cảnh Giới và Danh Hiệu theo Level
function getRealmDetailsByLevel(level) {
    if (level < 10) return { major: "Phàm Nhân", rank: "Phàm Nhân", maxSwords: 0 };
    
    if (level < 20) {
        if (level < 12) return { major: "Luyện Khí Kỳ", rank: "Luyện Khí Sơ Kỳ", maxSwords: 3 };
        if (level < 15) return { major: "Luyện Khí Kỳ", rank: "Luyện Khí Trung Kỳ", maxSwords: 3 };
        if (level < 18) return { major: "Luyện Khí Kỳ", rank: "Luyện Khí Hậu Kỳ", maxSwords: 3 };
        return { major: "Luyện Khí Kỳ", rank: "Luyện Khí Viên Mãn (Bình Cảnh)", maxSwords: 3 };
    }
    
    if (level < 35) {
        if (level < 23) return { major: "Trúc Cơ Kỳ", rank: "Trúc Cơ Sơ Kỳ", maxSwords: 5 };
        if (level < 27) return { major: "Trúc Cơ Kỳ", rank: "Trúc Cơ Trung Kỳ", maxSwords: 5 };
        if (level < 32) return { major: "Trúc Cơ Kỳ", rank: "Trúc Cơ Hậu Kỳ", maxSwords: 5 };
        return { major: "Trúc Cơ Kỳ", rank: "Trúc Cơ Viên Mãn (Bình Cảnh)", maxSwords: 5 };
    }
    
    if (level < 50) {
        if (level < 38) return { major: "Kim Đan Kỳ", rank: "Kim Đan Sơ Kỳ", maxSwords: 6 };
        if (level < 42) return { major: "Kim Đan Kỳ", rank: "Kim Đan Trung Kỳ", maxSwords: 6 };
        if (level < 47) return { major: "Kim Đan Kỳ", rank: "Kim Đan Hậu Kỳ", maxSwords: 6 };
        return { major: "Kim Đan Kỳ", rank: "Kim Đan Viên Mãn (Bình Cảnh)", maxSwords: 6 };
    }
    
    if (level < 70) {
        if (level < 54) return { major: "Nguyên Anh Kỳ", rank: "Nguyên Anh Sơ Kỳ", maxSwords: 7 };
        if (level < 59) return { major: "Nguyên Anh Kỳ", rank: "Nguyên Anh Trung Kỳ", maxSwords: 7 };
        if (level < 66) return { major: "Nguyên Anh Kỳ", rank: "Nguyên Anh Hậu Kỳ", maxSwords: 7 };
        return { major: "Nguyên Anh Kỳ", rank: "Nguyên Anh Viên Mãn (Bình Cảnh)", maxSwords: 7 };
    }
    
    if (level < 85) {
        if (level < 73) return { major: "Hóa Thần Kỳ", rank: "Hóa Thần Sơ Kỳ", maxSwords: 8 };
        if (level < 77) return { major: "Hóa Thần Kỳ", rank: "Hóa Thần Trung Kỳ", maxSwords: 8 };
        if (level < 82) return { major: "Hóa Thần Kỳ", rank: "Hóa Thần Hậu Kỳ", maxSwords: 8 };
        return { major: "Hóa Thần Kỳ", rank: "Hóa Thần Viên Mãn (Bình Cảnh)", maxSwords: 8 };
    }
    
    if (level < 88) return { major: "Độ Kiếp Kỳ", rank: "Độ Kiếp Sơ Kỳ", maxSwords: 9 };
    if (level < 93) return { major: "Độ Kiếp Kỳ", rank: "Độ Kiếp Trung Kỳ", maxSwords: 9 };
    if (level < 99) return { major: "Độ Kiếp Kỳ", rank: "Độ Kiếp Hậu Kỳ", maxSwords: 9 };
    return { major: "Độ Kiếp Kỳ", rank: "Đỉnh Phong Độ Kiếp", maxSwords: 9 };
}

// 2. NGUỒN CHÂN LÝ: Tính toán Cảnh Giới
window.getRealmData = function(xp, customA1 = null, customB1 = null) {
    let level = window.getLevelFromXP(xp);
    
    // XỬ LÝ CHẶN BÌNH CẢNH (BOTTLENECK LOCK) DỰA TRÊN LƯỢNG TỪ VỰNG
    const listA1 = (window.masteredWordsA1 && Array.isArray(window.masteredWordsA1)) ? window.masteredWordsA1 : [];
    const listB1 = (window.masteredWordsB1 && Array.isArray(window.masteredWordsB1)) ? window.masteredWordsB1 : [];
    const countA1 = customA1 !== null ? customA1 : listA1.length;
    const countB1 = customB1 !== null ? customB1 : listB1.length;

    // Giới hạn không cho lên Lv 35 (Kim Đan) nếu chưa thuộc đủ 600 từ A1
    if (!window.isAdmin && level > 34 && countA1 < 600) {
        level = 34;
    }
    // Giới hạn không cho lên Lv 50 (Nguyên Anh) nếu chưa thuộc đủ 2667 từ B1
    if (!window.isAdmin && level > 49 && countB1 < 2667) {
        level = 49;
    }

    const details = getRealmDetailsByLevel(level);
    return { 
        level: level,
        rank: details.rank, 
        major: details.major, 
        swords: details.maxSwords 
    };
};

window.calculateRealm = function(xp, countA1 = null, countB1 = null) {
    return window.getRealmData(xp, countA1, countB1).rank;
};

// 3. Tiến hóa ngoại trang Avatar theo Level mới
window.getAvatarByMana = function(xp) {
    let level = window.getLevelFromXP(xp);
    if (level < 10) return "assets/pham-nhan-ngoi-thien.png";
    if (level < 20) return "assets/luyen-khi-ngoi-thien.png";
    if (level < 35) return "assets/truc-co-ngoi-thien.png";
    if (level < 50) return "assets/kim-dan-ngoi-thien.png";
    return "assets/nguyen-anh-ngoi-thien.png";
};

// 4. THANH TIẾN ĐỘ XP & CẤP ĐỘ (Xóa bảng tĩnh cũ, dùng thuật toán động)
window.getRealmProgress = function(xp) {
    const currentXP = Number(xp) || 0;
    let level = window.getLevelFromXP(currentXP);

    // Xử lý max cấp
    if (level >= 100) {
        return {
            currentTier: "Cấp 100 - Đỉnh Phong", nextTier: "Siêu Thoát",
            currentInTier: 1, neededInTier: 1,
            currentTotal: currentXP, tierMax: currentXP, percent: 100, isMax: true
        };
    }

    const currentLevelXP = window.LEVEL_XP_TABLE[level];
    const nextLevelXP = window.LEVEL_XP_TABLE[level + 1];
    const xpInThisLevel = currentXP - currentLevelXP;
    const xpNeededForNext = nextLevelXP - currentLevelXP;
    const percent = Math.min(100, Math.max(0, (xpInThisLevel / xpNeededForNext) * 100));

    const realmData = getRealmDetailsByLevel(level);

    return {
        currentTier: `Cấp ${level} (${realmData.rank})`,
        nextTier: `Cấp ${level + 1}`,
        currentInTier: xpInThisLevel,
        neededInTier: xpNeededForNext,
        currentTotal: currentXP,
        tierMax: nextLevelXP,
        percent: percent,
        isMax: false
    };
};

// 5. Kích hoạt Modal Thiên Đạo Chúc Phúc khi vượt đại cảnh giới
window.checkAndTriggerBreakthrough = function(oldXP, newXP) {
    const oldRealm = window.getRealmData(oldXP);
    const newRealm = window.getRealmData(newXP);
    if (newRealm.major !== oldRealm.major && newRealm.major !== "Phàm Nhân") {
        const modal = document.getElementById('breakthroughModal');
        const realmEl = document.getElementById('breakthroughRealm');
        const descEl = document.getElementById('breakthroughDesc');
        const bonusEl = document.getElementById('breakthroughBonus');
        if (modal && realmEl) {
            realmEl.innerText = newRealm.rank;
            if (descEl) descEl.innerText = `Chúc mừng đạo hữu phá vỡ gông cùm, đăng lâm ${newRealm.major}!`;
            if (bonusEl) bonusEl.innerText = `Đạt mốc Cấp độ ${newRealm.level} | Mở rộng Thức Hải`;
            modal.style.display = 'flex';
            if (window.playLootSound) window.playLootSound();
        }
    }
};

// 6. Danh mục Phần thưởng Điểm Tiềm Năng (MAPPING THEO LEVEL XP MỚI)
window.MINOR_REALM_REWARDS = [
    { id: "LK_1", name: "Luyện Khí Sơ Kỳ", mana: window.LEVEL_XP_TABLE[10], points: 10 },
    { id: "LK_2", name: "Luyện Khí Trung Kỳ", mana: window.LEVEL_XP_TABLE[12], points: 10 },
    { id: "LK_3", name: "Luyện Khí Hậu Kỳ", mana: window.LEVEL_XP_TABLE[15], points: 10 },
    { id: "TC_1", name: "Trúc Cơ Sơ Kỳ", mana: window.LEVEL_XP_TABLE[20], points: 15 },
    { id: "TC_2", name: "Trúc Cơ Trung Kỳ", mana: window.LEVEL_XP_TABLE[23], points: 15 },
    { id: "TC_3", name: "Trúc Cơ Hậu Kỳ", mana: window.LEVEL_XP_TABLE[27], points: 15 },
    { id: "KD_1", name: "Kim Đan Sơ Kỳ", mana: window.LEVEL_XP_TABLE[35], points: 25 },
    { id: "KD_2", name: "Kim Đan Trung Kỳ", mana: window.LEVEL_XP_TABLE[38], points: 25 },
    { id: "KD_3", name: "Kim Đan Hậu Kỳ", mana: window.LEVEL_XP_TABLE[42], points: 25 },
    { id: "NA_1", name: "Nguyên Anh Chân Quân", mana: window.LEVEL_XP_TABLE[50], points: 35 }
];
