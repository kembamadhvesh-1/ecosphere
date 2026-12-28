{
const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const cite = (url, name) => `(<a href="${url}" target="_blank" rel="noopener">${name}</a>)`;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
const dayBefore = (s, n = 1) => { const [y, m, d] = s.split('-'); return dayStr(new Date(y, m - 1, d - n)); };
const soon = () => dayStr(daysAgo(-1)); // a saved day can be one ahead after flying west. Anything later means the device's clock is or was wrong.
const dayNum = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); // whole days, safe across clock changes
const shuffle = (list, rnd = Math.random) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let x = Math.imul(s ^ s >>> 15, 1 | s); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, glide = reduced ? 'auto' : 'smooth';
const num = n => n.toLocaleString('en-US'), nOf = (word, n) => `${n} ${word}${n === 1 ? '' : 's'}`; // 1,234 and "3 habits"
const inWords = (day, parts) => day.toLocaleDateString('en-US', parts);

        // Stage 5: Full Mature Tree with lush layered green canopy, visible inner branches, and grassy base
        const svg5 = `
        <svg viewBox="0 0 100 100" class="w-full h-full">
            <!-- Back Dark Green Canopy Layer -->
            <g fill="#4b830d">
                <circle cx="30" cy="44" r="14"/>
                <circle cx="22" cy="34" r="11"/>
                <circle cx="70" cy="46" r="14"/>
                <circle cx="77" cy="35" r="11"/>
                <circle cx="50" cy="22" r="16"/>
                <circle cx="36" cy="24" r="13"/>
                <circle cx="64" cy="24" r="13"/>
            </g>

            <!-- Mid-tone Lush Canopy Clouds -->
            <g fill="#689f38">
                <circle cx="20" cy="40" r="10"/>
                <circle cx="32" cy="36" r="14"/>
                <circle cx="48" cy="34" r="15"/>
                <circle cx="66" cy="36" r="14"/>
                <circle cx="80" cy="42" r="10"/>
                <circle cx="40" cy="18" r="12"/>
                <circle cx="58" cy="18" r="12"/>
                <circle cx="50" cy="12" r="10"/>
            </g>

            <!-- Sturdy Textured Tree Trunk & Exposed Reaching Branches -->
            <path d="M42,91 C44,75 45,60 45,45 L55,45 C55,60 56,75 58,91 Z" fill="#8d5b32"/>
            <path d="M46,91 C47,75 48,60 48,45 L53,45 C53,60 54,75 55,91 Z" fill="#a67142"/>
            
            <!-- Branches reaching into canopy -->
            <g stroke="#8d5b32" stroke-linecap="round" fill="none">
                <path d="M47,54 Q34,44 25,36" stroke-width="4.5"/>
                <path d="M35,44 Q28,45 21,43" stroke-width="2.5"/>
                <path d="M53,52 Q66,43 76,36" stroke-width="4.5"/>
                <path d="M65,43 Q72,44 79,43" stroke-width="2.5"/>
                <path d="M48,46 Q40,32 35,21" stroke-width="3.8"/>
                <path d="M52,46 Q60,32 65,21" stroke-width="3.8"/>
                <path d="M50,45 L50,19" stroke-width="3.5"/>
            </g>
            <!-- Trunk bark texture lines -->
            <path d="M48,88 L49,62 M52,85 L52,55 M46,76 L47,65" stroke="#6e4720" stroke-width="1" opacity="0.6"/>

            <!-- Bright Highlight Foliage Clusters (Partially overlapping branches) -->
            <g fill="#8bc34a">
                <circle cx="48" cy="12" r="8"/>
                <circle cx="37" cy="17" r="9"/>
                <circle cx="60" cy="17" r="9"/>
                <circle cx="26" cy="29" r="9"/>
                <circle cx="42" cy="27" r="10"/>
                <circle cx="57" cy="28" r="10"/>
                <circle cx="73" cy="30" r="9"/>
                <circle cx="20" cy="41" r="7"/>
                <circle cx="81" cy="43" r="7"/>
                <circle cx="33" cy="42" r="8"/>
                <circle cx="67" cy="43" r="8"/>
            </g>

            <!-- Lightest Sunlit Top Leaf Highlights -->
            <g fill="#9ccc65">
                <circle cx="49" cy="10" r="5"/>
                <circle cx="38" cy="15" r="5.5"/>
                <circle cx="59" cy="15" r="5.5"/>
                <circle cx="27" cy="27" r="5"/>
                <circle cx="43" cy="25" r="6"/>
                <circle cx="72" cy="28" r="5"/>
            </g>

            <!-- Green Grass Tuft at Base (Matching Stage 5 in image) -->
            <g>
                <path d="M32,92 Q35,85 35,92 M35,92 Q37,83 39,92 M38,92 Q40,82 42,92 M41,92 Q43,80 45,92 M44,92 Q47,81 48,92 M47,92 Q50,79 51,92 M50,92 Q53,80 54,92 M53,92 Q56,81 57,92 M56,92 Q59,82 60,92 M59,92 Q62,84 63,92 M62,92 Q66,85 67,92" fill="none" stroke="#33691e" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M34,92 Q37,86 38,92 M39,92 Q42,83 43,92 M43,92 Q46,82 47,92 M48,92 Q50,82 52,92 M52,92 Q55,83 56,92 M57,92 Q60,84 61,92 M61,92 Q64,86 65,92" fill="none" stroke="#558b2f" stroke-width="1.8" stroke-linecap="round"/>
                <ellipse cx="50" cy="92" rx="20" ry="2" fill="#33691e"/>
            </g>
        </svg>`;

        // Custom SVG Illustrations for all 12 Trees in the Shop
        const svgSpruce = `
        <svg viewBox="0 0 100 100" class="w-full h-full">
            <rect x="45" y="74" width="10" height="18" fill="#4e342e"/>
            <polygon points="50,10 22,42 78,42" fill="#1b5e20"/>
            <polygon points="50,25 18,58 82,58" fill="#2e7d32"/>
            <polygon points="50,42 14,76 86,76" fill="#388e3c"/>
            <polygon points="50,10 35,32 65,32" fill="#4caf50" opacity="0.35"/>
            <ellipse cx="50" cy="92" rx="18" ry="2.5" fill="#1b5e20"/>
        </svg>`;

        const svgBirch = `
        <svg viewBox="0 0 100 100" class="w-full h-full">
            <g fill="#7cb342">
                <circle cx="32" cy="44" r="14"/><circle cx="68" cy="44" r="14"/><circle cx="50" cy="22" r="16"/>
                <circle cx="36" cy="26" r="13"/><circle cx="64" cy="26" r="13"/>
            </g>
            <g fill="#9ccc65">
                <circle cx="24" cy="40" r="11"/><circle cx="36" cy="36" r="14"/><circle cx="50" cy="34" r="15"/>
                <circle cx="64" cy="36" r="14"/><circle cx="76" cy="40" r="11"/><circle cx="48" cy="16" r="12"/>
            </g>
            <path d="M45,91 L46.5,40 L53.5,40 L55,91 Z" fill="#f5f5f5"/>
            <path d="M46,82 L50,82 M50,72 L54,72 M45.5,62 L49.5,62 M50,52 L53.5,52" stroke="#263238" stroke-width="2.2" stroke-linecap="round"/>
            <g fill="#c5e1a5">
                <circle cx="49" cy="14" r="7"/><circle cx="38" cy="24" r="8"/><circle cx="61" cy="24" r="8"/>
                <circle cx="30" cy="36" r="7"/><circle cx="70" cy="36" r="7"/>
            </g>
            <ellipse cx="50" cy="92" rx="18" ry="2" fill="#558b2f"/>
        </svg>`;

        const svgJungle = `
        <svg viewBox="0 0 100 100" class="w-full h-full">
            <path d="M43,91 C44,65 45,45 46,24 L54,24 C55,45 56,65 57,91 Z" fill="#6d4c41"/>
            <path d="M46,91 C47,65 48,45 48,24 L52,24 C52,45 53,65 54,91 Z" fill="#8d6e63"/>
            <g fill="#1b5e20">
                <ellipse cx="50" cy="18" rx="28" ry="11"/><ellipse cx="28" cy="28" rx="18" ry="8"/><ellipse cx="72" cy="28" rx="18" ry="8"/>
            </g>
            <g fill="#2e7d32">
                <ellipse cx="50" cy="15" rx="24" ry="9"/><ellipse cx="32" cy="24" rx="15" ry="7"/><ellipse cx="68" cy="24" rx="15" ry="7"/>
                <ellipse cx="26" cy="46" rx="14" ry="6"/><ellipse cx="74" cy="52" rx="14" ry="6"/>
            </g>
            <g fill="#66bb6a">
                <ellipse cx="50" cy="12" rx="16" ry="5"/><ellipse cx="34" cy="22" rx="9" ry="4"/><ellipse cx="66" cy="22" rx="9" ry="4"/>
            </g>
            <!-- Hanging Jungle Vines -->
            <path d="M22,28 Q20,45 22,60 M32,28 Q34,48 31,66 M68,28 Q66,46 69,64 M78,28 Q80,45 77,58" fill="none" stroke="#43a047" stroke-width="2" stroke-dasharray="3 2" stroke-linecap="round"/>
            <ellipse cx="50" cy="92" rx="20" ry="2.5" fill="#1b5e20"/>
        </svg>`;

        const svgAcacia = `
        <svg viewBox="0 0 100 100" class="w-full h-full">
            <path d="M46,91 C46,74 44,58 38,44 L44,44 C49,56 51,72 54,91 Z" fill="#795548"/>
            <g stroke="#795548" stroke-linecap="round" fill="none">
                <path d="M41,46 Q26,34 18,28" stroke-width="4.5"/>
                <path d="M42,46 Q56,30 74,22" stroke-width="4.5"/>
                <path d="M56,34 Q68,34 82,32" stroke-width="3.5"/>
                <path d="M42,45 L44,24" stroke-width="3.5"/>
            </g>
            <!-- Flat Umbrella Canopies -->
            <g fill="#558b2f">
                <ellipse cx="22" cy="28" rx="18" ry="6"/>
                <ellipse cx="48" cy="20" rx="24" ry="7"/>
                <ellipse cx="76" cy="30" rx="20" ry="6"/>
            </g>
            <g fill="#7cb342">
                <ellipse cx="22" cy="26" rx="15" ry="4.5"/>
                <ellipse cx="48" cy="18" rx="20" ry="5.5"/>
                <ellipse cx="76" cy="28" rx="16" ry="4.5"/>
            </g>
            <ellipse cx="50" cy="92" rx="19" ry="2" fill="#689f38"/>
        </svg>`;

        const svgDarkOak = `
        <svg viewBox="0 0 100 100" class="w-full h-full">
            <g fill="#1b5e20">
                <circle cx="24" cy="42" r="16"/><circle cx="76" cy="42" r="16"/>
                <circle cx="34" cy="24" r="16"/><circle cx="66" cy="24" r="16"/>
                <circle cx="50" cy="18" r="18"/>
            </g>
            <g fill="#2e7d32">
                <circle cx="28" cy="36" r="15"/><circle cx="50" cy="32" r="17"/><circle cx="72" cy="36" r="15"/>
                <circle cx="40" cy="20" r="13"/><circle cx="60" cy="20" r="13"/>
            </g>
            <!-- Thick Sturdy Dark Trunk -->
            <path d="M36,91 C39,74 41,58 41,44 L59,44 C59,58 61,74 64,91 Z" fill="#3e2723"/>
            <path d="M42,91 C44,74 45,58 45,44 L55,44 C55,58 56,74 58,91 Z" fill="#4e342e"/>
            <path d="M43,46 Q30,38 24,32 M57,46 Q70,38 76,32" stroke="#3e2723" stroke-width="5" stroke-linecap="round" fill="none"/>
            <g fill="#388e3c">
                <circle cx="48" cy="16" r="9"/><circle cx="32" cy="30" r="10"/><circle cx="68" cy="30" r="10"/><circle cx="50" cy="28" r="11"/>
            </g>
            <ellipse cx="50" cy="92" rx="24" ry="2.5" fill="#1b5e20"/>
        </svg>`;

        const svgSakura = `
        <svg viewBox="0 0 100 100" class="w-full h-full">
            <g fill="#ec407a">
                <circle cx="30" cy="44" r="14"/><circle cx="70" cy="46" r="14"/><circle cx="50" cy="22" r="16"/>
                <circle cx="36" cy="24" r="13"/><circle cx="64" cy="24" r="13"/>
            </g>
            <g fill="#f48fb1">
                <circle cx="22" cy="38" r="11"/><circle cx="34" cy="36" r="14"/><circle cx="50" cy="34" r="15"/>
                <circle cx="66" cy="36" r="14"/><circle cx="78" cy="40" r="11"/><circle cx="42" cy="18" r="12"/><circle cx="58" cy="18" r="12"/>
            </g>
            <path d="M43,91 C45,75 46,60 46,45 L54,45 C54,60 55,75 57,91 Z" fill="#4a2c2a"/>
            <g stroke="#4a2c2a" stroke-linecap="round" fill="none">
                <path d="M47,54 Q34,44 25,36" stroke-width="4"/><path d="M53,52 Q66,43 76,36" stroke-width="4"/>
                <path d="M49,46 Q41,32 36,22" stroke-width="3.5"/><path d="M51,46 Q59,32 64,22" stroke-width="3.5"/>
            </g>
            <g fill="#fce4ec">
                <circle cx="48" cy="14" r="7"/><circle cx="36" cy="22" r="8"/><circle cx="62" cy="22" r="8"/>
                <circle cx="28" cy="34" r="7"/><circle cx="72" cy="34" r="7"/><circle cx="50" cy="30" r="9"/>
            </g>
            <ellipse cx="50" cy="92" rx="19" ry="2" fill="#ad1457"/>
        </svg>`;

        const svgMangrove = `
        <svg viewBox="0 0 100 100" class="w-full h-full">
            <!-- Arching Prop Roots -->
            <g stroke="#5d4037" stroke-width="3.2" fill="none" stroke-linecap="round">
                <path d="M48,62 Q32,72 26,91"/>
                <path d="M49,66 Q38,76 35,91"/>
                <path d="M52,62 Q68,72 74,91"/>
                <path d="M51,66 Q62,76 65,91"/>
                <path d="M50,60 L50,91"/>
            </g>
            <path d="M46,66 L47,42 L53,42 L54,66 Z" fill="#6d4c41"/>
            <g fill="#33691e">
                <circle cx="28" cy="40" r="14"/><circle cx="72" cy="40" r="14"/>
                <circle cx="50" cy="22" r="16"/><circle cx="36" cy="26" r="13"/><circle cx="64" cy="26" r="13"/>
            </g>
            <g fill="#558b2f">
                <circle cx="34" cy="34" r="13"/><circle cx="50" cy="32" r="15"/><circle cx="66" cy="34" r="13"/>
                <circle cx="44" cy="20" r="11"/><circle cx="56" cy="20" r="11"/>
            </g>
            <g fill="#8bc34a">
                <circle cx="48" cy="18" r="7"/><circle cx="35" cy="30" r="7"/><circle cx="65" cy="30" r="7"/>
            </g>
            <ellipse cx="50" cy="92" rx="28" ry="2.5" fill="#00695c"/>
        </svg>`;

        const svgPaleOak = `
        <svg viewBox="0 0 100 100" class="w-full h-full">
            <g fill="#90a4ae">
                <circle cx="28" cy="44" r="14"/><circle cx="72" cy="44" r="14"/>
                <circle cx="50" cy="22" r="16"/><circle cx="36" cy="26" r="13"/><circle cx="64" cy="26" r="13"/>
            </g>
            <g fill="#b0bec5">
                <circle cx="24" cy="38" r="11"/><circle cx="36" cy="36" r="14"/><circle cx="50" cy="34" r="15"/>
                <circle cx="64" cy="36" r="14"/><circle cx="76" cy="38" r="11"/><circle cx="48" cy="18" r="12"/>
            </g>
            <path d="M43,91 C45,75 46,60 46,45 L54,45 C54,60 55,75 57,91 Z" fill="#cfd8dc"/>
            <g stroke="#cfd8dc" stroke-linecap="round" fill="none">
                <path d="M47,54 Q34,44 26,36" stroke-width="4"/><path d="M53,52 Q66,43 74,36" stroke-width="4"/>
            </g>
            <!-- Pale Hanging Moss -->
            <path d="M24,46 L24,58 M34,48 L34,62 M66,48 L66,60 M76,46 L76,57" stroke="#b0bec5" stroke-width="2" stroke-linecap="round"/>
            <g fill="#eceff1">
                <circle cx="49" cy="15" r="7"/><circle cx="37" cy="26" r="8"/><circle cx="62" cy="26" r="8"/>
            </g>
            <ellipse cx="50" cy="92" rx="20" ry="2" fill="#78909c"/>
        </svg>`;

        const svgAzalea = `
        <svg viewBox="0 0 100 100" class="w-full h-full">
            <g fill="#388e3c">
                <circle cx="28" cy="44" r="14"/><circle cx="72" cy="44" r="14"/>
                <circle cx="50" cy="22" r="16"/><circle cx="36" cy="26" r="13"/><circle cx="64" cy="26" r="13"/>
            </g>
            <g fill="#66bb6a">
                <circle cx="34" cy="36" r="14"/><circle cx="50" cy="34" r="15"/><circle cx="66" cy="36" r="14"/>
                <circle cx="44" cy="18" r="11"/><circle cx="56" cy="18" r="11"/>
            </g>
            <path d="M43,91 C45,75 46,60 46,46 L54,46 C54,60 55,75 57,91 Z" fill="#795548"/>
            <g stroke="#795548" stroke-linecap="round" fill="none">
                <path d="M47,54 Q34,44 26,36" stroke-width="3.8"/><path d="M53,52 Q66,43 74,36" stroke-width="3.8"/>
            </g>
            <!-- Vibrant Magenta Azalea Blossoms -->
            <g fill="#ec407a">
                <circle cx="34" cy="24" r="4.5"/><circle cx="50" cy="14" r="5"/><circle cx="64" cy="22" r="4.5"/>
                <circle cx="24" cy="38" r="4"/><circle cx="44" cy="32" r="5"/><circle cx="58" cy="34" r="4.5"/><circle cx="74" cy="38" r="4"/>
            </g>
            <g fill="#f8bbd0">
                <circle cx="34" cy="24" r="2"/><circle cx="50" cy="14" r="2.2"/><circle cx="64" cy="22" r="2"/>
                <circle cx="24" cy="38" r="1.8"/><circle cx="44" cy="32" r="2.2"/><circle cx="58" cy="34" r="2"/><circle cx="74" cy="38" r="1.8"/>
            </g>
            <ellipse cx="50" cy="92" rx="20" ry="2" fill="#2e7d32"/>
        </svg>`;

        const svgMegaSpruce = `
        <svg viewBox="0 0 100 100" class="w-full h-full">
            <rect x="41" y="70" width="18" height="22" fill="#3e2723"/>
            <rect x="45" y="70" width="10" height="22" fill="#4e342e"/>
            <polygon points="50,4 18,32 82,32" fill="#1b5e20"/>
            <polygon points="50,16 14,46 86,46" fill="#2e7d32"/>
            <polygon points="50,30 10,60 90,60" fill="#1b5e20"/>
            <polygon points="50,44 8,74 92,74" fill="#388e3c"/>
            <polygon points="50,4 32,26 68,26" fill="#66bb6a" opacity="0.35"/>
            <ellipse cx="50" cy="92" rx="24" ry="2.5" fill="#1b5e20"/>
        </svg>`;

        const svgAncientOak = `
        <svg viewBox="0 0 100 100" class="w-full h-full">
            <!-- Radiant Golden Aura & Grand Canopy -->
            <g fill="#33691e">
                <circle cx="22" cy="42" r="16"/><circle cx="78" cy="42" r="16"/>
                <circle cx="32" cy="22" r="16"/><circle cx="68" cy="22" r="16"/>
                <circle cx="50" cy="14" r="18"/>
            </g>
            <g fill="#558b2f">
                <circle cx="26" cy="34" r="15"/><circle cx="50" cy="28" r="18"/><circle cx="74" cy="34" r="15"/>
                <circle cx="38" cy="18" r="14"/><circle cx="62" cy="18" r="14"/>
            </g>
            <!-- Massive Ancient Trunk with Glowing Core -->
            <path d="M32,91 C36,72 39,58 40,42 L60,42 C61,58 64,72 68,91 Z" fill="#4e342e"/>
            <path d="M39,91 C42,72 44,58 45,42 L55,42 C56,58 58,72 61,91 Z" fill="#6d4c41"/>
            <g stroke="#4e342e" stroke-linecap="round" fill="none">
                <path d="M43,46 Q28,36 20,28" stroke-width="5.5"/>
                <path d="M57,46 Q72,36 80,28" stroke-width="5.5"/>
                <path d="M47,44 Q38,28 34,18" stroke-width="4.5"/>
                <path d="M53,44 Q62,28 66,18" stroke-width="4.5"/>
            </g>
            <g fill="#8bc34a">
                <circle cx="50" cy="12" r="10"/><circle cx="34" cy="22" r="10"/><circle cx="66" cy="22" r="10"/>
                <circle cx="24" cy="34" r="9"/><circle cx="76" cy="34" r="9"/><circle cx="50" cy="28" r="11"/>
            </g>
            <!-- Golden Ancient Sparkles/Fruit -->
            <g fill="#ffd54f">
                <circle cx="48" cy="12" r="3"/><circle cx="32" cy="24" r="2.8"/><circle cx="68" cy="24" r="2.8"/>
                <circle cx="24" cy="36" r="2.5"/><circle cx="54" cy="28" r="3"/><circle cx="74" cy="36" r="2.5"/>
            </g>
            <ellipse cx="50" cy="92" rx="26" ry="3" fill="#33691e"/>
        </svg>`;
        // Blocky Minecraft-Inspired Eco-Pet SVG Illustrations
        const svgPetBee = `
        <svg viewBox="0 0 64 64" class="w-full h-full">
            <!-- Wings -->
            <rect x="22" y="12" width="10" height="10" rx="2" fill="#e0f7fa" stroke="#80deea" stroke-width="1.5"/>
            <rect x="34" y="14" width="9" height="8" rx="2" fill="#e0f7fa" stroke="#80deea" stroke-width="1.5"/>
            <!-- Blocky Bee Body -->
            <rect x="14" y="22" width="36" height="24" rx="3" fill="#fdd835"/>
            <!-- Dark Brown Stripes -->
            <rect x="26" y="22" width="5" height="24" fill="#3e2723"/>
            <rect x="36" y="22" width="5" height="24" fill="#3e2723"/>
            <rect x="44" y="22" width="6" height="24" rx="1" fill="#3e2723"/>
            <!-- Eyes & Antennae -->
            <rect x="17" y="28" width="4" height="6" fill="#212121"/>
            <rect x="18" y="29" width="2" height="2" fill="#ffffff"/>
            <rect x="11" y="23" width="4" height="3" fill="#3e2723"/>
        </svg>`;

        const svgPetWolf = `
        <svg viewBox="0 0 64 64" class="w-full h-full">
            <!-- Ears -->
            <rect x="15" y="14" width="6" height="7" fill="#9e9e9e"/>
            <rect x="27" y="14" width="6" height="7" fill="#9e9e9e"/>
            <!-- Head -->
            <rect x="14" y="20" width="20" height="16" fill="#bdbdbd"/>
            <!-- Snout -->
            <rect x="8" y="28" width="8" height="8" fill="#e0e0e0"/>
            <rect x="8" y="28" width="3" height="3" fill="#212121"/>
            <!-- Eyes -->
            <rect x="17" y="25" width="3" height="3" fill="#212121"/>
            <rect x="25" y="25" width="3" height="3" fill="#212121"/>
            <!-- Red Collar & Sitting Body -->
            <rect x="20" y="36" width="16" height="4" fill="#e53935"/>
            <rect x="20" y="40" width="22" height="16" fill="#9e9e9e"/>
            <!-- Legs & Tail -->
            <rect x="18" y="46" width="5" height="10" fill="#bdbdbd"/>
            <rect x="42" y="44" width="8" height="4" fill="#9e9e9e"/>
        </svg>`;

        const svgPetFox = `
        <svg viewBox="0 0 64 64" class="w-full h-full">
            <!-- Ears -->
            <rect x="14" y="16" width="6" height="7" fill="#ef6c00"/>
            <rect x="28" y="16" width="6" height="7" fill="#ef6c00"/>
            <rect x="16" y="18" width="3" height="4" fill="#ffcc80"/>
            <rect x="29" y="18" width="3" height="4" fill="#ffcc80"/>
            <!-- Blocky Fox Head -->
            <rect x="13" y="22" width="22" height="15" fill="#fb8c00"/>
            <rect x="8" y="30" width="9" height="7" fill="#fff3e0"/>
            <rect x="8" y="30" width="3" height="3" fill="#212121"/>
            <!-- Sleepy/Cute Eyes -->
            <rect x="16" y="27" width="4" height="2" fill="#212121"/>
            <rect x="25" y="27" width="4" height="2" fill="#212121"/>
            <!-- Body & Fluffy White-Tipped Tail -->
            <rect x="22" y="37" width="22" height="15" fill="#f57c00"/>
            <rect x="42" y="39" width="12" height="10" fill="#fb8c00"/>
            <rect x="49" y="39" width="5" height="10" fill="#ffffff"/>
        </svg>`;

        const svgPetParrot = `
        <svg viewBox="0 0 64 64" class="w-full h-full">
            <!-- Crest -->
            <rect x="26" y="8" width="4" height="7" fill="#e53935"/>
            <rect x="30" y="10" width="4" height="5" fill="#fdd835"/>
            <!-- Head -->
            <rect x="22" y="15" width="16" height="14" fill="#e53935"/>
            <rect x="24" y="18" width="6" height="6" fill="#ffffff"/>
            <rect x="26" y="20" width="3" height="3" fill="#212121"/>
            <!-- Curved Beak -->
            <rect x="16" y="19" width="6" height="7" fill="#37474f"/>
            <rect x="18" y="26" width="4" height="3" fill="#fdd835"/>
            <!-- Body & Blue/Yellow Wings -->
            <rect x="22" y="29" width="16" height="20" fill="#e53935"/>
            <rect x="27" y="31" width="10" height="14" fill="#1e88e5"/>
            <rect x="27" y="31" width="10" height="5" fill="#fdd835"/>
            <!-- Feet -->
            <rect x="25" y="49" width="3" height="6" fill="#546e7a"/>
            <rect x="32" y="49" width="3" height="6" fill="#546e7a"/>
        </svg>`;

        const svgPetFrog = `
        <svg viewBox="0 0 64 64" class="w-full h-full">
            <!-- Protruding Eyes -->
            <rect x="16" y="16" width="8" height="7" fill="#7cb342"/>
            <rect x="36" y="16" width="8" height="7" fill="#7cb342"/>
            <rect x="18" y="18" width="4" height="3" fill="#212121"/>
            <rect x="38" y="18" width="4" height="3" fill="#212121"/>
            <!-- Wide Blocky Frog Body -->
            <rect x="12" y="23" width="36" height="24" rx="2" fill="#8bc34a"/>
            <!-- Cream Croaking Belly -->
            <rect x="16" y="35" width="28" height="10" fill="#fff9c4"/>
            <!-- Mouth Line & Blush -->
            <rect x="16" y="31" width="28" height="2" fill="#33691e"/>
            <rect x="14" y="47" width="8" height="6" fill="#689f38"/>
            <rect x="38" y="47" width="8" height="6" fill="#689f38"/>
        </svg>`;

        const svgPetTurtle = `
        <svg viewBox="0 0 64 64" class="w-full h-full">
            <!-- Domed Green Shell -->
            <rect x="18" y="20" width="32" height="18" rx="2" fill="#2e7d32"/>
            <rect x="22" y="23" width="10" height="10" fill="#43a047"/>
            <rect x="35" y="23" width="11" height="10" fill="#43a047"/>
            <rect x="16" y="36" width="36" height="4" fill="#81c784"/>
            <!-- Head -->
            <rect x="6" y="28" width="12" height="11" fill="#66bb6a"/>
            <rect x="9" y="31" width="3" height="3" fill="#212121"/>
            <!-- Flippers -->
            <rect x="18" y="40" width="9" height="10" fill="#4caf50"/>
            <rect x="38" y="40" width="8" height="9" fill="#4caf50"/>
        </svg>`;

        const svgPetAxolotl = `
        <svg viewBox="0 0 64 64" class="w-full h-full">
            <!-- External Pink Frilly Gills -->
            <rect x="8" y="16" width="6" height="4" fill="#ec407a"/>
            <rect x="6" y="23" width="8" height="4" fill="#ec407a"/>
            <rect x="8" y="30" width="6" height="4" fill="#ec407a"/>
            <rect x="38" y="16" width="6" height="4" fill="#ec407a"/>
            <rect x="40" y="23" width="8" height="4" fill="#ec407a"/>
            <rect x="38" y="30" width="6" height="4" fill="#ec407a"/>
            <!-- Cute Pink Head -->
            <rect x="14" y="18" width="24" height="18" rx="2" fill="#f8bbd0"/>
            <rect x="18" y="24" width="3" height="4" fill="#212121"/>
            <rect x="31" y="24" width="3" height="4" fill="#212121"/>
            <rect x="23" y="30" width="6" height="2" fill="#ec407a"/>
            <!-- Body & Tail Fin -->
            <rect x="18" y="36" width="22" height="12" fill="#f48fb1"/>
            <rect x="40" y="37" width="14" height="9" fill="#ec407a"/>
            <rect x="18" y="48" width="4" height="5" fill="#f8bbd0"/>
            <rect x="34" y="48" width="4" height="5" fill="#f8bbd0"/>
        </svg>`;

        const svgPetMooshroom = `
        <svg viewBox="0 0 64 64" class="w-full h-full">
            <!-- Red Mushrooms on Back -->
            <rect x="28" y="12" width="8" height="6" fill="#d32f2f"/>
            <rect x="30" y="12" width="3" height="3" fill="#ffffff"/>
            <rect x="31" y="18" width="3" height="4" fill="#f5f5f5"/>
            <rect x="42" y="14" width="8" height="6" fill="#d32f2f"/>
            <rect x="45" y="15" width="3" height="2" fill="#ffffff"/>
            <rect x="45" y="20" width="3" height="4" fill="#f5f5f5"/>
            <!-- Head & Horns -->
            <rect x="10" y="18" width="3" height="5" fill="#9e9e9e"/>
            <rect x="23" y="18" width="3" height="5" fill="#9e9e9e"/>
            <rect x="10" y="22" width="16" height="16" fill="#c62828"/>
            <rect x="12" y="31" width="12" height="7" fill="#eeeeee"/>
            <rect x="13" y="26" width="3" height="3" fill="#212121"/>
            <rect x="20" y="26" width="3" height="3" fill="#212121"/>
            <!-- Red & White Spotted Body -->
            <rect x="22" y="24" width="28" height="20" fill="#d32f2f"/>
            <rect x="28" y="28" width="7" height="6" fill="#ffffff"/>
            <rect x="40" y="32" width="6" height="6" fill="#ffffff"/>
            <!-- Legs -->
            <rect x="24" y="44" width="5" height="10" fill="#c62828"/>
            <rect x="43" y="44" width="5" height="10" fill="#c62828"/>
        </svg>`;

const trees = {
  oak:{name:'Oak',cost:5,desc:'Classic sturdy woodland oak',svg:svg5},
  spruce:{name:'Spruce',cost:10,desc:'Tall northern evergreen',svg:svgSpruce},
  birch:{name:'Birch',cost:15,desc:'White bark, bright leaves',svg:svgBirch},
  jungle:{name:'Jungle',cost:20,desc:'Tropical giant with vines',svg:svgJungle},
  acacia:{name:'Acacia',cost:25,desc:'Flat savanna umbrella canopy',svg:svgAcacia},
  dark_oak:{name:'Dark oak',cost:30,desc:'Thick, deep-shaded oak',svg:svgDarkOak},
  sakura:{name:'Cherry blossom',cost:35,desc:'Pink spring blossoms',svg:svgSakura},
  mangrove:{name:'Mangrove',cost:40,desc:'Coastal tree on prop roots',svg:svgMangrove},
  pale_oak:{name:'Pale oak',cost:45,desc:'Silver leaves and hanging moss',svg:svgPaleOak},
  azalea:{name:'Azalea',cost:50,desc:'Canopy full of flowers',svg:svgAzalea},
  mega_spruce:{name:'Mega spruce',cost:55,desc:'Old-growth alpine giant',svg:svgMegaSpruce},
  ancient_oak:{name:'Ancient oak',cost:60,desc:'Golden-crowned elder tree',svg:svgAncientOak}
};
const pets = {
  bee:{name:'Buzzy bee',cost:5,home:'Azalea and cherry trees',svg:svgPetBee,fly:true},
  wolf:{name:'Tamed wolf',cost:10,home:'Oak and dark oak trees',svg:svgPetWolf},
  fox:{name:'Taiga fox',cost:15,home:'Spruce and pale oak trees',svg:svgPetFox},
  parrot:{name:'Jungle parrot',cost:20,home:'Jungle and acacia canopy',svg:svgPetParrot,fly:true},
  frog:{name:'Swamp frog',cost:30,home:'Mangrove roots',svg:svgPetFrog},
  turtle:{name:'Sea turtle',cost:40,home:'Coastal shallows',svg:svgPetTurtle},
  axolotl:{name:'Lush axolotl',cost:50,home:'Forest ponds',svg:svgPetAxolotl},
  mooshroom:{name:'Mooshroom',cost:60,home:'Ancient oak groves',svg:svgPetMooshroom}
};
// Extras: one of each, for looks only. w is the width in the scene, x where it stands in %, back how far up the field (0 is the front).
const extra = (h, art) => `<svg viewBox="0 0 64 ${h}">${art}</svg>`;
const extras = {
  beehotel:{name:'Bee hotel',cost:15,desc:'Holes for bees that live alone',w:44,x:15,back:0,svg:extra(64, '<rect x="29" y="44" width="6" height="20" fill="#6d4526"/><path d="M32,4L58,20V26H6V20Z" fill="#8a3b22"/><rect x="11" y="24" width="42" height="26" fill="#c98f52"/><rect x="11" y="36" width="42" height="2" fill="#8d5c2f"/><g fill="#4a2a18"><circle cx="17" cy="30" r="2.5"/><circle cx="25" cy="30" r="2.5"/><circle cx="33" cy="30" r="2.5"/><circle cx="41" cy="30" r="2.5"/><circle cx="48" cy="30" r="2.5"/><circle cx="19" cy="43" r="3"/><circle cx="28" cy="43" r="3"/><circle cx="37" cy="43" r="3"/><circle cx="46" cy="43" r="3"/></g>')},
  birdhouse:{name:'Birdhouse',cost:20,desc:'A dry spot for a nest',w:42,x:84,back:0,svg:extra(84, '<rect x="29" y="44" width="6" height="40" fill="#6d4526"/><rect x="16" y="20" width="32" height="30" fill="#3b9bd9"/><path d="M32,2L56,22H8Z" fill="#c5375a"/><circle cx="32" cy="32" r="6.5" fill="#12324a"/><rect x="29" y="42" width="6" height="3" fill="#ffc93c"/>')},
  barrel:{name:'Rain barrel',cost:25,desc:'Saves rain for the garden',w:42,x:39,back:0,svg:extra(64, '<path d="M10,8H54Q60,34 54,62H10Q4,34 10,8Z" fill="#2f7f9e"/><g fill="#1d5870"><rect x="7" y="18" width="50" height="4"/><rect x="7" y="48" width="50" height="4"/></g><ellipse cx="32" cy="8" rx="22" ry="5" fill="#7cc4ee"/><path d="M30,40h10v5h-4v5h-6z" fill="#ffc93c"/>')},
  bench:{name:'Park bench',cost:30,desc:'A place to sit and look around',w:74,x:64,back:0,svg:extra(40, '<g fill="#35433c"><rect x="8" y="22" width="4" height="18"/><rect x="52" y="22" width="4" height="18"/></g><g fill="#c98f52"><rect x="2" y="2" width="60" height="6" rx="1"/><rect x="2" y="11" width="60" height="6" rx="1"/><rect x="0" y="22" width="64" height="7" rx="1"/></g>')},
  lamp:{name:'Solar lamp',cost:40,desc:'Charges by day, glows in dark mode',w:44,x:27,back:0,svg:extra(110, '<circle class="glow" cx="32" cy="28" r="28" fill="#ffe28a" fill-opacity=".75" opacity="0"/><rect x="29" y="40" width="6" height="70" fill="#35433c"/><rect x="24" y="104" width="16" height="6" fill="#35433c"/><rect x="22" y="18" width="20" height="24" rx="3" fill="#ffe28a"/><path d="M18,18H46L42,12H22Z" fill="#35433c"/><path d="M12,4H52L48,12H16Z" fill="#1c4f9c"/><path d="M26,4L25,12M38,4L39,12" stroke="#8fb8ee" stroke-width="1.5"/>')},
  pond:{name:'Pond',cost:45,desc:'Water for everything that lives here',w:130,x:50,back:0,svg:extra(20, '<ellipse cx="32" cy="10" rx="32" ry="10" fill="#8a7a5c"/><ellipse cx="32" cy="10" rx="29" ry="8" fill="#3b9bd9"/><ellipse cx="25" cy="8" rx="13" ry="2.5" fill="#8fd0f2"/><g fill="#5fae5d"><ellipse cx="45" cy="12" rx="5" ry="1.8"/><ellipse cx="38" cy="14.5" rx="3.5" ry="1.3"/></g><circle cx="46" cy="10.8" r="1.3" fill="#f7c1d9"/>')},
  greenhouse:{name:'Greenhouse',cost:75,desc:'Grows food before spring is here',w:96,x:91,back:.55,svg:extra(52, '<path d="M4,22L32,2L60,22V52H4Z" fill="#dff3f7"/><path d="M8,52V44h20v8zM36,52V42h20v10z" fill="#5fae5d"/><g fill="#c5375a"><circle cx="13" cy="42" r="2"/><circle cx="22" cy="43" r="2"/><circle cx="43" cy="40" r="2"/><circle cx="51" cy="41" r="2"/></g><path d="M4,22L32,2L60,22V52H4ZM4,22H60M18,12V52M46,12V52M32,2V52M4,37H60" fill="none" stroke="#5b8f86" stroke-width="2.5"/>')},
  windmill:{name:'Wind turbine',cost:100,desc:'Turns wind into electricity',w:92,x:9,back:.8,svg:extra(120, '<path d="M30,24H34L37,120H27Z" fill="#e6edf0"/><path d="M34,24L37,120H32V24Z" fill="#c3d0d6"/><g class="blades"><g fill="#fff" stroke="#b7c6cd" stroke-width=".8"><path d="M30.500,22L32,0L34,22Z"/><path d="M30.500,22L32,0L34,22Z" transform="rotate(120 32 22)"/><path d="M30.500,22L32,0L34,22Z" transform="rotate(240 32 22)"/></g></g><circle cx="32" cy="22" r="3.500" fill="#8fa3ac"/>')}
};
const biomes = {
  meadow:{name:'Temperate meadow',short:'Meadow',level:1,trees:['oak','birch','dark_oak','sakura','azalea'],pets:['bee','wolf']},
  taiga:{name:'Alpine taiga',short:'Taiga',level:10,trees:['spruce','mega_spruce','pale_oak'],pets:['fox']},
  jungle:{name:'Tropical jungle',short:'Jungle',level:15,trees:['jungle','acacia'],pets:['parrot']},
  coast:{name:'Coastal estuary',short:'Coast',level:20,trees:['mangrove','ancient_oak'],pets:['frog','turtle','axolotl','mooshroom']}
};
const titles = [
  {title:'Eco Explorer',level:1},{title:'Solar Champion',level:5},{title:'Zero-Waste Hero',level:10},
  {title:'Ocean Defender',level:15},{title:'Forest Guardian',level:20},{title:'Planet Protector',level:30},
  {title:'Climate Champion',level:45},{title:'Earth Legend',level:60}
];
// Pip at each stage. `next` ends the line "15 more points and ..."
const stages = [
  {at:0,name:'Little seed',next:"my leaves come out"},{at:25,name:'Tiny sprout',next:"I'm a sapling"},
  {at:50,name:'Young sapling',next:"I get a leafy crown"},{at:75,name:'Growing tree',next:"I'm a full tree"},{at:100,name:'Full tree'}
];
/* ---------- Pip ---------- */
// EcoSphere's character: a golden seed that grows into the tree you're growing. The two leaves on top work like ears, so they show the mood first.
// Each mood is [eyes, mouth, arms, how far the leaves hang in degrees, extras].
const moods = {
  hello:['open','smile','wave',0], hope:['open','smile','down',4], happy:['joy','smile','down',-4], proud:['joy','grin','hips',-10],
  cheer:['joy','grin','up',-16], party:['joy','grin','up',-20], wink:['wink','smile','hips',0], oops:['wide','o','face',18],
  worried:['wide','wobble','face',42,'sweat'], sad:['sad','frown','down',62,'tear'], asleep:['shut','snore','down',74,'zzz']
};
const crowns = { // light, middle and dark leaves, then blossoms
  oak:['#8bc34a','#5cab45','#2f7d36'], spruce:['#4f9a72','#2f7a57','#1d5a40'], birch:['#b5d957','#8cc03f','#5f9130'], jungle:['#6cc24a','#38a03c','#1c7030'],
  acacia:['#a9bf4a','#839c33','#5d7424'], dark_oak:['#5c9a45','#3a7534','#234f27'], sakura:['#ffc4d8','#f796b8','#d0668f'], mangrove:['#6fbf73','#3f9560','#24694a'],
  pale_oak:['#dfe6dc','#b5c2b6','#869789'], azalea:['#8bc34a','#5cab45','#2f7d36','#f06fae'], mega_spruce:['#3f8f79','#22695a','#124a40'], ancient_oak:['#ffdf70','#f0b429','#b97a12']
};
const leaf = 'M0,0C-15,-5 -24,-20 -17,-36C-3,-31 4,-15 0,0Z', vein = 'M-1,-3C-6,-12 -11,-20 -14,-28';
function pip(mood = 'hope', stage = 1, kind = 'oak') {
  const [eyes, mouth, arms, hang, more] = moods[mood], ink = '#0f3d2a', limb = '#eba51c';
  const [hi, mid, low, dots] = crowns[stage > 2 ? kind : 'oak'];
  const line = (d, w = 5, c = ink) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // Leaves, from the front pair at the top down the stem
  const pair = (x, y, s, h = hang) => [[1, hi], [-1, mid]].map(([side, c]) => `<g transform="translate(${x} ${y}) scale(${side * s} ${s})"><g transform="rotate(${-24 - h})"><path d="${leaf}" fill="${c}"/><path d="${vein}" fill="none" stroke="${low}" stroke-width="2.5" stroke-linecap="round"/></g></g>`).join('');
  const puff = list => list.map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
  const sink = hang > 30 ? 6 : 0; // a crown sags a little when the leaves hang
  const top = [
    () => line('M100,92Q99,84 100,78', 6, low) + pair(100, 80, .68),
    () => line('M100,92Q98,78 100,66', 6, low) + pair(100, 68, 1.12),
    () => line('M100,92Q97,64 100,42', 6, low) + pair(99, 70, .8, hang * .6) + pair(100, 44, 1.05),
    () => `<g transform="translate(0 ${sink})">${puff([[68, 72, 22, low], [132, 72, 22, low], [100, 58, 32, mid], [76, 62, 20, mid], [126, 62, 19, mid], [92, 50, 18, hi]])}</g>` + pair(100, 34 + sink, .8),
    () => `<g transform="translate(0 ${sink})">${puff([[46, 78, 24, low], [154, 78, 24, low], [60, 52, 30, mid], [140, 52, 30, mid], [100, 40, 36, mid], [100, 70, 34, mid], [78, 38, 22, hi], [122, 32, 14, hi], [52, 48, 13, hi]])}${(dots ? [[62, 66], [92, 26], [128, 48], [146, 70], [40, 74], [108, 58], [76, 46]] : []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${dots}"/><circle cx="${x}" cy="${y}" r="2.4" fill="#ffe28a"/>`).join('')}</g>` + pair(100, 14 + sink, .72)
  ][stage]();
  const eye = (x, side) => ({
    open:`<ellipse cx="${x}" cy="138" rx="9.5" ry="12.5" fill="${ink}"/><circle cx="${x + 3}" cy="133" r="4" fill="#fff"/><circle cx="${x - 3}" cy="143" r="2" fill="#fff"/>`,
    joy:line(`M${x - 10},142Q${x},126 ${x + 10},142`, 6),
    wink:side > 0 ? line(`M${x - 10},139Q${x},132 ${x + 10},139`, 6) : `<ellipse cx="${x}" cy="138" rx="9.5" ry="12.5" fill="${ink}"/><circle cx="${x + 3}" cy="133" r="4" fill="#fff"/>`,
    wide:`<circle cx="${x}" cy="137" r="15.5" fill="#fff"/><circle cx="${x - side}" cy="137" r="6" fill="${ink}"/>` + line(`M${x - side * 9},115Q${x},113 ${x + side * 11},120`, 5),
    sad:`<ellipse cx="${x}" cy="141" rx="9.5" ry="11" fill="${ink}"/><circle cx="${x + 3}" cy="137" r="4.5" fill="#fff"/><circle cx="${x - 3}" cy="146" r="2.5" fill="#fff"/>` + line(`M${x - side * 9},121Q${x},122 ${x + side * 11},129`, 5),
    shut:line(`M${x - 10},138Q${x},147 ${x + 10},138`, 5)
  })[eyes];
  const lips = {
    smile:line('M90,156Q100,167 110,156'), grin:`<path d="M84,153Q100,157 116,153Q115,175 100,175Q85,175 84,153Z" fill="#7a2a1e"/><path d="M90,168Q100,161 110,168Q106,175 100,175Q94,175 90,168Z" fill="#ff8f7a"/>`,
    o:`<ellipse cx="100" cy="164" rx="6.5" ry="8" fill="#7a2a1e"/>`, wobble:line('M85,165Q90,158 95,164T105,164T115,163'), frown:line('M90,167Q100,157 110,167'), snore:`<ellipse cx="100" cy="161" rx="5" ry="6" fill="#7a2a1e"/>`
  }[mouth];
  const arm = {
    down:['M50,158Q36,166 36,180', 'M150,158Q164,166 164,180'], up:['M50,150Q30,138 24,114', 'M150,150Q170,138 176,114'], wave:['M50,158Q36,166 36,180', 'M150,150Q172,140 174,114'],
    hips:['M50,152Q28,158 34,170Q40,178 52,174', 'M150,152Q172,158 166,170Q160,178 148,174'], face:['M46,172Q36,164 56,158', 'M154,172Q164,164 144,158']
  }[arms];
  const extras = {
    sweat:'<path class="drip" d="M154,106q9,12 0,16q-9,-4 0,-16z" fill="#5bb8ee"/><path class="drip b" d="M45,112q7,10 0,13q-7,-3 0,-13z" fill="#5bb8ee"/>',
    tear:'<path class="drip" d="M129,152q8,12 0,16q-8,-4 0,-16z" fill="#5bb8ee"/>',
    zzz:`<g class="zzz" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M150,92h12l-12,14h12" stroke-width="5"/><path d="M170,62h16l-16,19h16" stroke-width="6"/></g>`
  }[more] || '';
  const hug = arms === 'face';
  return `<svg class="pip" data-mood="${mood}" viewBox="${PIP_BOX}" aria-hidden="true"><ellipse cx="100" cy="200" rx="52" ry="6" fill="#10281d" opacity=".18"/><g class="hop"><g fill="#5e3413"><ellipse cx="80" cy="197" rx="14" ry="7.5"/><ellipse cx="120" cy="197" rx="14" ry="7.5"/></g><g class="breath">`
    + (hug ? '' : line(arm[0], 14, limb) + `<g class="hand">${line(arm[1], 14, limb)}</g>`)
    + `<path d="M100,72C112,86 156,104 156,146C156,178 134,194 100,194C66,194 44,178 44,146C44,104 88,86 100,72Z" fill="#ffc93c"/><path d="M100,72C112,86 156,104 156,146C156,178 134,194 100,194C92,194 85,193 79,191C118,186 138,164 134,132C131,106 108,92 100,72Z" fill="${limb}" opacity=".45"/>`
    + `<path d="M44,150C44,178 66,195 100,195C134,195 156,178 156,150Q152,166 142,172Q134,164 128,177Q119,186 112,180Q106,174 100,183Q94,190 87,181Q80,174 72,179Q64,180 60,170Q48,166 44,150Z" fill="#8a4b1f"/><path d="M50,170C60,187 78,195 100,195C122,195 140,187 150,170C140,182 122,188 100,188C78,188 60,182 50,170Z" fill="#5e3413"/>`
    + `<g fill="#ff9166" opacity=".8"><ellipse cx="61" cy="155" rx="9" ry="6"/><ellipse cx="139" cy="155" rx="9" ry="6"/></g><g transform="translate(0 -4)"><g class="eyes">${eye(79, -1)}${eye(121, 1)}</g><g transform="translate(0 -3)">${lips}</g></g>`
    + (hug ? line(arm[0], 14, limb) + line(arm[1], 14, limb) : '') + `<g class="top">${top}</g></g></g>${extras}</svg>`;
}
const PIP_BOX = '0 -24 200 232', FACE_BOX = '36 66 128 128'; // all of Pip, or just the face for small spots
// Where the impact numbers come from:
// Recycled: 1.16 lbs per person per day (EPA Facts and Figures, 2018 data)
// Walked or biked: about 400 g CO₂ per mile (EPA, typical passenger vehicle)
// Saved water: 8 gal a day with the tap off, split over 2 brushings (EPA WaterSense)
// Shorter shower: standard showerhead, 2.5 gal per minute (EPA WaterSense)
// Lights off: 10 bulbs x 10 W x 1 hour = 0.1 kWh
// Composted: 34 metric tons of methane per 907 metric tons of landfilled food waste (EPA-600-R-23-064)
// Unplugged devices: 5-10% of home electricity (Lawrence Berkeley Lab standby FAQ)
// Plant-based meal: vegan vs 50-99 g of meat a day, 7.04 - 2.47 kg CO₂e, over 3 meals (Scarborough 2023, Nature Food)
// Bought secondhand: 2,700 L per new cotton T-shirt (European Commission)
const habits = [
  ['Recycled',10,'recycle','U.S. average: 1.2 lbs a day'],['Walked or biked',15,'bike','0.9 lbs less CO₂ per mile'],['Saved water',10,'droplet','4 gal saved per brushing, tap off'],
  ['Reusable bag',5,'shopping-bag','1 plastic bag saved'],['Lights off',5,'lightbulb','0.1 kWh saved an hour for ten 10 W bulbs'],['Shorter shower',10,'shower-head','2.5 gal saved per minute'],
  ['Picked up litter',15,'trash-2','Less trash in streams'],['Reusable bottle',10,'glass-water','1 plastic bottle saved'],['Composted',10,'sprout','0.6 oz less methane per lb of scraps'],
  ['Unplugged devices',5,'unplug','Standby is 5–10% of home power'],['Plant-based meal',10,'carrot','About 3 lbs less CO₂e'],['Reused packaging',5,'package','One less box in the trash'],
  ['Planted flowers',15,'flower-2','Food for pollinators'],['Recycled paper',5,'newspaper','Paper kept out of the landfill'],['Bought secondhand',15,'shirt','700 gal saved per cotton T-shirt']
];
// Habits a student adds: up to 4 at a time, 5 points each. Their names stay on this device.
// Removed ones are kept with `off`, so old days still know what they were called.
const OWN_MAX = 4, OWN_PTS = 5;
const kindInfo = {waste:['Waste','recycle'], reuse:['Reuse','shopping-bag'], water:['Water','droplet'], power:['Energy','lightbulb'], move:['Travel','bike'], grow:['Food and nature','sprout']};
const ownHabit = o => [o.name, OWN_PTS, o.id, 'Your own habit', kindInfo[o.kind][1]];
const allHabits = (s = S) => [...habits, ...s.own.map(ownHabit)];
const liveHabits = () => [...habits, ...S.own.filter(o => !o.off).map(ownHabit)];
// yes / no: image model classes (line numbers from 0 in photo-check/labels.json) that match, or that rule a photo out
const span = (a, b) => Array.from({length:b - a + 1}, (_, i) => a + i);
const challenges = [
  {title:'Zero single-use plastic',desc:'Refuse plastic bottles or straws today',pts:30,icon:'glass-water',hint:'Show a reusable bottle, mug, cup or tote bag',
   yes:[414,438,441,503,504,572,636,647,653,659,725,748,790,809,849,898,899,901,923,967,968],no:[728,737]},
  {title:'Meatless meal',desc:'Eat a fully plant-based meal today',pts:25,icon:'salad',hint:'Show a salad, fruit, vegetables or a plant-based dish',
   yes:[532,567,659,809,868,909,...span(923,926),...span(930,932),...span(935,957),959,961,...span(963,965),987,998],no:[933,934,962]},
  {title:'5-minute shower',desc:'Cut your shower time to save water',pts:25,icon:'shower-head',hint:'Show a showerhead, faucet, sink, towel or timer',
   yes:[409,434,435,487,530,531,604,631,648,731,793,794,804,826,861,876,892,896]},
  {title:'Unplug vampire power',desc:'Unplug unused chargers and electronics',pts:20,icon:'unplug',hint:'Show an unplugged cord, power strip, charger or device',
   yes:[482,485,487,508,527,528,530,545,548,589,590,592,605,606,613,619,620,632,650,651,662,664,673,681,713,742,745,754,761,782,811,844,846,848,851,859,878,882,891]},
  {title:'Compost food scraps',desc:'Keep food waste out of landfills',pts:30,icon:'apple',hint:'Show a fruit peel, apple, banana, compost bin or plant',
   yes:[412,428,463,519,580,659,738,756,792,809,924,...span(935,958),967,985,987,998]},
  {title:'Walk, bike or ride',desc:'Take one trip today without a car, or share the ride',pts:25,icon:'bike',hint:'Show a bike, scooter, helmet, running shoe, bus or train',
   yes:[444,518,654,670,671,705,770,779,829,870,874,880]},
  {title:'Use daylight',desc:'Turn off a lamp and use the window for an hour',pts:20,icon:'sun',hint:'Show a window shade, window screen, glass door, lamp or light switch',
   yes:[619,799,818,844,846,904,905]},
  {title:'Fix or reuse it',desc:'Repair something, or give it a second use, instead of throwing it out',pts:30,icon:'wrench',hint:'Show a tool, sewing kit, yarn, screw or empty box',
   yes:[477,478,587,616,677,740,772,783,784,786,855,911]},
  {title:'Save paper',desc:'Use both sides of a page, or borrow a book instead of buying it',pts:20,icon:'book-open',hint:'Show a book, comic, pencil case, pen, binder or library shelf',
   yes:[418,446,454,549,563,624,709,710,767,769,917,918,921,922]},
  {title:'Notice nature',desc:'Spend 15 minutes outside and look for something living',pts:25,icon:'flower-2',hint:'Show a flower, bird, insect, squirrel, mushroom or wide view',
   yes:[599,944,946,956,...span(7,24),...span(72,77),...span(80,100),113,...span(127,146),...span(300,326),...span(330,337),580,703,738,970,972,...span(975,979),...span(984,997)]},
  {title:'Wash cold, air-dry',desc:'Run a cold wash, or skip the dryer once',pts:20,icon:'shirt',hint:'Show a washing machine, shirt, jeans, socks or sweater',
   yes:[411,474,608,610,735,806,834,841,869,897]},
  {title:'Pick up litter',desc:'Put 3 pieces of litter in the right bin. Leave anything sharp for an adult',pts:30,icon:'trash-2',hint:'Show a trash can, bucket, broom, bag or the bottles you found',
   yes:[412,440,462,463,478,569,692,728,737,898,907]}
];
// Things to find out at home, one step at a time. Finishing one needs every step and a sentence on what turned up, and pays once.
const PROJ_PTS = 30, PROJ_COINS = 10, PROJ_NOTE = 200;
const projects = {
  leaks:{name:'Leak hunt', icon:'droplet', kind:'water', ask:'Is there a leak? Where?', from:cite('https://www.epa.gov/watersense/home-maintenance', 'EPA'), steps:[
    'Ask an adult to show you the water meter. Write down the number.',
    'Use no water for two hours, then read the meter again. If the number changed, there\'s probably a leak.',
    'With an adult, put a few drops of food coloring in the toilet tank. Wait 10 minutes without flushing. Color in the bowl means a leak.',
    'Flush right after, so the color doesn\'t stain.',
    'Look for drips under each sink and at the hose outside.']},
  energy:{name:'Energy check', icon:'lightbulb', kind:'power', ask:'What wastes the most energy at home?', from:cite('https://www.energystar.gov/saveathome/seal_insulate/identify-problems-you-want-fix/diy-checks-inspections', 'ENERGY STAR') + ' and ' + cite('https://www.energy.gov/management/osp/articles/sustainability-treasure-hunt-home?nrg_redirect=461091', 'U.S. Department of Energy'), steps:[
    'Count the chargers that are plugged in with nothing on them. Unplug them.',
    'With an adult, shut a window on a piece of paper. If it pulls out without tearing, air can leak there too.',
    'Do the same with the fridge door. If the paper slides out easily, the seal is letting cold air out.',
    'On a cool, windy day, hold a damp hand near the edges of doors and windows. A leak feels cool.',
    'Show your family one thing you could fix together.']},
  trash:{name:'Trash count', icon:'trash-2', kind:'waste', ask:'What did you throw away most?', steps:[
    'For one whole day, write down everything you throw away.',
    'Sort your list into recycling, compost and trash.',
    'Look up what your town recycles. Fix your list if you got some wrong.',
    'Circle what you threw away most.',
    'Pick something reusable to use in its place, and try it for 3 days.']},
  food:{name:'Food rescue', icon:'carrot', kind:'grow', ask:'What did you save from the trash?', from:cite('https://www.epa.gov/recycle/preventing-wasted-food-home', 'EPA') + ' and ' + cite('https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/food-product-dating', 'USDA'), steps:[
    'Look through the fridge with an adult. List the food that needs to be used up this week.',
    'Find a "Best if Used By" date. It\'s about flavor and quality, not safety. But if food looks or smells bad, don\'t eat it.',
    'Plan one meal around the food on your list.',
    'Freeze something that won\'t be eaten in time, such as bread or sliced fruit.',
    'Compost the scraps, if you have somewhere to.']},
  pollen:{name:'Pollinator patch', icon:'flower-2', kind:'grow', ask:'What did you plant, and what visited?', from:cite('https://www.fws.gov/story/how-build-pollinator-garden', 'U.S. Fish and Wildlife Service'), steps:[
    'Find a spot with full or partial sun. A pot on a balcony works too.',
    'Look up 3 wildflowers that are native to where you live.',
    'Get seeds or plants that haven\'t been treated with pesticides.',
    'Plant them. Then weed and water them for two weeks.',
    'When something is in flower, watch for 10 minutes and count the insects. Look, but don\'t touch.']},
  route:{name:'Car-free route', icon:'bike', kind:'move', ask:'How long did it take? Would you do it again?', steps:[
    'Pick a place your family usually drives to that\'s close enough to walk or bike.',
    'Plan a safe way there with an adult. Look for sidewalks, crosswalks and quiet streets.',
    'Get ready: a helmet if you bike, and shoes and a coat for the weather.',
    'Go there without the car, with an adult if you need one.',
    'Do it again on another day.']}
};
// Field guide: what each tree, pet and wild animal is like in real life, with a source
const guide = {
  oak:['Oaks feed more than 1,000 kinds of moth and butterfly caterpillars.','https://www.nwf.org/Magazines/National-Wildlife/2024/Fall/Gardening/Planting-Oak-Trees','National Wildlife Federation'],
  spruce:['Old Tjikko, a Norway spruce in Sweden, is about 9,550 years old. Scientists found its age by carbon-dating the roots.','https://www.atlasobscura.com/places/old-tjikko','Atlas Obscura'],
  birch:['Paper birch is a pioneer. It\'s one of the first northern trees to move into open ground.','https://www.nps.gov/articles/netn-species-spotlight-paper-birch.htm','National Park Service'],
  jungle:['Rainforests cover only 2–6% of Earth\'s surface, but more than half of the world\'s plant and animal species live in them.','https://education.nationalgeographic.org/resource/rain-forest/','National Geographic'],
  acacia:['Some African acacias keep guards. Ants live in their swollen thorns and drink their nectar, and swarm anything that takes a bite, even an elephant.','https://www.nationalgeographic.com/science/article/threatened-by-elephants-try-recruiting-ants','National Geographic'],
  dark_oak:['Acorns are full of protein, fat and carbohydrates, and many forest animals eat them. Blue jays plant thousands of acorns each year.','https://www.nps.gov/articles/species-spotlight-oaks.htm','National Park Service'],
  sakura:['In 2021 the cherry trees in Kyoto, Japan, peaked on March 26. That was the earliest in more than 1,200 years of records.','https://www.cbsnews.com/news/climate-change-japan-cherry-blossom-season','CBS News'],
  mangrove:['Small fish hide in the tangle of mangrove roots. The same roots protect the coast from storm damage.','https://floridakeys.noaa.gov/plants/mangroves.html','NOAA'],
  pale_oak:['The gray "moss" hanging from southern oaks isn\'t moss. Spanish moss is in the pineapple family, and it only uses the tree for support.','https://sfyl.ifas.ufl.edu/natural-resources/sustainability-spanish-moss/','University of Florida'],
  azalea:['Flame azaleas need butterfly wings. Scientists found 56 times more of their pollen on the wings than on the bodies.','https://news.ncsu.edu/2015/06/epps-butterfly','NC State University'],
  mega_spruce:['In the rain forests of Olympic National Park, many young trees sprout on top of fallen, rotting ones.','https://www.nps.gov/olym/learn/nature/temperate-rain-forests.htm','National Park Service'],
  ancient_oak:['For most kinds of trees, the biggest ones grow fastest. In some cases, one adds as much carbon in a year as a whole smaller tree holds.','https://usgs.gov/news/large-old-trees-grow-fastest-storing-more-carbon','USGS'],
  bee:['The U.S. has about 4,000 native kinds of bees. One in 10 of them hasn\'t been named or described yet.','https://www.usgs.gov/faqs/what-role-native-bees-united-states','USGS'],
  wolf:['Yellowstone\'s wolves were brought back in 1995 and 1996, when 31 gray wolves were moved there from western Canada.','https://www.nps.gov/yell/learn/historyculture/wolf-management.htm','National Park Service'],
  fox:['A red fox can hear a mouse squeak under several feet of snow, then leap and land on it from up to 16 feet away.','https://www.nps.gov/articles/species-spotlight-red-fox.htm','National Park Service'],
  parrot:['Hundreds of macaws and other parrots gather at riverbanks in Peru to eat clay. It may give them the sodium their diet is missing.','https://www.smithsonianmag.com/travel/why-do-hundreds-macaws-gather-these-peruvian-clay-banks-180955719/','Smithsonian Magazine'],
  frog:['Scientists checked 94% of the kinds of amphibians we know about. Of those, 41% are threatened with extinction.','https://www.npr.org/2023/10/04/1203120401/scientists-looked-at-nearly-every-known-amphibian-type-theyre-not-doing-great','NPR, 2023'],
  turtle:['Sand decides if a sea turtle is male or female. Eggs above 88.8°F hatch as females, and eggs below 81.9°F hatch as males.','https://oceanservice.noaa.gov/facts/temperature-dependent.html','NOAA'],
  axolotl:['Axolotls can grow back lost limbs. In the wild they\'re down to a few canals and lakes near Mexico City, and they\'re critically endangered.','https://www.nationalgeographic.com/animals/amphibians/facts/axolotl','National Geographic'],
  mooshroom:['Mooshrooms are made up. A real cow burps out about 220 lbs of methane, a greenhouse gas, every year.','https://www.ucdavis.edu/food/news/making-cattle-more-sustainable','UC Davis'],
  butterfly:['Monarch butterflies from eastern North America migrate up to 3,000 miles. Their caterpillars can eat only one thing, milkweed.','https://www.fws.gov/species/monarch-danaus-plexippus','U.S. Fish and Wildlife Service'],
  robin:['Robins pull worms out of lawns, so pesticides can poison them. That makes them a warning sign for pollution.','https://www.allaboutbirds.org/guide/American_Robin/overview','Cornell Lab of Ornithology'],
  rabbit:['A cottontail nests in a shallow dip in the ground, lined with grass and fur.','https://mdc.mo.gov/discover-nature/field-guide/eastern-cottontail-cottontail-rabbit','Missouri Department of Conservation'],
  squirrel:['Squirrels lose up to 74% of the nuts they bury. Some of those lost acorns grow into oak trees.','https://ssec.si.edu/stemvisions-blog/why-do-squirrels-bury-nuts-and-other-mysteries','Smithsonian'],
  owl:['Most owls fly almost silently. The front edges of their wing feathers have tiny combs that break up the rushing air.','https://www.audubon.org/magazine/silent-flight-of-owls-explained','Audubon'],
  deer:['Deer grow a new set of antlers every year. Antlers are some of the fastest-growing animal tissue on Earth.','https://www.fws.gov/story/antlers','U.S. Fish and Wildlife Service'],
  moth:['Luna moths don\'t eat as adults, and they live less than 10 days. All the eating is done by the caterpillars, on leaves of birch, walnut and other trees.','https://www.chesapeakebay.net/discover/field-guide/entry/luna-moth','Chesapeake Bay Program'],
  jay:['Blue jays love acorns. They get credit for helping oak trees spread after the last ice age.','https://www.allaboutbirds.org/guide/Blue_Jay/overview','Cornell Lab of Ornithology'],
  bluebird:['Other birds, such as starlings, compete for the holes bluebirds nest in. Nest boxes put up by people eased that, and bluebird numbers have been recovering.','https://www.allaboutbirds.org/guide/Eastern_Bluebird/lifehistory','Cornell Lab of Ornithology'],
  hawk:['Mammals make up most of what a red-tailed hawk eats, such as voles, mice and rabbits.','https://www.allaboutbirds.org/guide/Red-tailed_Hawk/lifehistory','Cornell Lab of Ornithology'],
  crossbill:['The tips of a crossbill\'s beak cross over each other. It uses them to pry seeds out of cones.','https://www.nps.gov/romo/learn/nature/red_crossbill.htm','National Park Service'],
  hare:['Snowshoe hares are brown in summer and almost pure white in winter.','https://www.nps.gov/articles/snowshoe-hare.htm','National Park Service'],
  moose:['Water plants can be as much as half of what a moose eats. They give it the sodium it needs.','https://www.nsf.gov/news/lake-land-land-lakes','U.S. National Science Foundation'],
  lynx:['In the north, Canada lynx eat almost nothing but snowshoe hares. Their big furry feet let them walk on top of the snow.','https://www.nwf.org/Educational-Resources/Wildlife-Guide/Mammals/Canada-Lynx','National Wildlife Federation'],
  ant:['In Central America, acacia trees give ants hollow thorns to live in and nectar to drink. In return, the ants bite and sting animals that try to eat the tree.','https://kids.frontiersin.org/articles/10.3389/frym.2022.811444','Frontiers for Young Minds'],
  toucan:['Toucans eat mostly fruit. The seeds pass through them, which helps replant the forest.','https://animals.sandiegozoo.org/animals/toucan','San Diego Zoo'],
  sloth:['Algae grow in a sloth\'s fur. It usually climbs down from its tree only about once a week, to poop.','https://nationalzoo.si.edu/animals/news/why-are-sloths-so-slow-and-other-sloth-facts','Smithsonian\'s National Zoo'],
  harpy:['A harpy eagle\'s back talons are 5 inches long, bigger than a grizzly bear\'s claws. It hunts monkeys and sloths.','https://animals.sandiegozoo.org/node/120','San Diego Zoo'],
  crab:['Mangrove tree crabs climb up into the branches at high tide. They eat bits of the same trees they live in.','https://ocean.si.edu/node/108187','Smithsonian Ocean'],
  reeffish:['Mangroves are a nursery for many reef fish. The young ones find refuge in the tangled roots.','https://floridakeys.noaa.gov/plants/mangroves.html','NOAA'],
  spoonbill:['Scientists think a roseate spoonbill gets its pink color from the crustaceans it eats. In Florida it usually nests in mangroves.','https://nationalzoo.si.edu/animals/roseate-spoonbill','Smithsonian\'s National Zoo'],
  osprey:['Fish make up 99% of what an osprey eats. It has been seen catching more than 80 kinds.','https://www.allaboutbirds.org/guide/Osprey/lifehistory','Cornell Lab of Ornithology']
};
// The quiz window shows the day's facts, and all of them on request: topic, then text with its source
const facts = {
  worry:['Youth and the climate', '<strong>Eco-anxiety:</strong> a survey asked people aged 16 to 25 in 10 countries about climate change. 84% were at least moderately worried, and over 45% said it hurt their daily lives (<a href="https://pubmed.ncbi.nlm.nih.gov/34895496/" target="_blank" rel="noopener">The Lancet Planetary Health, 2021</a>).'],
  school:['Youth and the climate', '<strong>School waste:</strong> Minnesota schools make about half a pound of waste per student a day. If every state is like that, U.S. schools make about 14,500 tons a day (<a href="https://www.waste360.com/waste-management-business/what-are-school-recycling-programs-teaching-our-kids-" target="_blank" rel="noopener">Waste360, 2015</a>).'],
  together:['Youth and the climate', '<strong>Acting together helps:</strong> in a study of U.S. young adults, climate anxiety was less tied to depression symptoms for people who took part in group climate action (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8883014" target="_blank" rel="noopener">Current Psychology, 2022</a>).'],
  vampire:['Energy and emissions', '<strong>Vampire power:</strong> many devices use power even when they\'re off or on standby. Together that\'s about 5–10% of the electricity in a home (<a href="https://standby.lbl.gov/node/7" target="_blank" rel="noopener">Lawrence Berkeley National Laboratory</a>).'],
  led:['Energy and emissions', '<strong>LED bulbs:</strong> use up to 90% less energy and last up to 25 times longer than old-style incandescent bulbs (<a href="https://www.energy.gov/lighting" target="_blank" rel="noopener">Energy.gov</a>).'],
  trips:['Energy and emissions', '<strong>Short trips:</strong> over half of U.S. trips in 2021 were under 3 miles (<a href="https://www.energy.gov/node/4818390" target="_blank" rel="noopener">Energy.gov</a>). Biking instead of driving saves about 0.9 lbs of CO₂ per mile (<a href="https://www.epa.gov/greenvehicles/greenhouse-gas-emissions-typical-passenger-vehicle" target="_blank" rel="noopener">EPA</a>).'],
  washer:['Energy and emissions', '<strong>Laundry:</strong> heating the water takes about 90% of the energy a washing machine uses, so a cold wash saves most of it (<a href="https://www.energystar.gov/products/clothes_washers" target="_blank" rel="noopener">Energy Star</a>).'],
  thermostat:['Energy and emissions', '<strong>Thermostats:</strong> turning one back 7–10°F for 8 hours a day can save up to 10% a year on heating and cooling (<a href="https://www.energy.gov/es/energysaver/thermostats" target="_blank" rel="noopener">Energy.gov</a>).'],
  idling:['Energy and emissions', '<strong>Idling:</strong> leaving a car engine running for just 10 seconds uses more fuel than turning it off and on again (<a href="https://www.energy.gov/cmei/vehicles/articles/fotw-1239-may-23-2022-idling-engine-little-10-seconds-will-use-more-fuel" target="_blank" rel="noopener">Energy.gov</a>).'],
  transport:['Energy and emissions', '<strong>Getting around:</strong> transportation made 28% of U.S. greenhouse gas emissions in 2022, more than any other part of the economy (<a href="https://www.epa.gov/greenvehicles/fast-facts-transportation-greenhouse-gas-emissions" target="_blank" rel="noopener">EPA</a>).'],
  renewable:['Energy and emissions', '<strong>Clean power:</strong> about 21% of U.S. electricity came from renewable sources in 2023 (<a href="https://www.eia.gov/tools/faqs/faq.php?id=427&amp;t=2" target="_blank" rel="noopener">EIA</a>).'],
  miles:['Energy and emissions', '<strong>Food miles:</strong> what you eat usually matters more than how far it traveled. For most foods, transport makes less than 10% of the greenhouse gas (<a href="https://ourworldindata.org/food-choice-vs-eating-local" target="_blank" rel="noopener">Our World in Data</a>).'],
  cows:['Energy and emissions', '<strong>Cows and methane:</strong> one cow burps out about 220 lbs of methane, a greenhouse gas, every year (<a href="https://www.ucdavis.edu/food/news/making-cattle-more-sustainable" target="_blank" rel="noopener">UC Davis</a>).'],
  beef:['Water', '<strong>Food and water:</strong> 1 lb of beef takes about 1,800 gallons of water; 1 lb of vegetables takes about 39 (<a href="https://www.weforum.org/stories/nature-and-biodiversity/water-footprint-food-sustainability" target="_blank" rel="noopener">World Economic Forum</a>).'],
  leaks:['Water', '<strong>Leaks:</strong> the average family can waste 9,400 gallons of water a year from leaks at home (<a href="https://www.epa.gov/watersense/statistics-and-facts" target="_blank" rel="noopener">EPA</a>).'],
  shower:['Water', '<strong>Showers:</strong> a standard showerhead uses 2.5 gallons of water a minute. Ones with the WaterSense label use 2 or less (<a href="https://www.epa.gov/watersense/showerheads" target="_blank" rel="noopener">EPA</a>).'],
  salty:['Water', '<strong>Earth\'s water:</strong> over 96% of it is salty ocean water. Most of the fresh water, over 68%, is locked in ice and glaciers (<a href="https://www.usgs.gov/water-science-school/science/how-much-water-there-earth" target="_blank" rel="noopener">USGS</a>).'],
  again:['Waste and recycling', '<strong>Aluminum and glass:</strong> can be recycled over and over again (<a href="https://aluminum.org/Recycling" target="_blank" rel="noopener">Aluminum Association</a>, <a href="https://www.epa.gov/recycle/how-do-i-recycle-common-recyclables" target="_blank" rel="noopener">EPA</a>).'],
  bottle:['Waste and recycling', '<strong>Plastic bottles:</strong> charts often say they last 450 years in the ocean. When researchers looked for the studies behind numbers like that, they couldn\'t find any, so nobody knows the real time (<a href="https://www.whoi.edu/news-insights/content/the-many-lifetimes-of-plastics" target="_blank" rel="noopener">Woods Hole Oceanographic Institution</a>).'],
  food:['Waste and recycling', '<strong>Food waste:</strong> about 13% of the world\'s food is lost before it reaches stores, and another 19% is wasted by stores, restaurants and homes (<a href="https://news.un.org/en/story/2024/03/1148036" target="_blank" rel="noopener">UN, 2024</a>).'],
  pizza:['Waste and recycling', '<strong>Pizza boxes:</strong> can be recycled even with grease on them. Take out the food scraps and flatten the box first (<a href="https://www.epa.gov/recycle/how-do-i-recycle-common-recyclables" target="_blank" rel="noopener">EPA</a>). Some towns have their own rules, so check yours.'],
  cans:['Waste and recycling', '<strong>New cans from old:</strong> making aluminum cans from recycled cans uses 95% less energy than making them from ore (<a href="https://www.eia.gov/energyexplained/energy-and-the-environment/recycling-and-energy.php" target="_blank" rel="noopener">EIA</a>).'],
  landfill:['Waste and recycling', '<strong>Landfills:</strong> food is the largest part of what U.S. landfills take in, at about 24% (<a href="https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling/national-overview-facts-and-figures-materials" target="_blank" rel="noopener">EPA, 2018 data</a>).'],
  tree:['Nature', '<strong>Trees and carbon:</strong> one mature tree can absorb over 48 lbs of CO₂ a year (<a href="https://arborday.org/trees/treefacts/" target="_blank" rel="noopener">Arbor Day Foundation</a>).'],
  mangrove:['Nature', '<strong>Mangroves:</strong> can store up to 4 times more carbon per acre than most other tropical forests (<a href="https://www.eurekalert.org/news-releases/547939" target="_blank" rel="noopener">U.S. Forest Service</a>).'],
  oxygen:['Nature', '<strong>Ocean oxygen:</strong> roughly half of the oxygen made on Earth comes from the ocean, mostly from tiny drifting plankton. Sea life uses up about as much (<a href="https://oceanservice.noaa.gov/facts/ocean-oxygen.html" target="_blank" rel="noopener">NOAA</a>).'],
  fungi:['Nature', '<strong>Fungi and roots:</strong> fungi on tree roots pass water and nutrients from the soil to the tree. Scientists still debate whether trees share food through them (<a href="https://www.ualberta.ca/en/folio/2023/02/do-trees-really-talk-to-each-other-through-underground-fungal-networks.html" target="_blank" rel="noopener">University of Alberta</a>).'],
  reef:['Nature', '<strong>Coral reefs:</strong> cover less than 1% of the seafloor but support at least 25% of ocean species (<a href="https://www.unep.org/coral-reefs" target="_blank" rel="noopener">UN Environment Programme</a>).'],
  heat:['Nature', '<strong>Ocean heat:</strong> the ocean has taken in about 90% of the extra heat from global warming over the past century (<a href="https://science.nasa.gov/earth/explore/earth-indicators/ocean-warming/" target="_blank" rel="noopener">NASA</a>).'],
  peat:['Nature', '<strong>Peatlands:</strong> these wetlands cover about 3% of the land on Earth but store twice as much carbon as all the world\'s forests (<a href="https://www.unep.org/news-and-stories/story/peatlands-store-twice-much-carbon-all-worlds-forests" target="_blank" rel="noopener">UN Environment Programme</a>).'],
  shade:['Nature', '<strong>City trees:</strong> a review of 308 studies found that urban forests were 3°F cooler on average than parts of the city without plants (<a href="https://www.epa.gov/heatislands/benefits-trees-and-vegetation" target="_blank" rel="noopener">EPA</a>).'],
  rain:['Nature', '<strong>Rainforests:</strong> cover only 2–6% of Earth\'s surface, but more than half of the world\'s plant and animal species live in them (<a href="https://education.nationalgeographic.org/resource/rain-forest/" target="_blank" rel="noopener">National Geographic</a>).'],
  frogs:['Nature', '<strong>Amphibians:</strong> 41% of the frogs, salamanders and other amphibians that scientists checked are threatened with extinction (<a href="https://www.npr.org/2023/10/04/1203120401/scientists-looked-at-nearly-every-known-amphibian-type-theyre-not-doing-great" target="_blank" rel="noopener">NPR, 2023</a>).'],
  bees:['Nature', '<strong>Native bees:</strong> the U.S. has about 4,000 native kinds. In almost all crops, they do most of the pollinating or add to what honey bees do (<a href="https://www.usgs.gov/faqs/what-role-native-bees-united-states" target="_blank" rel="noopener">USGS</a>).'],
  pollen:['Nature', '<strong>Pollinators:</strong> up to 35% of the world\'s food crops need animals like bees to reproduce (<a href="https://www.fws.gov/our-work/pollinators/pollinators-benefit-agriculture" target="_blank" rel="noopener">U.S. Fish and Wildlife Service</a>).']
};
// Each question names its fact with f. The first answer is the right one; they get shuffled.
const quizPool = [
  {f:'school',q:'By one estimate, how much waste do U.S. schools produce every school day?',o:['14,500 tons','5,000 tons','50,000 tons']},
  {f:'worry',q:'In a survey of people aged 16 to 25, how many were at least moderately worried about climate change?',o:['84%','24%','54%']},
  {f:'together',q:'In a study of U.S. young adults, who showed a weaker link between climate anxiety and depression symptoms?',o:['People who took part in group climate action','People who avoided the news','People who lived near the ocean']},
  {f:'vampire',q:'What is "vampire power"?',o:['Energy used by electronics that are plugged in while off or on standby','Power from solar panels during an eclipse','Extra power for air conditioning at night']},
  {f:'vampire',q:"About how much of a home's electricity goes to devices that are off or on standby?",o:['5–10%','Under 1%','30–40%']},
  {f:'led',q:'How much less energy can LED bulbs use than incandescent bulbs?',o:['Up to 90% less','Up to 10% less','Up to 30% less']},
  {f:'led',q:'How much longer can an LED bulb last than an incandescent bulb?',o:['Up to 25 times longer','Up to 2 times longer','Up to 5 times longer']},
  {f:'trips',q:'How many U.S. trips in 2021 were under 3 miles?',o:['Over half','About 1 in 10','About 1 in 4']},
  {f:'trips',q:'How much CO₂ does biking one mile save, compared with driving it?',o:['About 0.9 lbs','About 0.09 lbs','About 9 lbs']},
  {f:'beef',q:'About how much water does 1 lb of beef take?',o:['1,800 gallons','18 gallons','180 gallons']},
  {f:'beef',q:'About how much water does 1 lb of vegetables take?',o:['39 gallons','390 gallons','3,900 gallons']},
  {f:'again',q:'Which materials can be recycled over and over again?',o:['Aluminum and glass','Food scraps and leaves','Used paper towels']},
  {f:'bottle',q:'How long does a plastic bottle last in the ocean?',o:['Nobody knows for sure','Exactly 450 years','Less than a year']},
  {f:'food',q:"How much of the world's food is wasted by stores, restaurants and homes?",o:['About 19%','About 2%','About 60%']},
  {f:'pizza',q:'Can a greasy pizza box be recycled, according to the EPA?',o:['Yes, once the food scraps are out','No, any grease ruins it','Only the lid']},
  {f:'tree',q:'How much CO₂ can one mature tree absorb in a year?',o:['Over 48 lbs','About 1 lb','About 5 lbs']},
  {f:'mangrove',q:'How much carbon can mangroves store per acre, compared with most other tropical forests?',o:['Up to 4 times more','About the same','About half as much']},
  {f:'oxygen',q:'Where is about half of the oxygen on Earth made?',o:['In the ocean, mostly by plankton','In tropical rainforests','In old oak and redwood forests']},
  {f:'oxygen',q:'What uses up about as much oxygen as the ocean makes?',o:['Sea life','Ships','Volcanoes']},
  {f:'fungi',q:'What do fungi on tree roots do for the tree?',o:['Pass it water and nutrients from the soil','Keep its roots dry','Make its leaves change color']},
  {f:'washer',q:'What uses most of the energy in a washing machine?',o:['Heating the water','Spinning the clothes','Draining the water']},
  {f:'thermostat',q:'How much can turning a thermostat back 7–10°F for 8 hours a day save on heating and cooling?',o:['Up to 10% a year','Up to 1% a year','Up to 60% a year']},
  {f:'idling',q:'How long can a car idle before it uses more fuel than a restart?',o:['About 10 seconds','About 5 minutes','About 20 minutes']},
  {f:'transport',q:'Which part of the U.S. economy made the most greenhouse gas in 2022?',o:['Transportation','Farming','Homes']},
  {f:'transport',q:'How much of U.S. greenhouse gas emissions came from transportation in 2022?',o:['28%','8%','68%']},
  {f:'renewable',q:'How much U.S. electricity came from renewable sources in 2023?',o:['About 21%','About 2%','About 75%']},
  {f:'cans',q:'How much less energy does it take to make cans from recycled aluminum instead of ore?',o:['95% less','15% less','45% less']},
  {f:'landfill',q:'What is the largest part of what goes into U.S. landfills?',o:['Food','Glass','Metal']},
  {f:'landfill',q:'About how much of what U.S. landfills take in is food?',o:['24%','4%','64%']},
  {f:'leaks',q:'How much water can the average family waste from leaks in a year?',o:['9,400 gallons','94 gallons','940 gallons']},
  {f:'shower',q:'How much water does a standard showerhead use each minute?',o:['2.5 gallons','Half a gallon','12 gallons']},
  {f:'salty',q:'How much of Earth\'s water is salty ocean water?',o:['Over 96%','About 50%','About 70%']},
  {f:'salty',q:'Where is most of Earth\'s fresh water?',o:['In ice and glaciers','In lakes and rivers','In clouds']},
  {f:'reef',q:'How much of the seafloor do coral reefs cover?',o:['Less than 1%','About 10%','About 25%']},
  {f:'reef',q:'How many ocean species do coral reefs support?',o:['At least 25%','About 2%','About 90%']},
  {f:'heat',q:'How much of the extra heat from global warming has the ocean taken in?',o:['About 90%','About 10%','About 40%']},
  {f:'peat',q:'How much carbon do peatlands store, compared with all the forests on Earth?',o:['Twice as much','Half as much','About the same']},
  {f:'peat',q:'How much of the land on Earth is peatland?',o:['About 3%','About 20%','About 40%']},
  {f:'shade',q:'How much cooler are urban forests than parts of a city without plants?',o:['About 3°F','About 15°F','About 30°F']},
  {f:'pollen',q:'How many of the world\'s food crops need animals like bees to reproduce?',o:['Up to 35%','Up to 5%','Up to 95%']},
  {f:'miles',q:'For most foods, how much of the greenhouse gas comes from transporting them?',o:['Less than 10%','About half','Over 90%']},
  {f:'cows',q:'How much methane does one cow burp out in a year?',o:['About 220 lbs','About 2 lbs','About 20 lbs']},
  {f:'rain',q:'How many of the world\'s plant and animal species live in rainforests?',o:['More than half','About 1 in 20','About 1 in 5']},
  {f:'frogs',q:'How many of the amphibian species that scientists checked are threatened with extinction?',o:['41%','4%','14%']},
  {f:'bees',q:'About how many native kinds of bees does the U.S. have?',o:['4,000','40','400']}
];
// A question's id is its fact and its place among that fact's questions, so add new ones after the old ones
quizPool.forEach((x, i) => { x.id = `${x.f}.${quizPool.slice(0, i + 1).filter(y => y.f === x.f).length}`; });
// 5 a day, with no repeats until all have been asked
function dailyQuiz(n = dayNum()) {
  const days = quizPool.length / 5, today = shuffle(quizPool, seeded(Math.floor(n / days))).slice(n % days * 5, n % days * 5 + 5), rnd = seeded(n + 1e6);
  return today.map(x => { const o = shuffle(x.o, rnd); return {id:x.id, f:x.f, q:x.q, o, a:o.indexOf(x.o[0])}; });
}
// icon, name, bin, why, and 1 for the ones people often get wrong. Checked against EPA's recycling and home composting pages and county recycling guides.
const sortItems = [
  ['package','Pizza box, scraps out','recycle','Grease is fine once the food is out.',1],['banana','Banana peel','compost','Food in a landfill gives off methane. In compost it feeds soil.'],
  ['cylinder','Aluminum soda can','recycle','Aluminum can be recycled again and again.'],['apple','Apple core','compost','Food in a landfill gives off methane. In compost it feeds soil.'],
  ['newspaper','Old newspaper','recycle','Paper fibers can become new paper.'],['popcorn','Potato chip bag','trash','Thin plastic films can\'t go in the home recycling bin.',1],
  ['package','Flattened cardboard','recycle','Flat boxes leave room for more.'],['leaf','Dry leaves','compost','Leaves are the "browns" that compost needs.'],
  ['cup-soda','Plastic straw and wrapper','trash','Too small and mixed to be sorted.',1],['milk','Clean glass jar','recycle','Glass can be recycled over and over.'],
  ['bean','Used coffee grounds','compost','Grounds count as "greens", and the paper filter can go in too.',1],['coffee','Styrofoam takeout cup','trash','Very few towns take foam at the curb.',1],
  ['pill-bottle','Rinsed shampoo bottle','recycle','The cap and label can stay on.',1],['egg','Crushed eggshells','compost','Shells count as "greens" in a compost pile.',1],
  ['candy','Shiny candy wrapper','trash','Thin wrappers can\'t go in the home recycling bin.'],['cylinder','Empty soup can','recycle','Rinse it first, so food doesn\'t spoil the paper.'],
  ['book-open','Old magazine','recycle','Shiny paper is still paper.',1],['package','Cereal box','recycle','Take the plastic bag out first.'],
  ['milk','Empty glass bottle','recycle','Glass can be recycled over and over.'],['carrot','Carrot tops','compost','Vegetable scraps are "greens" for compost.'],
  ['sprout','Grass clippings','compost','Fresh clippings are "greens" for compost.'],['banana','Orange peel','compost','Fruit scraps are "greens" for compost.'],
  ['coffee','Broken ceramic mug','trash','Ceramic isn\'t glass, so it can\'t go in with bottles and jars.',1],['utensils','Plastic fork','trash','Plastic utensils can\'t be recycled.',1],
  ['mail','Envelope with a plastic window','recycle','Mail can go in, even with the window.',1],['milk','Empty water bottle, cap on','recycle','The cap can stay on the bottle.',1],
  ['coffee','Paper tea bag, no staple','compost','Tea bags count as "greens" in a compost pile.',1],['bone','Chicken bones','trash','Meat, fish and bones don\'t belong in a home compost pile.',1],
  ['shopping-bag','Plastic grocery bag','drop','It can be recycled, but not in the bin at home. Many grocery stores take them.',1],['package','Clean plastic wrap from a pack of paper towels','drop','Many stores that take plastic bags take wrap too.',1],
  ['battery','Rechargeable battery','drop','Most batteries don\'t belong in the trash or the recycling bin.',1],['laptop','Broken laptop','drop','Electronics go to a collection site, never in the recycling bin.']
];
// Avatars are saved as these characters (also on the leaderboard) and drawn as pixel art.
const pixels = (rows, c) => `<svg viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges">${rows.map((l, y) => [...l].map((k, x) => c[k] ? `<rect x="${x}" y="${y}" width="1" height="1" fill="${c[k]}"/>` : '').join('')).join('')}</svg>`;
const crop = (svg, box) => svg.replace('0 0 64 64', box);
const avatarArt = {
  '🌱':pixels(['............','.gg......gg.','.gggg..gggg.','.gdgg..ggdg.','..gdgggdgg..','...gddddg...','.....dd.....','.....dd.....','.....dd.....','...ssssss...','..ssssssss..','............'],{g:'#7cb342',d:'#558b2f',s:'#8a5a2b'}),
  '🦊':crop(svgPetFox, '6 9 50 50'), '🐝':crop(svgPetBee, '8 6 45 45'), '🐢':crop(svgPetTurtle, '4 10 50 50'),
  '🦋':pixels(['............','.oo......oo.','oooo.kk.oooo','oyyookkooyyo','oyyyokkoyyyo','.ooookkoooo.','..oookkooo..','..oyokkoyo..','.ooyokkoyoo.','..oo.kk.oo..','.....kk.....','............'],{o:'#f39c12',y:'#ffd54f',k:'#3e2723'}),
  '🌻':pixels(['....yyyy....','..yyyyyyyy..','..yybbbbyy..','.yybbbbbbyy.','.yybbbbbbyy.','..yybbbbyy..','..yyyyyyyy..','....yyyy....','.gg..dd..gg.','..ggddddgg..','.....dd.....','.....dd.....'],{y:'#fbc02d',b:'#6d4c41',g:'#7cb342',d:'#558b2f'})
};
// Wild animals show up on their own as the forest gets bigger and more mixed
const wildlife = [
  {name:'butterfly',need:2,of:'kinds',uses:[['azalea',1,'flowers to visit']],x:33,y:92,s:30,svg:avatarArt['🦋']},
  {name:'robin',need:4,of:'kinds',x:58,y:118,s:32,svg:pixels(['............','....bbbb....','...bbbbbb...','..ybbkbbbb..','.yybbbbbbbb.','...rrrbbbbb.','...rrrrbbbbb','...rrrrbbb.b','....rrrww...','.....www....','.....y.y....','.....y.y....'],{b:'#6d5a4b',k:'#1b1b1b',y:'#e0a030',r:'#e2572b',w:'#f3ead9'})},
  {name:'rabbit',need:10,of:'trees',x:46,y:3,s:36,svg:pixels(['...bb.bb....','...bp.bp....','...bp.bp....','...bbbbb....','..bbkbbbb...','..pbbbbbb...','...bbbbbbbb.','....bbbbbbbw','...bbbbbbbbw','...bbbbbbbb.','..bbb..bbbb.','............'],{b:'#a58a6f',p:'#e8b8a8',k:'#1b1b1b',w:'#fff'})},
  {name:'squirrel',need:7,of:'kinds',uses:[['oaks',1,'acorns to bury']],x:71,y:3,s:36,svg:pixels(['........ooo.','..o....ooooo','..oo...oodoo','.oooo..oodoo','okooo...oddo','.oooo...ooo.','..oooo.ooo..','.nowwooooo..','.nowwoooo...','..owwoooo...','..ooooooo...','............'],{o:'#c0672b',d:'#8f4617',k:'#1b1b1b',w:'#f6e3cc',n:'#7a4a22'})},
  {name:'owl',need:20,of:'trees',top:true,x:21,y:104,s:34,svg:pixels(['..b......b..','..bbbbbbbb..','..bwwbbwwb..','..bwkbbkwb..','..bwwyywwb..','..bbbyybbb..','.dbccccccbd.','.dbcbccbcbd.','.dbccccccbd.','..bcbccbcb..','...bbbbbb...','....y..y....'],{b:'#7a5a3c',d:'#5a3f28',w:'#fff4dc',k:'#1b1b1b',y:'#eaa52a',c:'#c9a578'})},
  {name:'deer',need:40,of:'trees',x:88,y:2,s:52,svg:pixels(['.a.a........','.aaa........','..bb........','bkbbb.......','bbbbb.......','...bb.......','...bbbbbbbw.','...bbwbwbbw.','...bbbbbbbb.','...bbccccbb.','...b.b..b.b.','...b.b..b.b.'],{a:'#8d6e4f',b:'#b5793f',c:'#e8cfa8',k:'#1b1b1b',w:'#f6e8d2'})}
];
// The food web: animals that come because of what a student planted. When everything in `needs` is there, one animal visits on each day
// a habit is logged. After `stay` visits it moves in for good. `top` marks the hunters, which wait for their prey to move in first.
const plants = { // what a need calls it, for one and for more, and the trees that count
  oaks:['oak','oaks',['oak','dark_oak','pale_oak','ancient_oak']], spruces:['spruce','spruces',['spruce','mega_spruce']], any:['tree','trees',Object.keys(trees)],
  birch:['birch','birches',['birch']], azalea:['azalea','azaleas',['azalea']], acacia:['acacia','acacias',['acacia']], jungle:['jungle tree','jungle trees',['jungle']],
  mangrove:['mangrove','mangroves',['mangrove']], ancient_oak:['ancient oak','ancient oaks',['ancient_oak']]
};
const web = {
  moth:{name:'Luna moth',biome:'meadow',stay:3,needs:[['birch',2,'leaves for its caterpillars']],s:34,at:'trunk',svg:pixels(['................','.gg..........gg.','gGgg..o..o..ggGg','ggggg.oooo.ggggg','gGrGggowwoggGrGg','ggrgggowwogggrgg','.ggggggwwgggggg.','..gggggwwggggg..','...gGggwwggGg...','...gGrg..grGg...','....ggg..ggg....','....gg....gg....','....gg....gg....','.....g....g.....','.....gg..gg.....','................'],{g:'#a5dc9a',G:'#6fb77a',r:'#a34a72',o:'#b58a4a',w:'#fff8e6'})},
  jay:{name:'Blue jay',biome:'meadow',stay:3,needs:[['oaks',3,'acorns to eat']],s:36,at:'canopy',svg:pixels(['................','..bb............','..bbb...........','.bbbbb..........','.bwkwb..........','kkwwwb..........','..kkkbbb........','..wwwbbbbb......','..wwwbDbwbb.....','..wwwwbDbwbb....','...wwwwbDbwbbb..','....wwwwbbDbDbDb','......ww..bwbDbw','.....k.k........','.....k.k........','................'],{b:'#3f86d8',D:'#1d4f96',w:'#eef4fb',k:'#1b1b1b'})},
  bluebird:{name:'Eastern bluebird',biome:'meadow',stay:4,needs:[['birdhouse',1,'a safe hole to nest in']],s:32,at:'canopy',svg:pixels(['................','................','....bbbb........','...bbbbbb.......','...bkbbbb.......','.kkbbbbbbb......','...ooobbbbb.....','...oooobbbbb....','...oooobDbbbb...','...oooobbDbbbb..','....oowwbbDDbbb.','.....wwww..DDDb.','......k.k....DDD','......k.k.......','................','................'],{b:'#3f7fe0',D:'#2456a8',o:'#d9703a',w:'#f7f1e6',k:'#1b1b1b'})},
  hawk:{name:'Red-tailed hawk',biome:'meadow',stay:5,top:true,needs:[['rabbit',1,'food'],['any',15,'a tall one to nest in']],s:48,at:'top',svg:pixels(['................','....bbbb........','...bbbbbb.......','..bbkbbbb.......','.yyybbbbbb......','.kybbwwbbbb.....','...wwwwbbbbb....','...wbwwbbDbbb...','...wwbwbbbDbbb..','...bwbwwbDbDbb..','...wwwwwbbbDbbb.','....wwwwwbbbbbb.','.....www.rrrrb..','.....y.y..rrrr..','....yy.yy..rrrr.','............rr..'],{b:'#7a5236',D:'#54351f',w:'#f6ead6',r:'#cf5a2c',y:'#eab02f',k:'#1b1b1b'})},
  crossbill:{name:'Red crossbill',biome:'taiga',stay:3,needs:[['spruces',2,'seeds from their cones']],s:32,at:'canopy',svg:pixels(['................','................','.....rrrr.......','....rrrrrr......','.k..rkrrrr......','.kkkrrrrrrr.....','..kkrrrrrrrr....','.k.rrrrrrrDrr...','...rrrrrrDDDrr..','...rrrrrDDDDDr..','....rrrrrDDDDD..','.....rrrr..DDDD.','......k.k...DD..','......k.k.......','................','................'],{r:'#cf3f33',D:'#5a3a36',k:'#2a2a2a'})},
  hare:{name:'Snowshoe hare',biome:'taiga',stay:3,needs:[['spruces',4,'a spruce forest to live in']],s:38,at:'ground',svg:pixels(['................','...ww.ww........','...wk.wk........','...ww.ww........','...wp.wp........','...wwwww........','..wwwwwww.......','..wkwwwww.......','.pwwwwwwwwww....','..gwwwwwwwwwgg..','...gwwwgwwwwwgg.','...gwwgwwwgwwwgg','...gwwwwwgwwwwgg','...gg.ggwwwwggg.','..ggg.gggg.gggg.','................'],{w:'#f1f5f8',g:'#b4c4d0',p:'#f0b9b4',k:'#2a2a2a'})},
  moose:{name:'Moose',biome:'taiga',stay:4,needs:[['pond',1,'water plants to eat'],['birch',2,'twigs to eat in winter']],s:78,at:'ground',svg:pixels(['.a.a......a.a...','.aaaa....aaaa...','..aaaa..aaaa....','....aa..aa......','...bbbbbb.......','..bbkbbbb.......','bbbbbbbbbbb.....','bbbb.bbbbbbbbbb.','.bb..bbbbbbbbbbb','..d..bbbbbbbbbbb','..d..bbbbbbbbbbb','......bbbbbbbbb.','......bbb...bbb.','......ll.l..ll.l','......ll.l..ll.l','......ll.l..ll.l'],{a:'#d8b98a',b:'#5d3f2a',d:'#46301f',l:'#a48a72',k:'#fff'})},
  lynx:{name:'Canada lynx',biome:'taiga',stay:5,top:true,needs:[['hare',1,'food']],s:56,at:'ground',svg:pixels(['................','.k...k..........','.tk.kt..........','.ttttt..........','.tktktt.........','wtttttww........','wwwnwwwtttttt...','.wwwwwttttsttt..','..wwwtttstttttk.','...wtttttttsttk.','...ttsttsttttt..','...tttttttsttt..','...tt.tt..tttt..','...tt.tt..tt.tt.','..ttt.tt.ttt.tt.','................'],{t:'#b8a48a',s:'#7d6a53',w:'#f3ece0',k:'#1b1b1b',n:'#d98d8d'})},
  ant:{name:'Acacia ant',biome:'jungle',stay:3,needs:[['acacia',1,'hollow thorns to live in']],s:28,at:'trunk',svg:pixels(['................','.....k..k.......','......kk........','....r.rr.r......','...r.rkrk.r.....','.....rrrr.......','......rr........','..r..rrrr..r....','...rrrrrrrr.....','......rr........','..rrrrrrrrrr....','.r...rrrr...r...','....DDrrDD......','...rDDDDDDr.....','..r.DDDDDD.r....','.....DDDD.......'],{r:'#b3541e',D:'#6e2f12',k:'#2a1408'})},
  toucan:{name:'Toucan',biome:'jungle',stay:3,needs:[['jungle',2,'fruit to eat, and holes to nest in']],s:44,at:'canopy',svg:pixels(['................','......kkkkk.....','.....kkkkkkk....','.ooookbekkkk....','ooooookkkkkkk...','oygoorwwkkkkk...','yyg...wwwkkkkk..','.k....wwwkkkkk..','......wwwkkkkkk.','......wwkkkkkkk.','.......kkkkkkkk.','........kkkkkkk.','........rr..kkk.','.......b.b...kkk','.......b.b...kkk','..............kk'],{k:'#20242b',o:'#f28c28',y:'#f7c948',g:'#5fae5d',r:'#d3392f',w:'#fff3d6',b:'#4aa3d8',e:'#0b0b0b'})},
  sloth:{name:'Sloth',biome:'jungle',stay:4,needs:[['jungle',4,'leaves to eat, high off the ground']],s:50,at:'canopy',svg:pixels(['nnnnnnnnnnnnnnnn','NNnNNNnNNNnNNNnN','..kk........kk..','..bb........bb..','..bb........bb..','..bbb......bbb..','...bbbggbbbbb...','..bbbbbbbbgbb...','.fffbbgbbbbbbb..','fffffbbbbgbbbb..','fkffkbbbbbbbbb..','dfnfdbgbbbbgb...','.ffffbbbbbbb....','..ff..bbbbb.....','................','................'],{n:'#8a5a2b',N:'#5f3b1b',b:'#a08a6c',g:'#86a55c',f:'#e9d9bb',d:'#6f5a43',k:'#2b2118'})},
  harpy:{name:'Harpy eagle',biome:'jungle',stay:5,top:true,needs:[['sloth',1,'food'],['jungle',6,'a giant one to nest in']],s:54,at:'top',svg:pixels(['...g.g.g........','...ggggg........','..gggggg........','..gkgggg........','.kkgggggk.......','.k.kkkkkkk......','...wkkkkkkk.....','...wwkkkkkkk....','...wwwkkgkkkk...','...wwwkkkgkkkk..','...wwwwkkkgkkk..','...wgwgwkkkkkkk.','....yy.yy.gkgkg.','....yy.yy..kgkgk','...yyy.yyy..gkgk','...k.k.k.k...kg.'],{g:'#b9c2cb',k:'#30363d',w:'#f8f8f4',y:'#edb93a'})},
  crab:{name:'Mangrove tree crab',biome:'coast',stay:3,needs:[['mangrove',1,'leaves to eat and branches to climb']],s:32,at:'trunk',svg:pixels(['................','................','..rr........rr..','.rr.r......r.rr.','.r..r......r..r.','.rrrr.k..k.rrrr.','..rr..k..k..rr..','...rrrrrrrrrr...','...rrDrrrrDrr...','...rrrrDDrrrr...','.r..rrrrrrrr..r.','r.rrrDrrrrDrrr.r','..r.rrrrrrrr.r..','.r.r.r....r.r.r.','...r........r...','................'],{r:'#b8432f',D:'#7c2618',k:'#1b1b1b'})},
  reeffish:{name:'Reef fish',biome:'coast',stay:3,needs:[['mangrove',2,'roots for young fish to hide in']],s:36,at:'water',svg:pixels(['................','................','.....ddddd......','....dddddddd....','...sssssssss..d.','..sssDssDssss.dd','.skssssssssssddd','.sssDssDssDssdd.','ssssssssssssssd.','.rwwwwwwwwwssdd.','..wwwwwwwwww.ddd','....rr.wwr....dd','.....r...r......','................','................','................'],{s:'#b5838a',D:'#8f5e68',d:'#7a4a55',w:'#f3ddd8',r:'#d0605a',k:'#1b1b1b'})},
  spoonbill:{name:'Roseate spoonbill',biome:'coast',stay:4,needs:[['mangrove',4,'branches to nest in']],s:48,at:'ground',svg:pixels(['................','....www.........','...wwkww........','..gwwwww........','.gg...ww........','.gg...ww........','ggg...ww..ppp...','gg....wwpppppp..','......wpppppppp.','......pppRRppppp','......ppRRRRpppp','.......pppppppp.','........pppp....','........r..r....','........r..r....','.......rr.rr....'],{w:'#fbeef2',g:'#9aa7a5',p:'#f29ab8',R:'#d9446f',r:'#c23b5e',k:'#a11b33'})},
  osprey:{name:'Osprey',biome:'coast',stay:5,top:true,needs:[['reeffish',1,'food'],['ancient_oak',1,'a treetop to nest in']],s:48,at:'top',svg:pixels(['................','....wwww........','...wwwwww.......','..wkkkkkkk......','.kwwwwwwbbb.....','.k.wwwwbbbbb....','...wwwwbbbbbb...','...wwwwwbbDbbb..','...wwwwwbbbDbbb.','...wwwwwwbbDbbb.','....wwwwwbbbDbbb','.....wwwwwbbbbbb','......y.y..bDbDb','.....yy.yy..bDbD','....sssssss..bb.','....ssskss......'],{w:'#fbfaf5',b:'#5b4636',D:'#3b2c20',k:'#1f1a17',y:'#cfd8d2',s:'#8fb4c9'})}
};
const avatars = Object.keys(avatarArt), avatarNames = ['Sprout','Fox','Bee','Turtle','Butterfly','Sunflower'];
const face = a => has(avatarArt, a) ? avatarArt[a] : avatarArt['🌱'];
const oldSampleLeagues = ['Lincoln High Green Team','Room 204 Eco-Warriors','Oakridge STEM Academy','Raleigh Youth Climate Club','Pinecrest Middle Sprouts'];

/* ---------- shared leaderboard (Firebase) ----------
   Paste your Firebase web app config here to turn on the shared leaderboard.
   Firebase console > Project settings > Your apps > Web app > SDK setup and configuration > Config.
   Leave it as null to keep standings local to this browser. */
const FIREBASE_CONFIG = null;

/* ---------- state ---------- */
const KEY = 'ecosphere.v1', COPY = KEY + '.copy', BEFORE = KEY + '.before', DAMAGED = KEY + '.damaged'; // the save, as it was when the app was last opened, as it was before a restore, and one that couldn't be read
const base = {points:0,lifetime:0,level:1,coins:0,trees:[],pets:[],activeTree:'oak',streak:0,eco:null,lastAction:null,rest:null,backed:null,prev:null,own:[],pins:[],cards:{},codeName:'',extras:{},web:{},guest:null,projects:{},sound:false,shower:5,biome:'meadow',nativeOnly:false,
  quizDate:null,quizScore:null,quizPicks:null,quizSet:0,challengeDate:null,proofLabel:'',proofMeta:'',proofThumb:'',
  goal:null,log:{},stats:{habits:{},games:{},tops:{},quiz:0,proofs:0,goals:0,best:0},badges:[],
  age:'',share:false,listed:false,nick:'',name:'Eco Explorer',avatar:'🌱',title:'Eco Explorer',bio:'Making every day Earth Day',league:'',id:''};
let canSave = true, warned = false;
// The only names the shared leaderboard shows, so nobody can post a real or rude one. firestore.rules has the same lists.
const nicks = ['Mossy Sunny Leafy Breezy Misty Mighty Quiet Swift Clever Happy Brave Gentle Curious Golden Rainy Snowy','Otter Fox Heron Beetle Turtle Robin Badger Rabbit Owl Beaver Toad Moth Deer Newt Finch Hare'].map(x => x.split(' '));
const newNick = () => nicks.map(l => l[Math.floor(Math.random() * l.length)]).join(' ') + ' ' + (10 + Math.floor(Math.random() * 90));
const nickOk = n => { const [a, b, c, more] = String(n).split(' '); return nicks[0].includes(a) && nicks[1].includes(b) && /^[1-9]\d$/.test(c) && more === undefined; };
const leagueText = v => String(v).replace(/[^\p{L}\d .&'-]/gu, '').replace(/^[ .&'-]+/, '').replace(/\s+/g, ' ').slice(0, 32).trim();
// Joining the shared leaderboard is for students 13 and older. `age` is '' until they're asked, then 'ok' or the first month they can join ('2028-05').
// It stays in this browser: it's never sent and never goes into a backup.
const AGE = 13;
const ageOk = (s = S) => s.age === 'ok' || !!s.age && s.age <= dayStr().slice(0, 7);
const LOG_DAYS = 400, NOTE = 140; // days with an entry kept for the calendar, and letters in a day's note
const codeName = v => String(v).replace(/[^\p{L}\d .'-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 16).trim(); // the name on a class code
const showerGoals = [3, 4, 5, 6, 8]; // minutes
const count = (v, max = 1e6) => Math.min(max, Math.max(0, Math.floor(Number(v)) || 0));
const tally = o => o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).slice(0, 60).map(([k, v]) => [k, count(v)])) : {};
// Reads saved data or a backup file. Anything missing or odd falls back to a safe value.
function clean(d) {
  const s = {...base}, str = (k, n) => (typeof d[k] === 'string' ? d[k] : base[k]).slice(0, n);
  for (const k of Object.keys(base)) if (d[k] !== undefined) s[k] = d[k];
  const known = (list, all) => Array.isArray(list) ? list.slice(0, 10000).filter(x => typeof x === 'string' && has(all, x)) : [];
  s.trees = known(d.trees, trees); s.pets = known(d.pets, pets);
  if (!has(trees, s.activeTree)) s.activeTree = 'oak';
  if (!has(biomes, s.biome)) s.biome = 'meadow';
  for (const k of ['points','lifetime','coins','streak']) s[k] = count(d[k]);
  s.points = Math.min(s.points, 999);
  s.level = Math.max(1, count(d.level, 10000));
  s.name = str('name', 24); s.title = str('title', 24); s.bio = str('bio', 50); s.codeName = codeName(str('codeName', 40)); s.avatar = str('avatar', 8);
  s.id = /^eco-[a-z0-9]{1,12}$/.test(d.id) ? d.id : 'eco-' + Math.random().toString(36).slice(2, 8);
  s.league = oldSampleLeagues.includes(d.league) ? '' : leagueText(str('league', 32));
  s.proofLabel = str('proofLabel', 80); s.proofMeta = str('proofMeta', 80);
  s.proofThumb = /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(d.proofThumb) && d.proofThumb.length < 1e5 ? d.proofThumb : '';
  s.nativeOnly = !!d.nativeOnly; s.age = d.age === 'ok' || /^\d{4}-\d\d$/.test(d.age) ? d.age : ''; s.share = d.share === true && ageOk(s); s.listed = d.listed === true; s.nick = nickOk(d.nick) ? d.nick : newNick();
  // Days in the future are kept, because it may be the clock that's behind. Checking them against it here would erase real days.
  const aDay = v => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) && v > '2026' && v < '2100' && dayBefore(v, 0) === v; // the app is from 2026, so an earlier day came from a clock that lost its date
  for (const k of ['lastAction','rest','backed','eco','quizDate','challengeDate']) if (!aDay(s[k])) s[k] = null;
  s.quizPicks = Array.isArray(d.quizPicks) ? d.quizPicks.slice(0, 5).map(v => count(v, 2)) : null; s.quizSet = count(d.quizSet);
  s.quizScore = s.quizScore === null ? null : count(s.quizScore, 5);
  const names = new Set();
  s.own = (Array.isArray(d.own) ? d.own : []).filter(o => o && /^own-[a-z0-9]{1,10}$/.test(o.id) && has(kindInfo, o.kind) && typeof o.name === 'string' && o.name.trim() && !names.has(o.id) && names.add(o.id))
    .slice(-24).map(o => ({id:o.id, name:o.name.trim().slice(0, 24), kind:o.kind, off:o.off === true}));
  s.own.filter(o => !o.off).slice(OWN_MAX).forEach(o => { o.off = true; });
  s.pins = Array.isArray(d.pins) ? [...new Set(d.pins)].filter(id => habits.some(h => h[2] === id)) : [];
  s.extras = d.extras && typeof d.extras === 'object' ? Object.fromEntries(Object.keys(extras).filter(id => typeof d.extras[id] === 'boolean').map(id => [id, d.extras[id]])) : {};
  s.web = d.web && typeof d.web === 'object' ? Object.fromEntries(Object.keys(web).filter(id => has(d.web, id) && count(d.web[id])).map(id => [id, count(d.web[id], web[id].stay)])) : {};
  s.guest = d.guest && aDay(d.guest.d) && has(web, d.guest.id) ? {d:d.guest.d, id:d.guest.id} : null;
  s.projects = {};
  if (d.projects && typeof d.projects === 'object') for (const [id, p] of Object.entries(projects)) {
    const v = has(d.projects, id) && d.projects[id];
    if (v && Array.isArray(v.s)) s.projects[id] = {s:[...new Set(v.s)].filter(i => Number.isInteger(i) && i >= 0 && i < p.steps.length).sort(), n:typeof v.n === 'string' ? v.n.slice(0, PROJ_NOTE) : '', d:null};
    if (aDay(v.d) && s.projects[id].s.length === p.steps.length) s.projects[id].d = v.d;
  }
  s.sound = d.sound === true; s.shower = showerGoals.includes(d.shower) ? d.shower : 5;
  s.cards = {};
  if (d.cards && typeof d.cards === 'object') for (const x of quizPool) { const c = has(d.cards, x.id) && d.cards[x.id]; if (Array.isArray(c) && aDay(c[1])) s.cards[x.id] = [count(c[0], 5), c[1]]; }
  const pv = d.prev;
  s.prev = pv && aDay(pv.day) ? {day:pv.day, streak:count(pv.streak), last:aDay(pv.last) ? pv.last : null, rest:aDay(pv.rest) ? pv.rest : null} : null;
  s.log = {};
  if (d.log && typeof d.log === 'object') for (const [k, v] of Object.entries(d.log).filter(([k, v]) => aDay(k) && v).sort(([a], [b]) => a < b ? 1 : -1).slice(0, LOG_DAYS))
    s.log[k] = {pts:count(v.pts), h:tally(v.h), g:tally(v.g), x:Array.isArray(v.x) ? v.x.slice(0, 4).map(x => String(x).slice(0, 20)) : [], ...(typeof v.n === 'string' && v.n.trim() ? {n:v.n.trim().slice(0, NOTE)} : {})};
  const g = d.goal, gn = g && count(g.n);
  s.goal = g && allHabits(s).some(h => h[2] === g.h) && gn > 1 && gn < 8 && aDay(g.from) ? {h:g.h, n:gn, from:g.from, off:g.off === true, paid:g.paid === true} : null;
  const st = d.stats || {};
  s.stats = {habits:tally(st.habits), games:tally(st.games), tops:tally(st.tops), quiz:count(st.quiz), proofs:count(st.proofs), goals:count(st.goals), best:Math.max(count(st.best), s.streak)};
  s.badges = Array.isArray(d.badges) ? [...new Set(d.badges)].filter(b => badges.some(x => x.id === b)) : [];
  return s;
}
let undo = null; // {before: saved state, toast} while the last habit can still be taken back
/* ---------- badges ---------- */
const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
const badges = [
  {id:'first',name:'First seed',icon:'sprout',goal:1,desc:'Log a habit',now:() => sum(S.stats.habits)},
  {id:'start',name:'Good start',icon:'leaf',goal:25,desc:'Log 25 habits',now:() => sum(S.stats.habits)},
  {id:'hundred',name:'Hundred habits',icon:'list-checks',goal:100,desc:'Log 100 habits',now:() => sum(S.stats.habits)},
  {id:'fivehundred',name:'Second nature',icon:'calendar-check',goal:500,desc:'Log 500 habits',now:() => sum(S.stats.habits)},
  {id:'thousand',name:'Thousand habits',icon:'list-checks',goal:1000,desc:'Log 1,000 habits',now:() => sum(S.stats.habits)},
  {id:'all',name:'All-rounder',icon:'recycle',goal:15,desc:'Try all 15 habits',now:() => habits.filter(h => S.stats.habits[h[2]]).length},
  {id:'week',name:'Week strong',icon:'flame',goal:7,desc:'7-day streak',now:() => S.stats.best},
  {id:'month',name:'Month strong',icon:'calendar-check',goal:30,desc:'30-day streak',now:() => S.stats.best},
  {id:'evergreen',name:'Evergreen',icon:'tree-pine',goal:100,desc:'100-day streak',now:() => S.stats.best},
  {id:'goals',name:'Goal getter',icon:'calendar-check',goal:4,desc:'Reach 4 weekly goals',now:() => S.stats.goals},
  {id:'grove',name:'Grove',icon:'tree-pine',goal:10,desc:'Plant 10 trees',now:() => S.trees.length},
  {id:'woodland',name:'Woodland',icon:'trees',goal:50,desc:'Plant 50 trees',now:() => S.trees.length},
  {id:'wild',name:'Wild neighbors',icon:'paw-print',goal:6,desc:'The first 6 wild animals',now:() => wildHere().length},
  {id:'host',name:'Good host',icon:'paw-print',goal:1,desc:'An animal from the food web moves in',now:() => Object.keys(web).filter(livesHere).length},
  {id:'web',name:'Web of life',icon:'paw-print',goal:4,desc:'All 4 top hunters move in',now:() => Object.keys(web).filter(id => web[id].top && livesHere(id)).length},
  {id:'species',name:'Botanist',icon:'trees',goal:12,desc:'Plant all 12 kinds',now:() => new Set(S.trees).size},
  {id:'pets',name:'Full burrow',icon:'paw-print',goal:8,desc:'Adopt all 8 pets',now:() => new Set(S.pets).size},
  {id:'quiz',name:'Fact finder',icon:'book-open',goal:5,desc:'Ace 5 daily quizzes',now:() => S.stats.quiz},
  {id:'quiz25',name:'Fact master',icon:'book-open',goal:25,desc:'Ace 25 daily quizzes',now:() => S.stats.quiz},
  {id:'learn',name:'Quick study',icon:'brain',goal:20,desc:'Learn 20 quiz questions',now:() => learned()},
  {id:'learnall',name:'Top of the class',icon:'graduation-cap',goal:quizPool.length,desc:`Learn all ${quizPool.length} quiz questions`,now:() => learned()},
  {id:'proof',name:'Proof taker',icon:'camera',goal:10,desc:'Finish 10 challenges',now:() => S.stats.proofs},
  {id:'projects',name:'Home scientist',icon:'clipboard-list',goal:3,desc:'Finish 3 home projects',now:() => Object.values(S.projects).filter(p => p.d).length},
  {id:'arcade',name:'Arcade regular',icon:'gamepad-2',goal:4,desc:'Win a coin in 4 different games',now:() => Object.values(S.stats.games).filter(Boolean).length},
  {id:'level',name:'Old growth',icon:'trophy',goal:30,from:1,desc:'Reach level 30',now:() => S.level},
  {id:'level60',name:'Ancient forest',icon:'tree-pine',goal:60,from:1,desc:'Reach level 60',now:() => S.level}
];
const forestCounts = () => ({trees:S.trees.length, kinds:new Set(S.trees).size});
const wildHere = () => { const have = forestCounts(); return wildlife.filter(a => have[a.of] >= a.need); };
const livesHere = id => has(web, id) ? (S.web[id] || 0) >= web[id].stay : wildHere().some(a => a.name === id);
// One need, checked: a kind of tree, something from the shop, or another animal
function need([what, n, why]) {
  const p = plants[what], e = extras[what], have = p ? S.trees.filter(t => p[2].includes(t)).length : +(e ? has(S.extras, what) : livesHere(what));
  return {what, n, why, have, ok:have >= n, say:p ? `${n} ${p[n === 1 ? 0 : 1]}` : `a ${nameOf(what).toLowerCase()}`};
}
const nameOf = id => has(plants, id) ? id === 'any' ? 'Trees' : plants[id][0][0].toUpperCase() + plants[id][0].slice(1) : has(extras, id) ? extras[id].name : has(web, id) ? web[id].name : id[0].toUpperCase() + id.slice(1);
const aName = id => { const n = nameOf(id).toLowerCase(); return (/^[aeiou]/.test(n) ? 'an ' : 'a ') + n; };
const up = s => s[0].toUpperCase() + s.slice(1);
// Who comes next: an animal of the biome on show if one can, the one with the most visits first, so it soon stays
function nextGuest() {
  const can = Object.keys(web).filter(id => S.level >= biomes[web[id].biome].level && !livesHere(id) && web[id].needs.every(x => need(x).ok));
  return can.sort((a, b) => (web[b].biome === S.biome) - (web[a].biome === S.biome) || (S.web[b] || 0) - (S.web[a] || 0))[0] || null;
}
const visitsLeft = id => web[id].stay - (S.web[id] || 0);
let telling = 0;
// The first habit of the day brings a visitor. Only real habits do, not games or yesterday's log.
function visit() {
  if (S.guest && S.guest.d === dayStr()) return;
  const id = nextGuest(); if (!id) return;
  S.guest = {d:dayStr(), id}; S.web[id] = (S.web[id] || 0) + 1;
  const left = visitsLeft(id), see = {label:'See it', run:() => { S.biome = web[id].biome; webAt = null; save(); render(); location.hash = 'forest'; }};
  if (!left) S.coins += GUEST_COINS;
  const day = dayStr(), tell = () => {
    if (!S.guest || S.guest.id !== id || S.guest.d !== day) return; // taken back
    if ($('toasts').children.length > 2) return void (telling = setTimeout(tell, 500)); // wait for room
    toast(left ? `${up(aName(id))} visited your forest` : `The ${nameOf(id).toLowerCase()} moved in: +${GUEST_COINS} coins`, true, see);
  };
  clearTimeout(telling); telling = setTimeout(tell, 500);
}
const GUEST_COINS = 5;
function checkBadges() {
  const fresh = badges.filter(b => !S.badges.includes(b.id) && b.now() >= b.goal);
  for (const b of fresh) { S.badges.push(b.id); S.coins += 5; }
  if (fresh.length) play('badge');
  if (fresh.length) toast(`${fresh.length === 1 ? 'Badge' : 'Badges'} earned: ${fresh.map(b => b.name).join(', ')} (+${fresh.length * 5} coins)`, true);
}
// ?example shows a forest after 60 days. It never reads or writes the real save.
const example = new URLSearchParams(location.search).has('example');
function exampleSave() {
  const kinds = ['oak','birch','oak','sakura','spruce','azalea','dark_oak','birch','jungle','pale_oak'], log = {};
  for (let i = 0; i < 60; i++) log[dayStr(daysAgo(i))] = {pts:55 + i * 37 % 60, h:{recycle:1 + i % 2, bike:1, [['droplet','carrot','glass-water','sprout','lightbulb'][i % 5]]:1}, g:{pipe:1}, x:i % 2 ? ['quiz'] : []};
  return {points:60, lifetime:4360, level:44, coins:38, streak:23, lastAction:dayStr(), trees:Array.from({length:52}, (_, i) => kinds[i * 7 % 10]), pets:['bee','wolf','fox','parrot'], extras:{pond:true, bench:true, birdhouse:true}, web:{moth:3, jay:3, bluebird:3, crossbill:3, hare:3, moose:4, lynx:2}, guest:{d:dayStr(), id:'bluebird'}, projects:{leaks:{s:[0,1,2,3,4], n:'The upstairs toilet had a slow leak. We changed the flapper.', d:dayStr(daysAgo(9))}, trash:{s:[0,1], n:'', d:null}}, activeTree:'sakura', goal:{h:'bike', n:5, from:dayStr(daysAgo(3))}, title:'Planet Protector',
    cards:Object.fromEntries(quizPool.slice(0, 26).map((x, i) => [x.id, i < 17 ? [2 + i % 3, dayStr(daysAgo(1 + i % 4))] : [i % 2, dayStr(daysAgo(1))]])),
    name:'Example student', bio:'Bike to school twice a week', log, badges:['first','start','hundred','week','grove','woodland','wild','host','quiz','arcade','level','proof'],
    stats:{habits:{recycle:88, bike:60, droplet:31, carrot:14, 'glass-water':27, 'shopping-bag':16, 'shower-head':12, sprout:12, lightbulb:12}, games:{recycle:9, vampire:6, pipe:12, solar:7}, quiz:18, proofs:14, best:23, tops:{pipe:214, vampire:27, solar:148}}};
}
let stored = null, mended = ''; // the save as this tab last read or wrote it, and what to say if it was damaged
const S = clean(example ? exampleSave() : load());
function readSave(raw) { const d = JSON.parse(raw); if (!d || typeof d !== 'object' || Array.isArray(d)) throw new Error('not a save'); return d; }
function load() {
  try {
    stored = localStorage.getItem(KEY);
    if (stored === null) return {};
    try {
      const d = readSave(stored);
      try { localStorage.setItem(COPY, stored); } catch {}
      return d;
    } catch {
      try { localStorage.setItem(DAMAGED, stored); } catch {} // keep it, because the next save replaces it
      mended = "Your saved progress was damaged and couldn't be read. If you have a backup, you can restore it from your profile.";
      const d = readSave(localStorage.getItem(COPY)); mended = 'Your saved progress was damaged, so this is how it was when you opened the app before.'; return d;
    }
  } catch { canSave = false; return {}; }
}
// Another tab saved after this one last looked. iPads pause tabs in the background, so this one may not have heard about it.
const behind = () => { try { const now = localStorage.getItem(KEY); return !example && now !== null && now !== stored; } catch { return false; } };
const save = () => {
  if (undo) { undo.toast.remove(); undo = null; }
  if (example) return;
  pushSoon();
  write();
};
function write() {
  if (behind()) return location.reload(); // saving now would wipe out what the other tab saved
  const text = JSON.stringify(S);
  for (const spare of [null, DAMAGED, COPY, BEFORE]) try { // when storage is full, the spare copies go first
    if (spare) localStorage.removeItem(spare);
    localStorage.setItem(KEY, text); stored = text; canSave = true; return;
  } catch {}
  if (!warned) toast("This browser isn't saving. Download a backup from your profile before you leave.");
  canSave = false; warned = true;
}
let preview = false, lbMode = 'people', shopTab = 'trees';
let party = null; // {tree, level, timer} while a finished tree is on show; the saved state has already moved on
const pickChallenge = () => challenges[dayNum() % challenges.length];
let challenge = pickChallenge(), quiz = dailyQuiz();

/* ---------- helpers ---------- */
const titleOk = (t, lv = S.level) => { const f = titles.find(x => x.title === t); return !!f && lv >= f.level; };
const bestTitle = () => titles.filter(t => S.level >= t.level).pop().title;
// Coins a full tree pays: 3 with only oaks, up to 14 once you own something that costs 60
const treePay = cost => 2 + Math.floor(cost / 5);
const coinRate = () => {
  let max = Math.max(trees.oak.cost, trees[S.activeTree].cost);
  for (const t of S.trees) max = Math.max(max, trees[t].cost);
  for (const p of S.pets) max = Math.max(max, pets[p].cost);
  return treePay(max);
};
const biomeOpen = id => preview || S.level >= biomes[id].level;
// Leaf confetti
// Sounds are off until they're turned on in the profile. Each is a few notes: [pitch in Hz, start in seconds].
const tunes = {log:[[523, 0], [784, .07]], grow:[[523, 0], [659, .1], [784, .2], [1047, .3]], badge:[[784, 0], [1047, .1], [1319, .2]], buy:[[659, 0], [880, .08]], right:[[784, 0]], wrong:[[233, 0], [196, .12]], soon:[[880, 0], [880, .25]], time:[[1047, 0], [784, .2], [1047, .4], [784, .6]]};
let audio = null;
function play(name, always = false) {
  if (!S.sound && !always) return;
  try {
    audio ||= new AudioContext(); audio.resume();
    for (const [hz, at] of tunes[name]) {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + .02 + at;
      o.type = 'triangle'; o.frequency.value = hz;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(always ? .5 : .16, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + .35);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .4);
    }
  } catch (e) { console.warn('No sound', e); }
}
function boom() {
  if (reduced) return;
  const c = document.createElement('canvas'), x = c.getContext('2d'), w = c.width = innerWidth, h = c.height = innerHeight;
  c.className = 'confetti'; layer().append(c);
  const bits = Array.from({length:70}, () => ({x:w / 2, y:h * .6, vx:(Math.random() - .5) * Math.min(w, 900) * .022, vy:-6 - Math.random() * 11, s:6 + Math.random() * 8, r:Math.random() * 6, vr:(Math.random() - .5) * .3,
    c:['#7cb342','#2e7d32','#ffc93c','#f39c12','#8bc34a'][Math.floor(Math.random() * 5)]}));
  const t0 = performance.now(); let last = t0;
  requestAnimationFrame(function step(now) {
    const k = Math.min(3, Math.max(0, now - last) / 16.7), age = now - t0; last = now;
    x.clearRect(0, 0, w, h); x.globalAlpha = Math.max(0, Math.min(1, (2400 - age) / 600));
    for (const b of bits) {
      b.vy += .32 * k; b.vx *= .985 ** k; b.x += b.vx * k; b.y += b.vy * k; b.r += b.vr * k;
      x.save(); x.translate(b.x, b.y); x.rotate(b.r); x.fillStyle = b.c;
      x.beginPath(); x.moveTo(0, -b.s); x.quadraticCurveTo(b.s * .8, 0, 0, b.s); x.quadraticCurveTo(-b.s * .8, 0, 0, -b.s); x.fill(); x.restore();
    }
    if (age < 2400) requestAnimationFrame(step); else c.remove();
  });
}
// A big moment: Pip leaps across the screen with a few words. The message at the bottom has the details, so screen readers skip this. A tap ends it.
const yays = [];
let endYay = null;
function celebrate(words, stage = 1, kind = 'oak') { yays.push([words, stage, kind]); if (!endYay) nextYay(); }
function nextYay() {
  if (!yays.length) return;
  const [words, stage, kind] = yays.shift(), box = document.createElement('div');
  box.className = 'yay'; box.setAttribute('aria-hidden', 'true');
  box.innerHTML = `<div>${pip('party', stage, kind)}<b></b></div>`;
  box.querySelector('b').textContent = words;
  layer().append(box); boom();
  const done = () => { endYay(); nextYay(); }, timer = setTimeout(done, 2600);
  endYay = () => { endYay = null; clearTimeout(timer); removeEventListener('pointerdown', done, true); box.remove(); };
  addEventListener('pointerdown', done, true);
}
// Redraws a list without losing the keyboard's place in it
function redraw(box, html) {
  const a = document.activeElement, key = box.contains(a) && Object.keys(a.dataset)[0], val = key && a.dataset[key];
  box.innerHTML = html;
  if (key) (box.querySelector(`[data-${key}="${val}"]:not(:disabled)`) || box.closest('dialog')?.querySelector('[autofocus]'))?.focus({preventScroll:true});
}
// Messages go inside an open dialog, because anything outside it is dimmed and can't be tapped
const layer = () => [...document.querySelectorAll('dialog[open]')].pop() || document.body;
function toast(msg, big = false, action = null) {
  const t = document.createElement('div'), s = document.createElement('span');
  t.className = 'toast' + (big ? ' big' : '');
  s.textContent = msg; t.append(s);
  if (action) { const b = document.createElement('button'); b.type = 'button'; b.textContent = action.label; b.onclick = action.run; t.append(b); }
  if ($('toasts').parentNode !== layer()) layer().append($('toasts'));
  $('toasts').append(t);
  // 3 at a time; the ones with a button, like Undo, go last
  while ($('toasts').children.length > 3) { const l = [...$('toasts').children]; (l.slice(0, -1).find(x => !x.querySelector('button')) || l[0]).remove(); }
  setTimeout(() => t.remove(), action ? 6000 : 3200);
  return t;
}
function download(blob, name) {
  const a = document.createElement('a'), url = URL.createObjectURL(blob);
  a.href = url; a.download = name; layer().append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000);
}
const open = id => { const d = $(id); if (!d.open) d.showModal(); };
document.querySelectorAll('dialog').forEach(d => {
  let from = null;
  d.addEventListener('pointerdown', e => { from = e.target; });
  d.addEventListener('click', e => { if ((e.target === d && from === d) || e.target.closest('[data-close]')) d.close(); });
  d.addEventListener('close', () => { layer().append($('toasts')); newDay(); });
});
// Arrow keys move between tabs
document.addEventListener('keydown', e => {
  const list = e.target.closest?.('[role=tablist]'), step = {ArrowLeft:-1, ArrowRight:1}[e.key];
  if (!list || !step) return;
  const all = [...list.querySelectorAll('[role=tab]')], i = (all.indexOf(e.target.closest('[role=tab]')) + step + all.length) % all.length;
  e.preventDefault(); all[i].click();
  (list.isConnected ? list.querySelectorAll('[role=tab]')[i] : null)?.focus();
});

/* ---------- points ---------- */
const DAILY_LIMIT = 3; // times a day each habit counts, and rounds a day each game pays
const today = (d = dayStr()) => S.log[d] ||= {pts:0, h:{}, g:{}, x:[]};
// From a 7-day streak on, one missed day a week is forgiven, so a sick day doesn't wipe out a month. S.rest is the last day that was.
const resting = (t = dayStr()) => S.lastAction === dayBefore(t, 2) && S.streak >= 7 && (!S.rest || S.rest < dayBefore(t, 7));
const streakNow = (t = dayStr()) => S.lastAction && S.lastAction >= dayBefore(t) || resting(t) ? S.streak : 0;
function addDay(t) {
  S.prev = {day:t, streak:S.streak, last:S.lastAction, rest:S.rest}; // so a habit logged late for the day before can still be fitted in
  const missed = resting(t);
  S.streak = streakNow(t) + 1;
  if (missed) S.rest = dayBefore(t);
  S.lastAction = t;
  S.stats.best = Math.max(S.stats.best, S.streak);
}
// The streak only moves forward, so a wrong clock can leave it stuck in the future or missing days. Then it's counted again from the calendar.
function mendStreak() {
  const end = soon(), days = Object.keys(S.log).filter(k => S.log[k].pts && k <= end).sort();
  if (!(S.lastAction > end || S.rest > end || days[days.length - 1] > (S.lastAction || ''))) return;
  S.streak = 0; S.lastAction = S.rest = S.prev = null; days.forEach(addDay);
}
// Adds day t to the streak and returns its bonus points
function countDay(t, paid = false) {
  addDay(t);
  if (S.streak % 7 || paid) return 0;
  S.coins += 5;
  const n = S.streak;
  setTimeout(() => { if (S.streak < n) return; toast(`${n}-day streak: +50 pts and 5 coins`, true); celebrate(`${n}-day streak!`); }, 800);
  return 50;
}
function gain(pts, label, before = null, day = dayStr()) {
  let bonus = 0;
  const p = S.prev;
  if (!S.lastAction || S.lastAction < day) bonus = countDay(day);
  else if (S.lastAction > day && p && p.day === S.lastAction && (!p.last || p.last < day)) {
    // Yesterday was empty and today was already counted: go back, add yesterday, then today again
    const t = p.day, paid = S.streak % 7 === 0; // after a forgiven day, today already paid the bonus that yesterday now lands on
    S.streak = p.streak; S.lastAction = p.last; S.rest = p.rest;
    bonus = countDay(day, paid) + countDay(t);
  }
  S.lifetime += pts + bonus; S.points += pts + bonus;
  today(day).pts += pts + bonus;
  play(S.points >= 100 ? 'grow' : 'log');
  const note = toast(`${label}: +${pts} pts`, false, before && {label:'Undo', run:takeBack});
  levelUp(); checkBadges();
  save(); render();
  if (before) undo = {before, toast:note};
}
/* ---------- weekly goal ---------- */
// One habit on some number of days. Weeks run from the day it was first set, and changing it doesn't start a new week, so it pays once a week.
const dayOf = s => { const [y, m, d] = s.split('-'); return new Date(y, m - 1, d); };
function goalNow() {
  const g = S.goal; if (!g) return null;
  const weeks = Math.floor((dayNum() - dayNum(dayOf(g.from))) / 7), back = g.from > soon(); // back: the clock was ahead when this week started
  if (weeks > 0 || back) { const d = dayOf(g.from); d.setDate(d.getDate() + weeks * 7); g.from = dayStr(d); g.paid = false; }
  const end = dayOf(g.from); end.setDate(end.getDate() + 6);
  const last = dayStr(end), done = Object.entries(S.log).filter(([k, v]) => k >= g.from && k <= last && v.h[g.h]).length;
  if (back) g.paid = done >= g.n;
  if (g.off) return null;
  return {name:allHabits().find(h => h[2] === g.h)[0], n:g.n, done:Math.min(done, g.n), end};
}
function checkGoal() {
  const g = goalNow();
  if (!g || S.goal.paid || g.done < g.n) return;
  S.goal.paid = true; S.coins += 5; S.stats.goals++;
  toast(`Goal reached: ${g.name.toLowerCase()} on ${g.n} days (+5 coins)`, true); celebrate('Goal reached!');
}
function renderGoal() {
  const g = goalNow(), b = $('goalBtn');
  b.hidden = !g && !S.lifetime; // takes the place of the habit finder after the first habit
  const until = g && inWords(g.end, {weekday:'long'});
  b.innerHTML = !g ? `${ic('calendar-check')}<span><b>Set a goal for the week</b><small>Pick one habit to work on, for 5 coins</small></span>`
    : `${ic('calendar-check')}<span><b>Goal: ${esc(g.name.toLowerCase())} on ${g.n} days</b><small>${g.done === g.n ? `Goal reached. A new week starts after ${until}` : `${g.done} of ${g.n} so far, through ${until}`}</small></span><span class="dots" aria-hidden="true">${Array.from({length:g.n}, (_, i) => `<i${i < g.done ? ' class="on"' : ''}></i>`).join('')}</span>`;
}
$('gDays').innerHTML = [2, 3, 4, 5, 6, 7].map(n => `<option value="${n}">${n === 7 ? 'Every day' : n + ' days'}</option>`).join('');
$('goalBtn').onclick = () => {
  const live = liveHabits(), top = Object.entries(S.stats.habits).filter(([k]) => live.some(h => h[2] === k)).sort((a, b) => b[1] - a[1])[0];
  $('gHabit').innerHTML = live.map(h => `<option value="${h[2]}">${esc(h[0])}</option>`).join('');
  $('gHabit').value = S.goal && live.some(h => h[2] === S.goal.h) ? S.goal.h : top ? top[0] : 'recycle';
  $('gDays').value = S.goal ? S.goal.n : 3;
  $('gOff').hidden = !goalNow();
  open('dGoal');
};
const setGoal = off => {
  goalNow(); // moves on to the current week first
  S.goal = {h:$('gHabit').value, n:+$('gDays').value, from:S.goal ? S.goal.from : dayStr(), off, paid:!!S.goal && S.goal.paid};
  $('dGoal').close(); save(); render();
};
$('gSave').onclick = () => setGoal(false);
$('gOff').onclick = () => setGoal(true);

function takeBack() {
  if (!undo) return;
  const {before} = undo;
  if (party) { clearTimeout(party.timer); party = null; }
  yays.length = 0; endYay?.();
  Object.assign(S, clean(JSON.parse(before)), {listed:S.listed}); // an entry that was just posted still has to come down
  save(); render(); $('toasts').replaceChildren(); toast('Taken back'); react('oops', 'Oops! Taken back, no harm done.');
}
addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key === 'z' && undo && layer() === document.body) { e.preventDefault(); takeBack(); } });
// The new level is saved right away. The finished tree just stays on screen for a moment.
function levelUp() {
  while (S.points >= 100) {
    const tree = S.activeTree, rate = coinRate(), level = S.level;
    S.points -= 100; S.level++; S.trees.push(tree); S.coins += rate;
    const t = titles.find(x => x.level === S.level), b = t && Object.keys(biomes).find(k => biomes[k].level === S.level);
    if (t) S.title = t.title;
    if (b) S.biome = b;
    toast(`Your ${trees[tree].name.toLowerCase()} tree is fully grown: +${nOf('coin', rate)}`, true, {label:'See forest', run:() => { location.hash = 'forest'; }});
    if (S.points < 100) celebrate(`Full ${trees[tree].name.toLowerCase()} tree!`, 4, tree); // once, even if several finish together
    if (party) clearTimeout(party.timer);
    party = {tree, level, timer:setTimeout(() => {
      party = null; render();
      if (!t) return;
      $('mArt').innerHTML = pip('party', 4, tree);
      $('mT').textContent = `New title: ${t.title}`;
      $('mSub').textContent = `Unlocked at level ${t.level}.` + (b ? ` The ${biomes[b].name.toLowerCase()} biome is open too.` : '') + ' It is now on your profile.';
      // Waits its turn if a game, the shop or anything else is open
      (function show() { if (endYay || document.querySelector('dialog[open]')) return setTimeout(show, 800); open('dMile'); boom(); })();
    }, 2600)};
  }
}
function reward(pts, coins, label) {
  if (coins) S.coins += coins;
  if (pts > 0) gain(pts, label); else { checkBadges(); save(); render(); }
}
// Personal bests: most plugs in Vampire power, most right in Footprint face-off, farthest landing on good soil in Seed glide, fastest time (kept in tenths of a second) in the others
let gameStart = 0;
const highest = {vampire:' unplugged', face:' of 8', glide:' m'}; // these games keep the highest score, the others the fastest time
const topText = g => { const v = S.stats.tops[g]; return !v ? '' : highest[g] ? v + highest[g] : `${(v / 10).toFixed(1)} s`; };
function record(g, value) {
  const old = S.stats.tops[g], better = value > 0 && (!old || (highest[g] ? value > old : value < old));
  if (better) { S.stats.tops[g] = value; save(); render(); }
  return better ? `New best: ${topText(g)}. ` : old ? `Your best is ${topText(g)}. ` : '';
}
const took = () => Math.max(1, Math.round((performance.now() - gameStart) / 100));
// Games: only the first rounds of the day pay, so a game can't replace real habits
const paidLeft = g => Math.max(0, DAILY_LIMIT - (S.log[dayStr()]?.g[g] || 0));
function gameOver(g, pts, coin, label) {
  if (!paidLeft(g)) return 'Practice round, no points. Paid rounds are back tomorrow.';
  if (!pts) return 'No points this time, so this round didn\'t use up a paid one.';
  today().g[g] = (today().g[g] || 0) + 1;
  if (coin) S.stats.games[g] = (S.stats.games[g] || 0) + 1;
  reward(pts, coin, label);
  const left = paidLeft(g);
  return `+${pts} pts${coin ? ' and 1 coin' : ''}. ${left ? `${nOf('paid round', left)} left today.` : 'That was your last paid round today.'}`;
}
// Past midnight (or when the iPad wakes up) the challenge, quiz, limits and streak move to the new day
let shownDay = dayStr();
function newDay() {
  if (shownDay === dayStr() || document.querySelector('dialog[open]')) return;
  if (calPick === shownDay) calPick = dayStr();
  mendStreak(); shownDay = dayStr(); challenge = pickChallenge(); quiz = dailyQuiz(); picks = quiz.map(() => null); weekPick = byWeek ? 7 : 6; late = false; render();
}
setInterval(() => { newDay(); renderPip(); }, 30000); // Pip gets worried in the evening
// A Home Screen app can stay open for days, so coming back on a new day reloads it, which also picks up new versions
document.addEventListener('visibilitychange', () => {
  if (document.hidden || shownDay === dayStr() || document.querySelector('dialog[open]')) return;
  if (location.protocol.startsWith('http')) location.reload(); else newDay();
});

/* ---------- render ---------- */
function render() {
  if (!titleOk(S.title)) S.title = bestTitle();
  if (!biomeOpen(S.biome)) S.biome = 'meadow';
  // header
  $('streak').innerHTML = `${streakNow()}<span class="long">-day streak</span>`;
  $('streak').title = S.lastAction >= dayStr() ? 'Safe for today' : streakNow() ? 'Log a habit today to keep it' : 'Log a habit to start a streak';
  $('coinBtn').setAttribute('aria-label', `${S.coins} coins, open shop`);
  $('coins').textContent = $('coins2').textContent = $('shopCoins').textContent = S.coins;
  $('meAv').innerHTML = face(S.avatar); $('meName').textContent = S.name; $('meTitle').textContent = S.title; $('meTitle').hidden = S.title === S.name;
  // tree
  const points = party ? 100 : S.points, kind = party ? party.tree : S.activeTree;
  let i = 0; for (let k = stages.length - 1; k >= 0; k--) if (points >= stages[k].at) { i = k; break; }
  const st = stages[i], tr = trees[kind];
  $('stageName').textContent = i === 4 ? `Full ${tr.name.toLowerCase()} tree` : st.name;
  $('stageMeta').textContent = `Level ${party ? party.level : S.level} · ${party ? 'grew' : 'growing'} a${/^[aeiou]/i.test(tr.name) ? 'n' : ''} ${tr.name.toLowerCase()} tree`;
  [...$('xp').children].forEach((s, k) => { s.firstElementChild.style.transform = `scaleX(${Math.max(0, Math.min(1, (points - k * 10) / 10))})`; });
  $('xp').setAttribute('aria-valuenow', points);
  $('xpPts').textContent = `${points} / 100 pts`;
  $('rate').textContent = coinRate();
  // first visit: say what this is, and make logging a habit the one big button
  const isNew = !S.lifetime && !party;
  $('stageHint').hidden = !isNew;
  if (isNew) { $('stageName').textContent = 'Grow a forest with real eco habits'; $('stageMeta').textContent = ''; }
  $('stageMeta').hidden = isNew; document.querySelector('.garden').classList.toggle('new-here', isNew); $('chBtn').classList.toggle('go', !isNew);
  renderPip();
  // challenge
  const done = S.challengeDate === dayStr();
  $('chIcon').innerHTML = ic(challenge.icon); $('chTitle').textContent = challenge.title; $('chDesc').textContent = challenge.desc;
  $('chReward').textContent = `+${challenge.pts} pts`;
  $('chBtn').disabled = done; $('chBtn').textContent = done ? 'Done today' : 'Add photo proof';
  $('proof').classList.toggle('on', done);
  if (done) {
    $('proofLabel').textContent = S.proofLabel || 'Photo checked';
    $('proofMeta').textContent = S.proofMeta || 'Challenge done for today';
    $('proofImg').hidden = !S.proofThumb; if (S.proofThumb) $('proofImg').src = S.proofThumb;
  }
  // quiz badge
  const qd = S.quizDate === dayStr();
  $('quizBadge').textContent = !qd ? '+1 coin' : S.quizScore === 5 ? '5/5, coin earned' : `${S.quizScore}/5 today`;
  $('quizBadge').className = 'pay' + (!qd || S.quizScore === 5 ? '' : ' plain');
  // Shortcuts at the top, because the two daily cards come after a long list of habits
  $('alsoQuiz').innerHTML = `${ic(qd ? 'check' : 'book-open')}${qd ? 'Quiz done' : 'Daily quiz <span class="pay">+1 coin</span>'}`;
  $('alsoPhoto').innerHTML = `${ic(done ? 'check' : 'camera')}${done ? 'Photo done' : `Photo <span class="pay">+${challenge.pts} pts</span>`}`;
  const again = quizPool.filter(x => S.cards[x.id] && due(x)).length;
  $('pracBtn').textContent = again ? `Practice (${again} due)` : 'Practice';
  // the rest
  $('fPts').textContent = `${points} / 100 pts`; $('fBar').style.transform = `scaleX(${points / 100})`;
  renderHabits(); renderGoal(); renderEco(); renderProj(); renderWeek(); renderCal(); renderBadges();
  document.querySelectorAll('[data-game]').forEach(b => { const p = b.querySelector('.pay'); p.dataset.full ||= p.textContent; const on = paidLeft(b.dataset.game); p.textContent = on ? p.dataset.full : 'Practice only'; p.classList.toggle('plain', !on);
    const s = b.querySelector('small'); s.dataset.full ||= s.textContent; s.textContent = s.dataset.full + (topText(b.dataset.game) ? `. Best: ${topText(b.dataset.game)}` : ''); });
  renderForest(); renderRanks();
  $('life').textContent = num(S.lifetime); $('treesN').textContent = S.trees.length;
  $('unsaved').hidden = canSave;
  if ($('dShop').open) renderShop();
}

// What Pip feels and says right now. A tap brings a short reaction (`act`), then this is worked out again from the day.
// Missing a day makes Pip sad or sleepy, but the words never blame: the users are kids.
let act = null, acts = 0, pipSig = '', pipStage = -1;
function pipNow() {
  if (party) return ['party', `I made it! I'm a full ${trees[party.tree].name.toLowerCase()} tree.`];
  if (act) return [act.mood, act.say];
  if (!S.lifetime) return ['hello', "Hi, I'm Pip! Log eco habits and I'll grow into a full tree. It takes 100 points."];
  const t = dayStr(), n = streakNow(), who = S.name === base.name ? '' : `, ${S.name}`;
  if (S.lastAction >= t) {
    const k = sum(S.log[t]?.h || {}), next = stages.findIndex(x => x.at > S.points);
    return [k > 2 ? 'proud' : 'happy', `${k > 2 ? `${k} habits today! ` : ''}${nOf('more point', stages[next].at - S.points)} and ${stages[next - 1].next}.`];
  }
  if (!S.lastAction) return ['hope', "Pick a habit you did today, and we'll start a streak."];
  if (resting(t)) return ['worried', `You missed yesterday, and that's okay. Log a habit today to keep your ${n}-day streak.`];
  if (n) return new Date().getHours() >= 18 && n > 1 ? ['worried', `Our ${n}-day streak ends at midnight. One small habit saves it!`] : ['hope', `Ready for day ${n + 1}? One habit is all it takes.`];
  if (dayNum() - dayNum(dayOf(S.lastAction)) > 2) return ['asleep', `Welcome back${who}! I dozed off, but your forest is safe. One habit wakes me up.`];
  return ['sad', `I missed you yesterday${who}. One habit and we start again.`];
}
function renderPip() {
  const [mood, say] = pipNow(), kind = party ? party.tree : S.activeTree, points = party ? 100 : S.points, stage = stages.filter(x => points >= x.at).length - 1;
  const sig = [mood, stage, kind, act ? act.id : ''].join();
  if (sig !== pipSig) {
    pipSig = sig;
    $('tree').innerHTML = pip(mood, stage, kind);
    $('fTree').innerHTML = pip(mood, 1).replace(PIP_BOX, FACE_BOX);
    document.querySelector('.garden').dataset.mood = mood;
    if (pipStage > -1 && stage !== pipStage && !reduced) { $('tree').classList.remove('grow'); void $('tree').offsetWidth; $('tree').classList.add('grow'); }
    pipStage = stage;
  }
  $('pipSays').textContent = say;
}
function react(mood, say) {
  if (act) clearTimeout(act.timer);
  act = {mood, say, id:++acts, timer:setTimeout(() => { act = null; renderPip(); }, 3400)};
  renderPip();
}
const thanks = {
  water:['Ahh, water! My favorite kind of saving.', 'Every drop counts. I would know.'], power:['Lights out, leaves up!', 'Less power used. I like that.'],
  reuse:['Used again instead of thrown away. Nice!', "That's one less thing to throw away."], waste:['Cleaner ground for my roots. Thank you!', 'Less trash around me. I can stretch!'],
  grow:['Yum! Good for the soil and good for me.', "Something's growing here, and it's us."], move:['Fresh air! I can feel it already.', 'You get to move! I only have roots.']
};

// Sets each habit's color
const kinds = {recycle:'waste', 'trash-2':'waste', newspaper:'waste', bike:'move', droplet:'water', 'shower-head':'water', 'shopping-bag':'reuse', 'glass-water':'reuse', package:'reuse', shirt:'reuse',
  lightbulb:'power', unplug:'power', sprout:'grow', carrot:'grow', 'flower-2':'grow'};
let late = false, editing = false, showAll = false, listSig = '', hintOn = false; // late: logging for yesterday
const logDay = () => late ? dayStr(daysAgo(1)) : dayStr();
const isOwn = id => id.startsWith('own-');
// The listed habits logged most in the last 4 weeks, for a student who hasn't picked favorites
function usual() {
  if (S.lifetime < 500 || S.pins.length > 2 || editing || late) return [];
  const n = {}, from = dayStr(daysAgo(27));
  for (const [k, v] of Object.entries(S.log)) if (k >= from) for (const id in v.h) if (habits.some(x => x[2] === id)) n[id] = (n[id] || 0) + v.h[id];
  const top = Object.keys(n).filter(id => n[id] > 2 && !S.pins.includes(id)).sort((a, b) => n[b] - n[a]);
  const all = [...S.pins, ...top].slice(0, 5);
  return all.length > 2 ? all : [];
}
// What logging today does for the streak, then what's waiting. Shorter once today is logged, so the line never grows after a tap.
function whatsNext() {
  const did = S.lastAction >= dayStr(), guest = nextGuest(), n = streakNow() + !did, bonus = n + 7 - n % 7, pays = 'pays 50 points and 5 coins.';
  return did ? `Your streak is at day ${n}. ${bonus === n + 1 ? `Tomorrow ${pays}` : ecoDay(dayStr(daysAgo(-1))) ? `Tomorrow is an eco day: ${ECO_COINS} extra coins.` : n > 1 && guest && visitsLeft(guest) === 1 ? `Tomorrow ${aName(guest)} can move in.` : `Day ${bonus} ${pays}`}`
    : n === 1 ? `One habit starts a new streak. Day 7 ${pays}`
    : `One habit brings your streak to day ${n}${n % 7 ? `. Day ${bonus}` : ' and'} ${pays}`;
}
let firstTime = !S.lifetime; // until the page is opened again, so the list doesn't move right after the first tap
// Favorites and the student's own habits come first. With 3 or more favorites, the rest wait behind a button.
function renderHabits() {
  const h = S.log[logDay()]?.h || {}, list = liveHabits(), first = x => S.pins.includes(x[2]) || isOwn(x[2]);
  const before = Object.keys(S.log).some(k => k < dayStr()); // has used the app on an earlier day
  const own = list.length - habits.length, few = S.pins.length > 2 && !showAll && !editing;
  // While the list is being edited nothing moves, so a tap can't land on the wrong habit
  const sig = JSON.stringify([S.own, editing || S.pins]);
  if (sig !== listSig) {
    listSig = sig;
    const row = ([n, p, e, m, icon = e]) => `<button class="habit k-${kinds[e] || S.own.find(o => o.id === e).kind}" type="button" data-h="${isOwn(e) ? e : habits.findIndex(x => x[2] === e)}"><span class="tile">${ic(icon)}</span><span><b>${esc(n)}</b><small>${m}</small></span><span class="end"><span class="pts">+${p}</span><span class="pips" aria-hidden="true">${'<i></i>'.repeat(DAILY_LIMIT)}</span></span><span class="mark">${ic(isOwn(e) ? 'pencil' : 'star')}</span></button>`;
    redraw($('habits'), [...list.filter(first), ...list.filter(x => !first(x))].map(row).join('')
      + (own < OWN_MAX ? `<button class="habit add" type="button" data-add="1"><span class="tile">${ic('plus')}</span><span><b>Add your own habit</b><small>Something you do that isn't listed</small></span></button>` : ''));
  }
  $('habits').classList.toggle('editing', editing);
  $('habits').querySelectorAll('[data-h]').forEach(b => {
    const [name, p, id, m] = habitOf(b), n = h[id] || 0, full = n >= DAILY_LIMIT, pin = S.pins.includes(id);
    b.hidden = few && !n && !first([,, id]);
    b.classList.toggle('did', n > 0 && !editing); b.classList.toggle('pin', pin);
    if (editing) { b.setAttribute('aria-disabled', false); if (isOwn(id)) b.removeAttribute('aria-pressed'); else b.setAttribute('aria-pressed', pin); }
    else { b.setAttribute('aria-disabled', full); b.removeAttribute('aria-pressed'); }
    b.querySelector('small').textContent = editing ? isOwn(id) ? 'Tap to change or remove' : pin ? 'Favorite, shown first' : 'Tap to show it first'
      : n ? `Logged ${n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times'} ${late ? 'yesterday' : 'today'}` : m;
    b.querySelector('.pts').textContent = full ? 'Done' : `+${p}`;
    [...b.querySelector('.pips').children].forEach((x, i) => x.classList.toggle('on', i < n));
  });
  const hidden = $('habits').querySelectorAll('[data-h][hidden]').length, add = $('habits').querySelector('.add');
  if (add) add.hidden = few;
  const often = usual();
  $('moreBtn').hidden = !often.length && (!few && !showAll || editing || S.pins.length < 3);
  $('moreBtn').textContent = often.length ? `Show just the ${often.length} I log most` : showAll ? 'Show only my favorites' : `Show the other ${hidden} habits`;
  $('moreBtn').setAttribute('aria-expanded', showAll || !!often.length);
  $('hH').textContent = editing ? 'Choose your favorites' : late ? 'What did you do yesterday?' : 'What did you do today?';
  const hint = $('hSub'), now = !editing && !late;
  hint.style.minHeight = now && hintOn ? hint.offsetHeight + 'px' : ''; hintOn = now; // so the habits don't jump under a finger
  hint.textContent = editing ? 'Favorites come first. Pick 3 or more and the rest fold away.'
    : late ? `These count for ${inWords(daysAgo(1), {weekday:'long'})}, and can fix a streak you forgot to log.`
    : before ? whatsNext() : 'Tap up to 3 times each. One a day keeps your streak, and every 7th day adds 50 points and 5 coins.';
  $('also').hidden = editing || late || firstTime || S.quizDate === dayStr() && S.challengeDate === dayStr();
  $('lateBtn').hidden = editing || !late && !before;
  $('lateBtn').textContent = late ? 'Back to today' : 'Log yesterday';
  $('editBtn').hidden = late || firstTime && !S.pins.length && !S.own.length; $('editBtn').textContent = editing ? 'Done' : 'Edit list';
  $('editBtn').classList.toggle('go', editing);
  $('findBtn').hidden = late || !editing && (S.pins.length > 0 || S.lifetime > 0);
}
const habitOf = b => habits[b.dataset.h] || allHabits().find(h => h[2] === b.dataset.h);
$('lateBtn').onclick = () => { late = !late; renderHabits(); };
$('editBtn').onclick = () => { editing = !editing; renderHabits(); };
const undoPins = was => ({label:'Undo', run:e => { S.pins = was; save(); renderHabits(); e.target.closest('.toast').remove(); }});
$('moreBtn').onclick = () => {
  const often = usual(), was = S.pins;
  if (!often.length) { showAll = !showAll; return renderHabits(); }
  S.pins = often; showAll = false; save(); renderHabits();
  $('hH').scrollIntoView({block:'start', behavior:glide});
  toast('These are your favorites now. Edit list changes them.', false, undoPins(was));
};
// Adding or changing one of your own habits
let ownId = null;
$('oKinds').innerHTML = Object.entries(kindInfo).map(([k, [name, icon]]) => `<label class="k-${k}"><input type="radio" name="oKind" value="${k}"><span class="tile">${ic(icon)}</span>${name}</label>`).join('');
function openOwn(id = null) {
  ownId = id;
  const o = S.own.find(x => x.id === id);
  $('oT').textContent = o ? 'Change your habit' : 'Add your own habit';
  $('oName').value = o ? o.name : ''; $('oErr').textContent = ''; $('oOff').hidden = !o;
  document.querySelector(`[name=oKind][value=${o ? o.kind : 'waste'}]`).checked = true;
  $('oSave').textContent = o ? 'Save' : 'Add habit';
  open('dOwn'); $('oName').focus();
}
$('oForm').onsubmit = e => {
  e.preventDefault();
  const name = $('oName').value.trim().replace(/\s+/g, ' '), kind = document.querySelector('[name=oKind]:checked').value;
  const same = liveHabits().some(h => h[2] !== ownId && h[0].toLowerCase() === name.toLowerCase());
  $('oErr').textContent = !name ? 'Give your habit a name.' : same ? 'That one is already on your list.' : '';
  if (!name || same) return $('oName').focus();
  const o = S.own.find(x => x.id === ownId);
  if (o) Object.assign(o, {name, kind});
  else {
    const back = S.own.find(x => x.off && x.name.toLowerCase() === name.toLowerCase()); // adding a removed one again picks up its history
    if (back) Object.assign(back, {name, kind, off:false});
    else {
      const gone = S.own.filter(x => x.off);
      S.own = [...S.own.filter(x => !x.off || gone.indexOf(x) >= gone.length - 19), {id:'own-' + Math.random().toString(36).slice(2, 9), name, kind, off:false}]; // forgets the oldest removed ones, never one in use
    }
  }
  $('dOwn').close(); save(); render(); toast(o ? 'Habit saved' : `Added: ${name}. Tap it each time you do it.`);
};
$('oOff').onclick = () => {
  const o = S.own.find(x => x.id === ownId); o.off = true;
  if (S.goal && S.goal.h === o.id) S.goal.off = true;
  if (!S.stats.habits[o.id]) S.own = S.own.filter(x => x !== o);
  $('dOwn').close(); save(); render(); toast(`Removed: ${o.name}. The days you logged it stay.`);
};
$('habits').addEventListener('click', e => {
  if (e.target.closest('[data-add]')) return openOwn();
  const b = e.target.closest('[data-h]'); if (!b) return;
  if (late && shownDay !== dayStr()) return newDay(); // midnight just passed, so "yesterday" isn't the day on show anymore
  const [n, p, id] = habitOf(b), day = logDay();
  if (editing) {
    if (isOwn(id)) return openOwn(id);
    S.pins = S.pins.includes(id) ? S.pins.filter(x => x !== id) : [...S.pins, id]; showAll = false;
    save(); renderHabits(); return;
  }
  if (!logHabit([n, p, id], day)) return;
  if (!reduced) { const f = document.createElement('span'); f.className = 'float'; f.textContent = `+${p}`; b.append(f); setTimeout(() => f.remove(), 900); }
});
function logHabit([n, p, id], day) {
  const done = S.log[day]?.h[id] || 0, late = day !== dayStr();
  if (done >= DAILY_LIMIT) { react('wink', "That one's done for the day. Got another?"); toast(`${n} counts ${DAILY_LIMIT} times a day.${late ? '' : ' Come back tomorrow.'}`); return false; }
  const before = JSON.stringify(S), mood = pipNow()[0], kind = kinds[id] || S.own.find(o => o.id === id).kind;
  today(day).h[id] = done + 1; S.stats.habits[id] = (S.stats.habits[id] || 0) + 1;
  checkGoal(); if (!late) { checkEco(id); visit(); } gain(p, late ? `${n} yesterday` : n, before, day);
  react('cheer', late ? 'Yesterday counts too. Good thing you remembered!' : mood === 'asleep' ? "I'm awake! So good to have you back." : mood === 'sad' ? "There you are! Let's grow." : thanks[kind][done % 2]);
  if (!canPersist) { canPersist = true; navigator.storage?.persist?.().catch(() => {}); }
  return true;
}
let canPersist = false;
if ('IntersectionObserver' in window) {
  const seen = {};
  const watch = new IntersectionObserver(list => {
    for (const x of list) seen[x.target.id] = x.isIntersecting;
    $('follow').classList.toggle('on', seen.habits && !seen.xp);
  }, {rootMargin:'-64px 0px 0px'});
  watch.observe($('xp')); watch.observe($('habits'));
}

/* ---------- eco days ---------- */
// Dates and names from the United Nations list of international days, plus two American ones.
// Logging one of the habits on the day itself pays 3 coins, once. An empty list means any habit counts.
const UN = 'https://www.un.org/en/observances/', ECO_COINS = 3;
const ecoDays = {
  '01-26':['International Day of Clean Energy', ['lightbulb','unplug'], UN + 'clean-energy-day'],
  '02-02':['World Wetlands Day', ['droplet','trash-2'], UN + 'world-wetlands-day'],
  '03-03':['World Wildlife Day', ['trash-2','flower-2'], UN + 'world-wildlife-day'],
  '03-21':['International Day of Forests', ['newspaper','package'], 'https://www.fao.org/international-day-of-forests/en'],
  '03-22':['World Water Day', ['droplet','shower-head'], UN + 'water-day'],
  '03-30':['International Day of Zero Waste', ['shopping-bag','glass-water'], UN + 'zero-waste-day'],
  '04-22':['Earth Day', [], UN + 'earth-day'],
  '05-20':['World Bee Day', ['flower-2'], 'https://www.fao.org/world-bee-day/en'],
  '06-03':['World Bicycle Day', ['bike'], UN + 'world-bicycle-day'],
  '06-05':['World Environment Day', [], UN + 'environment-day'],
  '06-08':['World Oceans Day', ['trash-2','glass-water'], UN + 'oceans-day'],
  '09-07':['International Day of Clean Air', ['bike','lightbulb'], 'https://www.cleanairblueskies.org/'],
  '09-29':['International Day of Awareness of Food Loss and Waste', ['sprout'], UN + 'end-food-waste-day/'],
  '11-15':['America Recycles Day', ['recycle','newspaper'], 'https://www.epa.gov/circulareconomy/america-recycles-day'],
  '12-05':['World Soil Day', ['sprout'], UN + 'world-soil-day']
};
const arborDay = ['National Arbor Day', ['flower-2','newspaper'], 'https://www.ag.ndsu.edu/df/ndfs/arbor-day'];
// Takes a day like 2026-04-24. Arbor Day is the last Friday in April.
const ecoDay = k => { const d = dayOf(k); return d.getMonth() === 3 && d.getDay() === 5 && d.getDate() > 23 ? arborDay : has(ecoDays, k.slice(5)) ? ecoDays[k.slice(5)] : null; };
const ecoHabits = ([, ids]) => ids.length ? ids.map(id => habitBy(id)[0]).join(' or ') : 'any habit';
const theDay = e => (/^International/.test(e[0]) ? 'the ' : '') + e[0];
function checkEco(id) {
  const e = ecoDay(dayStr());
  if (!e || S.eco === dayStr() || e[1].length && !e[1].includes(id)) return;
  S.eco = dayStr(); S.coins += ECO_COINS; toast(`${e[0]}: +${ECO_COINS} coins`, true);
}
function renderEco() {
  const t = dayStr(), e = ecoDay(t), box = $('ecoDay'), html = !e ? '' : `${ic('leaf')}<span><b>Today is ${theDay(e)}</b><small>${S.eco === t ? `You did your part: +${ECO_COINS} coins` : `Log ${ecoHabits(e)} today for ${ECO_COINS} extra coins`}</small></span><a href="${e[2]}" target="_blank" rel="noopener">About it</a>`;
  box.hidden = !e; if (box.dataset.html !== html) { box.dataset.html = html; box.innerHTML = html; }
  let n = 1; while (!ecoDay(dayStr(daysAgo(-n)))) n++;
  const d = daysAgo(-n), next = ecoDay(dayStr(d));
  $('calEco').innerHTML = `Next eco day: <a href="${next[2]}" target="_blank" rel="noopener">${next[0]}</a>, ${n === 1 ? 'tomorrow' : inWords(d, {month:'long', day:'numeric'})}. Log ${ecoHabits(next)} that day for ${ECO_COINS} extra coins.`;
}

/* ---------- home projects ---------- */
let projAt = null;
const projOf = id => S.projects[id] || {s:[], n:'', d:null};
function renderProj() {
  const all = Object.entries(projects), done = all.filter(([id]) => projOf(id).d).length, x = projects[projAt];
  const now = all.find(([id]) => !projOf(id).d && projOf(id).s.length);
  $('projSays').textContent = now ? `${now[1].name}: ${projOf(now[0]).s.length} of ${now[1].steps.length} steps done` : done === all.length ? `All ${done} finished` : done ? `${done} of ${all.length} finished` : `${all.length} things to find out where you live`;
  if (!$('dProj').open) return;
  $('pjList').hidden = !!x; $('pjOne').hidden = $('pjFoot').hidden = !x;
  $('pjT').textContent = x ? x.name : 'Home projects';
  if (!x) {
    $('pjSub').textContent = `Take as many days as you need. Finishing one pays ${PROJ_PTS} points and ${PROJ_COINS} coins.`;
    redraw($('pjList'), all.map(([id, p]) => { const {s, d} = projOf(id); return `<button class="habit k-${p.kind}${d ? ' did' : ''}" type="button" data-proj="${id}"><span class="tile">${ic(p.icon)}</span><span><b>${p.name}</b><small>${d ? `Finished ${inWords(dayOf(d), {month:'long', day:'numeric'})}` : s.length ? `${s.length} of ${p.steps.length} steps done` : `${p.steps.length} steps`}</small></span><span class="end">${ic(d ? 'check' : 'chevron-right')}</span></button>`; }).join(''));
    return;
  }
  const {s, n, d} = projOf(projAt), left = x.steps.length - s.length;
  $('pjSub').textContent = d ? `Finished ${inWords(dayOf(d), {month:'long', day:'numeric', year:'numeric'})}` : 'Tick each step when you\'ve done it.';
  redraw($('pjSteps'), x.steps.map((t, i) => `<label class="check"><input type="checkbox" data-step="${i}"${s.includes(i) ? ' checked' : ''}${d ? ' disabled' : ''}><span>${t}</span></label>`).join(''));
  $('pjFrom').innerHTML = x.from ? `Steps based on advice from ${x.from.replace(/[()]/g, '')}.` : '';
  $('pjNote').placeholder = x.ask; if (document.activeElement !== $('pjNote')) $('pjNote').value = n;
  $('pjDone').hidden = !!d; $('pjSays').textContent = d ? '' : left ? `${nOf('step', left)} to go.` : $('pjNote').value.trim() ? '' : 'Last thing: write what you found out.';
}
const openProj = id => { projAt = id; $('pjNote').blur(); renderProj(); $('pjT').focus({preventScroll:true}); };
const setProj = change => { S.projects[projAt] = {...projOf(projAt), ...change}; };
$('projBtn').onclick = () => { projAt = null; open('dProj'); renderProj(); };
$('pjList').addEventListener('click', e => { const b = e.target.closest('[data-proj]'); if (b) openProj(b.dataset.proj); });
$('pjBack').onclick = () => { const was = projAt; openProj(null); $('pjList').querySelector(`[data-proj=${was}]`).focus(); };
$('pjSteps').addEventListener('change', e => {
  const i = +e.target.dataset.step, {s} = projOf(projAt);
  setProj({s:e.target.checked ? [...s, i].sort() : s.filter(x => x !== i)}); save(); renderProj();
});
$('pjNote').oninput = () => { setProj({n:$('pjNote').value.slice(0, PROJ_NOTE)}); save(); renderProj(); };
$('pjDone').onclick = () => {
  const x = projects[projAt], {s, n, d} = projOf(projAt);
  if (d) return;
  if (s.length < x.steps.length) return $('pjSteps').querySelector('input:not(:checked)').focus();
  if (!n.trim()) return $('pjNote').focus();
  setProj({d:dayStr()});
  if (today().x.length < 4) today().x.push('home project');
  reward(PROJ_PTS, PROJ_COINS, `${x.name} finished`); toast(`${x.name} finished: +${PROJ_COINS} coins`, true); celebrate('Project finished!'); openProj(projAt);
};

/* ---------- habit finder ---------- */
// Answers go from the most room to change to the least. Each one points at the habit it would help with.
const finder = [
  ['bike', 'How do you usually get to school?', ['By car', 'By bus or a shared ride', 'I walk or bike']],
  ['carrot', 'How often do you eat meat?', ['At most meals', 'At some meals', 'Rarely or never']],
  ['shower-head', 'How long is a normal shower?', ['More than 10 minutes', '5 to 10 minutes', 'Less than 5 minutes']],
  ['shirt', 'Where do most of your clothes come from?', ['They\'re bought new', 'Some new, some used', 'Used, or handed down']],
  ['sprout', 'Where do food scraps go at home?', ['In the trash', 'Some get composted', 'In the compost']],
  ['glass-water', 'What do you drink water from when you\'re out?', ['Plastic bottles', 'It depends on the day', 'My own bottle']],
  ['lightbulb', 'You leave your room. Are the lights still on?', ['Most of the time', 'Sometimes', 'Almost never']]
];
let fAt = 0, fiPicks = [], fiFound = [];
const habitBy = id => habits.find(h => h[2] === id);
function drawFind() {
  const x = finder[fAt], done = !x;
  $('fiMeta').hidden = $('fiBar').hidden = $('fiQ').hidden = done; $('fiEnd').hidden = $('fiFoot').hidden = !done;
  $('fiBack').hidden = !fAt; $('fiBar').firstElementChild.style.transform = `scaleX(${fAt / finder.length})`;
  if (!done) {
    $('fiNum').textContent = `Question ${fAt + 1} of ${finder.length}`;
    $('fiQ').innerHTML = `<p id="fiAsk" tabindex="-1">${x[1]}</p>` + x[2].map((o, i) => `<button type="button" data-a="${i}"${fiPicks[fAt] === undefined ? '' : ` aria-pressed="${fiPicks[fAt] === i}"`}><span>${o}</span></button>`).join('');
    return;
  }
  const room = finder.map(([id], i) => [id, 2 - fiPicks[i]]).filter(r => r[1]).sort((a, b) => b[1] - a[1]).map(r => r[0]);
  fiFound = [...room, 'flower-2', 'trash-2', 'package'].slice(0, 3);
  $('fiSays').textContent = room.length > 2 ? 'These three have the most room to change for you.' : room.length ? 'You already do most of these. Work on what\'s left, and try something new.' : 'You already do all seven. Here are three more to try.';
  $('fiList').innerHTML = fiFound.map(id => { const [n, p, , m] = habitBy(id); return `<li class="k-${kinds[id]}"><span class="tile">${ic(id)}</span><span><b>${n}</b><small>${m}</small></span><span class="pts">+${p}</span></li>`; }).join('');
  $('fiGoalL').hidden = !!goalNow(); $('fiGoalT').textContent = `Set a goal too: ${habitBy(fiFound[0])[0].toLowerCase()} on 3 days this week, for 5 coins`;
  $('fiSays').focus({preventScroll:true});
}
function startFind() { fAt = 0; fiPicks = []; $('fiGoal').checked = true; drawFind(); }
$('fiQ').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  fiPicks[fAt++] = +b.dataset.a; drawFind(); if (finder[fAt]) $('fiAsk').focus({preventScroll:true});
});
$('fiBack').onclick = () => { fAt--; drawFind(); $('fiAsk').focus({preventScroll:true}); };
$('fiAgain').onclick = () => { startFind(); $('fiAsk').focus({preventScroll:true}); };
$('findBtn').onclick = () => { startFind(); open('dFind'); };
$('fiUse').onclick = () => {
  if (!goalNow() && $('fiGoal').checked) S.goal = {h:fiFound[0], n:3, from:S.goal ? S.goal.from : dayStr(), off:false, paid:!!S.goal && S.goal.paid};
  const was = S.pins;
  S.pins = [...fiFound]; showAll = editing = false;
  $('dFind').close(); save(); render(); toast(was.length ? 'These three replace your favorites' : 'Your three are first on the list now', false, was.length ? undoPins(was) : null);
};

/* ---------- pages ---------- */
// Each page has its own address (#forest), so the back button, a reload and a shared link all work
const pages = ['today', 'forest', 'games', 'progress'];
function showPage() {
  const hash = location.hash.slice(1), page = hash ? hash : 'today';
  if (!pages.includes(page) || page === document.body.dataset.on) return; // links to a spot on the page
  document.body.dataset.on = page;
  // The back button can change the page behind an open window, so close it
  document.querySelectorAll('dialog[open]:not(#dTour)').forEach(d => d.close());
  if (late || editing || firstTime) { late = editing = false; firstTime = !S.lifetime; renderHabits(); }
  document.querySelectorAll('[data-page]').forEach(p => { p.hidden = p.dataset.page !== page; });
  [...$('nav').children].forEach(a => { if (a.hash === '#' + page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.title = page === 'today' ? 'EcoSphere' : `${page[0].toUpperCase()}${page.slice(1)} · EcoSphere`;
  scrollTo(0, 0);
  if (page === 'forest') renderForest(); // the scene is laid out from its size, which a hidden page doesn't have
}
addEventListener('hashchange', showPage);

/* ---------- tutorial ---------- */
// Opens by itself on the first visit, until it's finished or skipped. "Replay tutorial" on the Progress page opens it again.
const TOUR_KEY = 'ecosphere.tour';
const tour = [
  {at:'#tree,.soil', short:'.soil', title:"Hi, I'm Pip!", text:'Every eco habit you log gives me points. At 100 points I\'m a full tree.', art:() => pip('hello', 1)},
  {at:'#habits>:nth-child(-n+2)', title:'Log what you really did', text:'Tap a habit each time you do it, up to 3 times a day. Tapped the wrong one? Press Undo.', art:() => pip('cheer', 2)},
  {at:'#nav a[href="#forest"]', title:'Fill your forest', text:'Full trees are planted here and pay coins. Spend them in the shop on new trees and pets.', art:() => pip('proud', 4)},
  {at:'#nav a[href="#games"],#nav a[href="#progress"]', title:'Play and see your progress', text:'Games give extra points. Progress shows your week and badges, and has a button to replay this tutorial.', art:() => pip('wink', 3)}
];
let tourStep = 0;
// The smallest box around everything a step points at. Short screens have no room for the tree and the card, so there only the soil lights up.
function tourBox() {
  const s = tour[tourStep], all = [...document.querySelectorAll(innerHeight < 640 && s.short || s.at)].map(e => e.getBoundingClientRect()), pad = 6;
  const side = (k, far) => Math[far ? 'max' : 'min'](...all.map(r => r[k])) + (far ? pad : -pad);
  const x = Math.max(4, side('left')), y = Math.max(4, side('top'));
  return {x, y, w:Math.min(innerWidth - 4, side('right', true)) - x, h:side('bottom', true) - y};
}
function placeTour() {
  const W = innerWidth, H = innerHeight, gap = 12, card = $('tCard'), cw = card.offsetWidth, ch = card.offsetHeight, b = tourBox();
  const keep = (v, max) => Math.max(gap, Math.min(v, max - gap));
  let x = keep(b.x + b.w / 2 - cw / 2, W - cw), y;
  if (b.y + b.h + gap + ch + gap <= H) y = b.y + b.h + gap;
  else if (b.y - gap - ch >= gap) y = b.y - gap - ch;
  else if (b.x + b.w + gap + cw + gap <= W) { x = b.x + b.w + gap; y = keep(b.y, H - ch); }
  else y = H - ch - gap;
  Object.assign(card.style, {left:x + 'px', top:y + 'px'});
  Object.assign($('tSpot').style, {left:b.x + 'px', top:b.y + 'px', width:b.w + 'px', height:Math.min(b.h, H - 4 - b.y) + 'px'});
}
function showStep(n) {
  tourStep = n;
  const s = tour[n], last = n === tour.length - 1;
  $('tNum').textContent = `Step ${n + 1} of ${tour.length}`; $('tT').textContent = s.title; $('tD').textContent = s.text; $('tArt').innerHTML = s.art();
  if (!n && document.activeElement === $('tBack')) $('tNext').focus();
  $('tBack').hidden = !n; $('tSkip').hidden = last; $('tNext').textContent = last ? 'Start growing' : 'Next';
  // Bring the lit part into view, with room for the card under it
  scrollTo(0, 0);
  const b = tourBox(), need = b.h + 12 + $('tCard').offsetHeight;
  if (b.y + b.h > innerHeight + 8) scrollBy(0, b.y - Math.max(innerHeight > 480 ? 112 : 12, (innerHeight - need) / 2));
  placeTour();
}
function startTour() {
  if (document.body.dataset.on !== 'today') { location.hash = 'today'; showPage(); }
  open('dTour'); showStep(0);
}
$('tourBtn').onclick = startTour;
$('tNext').onclick = () => { if (tourStep < tour.length - 1) showStep(tourStep + 1); else $('dTour').close(); };
$('tBack').onclick = () => showStep(tourStep - 1);
$('dTour').addEventListener('close', () => { scrollTo(0, 0); try { localStorage.setItem(TOUR_KEY, 'done'); } catch {} });
for (const what of ['resize', 'scroll']) addEventListener(what, () => { if ($('dTour').open) placeTour(); });
function firstTour() {
  let seen = null;
  try { seen = localStorage.getItem(TOUR_KEY); } catch {}
  if (seen || example || S.lifetime || document.body.dataset.on !== 'today') return;
  startTour();
  document.fonts?.ready.then(() => { if ($('dTour').open) placeTour(); });
}

/* ---------- week + badges ---------- */
let weekPick = 6; // 0 = six days ago, 6 = today
const lastWeek = () => Array.from({length:7}, (_, i) => { const d = daysAgo(6 - i); return {d, log:S.log[dayStr(d)] || {pts:0, h:{}, g:{}, x:[]}}; });
function impact(counts = S.stats.habits) {
  const h = id => counts[id] || 0, few = n => num(n < 10 ? Math.round(n * 10) / 10 : Math.round(n));
  return [
    ['water saved', h('droplet') * 4 + h('shower-head') * 2.5, 'gal'],
    ['CO₂ avoided', h('bike') * .9 + h('carrot') * 3, 'lbs'],
    ['bags and bottles skipped', h('shopping-bag') + h('glass-water'), '']
  ].filter(x => x[1]).map(([what, n, unit]) => [what, `${few(n)} ${unit}`.trim()]);
}
// What happened on a day, in words
function didOn(log) {
  const names = allHabits().filter(h => log.h[h[2]]).map(h => h[0] + (log.h[h[2]] > 1 ? ` ×${log.h[h[2]]}` : '')), games = sum(log.g);
  if (games) names.push(nOf('game', games));
  return [...names, ...log.x].join(', ');
}
let byWeek = false;
// The last 8 weeks, each ending on the same weekday as today
const lastWeeks = () => Array.from({length:8}, (_, i) => {
  const log = {pts:0, h:{}, g:{}, x:[]}, from = daysAgo((7 - i) * 7 + 6), to = daysAgo((7 - i) * 7), a = dayStr(from), z = dayStr(to);
  for (const [k, v] of Object.entries(S.log)) if (k >= a && k <= z) { log.pts += v.pts; for (const h in v.h) log.h[h] = (log.h[h] || 0) + v.h[h]; }
  return {d:from, to, log};
});
function renderWeek() {
  const older = Object.keys(S.log).some(k => k < dayStr(daysAgo(6)));
  if (!older) byWeek = false;
  const list = byWeek ? lastWeeks() : lastWeek(), last = list.length - 1, md = d => `${d.getMonth() + 1}/${d.getDate()}`;
  if (weekPick > last) weekPick = last;
  const top = Math.max(50, ...list.map(x => x.log.pts)), total = list.reduce((a, x) => a + x.log.pts, 0), n = list.reduce((a, x) => a + sum(x.log.h), 0), span = byWeek ? '8 weeks' : '7 days';
  $('codeBtn').hidden = $('printBtn').hidden = !S.lifetime; // nothing to share yet
  $('spanBtn').hidden = !older; $('spanBtn').textContent = byWeek ? 'Last 7 days' : 'Last 8 weeks';
  $('weekT').textContent = byWeek ? 'Your weeks' : 'Your week';
  $('week').setAttribute('aria-label', byWeek ? 'Points each week, last 8 weeks' : 'Points each day, last 7 days');
  $('week').style.gridTemplateColumns = `repeat(${list.length},minmax(0,1fr))`;
  $('weekSum').textContent = total ? `${num(total)} points from the last ${span}, ${nOf('habit', n)} logged` : `Your points for the last ${span} show up here`;
  if ($('week').children.length !== list.length) $('week').innerHTML = list.map((_, i) => `<button type="button" data-d="${i}"><span class="v"></span><i></i><span class="d"></span></button>`).join('');
  [...$('week').children].forEach((b, i) => {
    const {d, log} = list[i], [v, bar, l] = b.children;
    b.className = i === last ? 'now' : ''; b.setAttribute('aria-pressed', i === weekPick);
    v.textContent = log.pts || ''; bar.style.height = log.pts ? Math.max(4, Math.round(log.pts / top * 116)) + 'px' : '0'; l.textContent = byWeek ? md(d) : i === last ? 'Today' : inWords(d, {weekday:'short'});
    b.setAttribute('aria-label', `${v.textContent} ${l.textContent}, ${log.pts ? 'points' : 'no points'}`.trim());
  });
  const {d, to, log} = list[weekPick];
  const most = allHabits().filter(h => log.h[h[2]]).sort((a, b) => log.h[b[2]] - log.h[a[2]]).slice(0, 3).map(h => `${h[0]} ×${log.h[h[2]]}`);
  const text = byWeek ? `${md(d)} to ${md(to)}: ${most.length ? `${nOf('habit', sum(log.h))}. Most often: ${most.join(', ')}` : 'nothing logged'}`
    : `${weekPick === 6 ? 'Today' : inWords(d, {weekday:'long'})}: ${didOn(log) || 'nothing logged' + (weekPick === 6 ? ' yet' : '')}`;
  if ($('weekDay').textContent !== text) $('weekDay').textContent = text;
  $('pledge').hidden = !S.bio; $('pledge').innerHTML = `My pledge: <b>${esc(S.bio)}</b>`;
  const said = noticed(); $('notice').hidden = !said.length || byWeek; $('noticeList').innerHTML = said.map(x => `<li>${esc(x)}</li>`).join('');
  const did = impact();
  $('impact').hidden = !did.length;
  $('impactList').innerHTML = did.map(([what, n]) => `<div><dt>${what}</dt><dd>${n}</dd></div>`).join('');
}
// Up to three things worth knowing, once there are two weeks of days to compare
function noticed() {
  const keys = Object.keys(S.log).filter(k => sum(S.log[k].h)).sort(), out = [];
  if (!keys.length || keys[0] > dayStr(daysAgo(14)) || S.lastAction < dayStr(daysAgo(6))) return out;
  const between = (a, b) => { const h = {}; for (let i = a; i <= b; i++) for (const [id, n] of Object.entries(S.log[dayStr(daysAgo(i))]?.h || {})) h[id] = (h[id] || 0) + n; return h; };
  const now = between(1, 7), before = between(8, 14), /* up to yesterday, because today isn't over */ diff = sum(now) - sum(before), list = liveHabits();
  out.push(diff > 0 ? `${nOf('habit', diff)} more than the week before.` : diff < 0 ? `${nOf('habit', -diff)} fewer than the week before.` : 'The same number of habits as the week before.');
  const up = list.map(h => [h[0], (now[h[2]] || 0) - (before[h[2]] || 0), now[h[2]] || 0]).sort((a, b) => b[1] - a[1])[0];
  if (up[1] > 1) out.push(`${up[0]} went up the most: ${up[2]} times, from ${up[2] - up[1]}.`);
  // The weekday with the most habits over the last 8 weeks, if it stands out
  const days = [0, 0, 0, 0, 0, 0, 0], gone = {};
  for (let i = 0; i < 56; i++) { const d = daysAgo(i), h = S.log[dayStr(d)]?.h || {}; days[d.getDay()] += sum(h); for (const id in h) gone[id] ??= i; }
  const best = Math.max(...days), rest = (sum(days) - best) / 6;
  if (keys.length > 13 && best > rest * 1.3) out.push(`${inWords(new Date(2026, 1, 1 + days.indexOf(best)), {weekday:'long'})} is your busiest day.`);
  const lost = list.filter(h => (S.stats.habits[h[2]] || 0) > 4 && (gone[h[2]] ?? 99) > 13).sort((a, b) => S.stats.habits[b[2]] - S.stats.habits[a[2]])[0];
  if (lost) out.push(`You used to log "${lost[0]}" often, but not in the last two weeks.`);
  return out.slice(0, 3);
}
$('spanBtn').onclick = () => { byWeek = !byWeek; weekPick = byWeek ? 7 : 6; renderWeek(); };
$('printBtn').onclick = () => {
  const goal = goalNow(), days = lastWeek(), date = d => inWords(d, {weekday:'long', month:'short', day:'numeric'}), total = days.reduce((a, x) => a + x.log.pts, 0);
  $('report').innerHTML = `<h1>EcoSphere weekly report</h1>
    <p><b>${esc(S.name)}</b>${S.league ? `, ${esc(S.league)}` : ''}<br>${date(days[0].d)} to ${date(days[6].d)}</p>
    <table><tr><th>Day</th><th>What I did</th><th>Points</th></tr>${days.map(({d, log}) => `<tr><td>${date(d)}</td><td>${esc(didOn(log)) || 'Nothing logged'}${log.n ? `<br><i>${esc(log.n)}</i>` : ''}</td><td>${log.pts}</td></tr>`).join('')}<tr><td><b>Total</b></td><td></td><td><b>${total}</b></td></tr></table>
    <h2>Since I started</h2><p>${[`${sum(S.stats.habits)} habits logged`, `${S.trees.length} trees`, `best streak ${S.stats.best} days`, `${S.badges.length} badges`, ...impact().map(([what, n]) => `${n} ${what}`)].join(', ')}</p>
    ${goal ? `<h2>My goal this week</h2><p>${esc(goal.name)} on ${goal.n} days: ${goal.done} of ${goal.n} so far</p>` : ''}
    ${Object.keys(projects).some(id => projOf(id).d) ? `<h2>Home projects I finished</h2>${Object.entries(projects).filter(([id]) => projOf(id).d).map(([id, p]) => `<p><b>${p.name}</b>, ${inWords(dayOf(projOf(id).d), {month:'short', day:'numeric'})}: ${esc(projOf(id).n)}</p>`).join('')}` : ''}
    ${S.bio ? `<h2>My pledge</h2><p>${esc(S.bio)}</p>` : ''}
    <h2>What was easy, what was hard, and what I'll try next week</h2><div class="line"></div><div class="line"></div><div class="line"></div>
    <p>Habits are logged by the student. Savings are estimates.</p>`;
  print();
};
$('aboutBtn').onclick = () => {
  $('abSaved').textContent = 'Progress stays in this browser. Photos are checked on the device and never uploaded.' + (FIREBASE_CONFIG ? ' The shared leaderboard is off for each student until they join it in their profile. It asks for a birth month and year first, and only students 13 or older can join. The answer stays in this browser. The leaderboard shows a made-up nickname, never the display name, and leaving deletes the entry.' : ' Nothing is sent anywhere.');
  open('dAbout');
};
$('week').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { weekPick = +b.dataset.d; renderWeek(); } });
/* ---------- shower timer ---------- */
// Counts from the clock, not from ticks, so it's right even if the screen went to sleep
const sh = {from:0, tick:null, rung:0, lock:null, took:0};
const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const shHabit = habits.find(h => h[2] === 'shower-head');
function drawShower() {
  const goal = S.shower * 60, on = !!sh.tick, t = on ? Math.floor((Date.now() - sh.from) / 1000) : sh.took, left = goal - t;
  $('shTime').textContent = left < 0 ? `+${clock(-left)}` : clock(left);
  $('shFill').style.transform = `translateY(${124 - 120 * Math.max(0, left) / goal}px)`;
  $('shClock').className = 'drop-clock' + (left < 0 ? ' over' : left > goal * .45 ? ' full' : '');
  if (on && left <= 60 && sh.rung < 1 && goal > 60) { sh.rung = 1; play('soon', true); $('shSays').textContent = 'One minute left.'; }
  if (on && left <= 0 && sh.rung < 2) { sh.rung = 2; play('time', true); $('shSays').textContent = 'Time to turn the water off.'; }
}
function stopShower() { clearInterval(sh.tick); sh.tick = null; sh.lock?.release?.().catch(() => {}); sh.lock = null; }
function resetShower() {
  stopShower(); sh.took = 0; sh.rung = 0;
  $('shMins').innerHTML = showerGoals.map(m => `<button type="button" data-min="${m}" aria-pressed="${m === S.shower}" aria-label="${m} minutes">${m}</button>`).join('');
  $('shSet').hidden = false; $('shAgain').hidden = true; $('shGo').dataset.step = 'start'; $('shGo').textContent = 'Start';
  $('shSays').textContent = `A standard showerhead uses 2.5 gallons a minute, so ${S.shower} minutes is about ${+(S.shower * 2.5).toFixed(1)} gallons.`;
  drawShower();
}
$('showerBtn').onclick = () => { resetShower(); open('dShower'); };
$('shMins').addEventListener('click', e => { const b = e.target.closest('[data-min]'); if (b) { S.shower = +b.dataset.min; save(); resetShower(); $('shMins').querySelector('[aria-pressed=true]').focus(); } });
$('shGo').onclick = async () => {
  const step = $('shGo').dataset.step;
  if (step === 'start') {
    sh.from = Date.now(); sh.tick = setInterval(drawShower, 250); play('log', true); // the first sound has to come from a tap, or the later ones stay silent
    $('shSet').hidden = true; $('shGo').dataset.step = 'stop'; $('shGo').textContent = 'Water is off'; $('shSays').textContent = 'Running. It chimes with a minute left, and again when time is up.';
    drawShower();
    try { const lock = await navigator.wakeLock?.request('screen'); if (sh.tick) sh.lock = lock; else lock?.release(); } catch {} // keeps the screen on where it can
  } else if (step === 'stop') {
    const t = sh.took = Math.floor((Date.now() - sh.from) / 1000), gap = S.shower * 60 - t, gal = s => { const g = Math.round(s / 60 * 2.5 * 2) / 2; return `about ${nOf('gallon', g)}`; };
    stopShower(); drawShower(); $('shAgain').hidden = false;
    const real = t >= 60, won = real && gap >= 0;
    $('shSays').textContent = !real ? "That was under a minute, so it doesn't count as a shower." : `${clock(t)} and ${gal(t)}. ` + (won ? gap >= 12 ? `That's ${clock(gap)} under your goal, ${gal(gap)} less.` : 'Right on your goal.' : `That's ${clock(-gap)} over your goal. Try again next time.`);
    $('shGo').dataset.step = won ? 'log' : 'close'; $('shGo').textContent = won ? `Log it, +${shHabit[1]}` : 'Close';
  } else { $('dShower').close(); if (step === 'log') logHabit(shHabit, dayStr()); }
};
$('shAgain').onclick = resetShower;
$('dShower').addEventListener('close', stopShower);
document.addEventListener('visibilitychange', () => { if (sh.tick && !document.hidden) { drawShower(); navigator.wakeLock?.request('screen').then(l => { if (sh.tick) sh.lock = l; else l.release(); }).catch(() => {}); } });

/* ---------- class codes and class board ---------- */
// A class code is a week's totals in 16 letters and digits: no list of habits, no notes. The last bits are a check that catches typos.
// The student sends it to the teacher themselves, and the board that reads it saves only to the teacher's browser.
const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', codeStart = new Date(2026, 0, 1); // no I, L, O or U, which are easy to misread
const codeParts = [['day', 12], ['pts', 13], ['habits', 10], ['trees', 10], ['streak', 9], ['id', 16]];
const checkBits = n => { let h = 7n; for (; n; n >>= 8n) h = (h * 31n + (n & 255n)) % 1021n; return h; };
function makeCode(x) {
  let n = 0n;
  for (const [k, bits] of codeParts) n = n << BigInt(bits) | BigInt(Math.min(2 ** bits - 1, Math.max(0, x[k])));
  n = n << 10n | checkBits(n);
  return 'ECO-' + Array.from({length:16}, (_, i) => B32[Number(n >> BigInt(75 - i * 5) & 31n)]).join('').match(/.{4}/g).join('-');
}
function readCode(text) {
  let n = 0n;
  for (const c of text.toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1')) { const v = B32.indexOf(c); if (v < 0) return null; n = n << 5n | BigInt(v); }
  if ((n & 1023n) !== checkBits(n >>= 10n)) return null;
  const x = {};
  for (const [k, bits] of [...codeParts].reverse()) { x[k] = Number(n & (1n << BigInt(bits)) - 1n); n >>= BigInt(bits); }
  return x;
}
const codeDay = n => { const d = new Date(codeStart); d.setDate(d.getDate() + n); return d; };
const shortId = id => [...id].reduce((h, c) => (h * 33 + c.charCodeAt(0)) % 65521, 5381);
function drawCode() {
  const week = lastWeek(), pts = week.reduce((a, x) => a + x.log.pts, 0), habitsN = week.reduce((a, x) => a + sum(x.log.h), 0);
  const x = {day:dayNum() - dayNum(codeStart), pts, habits:habitsN, trees:S.trees.length, streak:streakNow(), id:shortId(S.id)};
  $('cdCode').textContent = S.codeName ? `${makeCode(x)} ${S.codeName}` : ''; $('cdCopy').disabled = !S.codeName;
  $('cdSays').textContent = `It holds this name and your totals: ${nOf('habit', habitsN)} and ${pts} points in the last 7 days, a ${x.streak}-day streak and ${nOf('tree', x.trees)}. It doesn't say which habits, and your notes stay here.`;
}
$('codeBtn').onclick = () => { $('cdName').value = S.codeName; drawCode(); open('dCode'); };
$('cdName').oninput = () => { S.codeName = codeName($('cdName').value); drawCode(); save(); };
$('cdCopy').onclick = async () => {
  try { await navigator.clipboard.writeText($('cdCode').textContent); toast('Copied. Paste it in a message to your teacher.'); }
  catch { getSelection().selectAllChildren($('cdCode')); toast('Your browser blocked copying. The code is selected, so copy it from there.'); }
};

const CLASS_KEY = 'ecosphere.class';
let klass = {goal:0, list:[]};
function loadClass() {
  try {
    const d = !example && JSON.parse(localStorage.getItem(CLASS_KEY)) || {};
    klass = {goal:count(d.goal, 9999), list:(Array.isArray(d.list) ? d.list : []).slice(0, 200).filter(x => x && typeof x.name === 'string')
      .map(x => ({name:codeName(x.name) || 'No name', ...Object.fromEntries(codeParts.map(([k, bits]) => [k, count(x[k], 2 ** bits - 1)]))}))};
  } catch { klass = {goal:0, list:[]}; }
}
function saveClass() { if (!example) try { localStorage.setItem(CLASS_KEY, JSON.stringify(klass)); } catch { toast('This browser is blocking saving, so the board will be gone when you close the page.'); } }
// Only codes from the same week as the newest one count, so a late code can't mix two weeks
const newestCode = () => Math.max(...klass.list.map(x => x.day));
const counts = x => x.day > newestCode() - 7;
function classTotals() {
  const now = klass.list.filter(counts), add = k => now.reduce((a, x) => a + x[k], 0);
  return {n:now.length, habits:add('habits'), pts:add('pts'), trees:add('trees')};
}
const dateOf = x => inWords(codeDay(x.day), {month:'short', day:'numeric'});
const byName = () => [...klass.list].sort((a, b) => a.name.localeCompare(b.name, undefined, {numeric:true}));
function renderClass() {
  const any = klass.list.length > 0, t = classTotals();
  $('clOut').hidden = $('clFoot').hidden = !any; $('clClear').textContent = 'Remove everyone'; $('clClear').dataset.sure = '';
  if (!any) return;
  $('clTot').innerHTML = [[t.n === 1 ? 'student' : 'students', t.n], ['habits this week', t.habits], ['points this week', t.pts], ['trees in all', t.trees]].map(([k, v]) => `<div><dt>${k}</dt><dd>${num(v)}</dd></div>`).join('');
  if (document.activeElement !== $('clGoal')) $('clGoal').value = klass.goal || '';
  $('clBar').style.transform = `scaleX(${klass.goal ? Math.min(1, t.habits / klass.goal) : 0})`;
  $('clSays').textContent = !klass.goal ? 'Pick a number to work toward together.' : t.habits >= klass.goal ? `Goal reached: ${num(t.habits)} of ${num(klass.goal)} habits.` : `${num(t.habits)} of ${num(klass.goal)} habits. ${num(klass.goal - t.habits)} to go.`;
  $('clRows').innerHTML = byName().map(x => `<tr${counts(x) ? '' : ' class="old"'}><td>${esc(x.name)}<small>${counts(x) ? dateOf(x) : `${dateOf(x)}, not counted`}</small></td><td>${x.habits}</td><td>${num(x.pts)}</td><td>${x.streak}</td><td>${x.trees}</td>
    <td><button class="x" type="button" data-out="${klass.list.indexOf(x)}" aria-label="Remove ${esc(x.name)}">${ic('x')}</button></td></tr>`).join('');
}
$('classBtn').onclick = () => { $('dAbout').close(); loadClass(); $('clMsg').textContent = ''; renderClass(); open('dClass'); };
$('clAdd').onclick = () => {
  const dash = '[-\\u2010-\\u2015 ]*', late = dayNum() - dayNum(codeStart) + 1, bad = [];
  let added = 0, updated = 0, older = 0, full = false;
  // One code to a line, or several in a row. A name such as Eco-Ana isn't a new code, and text around the codes is left alone.
  for (const part of $('clIn').value.split(/\n|(?=ECO[-\u2010-\u2015][0-9A-Z]{4}[-\u2010-\u2015])/i).map(x => x.trim()).filter(x => /^ECO/i.test(x))) {
    const m = part.match(new RegExp(`^ECO${dash}((?:[0-9A-Z]${dash}){16})(.*)`, 'i')), x = m && readCode(m[1].replace(/[^0-9A-Z]/gi, ''));
    if (!x || x.day > late) { bad.push(part.split('\n')[0].slice(0, 40)); continue; }
    const name = codeName(m[2]) || 'No name', i = klass.list.findIndex(y => y.id === x.id && y.name.toLowerCase() === name.toLowerCase());
    if (i < 0) { if (klass.list.length < 200) { klass.list.push({name, ...x}); added++; } else full = true; }
    else if (klass.list[i].day > x.day) older++;
    else { klass.list[i] = {name, ...x}; updated++; }
  }
  $('clMsg').textContent = [added && `Added ${added}.`, updated && `Updated ${updated}.`, older && `Skipped ${older} older than the one here.`, full && 'The board is full at 200 students.',
    bad.length && `${bad.length === 1 ? 'This one has' : `${bad.length} have`} a typo, so check it with the student: ${bad.slice(0, 3).join(', ')}`].filter(Boolean).join(' ') || 'Paste a code that starts with ECO first.';
  $('clIn').value = bad.join('\n'); saveClass(); renderClass();
};
$('clGoal').oninput = () => { klass.goal = count($('clGoal').value, 9999); saveClass(); renderClass(); };
$('clRows').addEventListener('click', e => {
  const b = e.target.closest('[data-out]'); if (!b) return;
  const [x] = klass.list.splice(b.dataset.out, 1); $('clMsg').textContent = `Removed ${x.name}.`; saveClass(); renderClass();
  ($('clRows').querySelector('[data-out]') || $('clIn')).focus({preventScroll:true});
});
$('clClear').onclick = () => {
  if (!$('clClear').dataset.sure) { $('clClear').dataset.sure = '1'; $('clClear').textContent = `Remove all ${klass.list.length}?`; return; }
  klass.list = []; saveClass(); renderClass(); $('clMsg').textContent = 'The board is empty.'; $('clIn').focus();
};
$('clPrint').onclick = () => {
  const t = classTotals();
  $('report').innerHTML = `<h1>EcoSphere class board</h1><p>${nOf('student', t.n)}, ${nOf('habit', t.habits)} and ${t.pts} points this week, ${nOf('tree', t.trees)} in all${klass.goal ? `<br>Class goal: ${t.habits} of ${klass.goal} habits` : ''}</p>
    <table><tr><th>Student</th><th>Habits</th><th>Points</th><th>Streak</th><th>Trees</th></tr>${byName().filter(counts).map(x => `<tr><td>${esc(x.name)}</td><td>${x.habits}</td><td>${x.pts}</td><td>${x.streak}</td><td>${x.trees}</td></tr>`).join('')}</table>
    <p>Habits and points are from the 7 days before each code was made. Habits are logged on trust.</p>`;
  print();
};
/* ---------- calendar and day notes ---------- */
let calPick = dayStr(), calMonth = null; // the open day, and the first of the month on show (null: the open day's month)
const monthOf = s => { const d = dayOf(s); d.setDate(1); return d; };
const shade = pts => pts >= 80 ? 3 : pts >= 40 ? 2 : pts ? 1 : 0;
function renderCal() {
  const first = calMonth || monthOf(calPick), y = first.getFullYear(), m = first.getMonth(), t = dayStr(), days = new Date(y, m + 1, 0).getDate();
  const logged = Object.keys(S.log).filter(k => S.log[k].pts || S.log[k].n).sort(), key = d => dayStr(new Date(y, m, d));
  $('calT').textContent = inWords(first, {month:'long', year:'numeric'});
  $('calPrev').disabled = key(1) <= (logged[0] || t); $('calNext').disabled = key(days) >= t;
  let active = 0;
  // The buttons stay in place while a month is open, because leaving the note box saves and redraws in the middle of the next tap
  if ($('calDays').dataset.month !== key(1)) {
    $('calDays').dataset.month = key(1);
    $('calDays').innerHTML = '<span></span>'.repeat(first.getDay()) + Array.from({length:days}, (_, i) => `<button type="button" data-day="${key(i + 1)}">${i + 1}</button>`).join('');
  }
  for (const b of $('calDays').querySelectorAll('[data-day]')) {
    const k = b.dataset.day, log = k > t ? null : S.log[k], pts = log ? log.pts : 0, note = log && log.n;
    if (pts) active++;
    b.className = `s${shade(pts)}${k === t ? ' now' : ''}${note ? ' noted' : ''}${ecoDay(k) ? ' eco' : ''}`; b.disabled = k > t;
    b.setAttribute('aria-pressed', k === calPick);
    b.setAttribute('aria-label', `${inWords(dayOf(k), {month:'long', day:'numeric'})}, ${pts ? `${pts} points` : 'no points'}${note ? ', has a note' : ''}${ecoDay(k) ? `, ${ecoDay(k)[0]}` : ''}`);
  }
  $('calPic').hidden = !active;
  // The year's button waits for a second month, because one month already has its own picture
  $('calYear').hidden = new Set(logged.filter(k => S.log[k].pts && k.startsWith(`${y}-`)).map(k => k.slice(0, 7))).size < 2;
  $('calYearN').textContent = `Save all of ${y}`;
  $('calSum').textContent = `${nOf('active day', active)}. Stronger green means more points.`;
  const log = S.log[calPick], what = log && didOn(log);
  $('dayT').textContent = calPick === t ? 'Today' : inWords(dayOf(calPick), {weekday:'long', month:'short', day:'numeric'});
  $('dayPts').textContent = (ecoDay(calPick) ? `${ecoDay(calPick)[0]}. ` : '') + (log && log.pts ? `${log.pts} points` : 'No points');
  $('dayDid').textContent = what || (calPick === t ? 'Nothing logged yet' : 'Nothing logged');
  if (document.activeElement !== $('dayNote') || $('dayNote').dataset.day !== calPick) { $('dayNote').value = log && log.n || ''; $('dayNote').dataset.day = calPick; }
}
const turnMonth = n => { const d = calMonth || monthOf(calPick); calMonth = new Date(d.getFullYear(), d.getMonth() + n, 1); renderCal(); };
$('calPrev').onclick = () => turnMonth(-1);
$('calNext').onclick = () => turnMonth(1);
$('calDays').addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (b) { calPick = b.dataset.day; renderCal(); } });
// A note saves by itself when you leave the box, or the app
document.addEventListener('visibilitychange', () => { if (document.hidden) $('dayNote').onchange(); });
$('dayNote').onchange = () => {
  const k = $('dayNote').dataset.day, text = $('dayNote').value.trim().slice(0, NOTE);
  if (text === (S.log[k]?.n || '')) return;
  if (text) today(k).n = text; else delete S.log[k].n;
  save(); renderCal(); toast(text ? 'Note saved' : 'Note removed');
};

/* ---------- daily reminder ---------- */
// The app can't send notifications without a server, so the student's own calendar does it
const icsTime = (d, h, m) => dayStr(d).replace(/-/g, '') + 'T' + String(h).padStart(2, '0') + String(m).padStart(2, '0') + '00';
function reminder() {
  const [h, m] = ($('remTime').value || '16:00').split(':').map(Number), now = new Date(), start = new Date();
  if (h * 60 + m <= now.getHours() * 60 + now.getMinutes()) start.setDate(start.getDate() + 1);
  return {start:icsTime(start, h, m), end:icsTime(start, h, Math.min(59, m + 5)), title:'Log my eco habits', url:location.origin + location.pathname};
}
function remLink() {
  const r = reminder();
  $('remGoogle').href = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({action:'TEMPLATE', text:r.title, details:r.url, dates:`${r.start}/${r.end}`, recur:'RRULE:FREQ=DAILY'});
}
$('remBtn').onclick = () => { remLink(); open('dRem'); };
$('remTime').oninput = remLink;
$('remFile').onclick = () => {
  const r = reminder(), stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
  download(new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//EcoSphere//EN', 'BEGIN:VEVENT', `UID:${S.id}-reminder@ecosphere`, `DTSTAMP:${stamp}`, `DTSTART:${r.start}`, `DTEND:${r.end}`, 'RRULE:FREQ=DAILY',
    `SUMMARY:${r.title}`, `DESCRIPTION:${r.url}`, `URL:${r.url}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${r.title}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n')], {type:'text/calendar'}), 'ecosphere-reminder.ics');
  toast('Open the file to add it to your calendar');
};

// Six at a glance: the two newest and the closest ones left. "Show all" lists every badge.
let allBadges = false;
function renderBadges() {
  const has = b => S.badges.includes(b.id), share = b => (b.now() - (b.from || 0)) / b.goal; // everyone starts at level 1, so that's no progress yet
  const next = badges.filter(b => !has(b)).sort((a, b) => share(b) - share(a));
  const newest = S.badges.slice(next.length ? -2 : -6).reverse().map(id => badges.find(b => b.id === id));
  $('badgeSum').textContent = `${S.badges.length} of ${badges.length} earned, 5 coins each`;
  $('allBadgesBtn').textContent = allBadges ? 'Show fewer' : 'Show all';
  $('allBadgesBtn').setAttribute('aria-expanded', allBadges);
  $('badges').innerHTML = (allBadges ? badges : [...newest, ...next].slice(0, 6)).map(b =>
    `<li class="${has(b) ? 'got' : ''}"><span class="disc" style="--p:${Math.round(Math.min(1, share(b)) * 100)}%">${ic(b.icon)}</span><span><b>${b.name}</b><small>${b.desc}${has(b) ? ' · earned' : b.goal > 1 ? ` · ${b.now()}\u00a0of\u00a0${b.goal}` : ''}</small></span></li>`).join('');
}
$('allBadgesBtn').onclick = () => { allBadges = !allBadges; renderBadges(); };

/* ---------- forest ---------- */
// The meadow follows the seasons, with flowers, fallen leaves or snow on the ground
const seasonNow = () => ['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter'][new Date().getMonth()];
const bitArt = {
  spring:['#f7c1d9','#fff3b0','#ffffff'].map(c => `<svg viewBox="0 0 5 7"><path d="M2 3h1v4H2z" fill="#3f8a3c"/><path d="M1 0h3v1h1v2H4v1H1V3H0V1h1z" fill="${c}"/><path d="M2 1h1v2H2z" fill="#f39c12"/></svg>`),
  autumn:['#d9822b','#c0562f','#e0a93b'].map(c => `<svg viewBox="0 0 6 5"><path d="M1 1h2V0h2v1h1v2H5v1H3v1H2V4H1V3H0V2h1z" fill="${c}"/></svg>`),
  winter:['#ffffff'].map(c => `<svg viewBox="0 0 12 4"><path d="M3 0h6v1h2v1h1v2H0V2h1V1h2z" fill="${c}"/></svg>`)
};
function drawSeason(deep) {
  const season = S.biome === 'meadow' ? seasonNow() : '', art = bitArt[season], box = $('scene'), key = season + deep;
  if (box.dataset.bits === key) return;
  box.dataset.bits = key; box.dataset.season = season;
  const rnd = seeded(7);
  $('forestBits').innerHTML = !art ? '' : Array.from({length:22}, (_, i) =>
    `<i style="left:${(2 + 96 * (i * .618 % 1)).toFixed(1)}%;bottom:${Math.round(3 + rnd() * (deep + 12))}px;--s:${season === 'winter' ? 18 + i % 3 * 6 : 8 + i % 3 * 2}px">${art[i % art.length]}</i>`).join('');
}
let forestSig = null, forestSize = 0, wildShown = '', wildNames = [];
function renderForest() {
  const b = biomes[S.biome];
  redraw($('biomeTabs'), Object.entries(biomes).map(([id, x]) => {
    const ok = biomeOpen(id);
    return `<button type="button" role="tab" data-biome="${id}" aria-selected="${id === S.biome}">${ok ? x.short : `${ic('lock')}<span>${x.short}, lv ${x.level}</span>`}</button>`;
  }).join(''));
  $('scene').dataset.b = S.biome;
  const ts = S.trees.map((t, k) => ({t, k})).filter(x => !S.nativeOnly || b.trees.includes(x.t));
  const ps = S.pets.map((p, k) => ({p, k})).filter(x => !S.nativeOnly || b.pets.includes(x.p));
  // Trees and pets get an even, fixed spread by number, so old ones stay put as the forest fills in.
  // The more trees, the deeper the field. Very big forests show the newest ones only.
  const box = $('scene'), w = box.clientWidth || 800, tall = box.clientHeight || 400, cap = Math.max(30, Math.min(90, Math.round(w / 13))), shown = ts.slice(-cap), part = v => v % 1, petX = k => 6 + 88 * part(k * .618 + .15);
  const deep = Math.round(tall * .36 * Math.min(1, Math.max(.1, (shown.length - 3) / 25)));
  drawSeason(shown.length > 3 ? deep : 0);
  const out = Object.keys(extras).filter(id => S.extras[id]), wide = Math.min(1, w / 640);
  const sig = [S.biome, S.nativeOnly, S.trees, S.pets, out, w].join('|');
  if (sig !== forestSig) {
    const grew = forestSig !== null && S.trees.length === forestSize + 1;
    forestSig = sig; forestSize = S.trees.length;
    $('field').style.height = shown.length > 3 ? deep + 20 + 'px' : '0';
    $('forestTrees').innerHTML = shown.map(({t, k}) => {
      const back = part(k * .7549 + .1), x = 5 + 90 * part(k * .61803 + .3);
      return `<div class="${grew && k === S.trees.length - 1 ? 'new' : ''}" data-sp="${t}" title="${trees[t].name} tree #${k + 1}" style="left:${x.toFixed(1)}%;bottom:${Math.round(8 + back * deep)}px;z-index:${100 - Math.round(back * 100)};transform:translateX(-50%) scale(${(1.1 - back * .45 * Math.min(1, deep / 96) - (k % 3) * .06).toFixed(2)})">${trees[t].svg}</div>`;
    }).join('') + out.map(id => { const e = extras[id]; return `<div class="extra" data-ex="${id}" title="${e.name}" style="width:${Math.round(e.w * (.7 + .3 * wide))}px;left:${e.x}%;bottom:${Math.round(3 + e.back * deep)}px;z-index:${e.back ? 100 - Math.round(e.back * 100) : 101};transform:translateX(-50%)">${e.svg}</div>`; }).join('');
    $('forestPets').innerHTML = ps.slice(-24).map(({p, k}) =>
      `<div data-sp="${p}" title="${pets[p].name}" style="left:${petX(k).toFixed(1)}%;bottom:${pets[p].fly ? 64 + k % 3 * 20 : 2 + k % 2 * 4}px">${pets[p].svg}</div>`).join('');
  }
  const here = wildHere();
  const wildSig = here.length + '|' + w + '|' + ps.map(x => x.k) + '|' + out;
  if (wildSig !== wildShown) {
    if (wildShown && here.length > wildShown.split('|')[0]) toast(`A wild ${here.find(a => !wildNames.includes(a.name)).name} moved into your forest`, true);
    wildShown = wildSig; wildNames = here.map(a => a.name);
    // Put each animal in the nearest free spot, so none sits on a pet or another animal. If the scene is full, take the roomiest one.
    const taken = ps.slice(-24).map(({p, k}) => ({x:petX(k), s:44, air:!!pets[p].fly})).concat(out.filter(id => !extras[id].back).map(id => ({x:extras[id].x, s:extras[id].w, air:false})));
    const spots = here.map(a => {
      const air = a.y > 20, edge = Math.ceil(a.s / 2 / w * 100);
      const room = x => Math.min(0, ...taken.filter(o => o.air === air).map(o => Math.abs(o.x - x) * w / 100 - (o.s + a.s) / 2 + 4));
      const x = Array.from({length:101 - 2 * edge}, (_, i) => i + edge).sort((m, n) => room(n) - room(m) || Math.abs(m - a.x) - Math.abs(n - a.x))[0];
      taken.push({x, s:a.s, air}); return x;
    });
    $('forestWild').innerHTML = here.map((a, i) => `<div data-sp="${a.name}" title="Wild ${a.name}" style="left:${spots[i]}%;bottom:${a.y > 20 ? Math.round(a.y / 320 * tall) : a.y}px;width:${a.s}px;height:${a.s}px">${a.svg}</div>`).join('');
  }
  drawGuests(deep); renderWeb();
  $('picBtn').hidden = !S.trees.length && !S.pets.length;
  $('guideBtn').textContent = `Field guide ${species().filter(x => x.found).length}/${species().length}`;
  const hidden = ts.length - shown.length;
  box.setAttribute('aria-label', `${b.name}${S.biome === 'meadow' ? ` in ${seasonNow()}` : ''} with ${nOf('tree', ts.length)} and ${nOf('pet', ps.length)}`);
  const empty = !ts.length && !ps.length;
  $('forestEmpty').hidden = !empty;
  $('forestPip').hidden = !!(S.trees.length || S.pets.length); if (!$('forestPip').hidden) $('forestPip').innerHTML = pip('hope', 1);
  $('forestEmpty').firstElementChild.textContent = S.nativeOnly && (S.trees.length || S.pets.length)
    ? `Nothing native to the ${b.name.toLowerCase()} yet. Turn off "Native only" to see everything.`
    : 'Reach 100 points to plant your first tree';
  $('forestCount').textContent = `${nOf('tree', S.trees.length)} · ${nOf('pet', S.pets.length)}${S.nativeOnly ? ' (showing native only)' : ''}${hidden > 0 ? `. Showing the newest ${shown.length} trees` : ''}`;
  $('forestSpecies').textContent = !S.nativeOnly ? '' : `${b.name} natives: ${b.trees.map(t => trees[t].name.toLowerCase()).join(', ')}; ${b.pets.map(p => pets[p].name.toLowerCase()).join(', ')}`;
  $('nativeBtn').hidden = !S.trees.length && !S.pets.length && !S.nativeOnly;
  $('nativeBtn').setAttribute('aria-pressed', S.nativeOnly);
  $('biomeTip').hidden = $('previewBtn').hidden = S.level >= 20 && !preview; // all 4 are open
  $('previewBtn').setAttribute('aria-pressed', preview);
}
// Animals of the food web, each near what it came for: birds in the right tree, a moth on a trunk, fish in the water
web.hare.svg = seasonNow() === 'winter' ? web.hare.svg : web.hare.svg.replace(/#f1f5f8/g, '#a9825c').replace(/#b4c4d0/g, '#8a6644'); // brown outside winter, like the real one
let guestSig = '';
function drawGuests(deep) {
  const box = $('scene').getBoundingClientRect(), w = box.width, today = S.guest && S.guest.d === dayStr() ? S.guest.id : '';
  if (!w) return; // the page is hidden. It's drawn again when it opens.
  const here = Object.keys(web).filter(id => web[id].biome === S.biome && (livesHere(id) || id === today));
  const sig = [S.biome, here, today, w, S.trees.length, S.pets.length, S.nativeOnly, Object.keys(extras).filter(id => S.extras[id])].join('|');
  if (sig === guestSig) return;
  guestSig = sig;
  const at = e => { const q = e.getBoundingClientRect(); return {l:q.left - box.left, t:q.top - box.top, w:q.width, h:q.height, z:+e.style.zIndex || 0, sp:e.dataset.sp}; };
  const standing = [...$('forestTrees').querySelectorAll('[data-sp]')].map(at).sort((a, b) => b.z - a.z);
  const taken = [...$('forestPets').children, ...$('forestWild').children, ...$('forestTrees').querySelectorAll('.extra')].map(at).filter(q => q.w < 120);
  const over = (a, b) => Math.max(0, Math.min(a.l + a.w, b.l + b.w) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.t + a.h, b.t + b.h) - Math.max(a.t, b.t));
  const size = Math.min(1, .75 + w / 3200);
  $('forestGuests').innerHTML = here.map((id, i) => {
    const x = web[id], s = Math.round(x.s * size), kinds = x.needs.flatMap(([what]) => has(plants, what) ? plants[what][2] : []), house = $('forestTrees').querySelector('[data-ex=birdhouse]');
    // How far down the tree the animal's middle goes
    const down = {canopy:.34, top:.16, trunk:.74}[x.at], mine = standing.filter(t => kinds.includes(t.sp));
    let spots = down === undefined ? [] : (mine.length ? mine : standing).map(t => ({l:t.l + t.w / 2 - s / 2, t:t.t + t.h * down - s / 2, z:t.z}));
    if (id === 'bluebird' && house) { const q = at(house); spots = [{l:q.l + q.w / 2 - s / 2, t:q.t - s + 6}]; }
    if (!spots.length) for (const foot of x.at === 'water' ? [-2] : [3, 12 + deep * .35]) for (let l = 4; l < w - s - 4; l += 8) spots.push({l, t:box.height - s - foot, z:foot > 8 ? 100 - (foot - 8) / deep * 100 : 101});
    spots = spots.filter(q => q.l >= 0 && q.l + s <= w).map(q => ({...q, t:Math.max(2, q.t), w:s, h:s}));
    const hides = q => q.z === undefined ? 0 : standing.filter(t => t.z > q.z && over({l:t.l + t.w * .15, t:t.t + t.h * .08, w:t.w * .7, h:t.h * .6}, q) > s * s * .3).length;
    const spot = spots.map(q => [q, taken.reduce((n, o) => n + over(q, o) * 3, 0) + hides(q) * s * s * .6 + Math.abs(q.l / w - (i * .618 + .3) % 1)]).sort((a, b) => a[1] - b[1])[0]?.[0] || {l:w / 2 - s / 2, t:box.height - s - 3, w:s, h:s};
    taken.push(spot);
    return `<div data-sp="${id}" class="at-${x.at}${id === today && !livesHere(id) ? ' guest' : ''}" title="${x.name}${livesHere(id) ? '' : ', visiting today'}" style="left:${(spot.l + s / 2).toFixed(1)}px;top:${spot.t.toFixed(1)}px;width:${s}px;height:${s}px">${x.svg}</div>`;
  }).join('');
}

// The food web under the forest: hunters on top, then the other animals, then what they need. Tapping one shows what it's tied to.
let webAt = null, webBiome = '';
const wildOf = id => wildlife.find(a => a.name === id);
const tiesOf = id => has(web, id) ? web[id].needs : wildOf(id)?.uses || []; // what an animal needs or uses
const usersOf = id => [...Object.keys(web), ...wildlife.map(a => a.name)].filter(x => tiesOf(x).some(n => n[0] === id));
const homeOf = id => has(web, id) ? web[id].biome : 'meadow';
function renderWeb() {
  const b = S.biome, short = biomes[b].short.toLowerCase(), today = S.guest && S.guest.d === dayStr() ? S.guest.id : null, next = nextGuest();
  const all = [...Object.keys(web), ...wildlife.map(a => a.name)].filter(id => homeOf(id) === b), isTop = id => !!(has(web, id) ? web[id].top : wildOf(id).top);
  const low = [...new Set(all.flatMap(id => tiesOf(id).map(n => n[0])))].filter(k => !has(web, k) && !wildOf(k));
  if (webBiome !== b || !webAt) { webBiome = b; webAt = [today, next].find(id => id && homeOf(id) === b) || all.find(id => !livesHere(id)) || all[0]; }
  $('webSum').textContent = `${all.filter(livesHere).length} of ${all.length} animals live ${b === 'coast' ? 'on' : 'in'} the ${short}`;
  const locked = S.level < biomes[b].level;
  $('webNews').textContent = today ? `${up(aName(today))} visited ${homeOf(today) === b ? 'today' : `the ${biomes[homeOf(today)].short.toLowerCase()} today`}${visitsLeft(today) ? `. ${up(nOf('more visit', visitsLeft(today)))} and it stays.` : ' and moved in.'}`
    : locked ? `Animals come to the ${short} from level ${biomes[b].level}.`
    : next ? `Log a habit today and ${S.web[next] ? `the ${nameOf(next).toLowerCase()} comes back` : `${aName(next)} comes to visit`}.`
    : 'Nobody new is on the way yet. Tap an animal to see what it needs.';
  const node = id => {
    const low = !has(web, id) && !wildOf(id), n = low ? need([id, 1]).have : 0, on = low ? n > 0 : livesHere(id), v = has(web, id) && !on ? S.web[id] || 0 : 0;
    const art = low ? has(extras, id) ? extras[id].svg : id === 'any' ? ic('trees') : trees[plants[id][2][0]].svg : (web[id] || wildOf(id)).svg;
    const what = low ? has(extras, id) ? on ? 'in your forest' : 'not in your forest yet' : `you have ${n}` : on ? 'lives here' : v ? `visited ${v} of ${web[id].stay} times` : 'not here yet';
    return `<button type="button" data-web="${id}" aria-pressed="${id === webAt}" aria-label="${nameOf(id)}, ${what}" class="${on ? 'on' : v ? 'part' : ''}${low ? ' low' : ''}">${art}${low && !has(extras, id) ? `<i>${n}</i>` : v ? `<i>${v}/${web[id].stay}</i>` : ''}</button>`;
  };
  redraw($('webMap'), [['Hunters', all.filter(isTop)], ['Other animals', all.filter(id => !isTop(id))], ['What they need', low]].filter(x => x[1].length)
    .map(([name, ids]) => `<div role="group" aria-label="${name}"><h3>${name}</h3><div class="web-row">${ids.map(node).join('')}</div></div>`).join('') + '<svg class="web-lines" aria-hidden="true"></svg>');
  drawWebOne(); drawLines();
}
const tick = ok => `<span class="dot${ok ? ' ok' : ''}">${ok ? ic('check') : ''}</span>`;
function drawWebOne() {
  const id = webAt, a = web[id], old = wildOf(id), name = nameOf(id), here = (a || old) && livesHere(id), v = a ? S.web[id] || 0 : 0, users = usersOf(id);
  let text = '', list = [], btn = '';
  if (a) {
    const ns = a.needs.map(need), open = S.level >= biomes[a.biome].level, short = ns.find(n => !n.ok);
    text = here ? 'It lives here now.' : v ? `It visited ${v === 1 ? 'once' : v === 2 ? 'twice' : v + ' times'}. After ${a.stay} visits it stays.` : !short && open ? `It can visit on a day you log a habit. After ${a.stay} visits it stays.` : 'Not here yet. It needs:';
    list = ns.map(n => `<li>${tick(n.ok)}<span><b>${up(n.say)}</b>, for ${n.why}${!n.ok && has(plants, n.what) ? `. You have ${n.have}.` : ''}</span></li>`);
    if (short && has(plants, short.what)) { const t = plants[short.what][2].find(t => t === 'oak' || S.trees.includes(t)); btn = t === S.activeTree ? '' : t ? `<button class="btn small" type="button" data-webgrow="${t}">Grow ${trees[t].name.toLowerCase()} next</button>` : '<button class="btn small" type="button" data-webshop="trees">Find it in the shop</button>'; }
    else if (short && has(extras, short.what)) btn = '<button class="btn small" type="button" data-webshop="extras">Find it in the shop</button>';
  } else if (old) {
    const have = forestCounts()[old.of];
    text = here ? 'It lives here now.' : `Moves in ${old.of === 'trees' ? `at ${old.need} trees` : `once you have ${old.need} kinds of trees`}. You have ${have}.`;
    list = tiesOf(id).map(([k, , why]) => `<li>${tick(need([k, 1]).ok)}<span><b>${nameOf(k)}</b>, for ${why}</span></li>`);
  } else {
    const n = need([id, 1]).have;
    text = has(extras, id) ? n ? 'It\'s in your forest.' : 'Not in your forest yet.' : `You have ${n}.` + (plants[id][2].length > 1 ? ` ${id === 'any' ? 'Every kind counts' : `Counts ${plants[id][2].map(t => trees[t].name.toLowerCase()).join(', ')}`}.` : '');
    if (has(extras, id) && !n) btn = '<button class="btn small" type="button" data-webshop="extras">Find it in the shop</button>';
  }
  for (const u of users) { const [, , why] = tiesOf(u).find(n => n[0] === id); list.push(`<li><span class="dot">${ic('paw-print')}</span><span><b>${nameOf(u)}</b>: ${a || old ? 'hunts it' : why}</span></li>`); }
  const fact = here && guide[id];
  redraw($('webOne'), `<h3>${name}</h3><p>${text}</p>${list.length ? `<ul>${list.join('')}</ul>` : ''}${fact ? `<p>${fact[0].slice(0, -1)} ${cite(fact[1], fact[2])}.</p>` : ''}${btn}`);
}
// Lines from the chosen one to everything it's tied to: solid once there's enough of it, dashed until then
function drawLines() {
  const map = $('webMap'), svg = map.querySelector('.web-lines'), box = map.getBoundingClientRect(), of = id => map.querySelector(`[data-web="${id}"]`), from = of(webAt);
  if (!svg || !from || !box.width) return;
  const mid = e => { const q = e.getBoundingClientRect(); return [q.left - box.left + q.width / 2, q.top - box.top + q.height / 2]; };
  const ties = [...tiesOf(webAt).map(n => n[0]), ...usersOf(webAt)].filter(of), [x, y] = mid(from);
  const there = id => { const n = tiesOf(webAt).find(n => n[0] === id); return n ? need([id, n[1] || 1]).ok : livesHere(id) || S.web[id] > 0; };
  map.querySelectorAll('[data-web]').forEach(e => e.classList.toggle('tied', ties.includes(e.dataset.web)));
  svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
  svg.innerHTML = ties.map(id => { const [u, v] = mid(of(id)), m = (y + v) / 2; return `<path d="M${x},${y}C${x},${m} ${u},${m} ${u},${v}"${there(id) ? '' : ' class="off"'}/>`; }).join('');
}
$('webMap').addEventListener('click', e => { const b = e.target.closest('[data-web]'); if (!b) return; webAt = b.dataset.web; renderWeb(); });
$('webOne').addEventListener('click', e => {
  const g = e.target.closest('[data-webgrow]'), t = e.target.closest('[data-webshop]');
  if (g) { S.activeTree = g.dataset.webgrow; save(); render(); toast(`Now growing: ${trees[S.activeTree].name.toLowerCase()} tree`); }
  if (t) openShop(t.dataset.webshop);
});
addEventListener('resize', () => renderForest());
$('biomeTabs').addEventListener('click', e => {
  const b = e.target.closest('[data-biome]'); if (!b) return;
  const id = b.dataset.biome;
  if (!biomeOpen(id)) { toast(`${biomes[id].name} opens at level ${biomes[id].level}. Tap "Preview all" to look now.`); return; }
  S.biome = id; save(); render();
});
$('nativeBtn').onclick = () => { S.nativeOnly = !S.nativeOnly; save(); render(); };
$('previewBtn').onclick = () => { preview = !preview; toast(preview ? 'Previewing all 4 biomes.' : 'Biomes back to your level.'); render(); };

// Field guide: every species, as a shadow until it's in the forest
const species = () => {
  const have = forestCounts(), own = new Set([...S.trees, ...S.pets]);
  return [...Object.entries(trees).map(([id, x]) => ({id, of:'Trees', name:x.name, svg:x.svg, found:own.has(id), how:`Grow or buy one. It costs ${x.cost} coins in the shop.`})),
    ...wildlife.map(a => ({id:a.name, of:'Wild animals', name:a.name[0].toUpperCase() + a.name.slice(1), svg:a.svg, found:have[a.of] >= a.need, how:a.of === 'trees' ? `Moves in at ${a.need} trees. You have ${have.trees}.` : `Moves in once you have ${a.need} kinds of trees. You have ${have.kinds}.`})),
    ...Object.entries(web).map(([id, x]) => ({id, of:'Wild animals', name:x.name, svg:x.svg, found:!!S.web[id], how:`It comes to the ${biomes[x.biome].short.toLowerCase()} once there's ${x.needs.map(n => need(n).say).join(' and ')}.`})),
    ...Object.entries(pets).map(([id, x]) => ({id, of:'Pets', name:x.name, svg:x.svg, found:own.has(id), how:`Adopt one for ${x.cost} coins in the shop.`}))];
};
let guideAt = null;
function renderGuide() {
  const all = species(), x = all.find(s => s.id === guideAt);
  $('gdCount').textContent = `${all.filter(s => s.found).length} of ${all.length} found`;
  $('gdList').hidden = !!x; $('gdOne').hidden = !x; $('gdBack').parentElement.hidden = !x;
  if (!x) {
    $('gdList').innerHTML = ['Trees', 'Wild animals', 'Pets'].map(of => `<div><h4>${of}</h4><div class="gd-grid">${all.filter(s => s.of === of).map(s =>
      `<button type="button" data-sp="${s.id}" class="${s.found ? 'on' : ''}"><i>${s.svg}</i><span>${s.found ? s.name : '<span class="sr">Not found yet: ' + s.name + '</span><span aria-hidden="true">?</span>'}</span></button>`).join('')}</div></div>`).join('');
    return;
  }
  const [fact, url, from] = guide[x.id];
  $('gdOne').className = 'gd-one' + (x.found ? ' on' : '');
  $('gdOne').innerHTML = `<i>${x.svg}</i><div><h4 id="gdName" tabindex="-1">${x.name}</h4>${x.found ? `<p>${fact.slice(0, -1)} ${cite(url, from)}.</p>` : `<p>Not in your forest yet. ${x.how}</p><p>Find it to read about it.</p>`}</div>`;
}
function openGuide(id = null) { guideAt = id; renderGuide(); open('dGuide'); if (id) $('gdName').focus({preventScroll:true}); }
$('guideBtn').onclick = () => openGuide();
for (const box of ['forestTrees', 'forestPets', 'forestWild', 'forestGuests']) $(box).addEventListener('click', e => { const b = e.target.closest('[data-sp]'); if (b) openGuide(b.dataset.sp); });
$('gdList').addEventListener('click', e => { const b = e.target.closest('[data-sp]'); if (!b) return; openGuide(b.dataset.sp); $('gdName').scrollIntoView({block:'nearest'}); });
$('gdBack').onclick = () => { const was = guideAt; guideAt = null; renderGuide(); $('gdList').querySelector(`[data-sp="${was}"]`).focus(); };

// Draws the forest on show as a picture to save or share. There's no name on it.
async function forestPicture() {
  const box = $('scene'), s = box.getBoundingClientRect(), W = 1600, k = W / s.width, H = Math.round(s.height * k), foot = 170, out = [];
  const at = e => { const r = e.getBoundingClientRect(); return {x:r.left - s.left, y:r.top - s.top, w:r.width, h:r.height}; };
  const css = (e, name = 'backgroundColor', part = null) => getComputedStyle(e, part)[name], one = q => box.querySelector(q);
  const oval = (r, c) => out.push(`<ellipse cx="${r.x + r.w / 2}" cy="${r.y + r.h / 2}" rx="${r.w / 2}" ry="${r.h / 2}" fill="${c}"/>`), pill = (x, y, w, h, c) => out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}"/>`);
  for (const c of box.querySelectorAll('.cl')) { const r = at(c); pill(r.x, r.y, r.w, r.h, css(c)); pill(r.x + r.w * .22, r.y + r.h - 28, r.w * .45, 24, css(c)); }
  oval(at(one('.h1')), css(one('.h1'))); oval(at(one('.h2')), css(one('.h2')));
  const f = at($('field')), g = at(one('.gr')), curve = Math.min(28, f.h);
  if (f.h) out.push(`<path d="M${f.x} ${f.y + f.h}V${f.y + curve}A${f.w / 2} ${curve} 0 0 1 ${f.x + f.w} ${f.y + curve}V${f.y + f.h}Z" fill="${css($('field'))}"/>`);
  out.push(`<rect y="${g.y}" width="${s.width}" height="${g.h}" fill="${css(one('.gr'))}"/>`);
  oval(at(one('.sun')), css(one('.sun')));
  const front = [...$('forestTrees').children].sort((a, b) => a.style.zIndex - b.style.zIndex);
  for (const e of [...$('forestBits').children, ...front, ...$('forestPets').children, ...$('forestWild').children, ...$('forestGuests').children]) {
    const r = at(e); out.push(e.innerHTML.replace('<svg', `<svg x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"`));
  }
  out.push(`<rect width="${s.width}" height="${s.height}" fill="${css(box, 'backgroundColor', '::after')}"/>`);
  const url = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${s.width} ${s.height}">${out.join('')}</svg>`], {type:'image/svg+xml'}));
  try {
    const img = new Image(); img.src = url; await img.decode();
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = W; c.height = H + foot;
    x.fillStyle = css(box); x.fillRect(0, 0, W, H); x.drawImage(img, 0, 0, W, H);
    x.fillStyle = '#0f3d2a'; x.fillRect(0, H, W, foot);
    const kindsN = new Set(S.trees).size;
    x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.font = '800 60px Gabarito, sans-serif'; x.fillText(`My forest: ${nOf('tree', S.trees.length)}`, 48, H + 60);
    x.font = '500 34px Figtree, sans-serif'; x.fillText([`${nOf('kind', kindsN)} of tree`, `level ${S.level}`, `best streak ${nOf('day', S.stats.best)}`].join('  ·  '), 48, H + 122);
    x.textAlign = 'right'; x.font = '800 44px Gabarito, sans-serif'; x.fillStyle = '#ffc93c'; x.fillText('EcoSphere', W - 48, H + foot / 2);
    return await new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('no picture')), 'image/png'));
  } finally { URL.revokeObjectURL(url); }
}
// A month or a year as a picture: its days, the totals and the habits logged most. Notes are left out.
const shownMonth = () => calMonth || monthOf(calPick), dayShades = ['#184c36','#3f8f56','#6cc06f','#b4ec94'];
function logPicture(title, keys, top, draw, extra = []) {
  const logs = keys.map(k => S.log[k]), counts = {}, pts = logs.reduce((a, l) => a + (l ? l.pts : 0), 0), active = logs.filter(l => l && l.pts).length;
  for (const log of logs) if (log) for (const h in log.h) counts[h] = (counts[h] || 0) + log.h[h];
  const most = allHabits().filter(h => counts[h[2]]).sort((a, b) => counts[b[2]] - counts[a[2]]).slice(0, 3).map(h => `${h[0]} ×${counts[h[2]]}`), did = impact(counts).map(([what, n]) => `${n} ${what}`);
  const lines = [...extra, ['Most often', most], ['Estimated savings', did]].filter(l => l[1].length);
  const c = document.createElement('canvas'), x = c.getContext('2d'), W = 1080, H = top + 150 + lines.length * 112, L = 72; c.width = W; c.height = H;
  const text = (s, px, py, size, color, align = 'left', max) => { x.font = size < 0 ? `500 ${-size}px Figtree, sans-serif` : `800 ${size}px Gabarito, sans-serif`; x.fillStyle = color; x.textAlign = align; x.fillText(s, px, py, max); };
  const box = (px, py, w, h, r, color) => { x.fillStyle = color; x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.fill(); };
  const white = '#fff', soft = '#b9d6c4', gold = '#ffc93c';
  x.fillStyle = '#0f3d2a'; x.fillRect(0, 0, W, H);
  text(title, L, 142, 84, white);
  draw(text, box, L, white, soft);
  [[active, active === 1 ? 'active day' : 'active days'], [sum(counts), 'habits logged'], [pts, 'points']].forEach(([n, what], i) => {
    text(num(n), L + i * 316, top + 62, 76, gold); text(what, L + i * 316, top + 106, -32, soft);
  });
  let line = top + 180;
  for (const [title, list] of lines) {
    text(title, L, line, 36, white); text(list.join('  ·  '), L, line + 46, -32, soft, 'left', W - L * 2); line += 112;
  }
  text('EcoSphere', W - L, 142, 40, gold, 'right');
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('no picture')), 'image/png'));
}
function monthPicture() {
  const first = shownMonth(), y = first.getFullYear(), m = first.getMonth(), start = first.getDay(), t = dayStr();
  const keys = Array.from({length:new Date(y, m + 1, 0).getDate()}, (_, i) => dayStr(new Date(y, m, i + 1)));
  return logPicture(inWords(first, {month:'long', year:'numeric'}), keys, 268 + Math.ceil((start + keys.length) / 7) * 88, (text, box, L, white, soft) => {
    [...'SMTWTFS'].forEach((d, i) => text(d, L + i * 136 + 60, 208, -28, soft, 'center'));
    keys.forEach((k, i) => {
      const px = L + (start + i) % 7 * 136, py = 228 + Math.floor((start + i) / 7) * 88, s = shade(S.log[k] ? S.log[k].pts : 0);
      box(px, py, 120, 74, 18, dayShades[s]);
      text(i + 1, px + 60, py + 48, 32, s > 1 ? '#0f3d2a' : k > t ? '#6d9a82' : white, 'center');
    });
  });
}
// 12 small months, 4 in a row
function yearPicture() {
  const y = shownMonth().getFullYear(), keys = [], months = Array(12).fill(0);
  for (let d = new Date(y, 0, 1); d.getFullYear() === y; d = new Date(y, d.getMonth(), d.getDate() + 1)) { const k = dayStr(d); keys.push(k); months[d.getMonth()] += S.log[k] ? S.log[k].pts : 0; }
  const best = Math.max(...months), name = m => inWords(new Date(y, m, 1), {month:'long'});
  return logPicture(`My ${y}`, keys, 936, (text, box, L, white) => {
    for (let m = 0; m < 12; m++) text(name(m), L + m % 4 * 244, 222 + Math.floor(m / 4) * 234, 30, white);
    for (const k of keys) {
      const [, m, d] = k.split('-').map(Number), at = new Date(y, m - 1, 1).getDay() + d - 1;
      box(L + (m - 1) % 4 * 244 + at % 7 * 29, 238 + Math.floor((m - 1) / 4) * 234 + Math.floor(at / 7) * 29, 25, 25, 6, dayShades[shade(S.log[k] ? S.log[k].pts : 0)]);
    }
  }, months.filter(Boolean).length > 1 ? [['Busiest month', [`${name(months.indexOf(best))}, ${num(best)} points`]]] : []);
}
$('picBtn').onclick = () => savePicture($('picBtn'), forestPicture, `my-forest-${dayStr()}.png`);
$('calPic').onclick = () => savePicture($('calPic'), monthPicture, `my-month-${dayStr(shownMonth()).slice(0, 7)}.png`);
$('calYear').onclick = () => savePicture($('calYear'), yearPicture, `my-year-${shownMonth().getFullYear()}.png`);
async function savePicture(btn, make, name) {
  btn.disabled = true;
  try {
    const file = new File([await make()], name, {type:'image/png'});
    // iPads and phones open the share sheet, which has Save Image. Computers download it.
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({files:[file]})) await navigator.share({files:[file]});
    else { download(file, file.name); toast('Picture saved to your downloads'); }
  } catch (e) { if (e.name !== 'AbortError') { console.warn('Picture failed', e); toast("The picture couldn't be made in this browser"); } }
  btn.disabled = false;
}

/* ---------- shop ---------- */
function renderShop() {
  document.querySelectorAll('[data-shop]').forEach(b => b.setAttribute('aria-selected', b.dataset.shop === shopTab));
  if (shopTab === 'extras') return redraw($('shopGrid'), Object.entries(extras).map(([id, x]) => {
    const mine = has(S.extras, id), on = S.extras[id];
    return `<div class="item${on ? ' on' : ''}"><div class="pic">${x.svg}</div><b>${x.name}</b><small>${x.desc}${Object.keys(web).filter(k => !livesHere(k) && web[k].needs.some(n => n[0] === id)).map(k => `<br>Helps bring: ${web[k].name.toLowerCase()}`).join('')}</small><small>${mine ? `<strong>${on ? 'In your forest' : 'Put away'}</strong>` : ''}</small>
      ${mine ? `<button class="btn small" type="button" data-show="${id}" aria-label="${on ? 'Put away' : 'Put back'}: ${x.name.toLowerCase()}">${on ? 'Put away' : 'Put back'}</button>` : `<button class="btn small" type="button" data-buy="${id}" aria-label="Buy ${x.cost} coins, ${x.name.toLowerCase()}" ${S.coins < x.cost ? 'disabled' : ''}>Buy <span class="coin"></span>${x.cost}</button>`}</div>`;
  }).join(''));
  const list = shopTab === 'pets' ? pets : trees;
  redraw($('shopGrid'), Object.entries(list).map(([id, x]) => {
    const owned = shopTab === 'pets' ? S.pets.filter(p => p === id).length : S.trees.filter(t => t === id).length;
    const on = shopTab === 'trees' ? S.activeTree === id : owned > 0;
    const home = shopTab === 'pets' ? x.home : biomes[Object.keys(biomes).find(k => biomes[k].trees.includes(id))].short + ' biome';
    const brings = shopTab === 'trees' ? Object.keys(web).filter(k => !livesHere(k) && web[k].needs.some(([what]) => what !== 'any' && has(plants, what) && plants[what][2].includes(id))).map(k => web[k].name.toLowerCase()) : [];
    const tag = shopTab === 'trees' && on ? 'Growing now' : owned ? `Owned ×${owned}` : '';
    return `<div class="item${on ? ' on' : ''}"><div class="pic">${x.svg}</div>
      <b>${shopTab === 'pets' ? x.name : x.name + ' tree'}</b><small>${shopTab === 'pets' ? 'Lives in ' + x.home.toLowerCase() : x.desc + '<br>' + home}${brings.length ? '<br>Helps bring: ' + brings.join(', ') : ''}</small>
      <small>${[treePay(x.cost) > coinRate() ? `Raises full-tree pay to ${treePay(x.cost)} coins` : '', tag && `<strong>${tag}</strong>`].filter(Boolean).join(' · ')}</small>
      <button class="btn small" type="button" data-buy="${id}" aria-label="${shopTab === 'pets' ? 'Adopt' : 'Buy'} ${x.cost} coins, ${x.name.toLowerCase()}${shopTab === 'pets' ? '' : ' tree'}" ${S.coins < x.cost ? 'disabled' : ''}>${shopTab === 'pets' ? 'Adopt' : 'Buy'} <span class="coin"></span>${x.cost}</button>${shopTab === 'trees' && !on && (owned || id === 'oak') ? `<button class="btn small" type="button" data-grow="${id}" aria-label="Grow this next: ${x.name.toLowerCase()} tree">Grow this next</button>` : ''}</div>`;
  }).join(''));
}
$('shopGrid').addEventListener('click', e => {
  const g = e.target.closest('[data-grow]');
  if (g) { S.activeTree = g.dataset.grow; save(); render(); toast(`Now growing: ${trees[S.activeTree].name.toLowerCase()} tree`); return; }
  const put = e.target.closest('[data-show]');
  if (put) { S.extras[put.dataset.show] = !S.extras[put.dataset.show]; save(); render(); return; }
  const b = e.target.closest('[data-buy]'); if (!b) return;
  const id = b.dataset.buy, isPet = shopTab === 'pets', isExtra = shopTab === 'extras', x = isExtra ? extras[id] : isPet ? pets[id] : trees[id];
  if (isExtra && has(S.extras, id)) return;
  if (S.coins < x.cost) { toast(`You need ${x.cost} coins for this.`); return; }
  S.coins -= x.cost; play('buy');
  if (isExtra) { S.extras[id] = true; toast(`The ${x.name.toLowerCase()} is in your forest.`, true); }
  else if (isPet) { S.pets.push(id); toast(`Adopted ${x.name.toLowerCase()}. Full trees now pay ${coinRate()} coins.`, true); }
  else { S.trees.push(id); S.activeTree = id; toast(`Planted a ${x.name.toLowerCase()} tree. Full trees now pay ${coinRate()} coins.`, true); }
  save(); render();
});
document.querySelectorAll('[data-shop]').forEach(b => b.onclick = () => { shopTab = b.dataset.shop; renderShop(); });
const openShop = (tab = 'trees') => { shopTab = tab; renderShop(); open('dShop'); };
$('shopBtn').onclick = () => openShop();
$('coinBtn').onclick = () => openShop();

/* ---------- standings ---------- */
// cloud.state: 'off' (no config), 'loading', 'on', 'error'
const cloud = {state: FIREBASE_CONFIG && !example ? 'loading' : 'off', uid: null, F: null, db: null, board: [], timer: null, sentAt: 0, retried: false};
const tooYoung = () => !!S.age && !ageOk();
const GAP = 6000; // firestore.rules takes one save per player every 5 seconds
const TOP = 300; // rows to load, and the most firestore.rules allows at once
const FB = 'https://www.gstatic.com/firebasejs/13.5.1/';
async function initCloud() {
  if (!FIREBASE_CONFIG) return;
  try {
    const [{initializeApp}, F] = await Promise.all(['firebase-app.js', 'firebase-firestore.js'].map(f => import(FB + f)));
    cloud.app = initializeApp(FIREBASE_CONFIG); cloud.F = F; cloud.db = F.getFirestore(cloud.app);
    F.onSnapshot(F.query(F.collection(cloud.db, 'players'), F.orderBy('pts', 'desc'), F.limit(TOP)),
      snap => { cloud.board = snap.docs.map(d => ({id: d.id, ...d.data()})); cloud.state = 'on'; renderRanks(); },
      err => { console.warn('Leaderboard read failed', err); cloud.state = 'error'; renderRanks(); });
    push();
  } catch (e) {
    console.warn('Leaderboard unavailable', e); cloud.state = 'error'; renderRanks();
  }
}
async function push() {
  const show = S.share && S.lifetime > 0; // nothing to rank before the first habit
  if (!cloud.db || !show && !S.listed) return;
  if (!cloud.uid) { // anyone can look, so only students who join get an anonymous account
    try {
      const A = await import(FB + 'firebase-auth.js');
      cloud.uid = (await A.signInAnonymously(A.getAuth(cloud.app))).user.uid;
    } catch (e) { console.warn('Leaderboard sign-in failed', e); return; }
    renderRanks();
  }
  const {F} = cloud, row = F.doc(cloud.db, 'players', cloud.uid);
  if (!show) { // left: take the row down
    F.deleteDoc(row).then(() => { if (!S.share || !S.lifetime) { S.listed = false; write(); } }).catch(e => console.warn('Leaderboard delete failed', e));
    return;
  }
  S.listed = true; write(); cloud.sentAt = Date.now();
  F.setDoc(row, {
    name: S.nick, avatar: has(avatarArt, S.avatar) ? S.avatar : avatars[0], title: S.title, league: S.league,
    pts: count(S.lifetime), level: count(S.level, 1e4), trees: count(S.trees.length, 1000), // the limits in firestore.rules
    updated: F.serverTimestamp()
  }).then(() => { cloud.retried = false; }).catch(e => {
    console.warn('Leaderboard save failed', e);
    if (!cloud.retried) { cloud.retried = true; pushSoon(); } // most likely saved too soon after a reload
  });
}
function pushSoon() {
  if (!cloud.db) return;
  const wait = S.share && S.lifetime > 0 ? cloud.sentAt + GAP - Date.now() : 0; // leaving never waits
  clearTimeout(cloud.timer); cloud.timer = setTimeout(push, Math.min(GAP, Math.max(1500, wait)));
}

function standings() {
  const me = {id:S.id,name:S.share && FIREBASE_CONFIG ? S.nick : S.name,avatar:S.avatar,title:S.title,league:S.league,pts:S.lifetime,level:S.level,trees:S.trees.length,me:true};
  const others = cloud.state === 'on' ? cloud.board.filter(p => p.id !== cloud.uid) : [];
  const people = [...others, me].sort((a, b) => b.pts - a.pts || b.trees - a.trees);
  const map = new Map(), key = n => String(n).toLowerCase(); // "TMSA" and "tmsa" are one league
  for (const p of people) {
    if (!p.league) continue;
    const k = key(p.league), l = map.get(k) || {name:p.league,pts:0,trees:0,n:0,mine:false};
    map.set(k, l); if (p.me) l.mine = true;
    l.pts += count(p.pts); l.trees += count(p.trees); l.n++;
  }
  // A league shows to others once 3 students are in it, so one person can't put up a rude or private name
  const openTo = l => l.mine || l.n >= 3, lg = [...map.values()].filter(openTo).sort((a, b) => b.pts - a.pts || b.trees - a.trees);
  for (const p of others) if (p.league && !openTo(map.get(key(p.league)))) p.hideLeague = true; else delete p.hideLeague;
  return {people, lg, myRank:people.findIndex(p => p.me) + 1, myLeague:lg.findIndex(l => l.mine) + 1};
}
function personRow(p, r) {
  return `<div class="rank${p.me ? ' me' : ''}${r === 1 ? ' first' : ''}"><span class="n">${r}</span><span class="av">${face(p.avatar)}</span>
    <span class="who"><b>${esc(p.name)}${p.me ? ' <em>(you)</em>' : ''}</b><small>${esc(p.title)}${p.league && !p.hideLeague ? ' · ' + esc(p.league) : ''}</small></span>
    <span class="p"><b>${num(count(p.pts))}</b><small>${nOf('tree', count(p.trees))} · lv ${count(p.level)}</small></span></div>`;
}
function leagueRow(l, r) {
  const {mine} = l;
  return `<div class="rank${mine ? ' me' : ''}${r === 1 ? ' first' : ''}"><span class="n">${r}</span>
    <span class="who"><b>${esc(l.name)}</b><small>${nOf('student', l.n)}${mine ? ' · your league' : ''}</small></span>
    <span class="p"><b>${num(l.pts)}</b><small>${nOf('tree', l.trees)}</small></span></div>`;
}
const emptyNote = msg => `<p class="note" style="margin:8px 0">${msg}</p>`;
function renderRanks() {
  const s = standings(), live = cloud.state === 'on';
  const note = {off: "The shared leaderboard isn't connected yet, so only you are shown.",
    loading: 'Loading the shared leaderboard…',
    error: "Couldn't reach the shared leaderboard, so only you are shown.",
    on: S.share ? `Live standings. Others see you as ${S.nick}.` : 'Live standings. Only you can see your row' + (tooYoung() ? '.' : ' until you join.')}[cloud.state];
  $('lbNote').textContent = note + (example ? '' : ' Your progress is saved in this browser.');
  $('lbNote2').textContent = note; $('leagueEdit').textContent = live && !S.share && !tooYoung() ? 'Join' : 'Change league';
  $('rank').textContent = !live ? 'You and your school league' : s.myRank > TOP ? `Rank ${TOP}+` : 'Rank #' + s.myRank;
  document.querySelectorAll('[data-lb]').forEach(b => b.setAttribute('aria-selected', b.dataset.lb === lbMode));
  if (lbMode === 'people') {
    const top = s.people.slice(0, 3); const me = s.people[s.myRank - 1];
    $('ranksTop').innerHTML = top.map((p, k) => personRow(p, k + 1)).join('') + (s.myRank > 3 ? personRow(me, s.myRank) : '');
    $('ranksAll').innerHTML = s.people.map((p, k) => personRow(p, k + 1)).join('');
    $('myRank').innerHTML = live && s.myRank > TOP ? `<b>You have ${num(S.lifetime)} points</b>Log habits to reach the top ${TOP}.`
      : live ? `<b>You're #${s.myRank} of ${s.people.length} with ${num(S.lifetime)} points</b>Log habits to climb.`
      : `<b>You have ${num(S.lifetime)} points</b>Your rank shows once the shared leaderboard is connected.`;
  } else {
    const none = emptyNote(S.league ? 'No other leagues yet.' : 'No leagues yet. Add your school or class in your profile to start one.');
    const top = s.lg.slice(0, 3);
    $('ranksTop').innerHTML = s.lg.length ? top.map((l, k) => leagueRow(l, k + 1)).join('') + (s.myLeague > 3 ? leagueRow(s.lg[s.myLeague - 1], s.myLeague) : '') : none;
    $('ranksAll').innerHTML = s.lg.length ? s.lg.map((l, k) => leagueRow(l, k + 1)).join('') : none;
    const l = s.lg[s.myLeague - 1];
    $('myRank').innerHTML = !S.league ? `<b>You're not in a league yet</b>Pick "Change league" to add your school or class.`
      : `<b>${esc(S.league)} is #${s.myLeague} of ${s.lg.length}</b>${nOf('student', l.n)} · ${num(l.pts)} points · ${nOf('tree', l.trees)}. Every habit you log adds to it.`;
  }
}
document.querySelectorAll('[data-lb]').forEach(b => b.onclick = () => { lbMode = b.dataset.lb; renderRanks(); });
$('allRanksBtn').onclick = () => { renderRanks(); open('dRanks'); };
$('leagueEdit').onclick = () => { $('dRanks').close(); openProfile(); };

/* ---------- profile ---------- */
let pickAv = S.avatar, pickNick = S.nick;
// The leaderboard box shows one step at a time: a Join button, the birth month and year, then the tick box or a "not yet" note
function shareStep(asking = false) {
  $('pJoin').hidden = !!S.age || asking; $('pAge').hidden = !asking;
  $('pShareOk').hidden = !ageOk(); $('pYoung').hidden = !tooYoung();
  $('pShareInfo').hidden = tooYoung(); $('pLeave').hidden = !ageOk();
}
// The question doesn't say which age is needed, and the answer is saved right away, so nobody can go back and try an older one
function checkAge() {
  const m = +$('pMonth').value, y = +$('pYear').value, now = new Date();
  const ok = m && y && (y < now.getFullYear() || m <= now.getMonth() + 1);
  $('pAgeErr').textContent = ok ? '' : m && y ? "That month hasn't happened yet. Check the month and year." : 'Pick both a month and a year.';
  if (!ok) { $(m && !y ? 'pYear' : 'pMonth').focus(); return false; }
  // The day isn't asked, so the birth month has to be over
  const joins = dayStr(new Date(y + AGE, m, 1)).slice(0, 7);
  S.age = joins <= dayStr().slice(0, 7) ? 'ok' : joins;
  save(); renderRanks(); shareStep();
  $('pShare').checked = ageOk(); $(ageOk() ? 'pShare' : 'pYoung').focus();
  return ageOk();
}
function openProfile() {
  pickAv = S.avatar; pickNick = S.nick; $('pNick').textContent = pickNick;
  $('avatars').innerHTML = avatars.map((a, k) => `<button type="button" data-av="${a}" aria-pressed="${a === pickAv}" aria-label="${avatarNames[k]}">${face(a)}</button>`).join('');
  $('pName').value = S.name; $('pBio').value = S.bio; $('pShare').checked = S.share; $('pSound').checked = S.sound; $('pShareWrap').hidden = !FIREBASE_CONFIG || example;
  $('pMonth').innerHTML = '<option value="">Month</option>' + Array.from({length:12}, (_, k) => `<option value="${k + 1}">${inWords(new Date(2000, k, 1), {month:'long'})}</option>`).join('');
  $('pYear').innerHTML = '<option value="">Year</option>' + Array.from({length:100}, (_, k) => `<option>${new Date().getFullYear() - k}</option>`).join('');
  $('pAgeErr').textContent = ''; shareStep();
  $('pTitle').innerHTML = titles.map(t => `<option value="${t.title}" ${S.level < t.level ? 'disabled' : ''} ${t.title === S.title ? 'selected' : ''}>${t.title}${S.level < t.level ? ` (level ${t.level})` : ''}</option>`).join('');
  const next = titles.find(t => S.level < t.level);
  $('pHint').textContent = next ? `Next: ${next.title} at level ${next.level}` : `All ${titles.length} titles unlocked`;
  const known = standings().lg.filter(l => !l.mine).map(l => l.name);
  $('pLeague').innerHTML = `<option value="" ${S.league ? '' : 'selected'}>No league</option>`
    + [...(S.league ? [S.league] : []), ...known].map(l => `<option value="${esc(l)}" ${l === S.league ? 'selected' : ''}>${esc(l)}</option>`).join('')
    + `<option value="custom">New league (type a name)</option>`;
  $('pCustom').value = ''; $('bkAsk').hidden = true;
  const was = before(); $('bkUndoRow').hidden = !was; $('bkUndo').textContent = was ? `Undo the restore: back to level ${was.level}, ${was.lifetime} pts` : '';
  $('pCustomWrap').hidden = true;
  open('dProfile');
}
$('avatars').addEventListener('click', e => {
  const b = e.target.closest('[data-av]'); if (!b) return;
  pickAv = b.dataset.av;
  $('avatars').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
});
$('pLeague').onchange = () => { $('pCustomWrap').hidden = $('pLeague').value !== 'custom'; if (!$('pCustomWrap').hidden) $('pCustom').focus(); };
$('pSave').onclick = () => {
  if (!$('pAge').hidden && ($('pMonth').value || $('pYear').value) && !checkAge()) return; // picked a date but didn't press Continue
  S.avatar = pickAv; S.share = $('pShare').checked && ageOk(); S.nick = pickNick; S.sound = $('pSound').checked;
  S.name = $('pName').value.trim() || 'Eco Explorer';
  S.title = titleOk($('pTitle').value) ? $('pTitle').value : bestTitle();
  S.bio = $('pBio').value.trim() || 'Making every day Earth Day';
  S.league = leagueText($('pLeague').value === 'custom' ? $('pCustom').value : $('pLeague').value);
  $('dProfile').close(); save(); render(); play('log'); toast('Profile saved');
};
$('pNewNick').onclick = () => { $('pNick').textContent = pickNick = newNick(); };
$('pJoinBtn').onclick = () => { shareStep(true); $('pMonth').focus(); };
$('pAgeGo').onclick = checkAge;
$('meBtn').onclick = openProfile;
function saveBackup() {
  S.backed = dayStr(); save(); $('keep').hidden = true;
  download(new Blob([JSON.stringify({app:'ecosphere', v:1, saved:new Date().toISOString(), data:{...S, age:undefined}})], {type:'application/json'}), `ecosphere-backup-${dayStr()}.json`);
  toast('Backup downloaded');
}
$('bkSave').onclick = $('keepGo').onclick = saveBackup;
$('keepNo').onclick = () => { S.backed = dayStr(); save(); $('keep').hidden = true; $('hH').focus({preventScroll:true}); };
// Asks once a month, and only when the app opens and there's something to lose
function askBackup() {
  const month = dayStr(daysAgo(30)), days = Object.values(S.log).filter(l => l.pts).length;
  $('keep').hidden = example || days < 5 || S.backed > month && S.backed <= soon();
  $('keepD').textContent = matchMedia('(display-mode:standalone)').matches || navigator.standalone ? 'It\'s only on this device. A backup file brings it back if something happens to it.' : 'It\'s only in this browser, and Safari can clear it after a week without a visit. A backup file brings it back.';
}
let restored = null;
$('bkLoad').onclick = () => { $('bkFile').value = ''; $('bkFile').click(); };
$('bkFile').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try { if (f.size > 2e6) throw 0; const j = JSON.parse(await f.text()); if (j.app !== 'ecosphere' || !j.data) throw 0; restored = clean(j.data); restored.day = new Date(j.saved); }
  catch { restored = null; $('bkAsk').hidden = true; toast("That isn't an EcoSphere backup file"); return; }
  $('bkAskT').textContent = `Replace this progress with ${restored.name}'s backup?`;
  const made = isNaN(restored.day) ? 'Backup' : `Backup from ${inWords(restored.day, {month:'long', day:'numeric', year:'numeric'})}`; delete restored.day;
  $('bkAskD').textContent = (restored.lifetime < S.lifetime ? 'You have more points now than in this backup. ' : '') + `${made}: level ${restored.level}, ${restored.lifetime} pts, ${nOf('tree', restored.trees.length)}. Here now: level ${S.level}, ${S.lifetime} pts, ${nOf('tree', S.trees.length)}.`;
  $('bkAsk').hidden = false; $('bkAsk').scrollIntoView({block:'nearest'});
};
$('bkNo').onclick = () => { restored = null; $('bkAsk').hidden = true; };
$('bkYes').onclick = () => {
  if (!restored) return;
  if (S.lifetime) keepBefore();
  swapIn(restored, 'Backup restored'); restored = null;
};
function swapIn(d, says) {
  if (party) { clearTimeout(party.timer); party = null; }
  yays.length = 0; endYay?.();
  Object.assign(S, d, {age:S.age, share:S.share, listed:S.listed}); mendStreak(); // the age answer and joining the leaderboard are up to this browser, not the backup
  $('dProfile').close(); levelUp(); checkBadges(); save(); render(); toast(says, true);
}
// After restoring the wrong backup, for a month. It trades places with the progress on show, so it can be undone too.
function keepBefore() { if (!example) try { localStorage.setItem(BEFORE, JSON.stringify({...S, until:dayStr(daysAgo(-30))})); } catch {} }
const before = () => { try { const d = readSave(localStorage.getItem(BEFORE)); return example || !(d.until >= dayStr()) ? null : clean(d); } catch { return null; } };
$('bkUndo').onclick = () => {
  const d = before(); if (!d) return;
  keepBefore(); swapIn(d, 'Your earlier progress is back');
};

/* ---------- quiz ---------- */
let picks = quiz.map(() => null);
const factHtml = ids => {
  const topics = [...new Set(Object.values(facts).map(x => x[0]))];
  return topics.map(g => [g, Object.entries(facts).filter(([id, x]) => x[0] === g && ids.has(id))]).filter(x => x[1].length)
    .map(([g, l]) => `<div><h3>${g}</h3><ul>${l.map(([, x]) => `<li>${x[1]}</li>`).join('')}</ul></div>`).join('');
};
$('factList').innerHTML = factHtml(new Set(Object.keys(facts)));
$('allFacts').querySelector('summary').textContent = `See all ${Object.keys(facts).length} facts`;
function renderQuiz() {
  const locked = S.quizDate === shownDay;
  const sel = !locked ? picks : S.quizSet === quizPool.length && S.quizPicks || []; // an update today may have changed the questions
  $('quizFacts').innerHTML = factHtml(new Set(quiz.map(x => x.f)));
  $('quizLock').hidden = !locked;
  if (locked) {
    const won = S.quizScore === 5;
    $('quizLock').className = 'banner pal ' + (won ? 'ok' : 'bad');
    $('quizLock').innerHTML = `<span class="mini">${pip(won ? 'proud' : S.quizScore > 2 ? 'happy' : 'hope', 1)}</span><div>` + (won ? '<b>5 of 5 on your first try. Coin earned.</b>Come back tomorrow for another.'
      : `<b>Today's try: ${S.quizScore} of 5</b>You need 5 of 5 for the coin. Correct answers are marked below. Try again tomorrow.`) + '</div>';
  }
  $('quizQs').innerHTML = quiz.map((x, qi) => `<div class="q"><p>${qi + 1}. ${x.q}</p>${x.o.map((o, oi) => {
    let c = '';
    if (locked) c = oi === x.a ? 'right' : sel[qi] === oi ? 'wrong' : '';
    return `<button type="button" data-q="${qi}" data-o="${oi}" class="${c}" aria-pressed="${sel[qi] === oi}" ${locked ? 'disabled' : ''}><strong>${'ABC'[oi]}</strong><span>${o}</span></button>`;
  }).join('')}${locked && sel.length && sel[qi] !== x.a ? `<p class="why">${facts[x.f][1]}</p>` : ''}</div>`).join('');
  $('quizJump').textContent = locked ? 'Skip to my answers' : 'Skip to the questions';
  $('quizDone').textContent = locked ? 'Close' : 'Submit answers';
}
$('quizQs').addEventListener('click', e => {
  const b = e.target.closest('[data-q]'); if (!b || b.disabled) return;
  picks[b.dataset.q] = +b.dataset.o;
  $('quizQs').querySelectorAll(`[data-q="${b.dataset.q}"]`).forEach(x => x.setAttribute('aria-pressed', x === b));
});
$('quizDone').onclick = () => {
  if (S.quizDate === shownDay) { $('dQuiz').close(); return; }
  const miss = picks.findIndex(p => p === null);
  if (miss > -1) { toast(`Answer question ${miss + 1} first`); $('quizQs').children[miss].scrollIntoView({block:'center', behavior:glide}); return; }
  const score = quiz.filter((x, i) => picks[i] === x.a).length;
  S.quizDate = shownDay; S.quizScore = score; S.quizPicks = [...picks]; S.quizSet = quizPool.length;
  quiz.forEach((x, i) => grade(x, picks[i] === x.a));
  if (score === 5) { S.coins++; S.stats.quiz++; toast('5 of 5. You earned a coin.', true); celebrate('5 out of 5!'); }
  else toast(`${score} of 5. You need all 5 for the coin. Try again tomorrow.`);
  checkBadges(); save(); render(); renderQuiz();
  $('quizLock').scrollIntoView({block:'start', behavior:glide});
};
$('quizJump').onclick = () => $(S.quizDate === shownDay ? 'quizLock' : 'quizQs').scrollIntoView({block:'start', behavior:glide});
$('quizBtn').onclick = () => { if (S.quizDate !== shownDay) picks = quiz.map(() => null); renderQuiz(); open('dQuiz'); };

/* ---------- quiz practice ---------- */
// Spaced repetition: a right answer moves a question up a box, so it waits longer. A miss sends it back to box 0.
// S.cards holds [box, day it was last answered]. Practice pays no points, only two badges.
const waits = [0, 1, 3, 7, 21, 60];
const dueOn = ([box, day]) => day > soon() ? dayStr() : dayBefore(day, -waits[box]);
const due = x => { const c = S.cards[x.id]; return !c || dueOn(c) <= dayStr(); };
const learned = () => Object.values(S.cards).filter(c => c[0] > 1).length;
function grade(x, right) {
  const c = S.cards[x.id];
  if (!right) S.cards[x.id] = [0, dayStr()]; else if (due(x)) S.cards[x.id] = [Math.min(5, c ? c[0] + 1 : 1), dayStr()];
}
let round = [], ri = 0, asked = 0, firstTry = 0, answered = false;
const boxOf = x => S.cards[x.id] ? S.cards[x.id][0] : 9; // missed ones first, new ones last
function startPrac() {
  round = shuffle(quizPool.filter(due)).sort((a, b) => boxOf(a) - boxOf(b)).slice(0, 10); ri = 0; asked = round.length; firstTry = 0;
  drawPrac();
}
function drawPrac() {
  const x = round[ri], done = !x, n = learned(), all = quizPool.length;
  answered = false;
  $('pcKnown').textContent = `${n} of ${all} learned`; $('pcBar').style.transform = `scaleX(${n / all})`;
  $('pcNum').textContent = done ? '' : ri < asked ? `Question ${ri + 1} of ${asked}` : 'One you missed';
  $('pcQ').hidden = done; $('pcEnd').hidden = !done; $('pcWhy').innerHTML = ''; $('pcWhy').hidden = true;
  if (done) {
    const next = quizPool.map(x => dueOn(S.cards[x.id] || [0, dayStr()])).sort()[0], more = next <= dayStr();
    $('pcEndT').textContent = !asked ? 'All caught up' : firstTry === asked ? `All ${asked} right the first time` : `${firstTry} of ${asked} right the first time`;
    $('pcEndD').textContent = more ? 'There are more to practice.' : `Nothing left to practice today. The next one comes back ${next === dayBefore(dayStr(), -1) ? 'tomorrow' : 'on ' + inWords(dayOf(next), {weekday:'long', month:'long', day:'numeric'})}.`;
    $('pcNext').parentElement.hidden = false; $('pcNext').textContent = more ? 'Practice more' : 'Close';
    if (asked) $('pcEnd').focus({preventScroll:true});
    return;
  }
  $('pcNext').parentElement.hidden = true; $('pcNext').textContent = 'Next question';
  $('pcQ').innerHTML = `<p id="pcAsk" tabindex="-1">${x.q}</p>` + shuffle(x.o).map((o, i) => `<button type="button" data-a="${x.o.indexOf(o)}"><strong>${'ABC'[i]}</strong><span>${o}</span></button>`).join('');
  if (ri) $('pcAsk').focus({preventScroll:true});
}
$('pcQ').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || answered) return;
  const x = round[ri], right = b.dataset.a === '0';
  answered = true; grade(x, right); play(right ? 'right' : 'wrong');
  if (ri < asked) { if (right) firstTry++; else round.push(x); } // missed ones get one more try at the end
  $('pcQ').querySelectorAll('button').forEach(a => { a.disabled = true; if (a.dataset.a === '0') a.className = 'right'; else if (a === b) a.className = 'wrong'; });
  $('pcWhy').hidden = false; $('pcWhy').innerHTML = `<b>${right ? 'Right.' : `Not quite. It's ${x.o[0].replace(/^[A-Z](?=[a-z])/, l => l.toLowerCase())}.`}</b>${facts[x.f][1]}`;
  if (ri + 1 >= round.length) $('pcNext').textContent = 'Finish';
  $('pcNext').parentElement.hidden = false; $('pcNext').focus({preventScroll:true});
  $('pcWhy').scrollIntoView({block:'nearest', behavior:glide});
  checkBadges(); save(); render();
  const n = learned(); $('pcKnown').textContent = `${n} of ${quizPool.length} learned`; $('pcBar').style.transform = `scaleX(${n / quizPool.length})`;
});
$('pcNext').onclick = () => {
  if (round[ri]) { ri++; return drawPrac(); }
  if (quizPool.some(due)) startPrac(); else $('dPrac').close();
};
$('pracBtn').onclick = () => { startPrac(); open('dPrac'); };

/* ---------- photo proof ---------- */
let unreadable = null, photoUrl = null, photoOk = null, model = null, modelLoad = null, misses = 0;
const loadScript = src => new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('load ' + src)); document.head.append(s);
});
// MobileNet v1 (0.50), stored with the site in photo-check/, so photos never leave the device and no other server is needed
function getModel() {
  if (model) return Promise.resolve(model);
  if (modelLoad) return modelLoad;
  $('prEngine').textContent = 'Loading the image model (about 4 MB, first time only)…';
  const work = (async () => {
    if (!('regeneratorRuntime' in window)) window.regeneratorRuntime = null; // without this, tf.min.js falls back to eval, which the page's security policy blocks
    if (!window.tf) await loadScript('photo-check/tf.min.js');
    try { await tf.setBackend('webgl'); } catch {}
    await tf.ready();
    const [net, names] = await Promise.all([tf.loadLayersModel('photo-check/model.json'), fetch('photo-check/labels.json').then(r => r.json())]);
    const run = async canvas => {
      const out = tf.tidy(() => net.predict(tf.browser.fromPixels(canvas).toFloat().div(127.5).sub(1).expandDims()).flatten());
      const p = await out.data(); out.dispose(); return p;
    };
    await run($('prCanvas'));
    return {names, run};
  })();
  const timeout = new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 90000));
  modelLoad = Promise.race([work, timeout]).then(m => {
    model = m; $('prEngine').textContent = 'The photo is checked on this device and never uploaded.'; return m;
  }).catch(e => {
    console.warn('Image model unavailable', e); modelLoad = null;
    $('prEngine').textContent = "The image model couldn't load here, so only a basic brightness and detail check runs. The photo is never uploaded.";
    return null;
  });
  return modelLoad;
}
// Draws part of the photo for the model: a square around a point (0 to 1 each way), or the whole photo with gray edges
function drawView(img, {x = .5, y = .5, size = 1, whole = false} = {}) {
  const ctx = $('prCanvas').getContext('2d', {willReadFrequently:true}), W = img.naturalWidth, H = img.naturalHeight;
  if (whole) {
    const k = 224 / Math.max(W, H);
    ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, 224, 224);
    ctx.drawImage(img, (224 - W * k) / 2, (224 - H * k) / 2, W * k, H * k);
  } else {
    const s = Math.min(W, H) * size, at = (v, side) => Math.max(0, Math.min(side - s, v * side - s / 2));
    ctx.drawImage(img, at(x, W), at(y, H), s, s, 0, 0, 224, 224);
  }
  return ctx;
}
function measure(img, view) {
  const ctx = drawView(img, view);
  const d = ctx.getImageData(0, 0, 224, 224).data, n = 224 * 224;
  let sum = 0, sq = 0, edge = 0, prev = null;
  for (let i = 0; i < d.length; i += 4) {
    const y = .299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2];
    sum += y; sq += y * y; if (prev !== null) edge += Math.abs(y - prev); prev = y;
  }
  const mean = sum / n;
  return {mean, sd: Math.sqrt(Math.max(0, sq / n - mean * mean)), edge: edge / n};
}
function proofState(kind, title, body, tag) {
  $('prSpot').hidden = true;
  $('prDrop').ariaLabel = photoUrl ? 'Choose another photo' : null;
  $('prResult').className = 'banner ' + kind;
  $('prResult').innerHTML = `<b>${esc(title)}</b>${esc(body)}`;
  $('prTag').hidden = !tag; $('prTag').textContent = tag || '';
  $('prClaim').disabled = kind === 'plain';
  $('prHonor').hidden = kind !== 'warn' || misses < 2;
  $('prClaim').textContent = kind === 'ok' ? `Claim +${challenge.pts} pts` : photoUrl ? 'Try another photo' : 'Add a photo first';
}
function openProof() {
  if (S.challengeDate === shownDay) return;
  $('prT').textContent = challenge.title; $('prDesc').textContent = challenge.desc; $('prHint').textContent = challenge.hint;
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = null; photoOk = null; misses = 0; $('prFile').value = '';
  $('prImg').hidden = true; $('prEmpty').hidden = false;
  proofState('plain', 'Waiting for a photo', 'Dark, blank or unrelated photos are turned down.');
  open('dProof');
  getModel();
}
$('chBtn').onclick = openProof;
$('alsoQuiz').onclick = () => $('quizBtn').click();
$('alsoPhoto').onclick = () => { $('challenge').scrollIntoView({block:'center', behavior:glide}); $('chBtn').focus({preventScroll:true}); };
// After a miss, a tap on the photo checks just that spot. Otherwise it opens the photo picker.
$('prDrop').onclick = e => {
  const img = $('prImg');
  if (!e.detail || $('prTag').textContent !== 'No match') return $('prFile').click();
  const r = img.getBoundingClientRect(), W = img.naturalWidth, H = img.naturalHeight, k = Math.min(r.width / W, r.height / H);
  const x = (e.clientX - r.left - (r.width - W * k) / 2) / (W * k), y = (e.clientY - r.top - (r.height - H * k) / 2) / (H * k);
  if (x < 0 || x > 1 || y < 0 || y > 1) return $('prFile').click();
  const s = Math.min(W, H) * .6 * k, at = (v, side) => Math.max(0, Math.min(side * k - s, v * side * k - s / 2)), spot = $('prSpot');
  proofState('plain', 'Looking closer…', 'This takes a moment.', 'Checking…');
  spot.hidden = false;
  spot.style.cssText = `width:${s}px;height:${s}px;left:${(r.width - W * k) / 2 + at(x, W)}px;top:${(r.height - H * k) / 2 + at(y, H)}px`;
  checkPhoto({x, y});
};
$('prFile').onchange = e => {
  const f = e.target.files && e.target.files[0]; if (!f) return;
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = URL.createObjectURL(f); photoOk = null;
  const img = $('prImg');
  $('prEmpty').hidden = true; img.hidden = false;
  proofState('plain', 'Checking your photo…', 'This takes a moment.', 'Checking…');
  img.onerror = unreadable = () => proofState('bad', "That file couldn't be opened", 'Choose a JPEG or PNG photo.', 'Not a photo');
  img.onload = () => checkPhoto();
  img.src = photoUrl;
};
// Looks at the middle first, then the whole photo and both ends, because the item is often off to one side.
// `tap` is the spot a student pointed at after a miss.
async function checkPhoto(tap = null) {
  const img = $('prImg'), mine = photoUrl, t0 = performance.now(), {yes, no = []} = challenge;
  let m;
  try { m = measure(img); if (m.mean < 18 || m.sd < 11 || m.edge < 1.8) m = measure(img, {whole:true}); } catch { return unreadable(); }
  if (m.mean < 18) return proofState('bad', 'Too dark to check', 'The photo looks black, like the lens was covered. Take a clear photo of the item.', 'Too dark');
  if (m.sd < 11 || m.edge < 1.8) return proofState('bad', 'Nothing to see', 'This looks like a blank wall, floor or flat surface. Take a photo of the actual item.', 'Blank surface');
  const net = await getModel();
  if (mine !== photoUrl) return; // a newer photo was picked
  if (net) {
    try {
      const views = tap ? [[{...tap, size:.6}, .1], [{...tap, size:.3}, .1]] : [[{}, .1], [{whole:true}, .3], [{x:0, y:0}, .3], [{x:1, y:1}, .3]];
      let first = null;
      for (const [view, need] of views) {
        drawView(img, view);
        const p = await net.run($('prCanvas')), top = p.indexOf(Math.max(...p));
        if (mine !== photoUrl) return;
        first ??= net.names[top];
        if (no.includes(top)) { if (!tap && view === views[0][0]) break; continue; } // the very thing to avoid
        if (yes.reduce((a, k) => a + p[k], 0) < need) continue;
        const hit = yes.reduce((a, b) => p[b] > p[a] ? b : a), name = net.names[hit];
        photoOk = {label:`Image model saw "${name}" (${Math.round(p[hit] * 100)}%)`, meta:`Checked on this device in ${Math.round(performance.now() - t0)} ms`};
        return proofState('ok', `Looks right: "${name}"`, 'Claim your points.', 'Matches');
      }
      misses++;
      return proofState('warn', `That looks like "${first}"`, `If your item is in the photo, tap it for a closer look. ${challenge.hint}.${misses > 1 ? " If your photo is right and the model isn't, you can count it on your honor." : ''}`, 'No match');
    } catch (e) { console.warn('Photo check failed', e); }
  }
  photoOk = {label:'Photo passed the detail check', meta:'Basic check on this device'};
  proofState('ok', 'Photo passed the detail check', "It isn't dark or blank. The image model wasn't available to identify the item.", 'Detail OK');
}
$('prHonor').onclick = () => { photoOk = {label:'Counted on your honor', meta:"The image model didn't recognize it"}; $('prClaim').click(); };
$('prClaim').onclick = () => {
  if (!photoOk) { $('prFile').click(); return; }
  if (S.challengeDate === shownDay) { $('dProof').close(); return; }
  try {
    const c = document.createElement('canvas'); c.width = c.height = 96;
    const img = $('prImg'), s = Math.min(img.naturalWidth, img.naturalHeight);
    c.getContext('2d').drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, 96, 96);
    S.proofThumb = c.toDataURL('image/jpeg', .7);
  } catch { S.proofThumb = ''; }
  S.proofLabel = photoOk.label; S.proofMeta = photoOk.meta; S.challengeDate = shownDay; S.stats.proofs++;
  if (!today().x.includes('photo challenge')) today().x.push('photo challenge');
  $('dProof').close();
  gain(challenge.pts, `Daily challenge: ${challenge.title}`);
};

/* ---------- arcade ---------- */
const gameFacts = {
  glide:`Most dandelion seeds probably land within 2 meters of their flower, but on a warm, dry, windy day some may fly more than a kilometer ${cite('https://www.aip.org/inside-science/how-dandelion-seeds-stay-afloat-for-so-long', 'American Institute of Physics')}.`,
  bee:`Plants are pollinated best when a pollinator sticks to one kind of flower. Pollen from a different kind doesn't work ${cite('https://blogs.ifas.ufl.edu/entnemdept/2018/04/03/bug-word-day-flower-constancy/', 'University of Florida')}.`,
  face:`Food numbers are world averages ${cite('https://ourworldindata.org/grapher/ghg-per-kg-poore', 'Poore and Nemecek, 2018')}. Travel numbers are UK averages, where cars are smaller than in the U.S. ${cite('https://ourworldindata.org/grapher/carbon-footprint-travel-mode', 'Our World in Data')}.`,
  recycle:`Towns have different recycling rules, so check yours ${cite('https://www.epa.gov/recycle/how-do-i-recycle-common-recyclables', 'EPA')}.`,
  vampire:`Things on standby use about 5–10% of a home's electricity ${cite('https://standby.lbl.gov/node/7', 'Lawrence Berkeley National Laboratory')}.`,
  pipe:`A faucet that drips once a second can waste over 3,000 gallons a year ${cite('https://www.epa.gov/watersense/fix-leak-week', 'EPA')}.`,
  solar:`Panels work better facing the sun. In Los Angeles, ones that turn to follow it can make 21–31% more electricity ${cite('https://www.eia.gov/TodayinEnergy/detail.php?id=30912', 'EIA')}.`
};
let tab = 'recycle';
function showGame(t) {
  tab = t; stopVamp(); clearTimeout(rrNext); stopSun(); stopGlide(); stopBee();
  document.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t));
  document.querySelectorAll('[data-panel]').forEach(p => p.hidden = p.dataset.panel !== t);
  $('gameFact').innerHTML = gameFacts[t];
  ({recycle:startRR, vampire:resetVamp, pipe:startPipe, solar:startSolar, face:startFace, glide:resetGlide, bee:startBee})[t]();
  document.querySelector(`[data-tab=${t}]`).scrollIntoView({block:'nearest', inline:'center'}); // on phones the row of tabs scrolls
}
document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => showGame(b.dataset.tab));
document.querySelectorAll('[data-game]').forEach(b => b.onclick = () => { open('dGames'); showGame(b.dataset.game); });
$('dGames').addEventListener('close', () => { if ($('dGames').open) return; stopVamp(); clearTimeout(rrNext); stopSun(); stopGlide(); stopBee(); });

// When a round starts or ends, its buttons swap. Keyboard users keep their place.
const swapFocus = (gone, next) => { const had = $(gone).contains(document.activeElement); return () => { if (had) next().focus({preventScroll:true}); }; };

// recycle rush
let deck = [], di = 0, good = 0, busy = false, rrNext = null, rrMissed = [];
function startRR() {
  // Clear ones first, then the ones people often get wrong
  const pick = (hard, n) => shuffle(sortItems.filter(x => !x[4] === !hard)).slice(0, n);
  clearTimeout(rrNext); deck = [...pick(0, 4), ...pick(1, 4)]; di = 0; good = 0; busy = false; rrMissed = []; gameStart = performance.now();
  const refocus = swapFocus('rrEnd', () => $('rrBins').firstElementChild);
  $('rrBins').hidden = false; $('rrCard').hidden = false; $('rrEnd').hidden = true; refocus(); drawRR();
}
function drawRR() {
  const [e, n] = deck[di];
  $('rrNum').textContent = `Item ${di + 1} of 8`; $('rrScore').textContent = `Score ${good}`;
  $('rrE').innerHTML = ic(e); $('rrName').textContent = n;
  $('rrFb').textContent = 'Which bin does this go in?'; $('rrFb').style.color = 'var(--muted)';
  $('rrCard').className = 'card-item';
}
function nextRR() {
  clearTimeout(rrNext); busy = false;
  if (++di < deck.length) return drawRR();
  const pts = good * 2, coin = good >= 7 ? 1 : 0;
  const refocus = swapFocus('rrBins', () => $('rrAgain'));
  $('rrBins').hidden = true; $('rrCard').hidden = true; $('rrEnd').hidden = false;
  $('rrEndT').textContent = good >= 7 ? 'Master sorter' : 'Round done';
  $('rrEndD').textContent = `You sorted ${good} of 8 correctly. ` + (rrMissed.length ? `To remember: ${rrMissed.join(', ')}. ` : '') + (good === 8 ? record('recycle', took()) : 'Get all 8 to set a time. ') + gameOver('recycle', pts, coin, 'Recycle rush');
  refocus();
}
let rrAt = 0;
const bins = {recycle:'in recycling', compost:'in compost', trash:'in the trash', drop:'to a drop-off'};
$('rrCard').onclick = () => { if (busy && performance.now() - rrAt > 300) nextRR(); };
$('rrBins').addEventListener('click', e => {
  const b = e.target.closest('[data-bin]'); if (!b) return;
  if (busy) return $('rrCard').onclick(); // a tap skips the explanation
  busy = true; rrAt = performance.now();
  const [, n, bin, why] = deck[di], ok = b.dataset.bin === bin;
  play(ok ? 'right' : 'wrong');
  if (ok) good++; else rrMissed.push(`${n.toLowerCase()} ${bins[bin]}`);
  $('rrFb').textContent = `${ok ? 'Right.' : `Not quite, it goes ${bins[bin]}.`} ${why}`;
  $('rrFb').style.color = ok ? 'var(--leaf)' : 'var(--bad)';
  $('rrCard').className = 'card-item ' + (ok ? 'good' : 'bad');
  $('rrScore').textContent = `Score ${good}`;
  rrNext = setTimeout(nextRR, ok ? 2000 : 3500);
});
$('rrAgain').onclick = startRR;

// vampire power
const idle = ['Charger','Game console','TV','Printer','Speaker','Microwave','Laptop'], needed = [['refrigerator','Fridge'],['alarm-smoke','Smoke alarm']];
let vp = {score:0, time:15, on:false, cells:Array(9).fill(''), names:[], tick:null, step:null}; // cells: v idle, s needed, h just unplugged, m a mistake
function stopVamp() { vp.on = false; clearInterval(vp.tick); clearTimeout(vp.step); }
function drawVamp() {
  if (!$('vpGrid').children.length) $('vpGrid').innerHTML = vp.cells.map((_, i) => `<button type="button" data-c="${i}"></button>`).join('');
  [...$('vpGrid').children].forEach((b, i) => {
    const c = vp.cells[i], n = vp.names[i];
    const [cls, icon, text] = c === 'v' ? ['vamp', 'plug', n] : c === 's' ? ['keep', ...n] : c === 'h' ? ['off hit', 'check', '+1'] : c === 'm' ? ['off miss', 'x', '−1'] : ['off', 'unplug', 'Off'];
    if (b.dataset.now !== cls + text) { b.dataset.now = cls + text; b.className = 'cell ' + cls; b.innerHTML = ic(icon) + text; }
  });
  $('vpScore').textContent = vp.score; $('vpTime').textContent = vp.time;
}
function resetVamp() {
  vp = {...vp, score:0, time:15, cells:Array(9).fill('')}; drawVamp();
  $('vpStart').disabled = false; $('vpStart').textContent = 'Start 15s round';
  $('vpMsg').textContent = 'Unplug what nobody is using. Leave the green ones on.';
}
function spawn() {
  if (!vp.on) return;
  vp.cells.fill('');
  shuffle([...Array(9).keys()]).slice(0, Math.random() > .4 ? 2 : 3)
    .forEach((i, k) => {
      const keep = k === 0 && Math.random() < .35, from = keep ? needed : idle;
      vp.cells[i] = keep ? 's' : 'v'; vp.names[i] = from[Math.floor(Math.random() * from.length)];
    });
  drawVamp();
  vp.step = setTimeout(spawn, 550 + vp.time * 30); // starts at 1 s a round and speeds up
}
$('vpStart').onclick = () => {
  const refocus = swapFocus('vpStart', () => $('vpGrid').firstElementChild);
  stopVamp(); vp = {...vp, score:0, time:15, on:true};
  $('vpStart').disabled = true; refocus(); $('vpStart').textContent = 'Playing…';
  $('vpMsg').textContent = 'Unplug the red ones. Green ones have to stay on.';
  spawn();
  vp.tick = setInterval(() => {
    vp.time--; $('vpTime').textContent = vp.time;
    if (vp.time > 0) return;
    stopVamp(); vp.cells.fill(''); drawVamp();
    const pts = Math.min(25, vp.score * 2), coin = vp.score >= 12 ? 1 : 0;
    const refocus = swapFocus('vpGrid', () => $('vpStart'));
    $('vpStart').disabled = false; $('vpStart').textContent = 'Play again'; refocus();
    $('vpMsg').textContent = `You unplugged ${vp.score}. ` + record('vampire', vp.score) + gameOver('vampire', pts, coin, 'Vampire power');
  }, 1000);
};
// pointerdown, so a tap counts even if the plug moves before the finger lifts; click still covers the keyboard
$('vpGrid').addEventListener('pointerdown', e => tapPlug(e));
$('vpGrid').addEventListener('click', e => { if (!e.detail) tapPlug(e); });
function tapPlug(e) {
  const b = e.target.closest('[data-c]'); if (!b || !vp.on) return;
  const c = vp.cells[b.dataset.c];
  if (c === 'v') vp.score++;
  else if (c === 's') { vp.score = Math.max(0, vp.score - 1); $('vpMsg').textContent = `The ${vp.names[b.dataset.c][1].toLowerCase()} has to stay on.`; }
  else return;
  vp.cells[b.dataset.c] = c === 'v' ? 'h' : 'm'; drawVamp();
}

// leaky pipes: L at 0deg joins top+right; I at 0deg is vertical. Water enters the top of the first cell and leaves the bottom of the last.
// The first puzzle is 3x3 and marks which pipes to turn. After that it's 4x4 without hints, and any route that works counts.
let size = 3, bp = [], rot = [], moves = 0, par = 0, fixed = false;
function newPipes(n) {
  const last = n * n - 1, least = n === 3 ? 7 : 8, sides = {[-n]:0, 1:1, [n]:2, '-1':3}; // sides: 0 top, 1 right, 2 bottom, 3 left
  const walk = path => {
    const c = path[path.length - 1]; if (c === last) return path.length >= least ? path : null;
    const next = shuffle([c - n, c + n, c % n ? c - 1 : -1, c % n < n - 1 ? c + 1 : -1].filter(x => x >= 0 && x <= last && !path.includes(x)));
    for (const x of next) { const p = walk([...path, x]); if (p) return p; }
    return null;
  };
  const path = walk([0]), out = Array.from({length:n * n}, () => [Math.random() < .5 ? 'L' : 'I', 90 * Math.floor(Math.random() * 4), 0]);
  path.forEach((c, k) => {
    const a = k ? (sides[c - path[k - 1]] + 2) % 4 : 0, b = k < path.length - 1 ? sides[path[k + 1] - c] : 2;
    out[c] = (a + b) % 2 ? ['L', {'01':0, '12':90, '23':180, '03':270}[[a, b].sort().join('')], 1] : ['I', a % 2 * 90, 1];
  });
  return out;
}
const aligned = i => { const [k, a, on] = bp[i], off = ((rot[i] - a) % 360 + 360) % 360; return !on || (k === 'I' ? off % 180 === 0 : off === 0); };
// Follows the water from the top left: which pipes it reaches, and whether it gets to the garden
function flow() {
  const wet = [];
  for (let i = 0, from = 0;;) {
    const ends = (bp[i][0] === 'L' ? [0, 1] : [0, 2]).map(s => (s + rot[i] / 90) % 4);
    if (!ends.includes(from)) return {wet, done:false};
    wet.push(i);
    const out = ends[0] === from ? ends[1] : ends[0], row = Math.floor(i / size), col = i % size;
    if (i === size * size - 1 && out === 2) return {wet, done:true};
    const next = [row ? i - size : -1, col < size - 1 ? i + 1 : -1, row < size - 1 ? i + size : -1, col ? i - 1 : -1][out];
    if (next < 0 || wet.includes(next)) return {wet, done:false};
    i = next; from = (out + 2) % 4;
  }
}
const pipeSvg = (t, wet) => {
  const c = wet ? '#0284c7' : '#64748b', w = wet ? '#38bdf8' : '#94a3b8';
  return t === 'I'
    ? `<svg viewBox="0 0 64 64"><rect x="22" y="0" width="20" height="64" fill="${c}" rx="2"/><rect x="27" y="0" width="10" height="64" fill="${w}"/><rect x="18" y="4" width="28" height="6" rx="2" fill="#475569"/><rect x="18" y="54" width="28" height="6" rx="2" fill="#475569"/></svg>`
    : `<svg viewBox="0 0 64 64"><path d="M22,0 L42,0 L42,22 L64,22 L64,42 L22,42 Z" fill="${c}"/><path d="M27,0 L37,0 L37,27 L64,27 L64,37 L27,37 Z" fill="${w}"/><rect x="18" y="4" width="28" height="6" rx="2" fill="#475569"/><rect x="54" y="18" width="6" height="28" rx="2" fill="#475569"/></svg>`;
};
function startPipe() {
  do {
    bp = newPipes(size);
    rot = bp.map(([, a]) => (a + (1 + Math.floor(Math.random() * 3)) * 90) % 360);
  } while (flow().done);
  par = (size === 3 ? 4 : 8) + bp.reduce((n, [k, a, on], i) => n + (!on ? 0 : k === 'I' ? (rot[i] - a) / 90 & 1 : ((a - rot[i]) / 90 % 4 + 4) % 4), 0);
  moves = 0; fixed = false; $('lpGrid').innerHTML = ''; $('lpGrid').classList.toggle('grid4', size === 4);
  $('lpNew').textContent = 'New puzzle';
  $('lpMsg').textContent = size === 3 ? 'Turn the yellow pipes until water runs to the garden.' : 'Bigger one, no hints. Find any route to the garden.';
  drawPipe();
}
function drawPipe() {
  const g = $('lpGrid'), {wet} = flow(), hints = size === 3;
  $('lpMoves').textContent = `Moves ${moves}, coin within ${par}`;
  if (!g.children.length) g.innerHTML = bp.map((_, i) => `<button type="button" data-p="${i}"><span class="pipe"></span></button>`).join('');
  bp.forEach(([t, , on], i) => {
    const b = g.children[i], pipe = b.firstElementChild, has = wet.includes(i), spare = hints && !on, turn = hints && !aligned(i);
    b.className = 'cell ' + (spare ? 'aux' : turn ? 'leak' : has ? 'fixed' : '');
    b.disabled = spare;
    b.setAttribute('aria-label', spare ? 'Spare pipe' : `${t === 'I' ? 'Straight' : 'Corner'} pipe, row ${Math.floor(i / size) + 1} column ${i % size + 1}, opens ${(t === 'L' ? [0, 1] : [0, 2]).map(s => ['up', 'right', 'down', 'left'][(s + rot[i] / 90) % 4]).join(' and ')}, ${turn ? 'needs turning' : has ? 'water running' : 'dry'}`);
    if (pipe.dataset.wet !== String(has)) { pipe.dataset.wet = has; pipe.innerHTML = pipeSvg(t, has); }
    pipe.style.transform = `rotate(${rot[i]}deg)`;
  });
}
$('lpGrid').addEventListener('click', e => {
  const b = e.target.closest('[data-p]'); if (!b || b.disabled || fixed) return;
  if (!moves) gameStart = performance.now();
  rot[b.dataset.p] += 90; moves++;
  if (flow().done) {
    fixed = true;
    $('lpMsg').textContent = `Water's running, in ${moves} moves. ` + (size === 4 ? record('pipe', took()) : '') + gameOver('pipe', 15, moves <= par ? 1 : 0, 'Leaky pipes');
    $('lpNew').textContent = 'Next puzzle';
  }
  drawPipe();
});
$('lpNew').onclick = () => { if (fixed) size = 4; startPipe(); };

// solar align
const times = ['Dawn','Morning','Noon','Evening','Dusk'], tilt = [-40,-20,0,20,40];
let sun = 2, pan = 2, ray = 1, bat = 0, wait = false, sunTimer = null, hitTimer = null;
function stopSun() { clearInterval(sunTimer); clearTimeout(hitTimer); }
// The sun crosses the sky, a little faster with every ray
function moveSun() { clearInterval(sunTimer); sunTimer = setInterval(() => { if (!wait) { sun = (sun + 1) % 5; drawSolar(); } }, 1850 - ray * 200); }
function nextSun() { let n = Math.floor(Math.random() * 5); if (n === sun) n = (n + 2) % 5; sun = n; }
const solarTip = () => ray === 1 ? 'Tap the sky to move the panel under the sun, then catch the ray.' : 'The sun is moving faster now.';
function startSolar() {
  stopSun(); ray = 1; bat = 0; pan = 2; wait = false; gameStart = performance.now(); nextSun(); moveSun();
  const refocus = swapFocus('spEnd', () => $('spCatch'));
  $('spCtl').hidden = false; $('spEnd').hidden = true; refocus();
  $('spMsg').textContent = solarTip();
  drawSolar();
}
function drawSolar() {
  $('spRound').textContent = `Ray ${Math.min(ray, 5)} of 5`; $('spBat').textContent = `Battery ${bat}%`;
  if (!wait) $('spSay').textContent = pan === sun ? 'Panel faces the sun' : `Sun at ${times[sun].toLowerCase()}, panel at ${times[pan].toLowerCase()}`;
  $('spSun').innerHTML = times.map((t, i) => `<div class="s${i === sun ? ' on' : ''}">${i === sun ? '<span class="sunb"></span>' : '<span class="dim"></span>'}${t}</div>`).join('');
  $('spPanels').innerHTML = times.map((_, i) => `<div class="panelw">${i === pan ? `<div class="panel${pan === sun ? ' hit' : ''}" style="transform:rotate(${tilt[i]}deg)"></div><div class="pole"></div>` : ''}</div>`).join('');
}
$('spSky').onclick = e => { const r = $('spSun').getBoundingClientRect(); if (!wait) { pan = Math.max(0, Math.min(4, Math.floor((e.clientX - r.left) / r.width * 5))); drawSolar(); } };
$('spL').onclick = () => { if (!wait) { pan = Math.max(0, pan - 1); drawSolar(); } };
$('spR').onclick = () => { if (!wait) { pan = Math.min(4, pan + 1); drawSolar(); } };
$('spCatch').onclick = () => {
  if (wait) return;
  if (pan !== sun) { $('spMsg').textContent = `Missed. Tilt ${sun < pan ? 'left' : 'right'} toward ${times[sun].toLowerCase()}.`; return; }
  wait = true; clearInterval(sunTimer); bat += 20; $('spMsg').textContent = `Direct hit. Battery at ${bat}%.`; drawSolar();
  hitTimer = setTimeout(() => {
    if (++ray > 5) {
      const refocus = swapFocus('spCtl', () => $('spAgain'));
      $('spCtl').hidden = true; $('spEnd').hidden = false; $('spSay').textContent = '';
      $('spEndD').textContent = 'You caught all 5 rays. ' + record('solar', took()) + gameOver('solar', 15, 1, 'Solar align');
      refocus(); return;
    }
    nextSun(); wait = false; moveSun(); $('spMsg').textContent = solarTip(); drawSolar();
  }, 450);
};
$('spAgain').onclick = startSolar;
addEventListener('keydown', e => {
  if (!$('dGames').open || tab !== 'solar' || e.target.closest('input,select,[role=tablist]')) return;
  if (e.key === 'ArrowLeft') $('spL').click(); else if (e.key === 'ArrowRight') $('spR').click();
});

// footprint face-off
// CO₂e for 1 lb of food, in lbs (Poore and Nemecek 2018), and for one person going 1 mile, in grams (UK government 2022, per km x 1.609)
const eats = [['beef','Beef',99.5],['candy','Dark chocolate',46.7],['coffee','Coffee',28.5],['shrimp','Farmed shrimp',26.9],['cheese','Cheese',23.9],['fish','Farmed fish',13.6],['ham','Pork',12.3],['drumstick','Chicken',9.9],['egg','Eggs',4.7],['soup','Rice',4.5],['milk','Milk',3.2],
  ['wheat','Wheat flour',1.6],['grape','Grapes',1.5],['bean','Peas',1],['banana','Bananas',.86],['apple','Apples',.43],['carrot','Carrots',.43],['citrus','Oranges',.39]].map(x => ['eat', ...x]);
const rides = [['plane','Short flight',396],['car','Gas car, driving alone',274],['motorbike','Motorbike',183],['bus','City bus',155],['car-zap','Electric car',76],['train-front','Train',57],['tram-front','Streetcar',46],['bus-front','Long-distance bus',44]].map(x => ['ride', ...x]);
let ff = [], fi = 0, fGood = 0;
// 5 food rounds and 3 travel rounds. The gap between the two gets smaller: 5 times or more, then 2 to 5, then under 2.
function newFaces() {
  const used = {}, out = [];
  for (let r = 0; r < 8; r++) {
    const list = r === 1 || r === 4 || r === 6 ? rides : eats, [lo, hi] = r < 3 ? [5, 1e3] : r < 6 ? [2, 5] : [1.3, 2], pairs = [];
    for (const a of list) for (const b of list) if (a[3] / b[3] >= lo && a[3] / b[3] < hi) pairs.push([a, b]);
    const uses = p => (used[p[0][2]] || 0) + (used[p[1][2]] || 0), pair = shuffle(pairs).sort((p, q) => uses(p) - uses(q))[0];
    for (const x of pair) used[x[2]] = (used[x[2]] || 0) + 1;
    out.push(shuffle(pair));
  }
  return out;
}
const unit = ([kind]) => kind === 'eat' ? '1 lb' : '1 mile';
function startFace() {
  ff = newFaces(); fi = 0; fGood = 0;
  const refocus = swapFocus('ffEnd', () => $('ffDuel').firstElementChild);
  $('ffDuel').hidden = $('ffAsk').hidden = $('ffFb').hidden = false; $('ffEnd').hidden = true; drawFace(); refocus();
}
function drawFace() {
  $('ffNum').textContent = `Round ${fi + 1} of 8`; $('ffScore').textContent = `Score ${fGood}`; $('ffNext').hidden = true;
  $('ffAsk').textContent = ff[fi][0][0] === 'eat' ? 'Which food makes more greenhouse gas?' : 'Which trip makes more greenhouse gas per person?'; $('ffFb').textContent = 'Tap the one with the bigger footprint.';
  $('ffDuel').innerHTML = ff[fi].map((x, i) => `<button type="button" data-ff="${i}">${ic(x[1])}<b>${x[2]}</b><small>${unit(x)}</small><span class="amt ask"><i></i><span aria-hidden="true">? ${x[0] === 'eat' ? 'lbs' : 'g'} of CO₂e</span></span></button>`).join('');
}
$('ffDuel').addEventListener('click', e => {
  const b = e.target.closest('[data-ff]'); if (!b || b.disabled) return;
  const pair = ff[fi], [big, small] = [...pair].sort((x, y) => y[3] - x[3]), right = pair[b.dataset.ff] === big, k = big[3] / small[3];
  if (right) fGood++;
  play(right ? 'right' : 'wrong');
  [...$('ffDuel').children].forEach((c, i) => {
    const x = pair[i]; c.disabled = true;
    c.className = (x === big ? 'more ' : '') + (c === b ? right ? 'right' : 'wrong' : '');
    c.querySelector('.amt').className = 'amt'; c.querySelector('.amt').innerHTML = `<i style="width:${Math.max(3, x[3] / big[3] * 100)}%"></i>${x[0] === 'eat' ? `${x[3] < 10 ? +x[3].toFixed(1) : Math.round(x[3])} lbs` : `${x[3]} g`} of CO₂e`;
  });
  const say = x => { const n = x[2].split(',')[0].toLowerCase(); return x[0] === 'eat' ? n : `${/^e/.test(n) ? 'an' : 'a'} ${n}`; };
  $('ffFb').textContent = `${right ? 'Right.' : `Not quite, it's ${say(big)}.`} That's about ${k < 3 ? +k.toFixed(1) : Math.round(k)} times as much as ${say(small)}.`;
  $('ffScore').textContent = `Score ${fGood}`; $('ffNext').textContent = fi < 7 ? 'Next' : 'Finish'; $('ffNext').hidden = false; $('ffNext').focus({preventScroll:true});
});
$('ffNext').onclick = () => {
  if (++fi < 8) { drawFace(); return $('ffDuel').firstElementChild.focus({preventScroll:true}); }
  const coin = fGood >= 7 ? 1 : 0;
  $('ffDuel').hidden = $('ffAsk').hidden = $('ffFb').hidden = $('ffNext').hidden = true; $('ffEnd').hidden = false;
  $('ffEndT').textContent = coin ? 'Sharp eye' : 'Round done';
  $('ffEndD').textContent = `You got ${fGood} of 8. ` + record('face', fGood) + gameOver('face', fGood * 2, coin, 'Footprint face-off');
  $('ffAgain').focus({preventScroll:true});
};
$('ffAgain').onclick = startFace;

// Pip's Seed Glide: a tap lifts Pip, and wherever Pip comes down ends the flight. The scene is 400 x 240 units, and 14 units are 1 m.
const AIR = {pip:90, ground:206, foot:12, metre:14, coinAt:100};
const lands = {
  shade:['#4a8f3a', 'Pip landed right under the big tree, where there isn\'t much light left. Fly farther next time.'],
  road:['#7b8580', 'Pip landed on a road, where roots can\'t get in.'],
  pond:['#3b9bd9', 'Pip landed in a pond. This seed needs soil.'],
  rock:['#a39a8b', 'Pip landed on bare rock, where there\'s no soil for roots.'],
  soil:['#5e3b20', 'Pip landed on good soil and is growing.']
};
let sg = {on:false, frame:0};
const stopGlide = () => { sg.on = false; cancelAnimationFrame(sg.frame); };
const metres = () => Math.floor(sg.x / AIR.metre);
const smogArt = '<g fill="#6d6a75"><circle cx="-16" cy="4" r="12"/><circle cx="16" cy="4" r="12"/><circle cx="0" cy="-3" r="15"/><rect x="-26" y="4" width="52" height="12" rx="6"/></g><g fill="#918d99"><circle cx="-14" cy="0" r="7"/><circle cx="1" cy="-7" r="9"/><circle cx="16" cy="1" r="6"/></g>';
function landArt(kind, w) {
  const every = (gap, from, draw) => Array.from({length:Math.max(0, Math.ceil((w - from) / gap))}, (_, i) => draw(from + i * gap)).join('');
  return `<rect width="${w + 1}" height="34" fill="${lands[kind][0]}"/>` + {
    shade:() => '<path d="M46,0C50,-40 48,-70 44,-100H66C62,-70 62,-40 68,0Z" fill="#6d4526"/><g fill="#2f7d36"><circle cx="10" cy="-122" r="34"/><circle cx="98" cy="-124" r="32"/><circle cx="54" cy="-150" r="42"/></g><g fill="#5cab45"><circle cx="22" cy="-134" r="22"/><circle cx="62" cy="-160" r="26"/><circle cx="92" cy="-134" r="18"/></g>',
    road:() => every(44, 14, x => `<rect x="${x}" y="14" width="22" height="5" rx="2" fill="#fff4d6"/>`),
    pond:() => every(52, 12, x => `<path d="M${x},12h18M${x + 20},24h12" stroke="#a9dcf3" stroke-width="3" stroke-linecap="round"/>`),
    rock:() => every(46, 6, x => `<path d="M${x},1l8,-11 14,-3 12,8 3,6z" fill="#857c6d"/><path d="M${x + 8},-10l14,-3 -6,8z" fill="#bdb5a7"/>`),
    soil:() => `<rect width="${w}" height="6" fill="#7a4e2b"/>` + every(24, 12, x => `<path d="M${x},2v-9M${x},-5q-8,0 -9,-7q9,0 9,7q0,-8 9,-9q0,9 -9,9" fill="#7cc06a" stroke="#4a8f3a" stroke-width="2" stroke-linejoin="round"/>`)
  }[kind]();
}
const put = (box, html, x, y) => { $(box).insertAdjacentHTML('beforeend', `<g transform="translate(${x} ${y})">${html}</g>`); return $(box).lastElementChild; };
// One stretch of ground after another: something hard to grow on, then a patch of good soil that gets shorter as the flight goes on
function nextLand() {
  const last = sg.land[sg.land.length - 1], from = last ? last.to : -40, k = sg.land.filter(l => l.kind === 'soil').length;
  const kind = !last ? 'shade' : last.kind !== 'soil' ? 'soil' : shuffle(['road', 'pond', 'rock'].filter(x => x !== sg.bare))[0];
  if (kind !== 'soil') sg.bare = kind;
  const w = kind === 'shade' ? 300 : kind === 'soil' ? Math.max(100, 160 - k * 10) : 260 + Math.floor(Math.random() * 120);
  const el = put('sgLand', landArt(kind, w), from, AIR.ground);
  el.dataset.land = kind; sg.land.push({kind, from, to:from + w, el});
}
// Smog comes one cloud at a time, later sometimes two with a gap. It stays high over good soil, so there's always a way down.
function nextSmog() {
  const x = sg.smogAt, soil = sg.land.some(l => l.kind === 'soil' && x > l.from - 70 && x < l.to + 40), high = 45 + Math.random() * 15;
  const ys = !soil && x > 60 * AIR.metre && Math.random() < .35 ? [high, high + 110] : [45 + Math.random() * (soil ? 45 : 115)];
  for (const y of ys) { const el = put('sgSmog', smogArt, x, y); el.dataset.smog = Math.round(y); sg.smog.push({x, y, el}); }
  sg.smogAt += Math.max(150, 210 - x / 60) + Math.random() * 40;
}
function pipFace(mood, stage = 0) {
  if (sg.face === mood + stage) return;
  sg.face = mood + stage;
  $('sgPip').innerHTML = pip(mood, stage).replace('<svg', '<svg x="-22" y="-36" width="44" height="51"');
}
function drawGlide() {
  $('sgWorld').setAttribute('transform', `translate(${-sg.x.toFixed(1)} 0)`);
  $('sgHills').setAttribute('transform', `translate(${-(sg.x * .2 % 400).toFixed(1)} 0)`);
  $('sgFly').setAttribute('transform', `translate(${AIR.pip} ${sg.y.toFixed(1)}) rotate(${sg.on ? Math.max(-14, Math.min(14, sg.v / 9)).toFixed(1) : 0})`);
  $('sgFly').style.opacity = sg.safe > 0 ? .55 : 1;
  [...$('sgFluff').children].forEach((f, i) => { f.style.display = i < sg.fluff && !sg.landed ? '' : 'none'; });
  $('sgDist').textContent = `${metres()} m`; $('sgLeft').textContent = sg.fluff;
}
function resetGlide() {
  stopGlide();
  sg = {on:false, frame:0, x:0, y:100, v:0, fluff:3, safe:0, smog:[], land:[], smogAt:520, bare:'', face:'', last:0, landed:false, told:false, endAt:0};
  $('sgLand').innerHTML = $('sgSmog').innerHTML = '';
  while (sg.land.length < 3) nextLand();
  nextSmog(); pipFace('hello'); drawGlide();
  $('sgGo').textContent = 'Take off';
  $('sgMsg').textContent = 'Tap to float up. Dodge the smog, then land on brown soil with green sprouts.';
}
function flap() {
  if (!sg.on || !sg.fluff) return;
  sg.v = -115; pipFace('happy');
}
function takeOff() {
  if (sg.on || performance.now() - sg.endAt < 700) return; // a late tap from the last flight doesn't start a new one
  resetGlide(); sg.on = true; sg.last = performance.now(); $('sgGo').textContent = 'Float up'; flap();
  sg.frame = requestAnimationFrame(fly);
}
function fly(now) {
  if (!sg.on) return;
  const dt = Math.min(.04, Math.max(0, now - sg.last) / 1000); sg.last = now;
  sg.x += Math.min(150, 70 + sg.x / 60) * dt;
  sg.v = Math.min(sg.fluff ? 90 : 170, sg.v + 260 * dt);
  sg.y = Math.max(44, sg.y + sg.v * dt);
  sg.safe = Math.max(0, sg.safe - dt);
  const at = sg.x + AIR.pip;
  while (sg.land[sg.land.length - 1].to < sg.x + 700) nextLand(); // the ground is always laid before the smog above it
  while (sg.smogAt < sg.x + 460) nextSmog();
  if (sg.smog[0].x < sg.x - 60) sg.smog.shift().el.remove();
  if (sg.land[0].to < sg.x - 60) sg.land.shift().el.remove();
  const hit = sg.fluff && !sg.safe && sg.smog.find(s => ((s.x - at) / 34) ** 2 + ((s.y - sg.y) / 25) ** 2 < 1);
  if (hit) {
    sg.fluff--; sg.safe = 1.4; pipFace('oops'); play('wrong');
    $('sgMsg').textContent = sg.fluff ? `Smog! ${nOf('puff', sg.fluff)} of fluff left.` : 'No fluff left, so Pip is coming down.';
  }
  if (!sg.told && metres() >= AIR.coinAt) { sg.told = true; $('sgMsg').textContent = '100 m! Good soil pays a coin now. Land, or fly on for a new best.'; }
  if (sg.y < AIR.ground - AIR.foot) { drawGlide(); sg.frame = requestAnimationFrame(fly); return; }
  sg.y = AIR.ground - AIR.foot;
  land(sg.land.find(l => at < l.to).kind);
}
function land(kind) {
  const soil = kind === 'soil', m = metres(), pts = Math.min(10, Math.floor(m / 10)) + (soil ? 10 : 0);
  stopGlide(); sg.landed = true; sg.safe = 0; sg.endAt = performance.now();
  pipFace(soil ? 'party' : 'worried', soil ? 2 : 0); drawGlide(); if (soil) play('right');
  $('sgGo').textContent = 'Fly again';
  $('sgMsg').textContent = `${m} m. ${lands[kind][1]} ` + (soil ? record('glide', m) : '') + gameOver('glide', pts, soil && m >= AIR.coinAt ? 1 : 0, "Pip's Seed Glide");
}
// Taps count when the finger goes down. The button's click only starts a flight, or lifts Pip for a screen reader.
$('sgPlay').addEventListener('pointerdown', e => { if (e.target.closest('#sgSky,#sgGo')) flap(); });
$('sgGo').onclick = e => { if (!sg.on) takeOff(); else if (!e.detail) flap(); };
$('sgSky').onclick = () => { if (!sg.landed) takeOff(); };
for (const type of ['keydown', 'keyup']) $('sgGo').addEventListener(type, e => {
  if (![' ', 'Enter', 'ArrowUp'].includes(e.key) || !sg.on && !sg.keys) return;
  e.preventDefault(); sg.keys = type === 'keydown';
  if (sg.keys && !e.repeat) flap();
});

// Pollinator path: draw the bee's route on a 5 x 5 patch, through every flower of one kind. A square costs 1 energy, a different flower 2.
const blooms = {
  sunflower:`<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="#ffc93c" stroke="#d99a00">${[0, 45, 90, 135].map(a => `<ellipse cx="20" cy="20" rx="17" ry="5" transform="rotate(${a} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="8" fill="#5e3413"/></svg>`,
  clover:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20,24V36" stroke="#1f6b2f" stroke-width="3"/><g fill="#1f6b2f"><circle cx="12" cy="31" r="6"/><circle cx="28" cy="31" r="6"/><circle cx="20" cy="35" r="5"/></g><circle cx="20" cy="15" r="12" fill="#e0608a"/><path d="M12,14l3,5M17,7l1,6M23,7l-1,6M28,14l-3,5M20,17v6" stroke="#ffd3e0" stroke-width="2.5" stroke-linecap="round"/></svg>',
  lavender:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20,39V18M20,36q-8,-1 -9,-9M20,36q8,-1 9,-9" stroke="#1f6b2f" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#5b3aa8"><circle cx="20" cy="4" r="3.500"/><circle cx="15" cy="10" r="4.500"/><circle cx="25" cy="10" r="4.500"/><circle cx="14" cy="17" r="4.500"/><circle cx="26" cy="17" r="4.500"/><circle cx="15" cy="24" r="4"/><circle cx="25" cy="24" r="4"/></g><g fill="#c9b6f2"><circle cx="20" cy="9" r="3"/><circle cx="20" cy="16" r="3"/><circle cx="20" cy="23" r="3"/></g></svg>'
};
const hiveArt = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8,36Q4,30 8,26Q5,20 11,16Q11,8 20,5Q29,8 29,16Q35,20 32,26Q36,30 32,36Z" fill="#eba51c"/><path d="M8,26H32M11,16H29" stroke="#a86a0c" stroke-width="2.500"/><path d="M15,36v-5a5,5 0 0 1 10,0v5z" fill="#4a2a18"/></svg>';
const beeArt = '<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="#fff" stroke="#8fa3ac" stroke-width="1.500"><ellipse cx="15" cy="11" rx="6" ry="9" transform="rotate(-20 15 11)"/><ellipse cx="25" cy="11" rx="6" ry="9" transform="rotate(20 25 11)"/></g><ellipse cx="20" cy="24" rx="14" ry="10" fill="#ffc93c" stroke="#3d2a00" stroke-width="2"/><path d="M15,15.500v17M22,14.500v19" stroke="#3d2a00" stroke-width="4"/><circle cx="29" cy="22" r="2" fill="#3d2a00"/></svg>';
const patches = [{n:3, other:4, least:6, spare:2}, {n:4, other:5, least:8, spare:1}, {n:5, other:6, least:10, spare:0}];
const near = c => [c > 4 ? c - 5 : -1, c < 20 ? c + 5 : -1, c % 5 ? c - 1 : -1, c % 5 < 4 ? c + 1 : -1].filter(x => x >= 0);
const apart = (a, b) => Math.abs(a % 5 - b % 5) + Math.abs(Math.floor(a / 5) - Math.floor(b / 5));
// The cheapest route from the hive through every wanted flower without crossing itself: tries a limit, then a higher one
function bestRoute(cells, want, hive) {
  const cost = c => cells[c] && cells[c] !== want ? 2 : 1, all = cells.flatMap((x, c) => x === want ? [c] : []);
  const walk = (path, left, energy) => {
    if (!left.length) return path;
    const c = path[path.length - 1];
    if (energy < Math.max(left.length, ...left.map(x => apart(c, x)))) return null;
    for (const x of near(c)) {
      if (path.includes(x) || cost(x) > energy) continue;
      const found = walk([...path, x], left.filter(y => y !== x), energy - cost(x)); if (found) return found;
    }
    return null;
  };
  for (let energy = all.length; energy < 17; energy++) { const path = walk([hive], all, energy); if (path) return {path, energy}; }
  return null;
}
let bee = {kinds:[], k:0, cells:[], want:'', hive:0, path:[], full:0, best:[], solved:0, moved:false, state:'draw', drag:null, timer:null}; // state: draw, fly, done
const stopBee = () => { clearTimeout(bee.timer); bee.drag = null; };
const beeCost = c => bee.cells[c] && bee.cells[c] !== bee.want ? 2 : 1;
const energyLeft = () => bee.full - sum(bee.path.slice(1).map(beeCost));
const toVisit = () => bee.cells.filter((x, c) => x === bee.want && !bee.path.includes(c)).length;
function startBee() {
  stopBee();
  const refocus = swapFocus('poEnd', () => $('poGrid').children[bee.hive]);
  bee = {...bee, kinds:shuffle(Object.keys(blooms)), k:-1, solved:0, moved:false};
  $('poEnd').hidden = true; $('poGrid').hidden = $('poRow').hidden = $('poHow').hidden = $('poBar').hidden = false;
  nextPatch(); refocus();
}
function nextPatch() {
  const {n, other, least, spare} = patches[++bee.k], want = bee.kinds[bee.k], rest = bee.kinds.filter(x => x !== want);
  let cells, hive, best;
  do {
    const at = shuffle([...Array(25).keys()]);
    hive = at.findIndex(c => c % 5 === 0 || c > 19); hive = at.splice(hive, 1)[0]; // on the left or bottom edge
    cells = Array(25).fill('');
    at.slice(0, n + other).forEach((c, i) => { cells[c] = i < n ? want : rest[i % 2]; });
    best = bestRoute(cells, want, hive);
  } while (!best || best.energy < least);
  bee = {...bee, cells, want, hive, path:[hive], best:best.path, full:best.energy + spare, state:'draw', drag:null};
  $('poGrid').querySelectorAll('button').forEach((b, c) => { b.innerHTML = c === hive ? hiveArt : blooms[cells[c]] || ''; });
  $('poNext').textContent = 'Show a route'; $('poNext').classList.remove('go');
  $('poMsg').textContent = `This bee carries ${want} pollen. Draw a route from the hive to all ${n} ${want}s.`;
  drawBee();
}
function drawBee(at = bee.path.length - 1) {
  const head = bee.path[at], left = energyLeft(), xy = c => `${c % 5 + .5},${Math.floor(c / 5) + .5}`;
  $('poNum').textContent = `Patch ${bee.k + 1} of 3`; $('poLeft').textContent = `Energy ${left} of ${bee.full}`;
  $('poBar').innerHTML = Array.from({length:bee.full}, (_, i) => `<i${i < left ? ' class="on"' : ''}></i>`).join('');
  $('poLine').setAttribute('points', bee.path.map(xy).join(' '));
  $('poBee').style.transform = `translate(${head % 5 * 100}%,${Math.floor(head / 5) * 100}%)`;
  $('poGrid').querySelectorAll('button').forEach((b, c) => {
    const i = bee.path.indexOf(c), on = i >= 0;
    b.className = 'plot' + (c === bee.hive ? ' hive' : '') + (on && bee.cells[c] === bee.want && (bee.state === 'draw' || i <= at) ? ' got' : '');
    b.tabIndex = c === bee.path[bee.path.length - 1] ? 0 : -1;
    b.setAttribute('aria-label', `${c === bee.hive ? 'Hive' : bee.cells[c] || 'Grass'}, row ${Math.floor(c / 5) + 1} column ${c % 5 + 1}${on ? ', on the route' : ''}${c === head ? `, bee is here, ${left} energy left` : ''}`);
  });
}
// Moves the end of the route to a square next to it. A square that's already on the route takes the bee back there. False when it can't go on.
function stepTo(c) {
  const i = bee.path.indexOf(c), left = toVisit();
  if (bee.state !== 'draw') return false;
  if (i >= 0) { bee.path.length = i + 1; drawBee(); $('poMsg').textContent = `${nOf(bee.want, toVisit())} to go.`; return true; }
  if (!near(bee.path[bee.path.length - 1]).includes(c)) return false;
  if (beeCost(c) > energyLeft()) { $('poMsg').textContent = 'Not enough energy for that. Go back a few squares and try another way.'; return false; }
  if (!bee.moved) { bee.moved = true; gameStart = performance.now(); }
  bee.path.push(c); drawBee();
  if (!toVisit()) { bee.solved++; flyRoute(true); }
  else if (bee.cells[c] === bee.want) $('poMsg').textContent = `${nOf(bee.want, left - 1)} to go.`;
  return true;
}
// Across first, then down, so a quick swipe or a tap farther away still gives a route of whole squares
function reach(c) {
  const i = bee.path.indexOf(c);
  if (i >= 0) return stepTo(c);
  for (let k = 0; k < 8; k++) {
    const h = bee.path[bee.path.length - 1]; if (h === c) return;
    const side = c % 5 - h % 5;
    if (!stepTo(side ? h + Math.sign(side) : h + 5 * Math.sign(c - h))) return;
  }
}
// The bee flies the finished route, and the flowers it reaches light up
function flyRoute(own) {
  bee.state = 'fly'; bee.drag = null;
  const had = $('poGrid').contains(document.activeElement), last = bee.path.length - 1;
  let at = reduced ? last : 0;
  (function hop() {
    drawBee(at);
    if (at++ < last) { bee.timer = setTimeout(hop, 130); return; }
    bee.state = 'done'; drawBee(); if (own) play('right');
    $('poMsg').textContent = own ? `All ${patches[bee.k].n} ${bee.want}s got pollen, so they can make seeds.` : 'This is a route that works. A patch only pays when you find the route yourself.';
    $('poNext').textContent = bee.k < 2 ? 'Next patch' : 'Finish'; $('poNext').classList.add('go');
    if (had) $('poNext').focus({preventScroll:true});
  })();
}
$('poNext').onclick = () => {
  if (bee.state === 'fly') return;
  if (bee.state === 'draw') { bee.path = [...bee.best]; return flyRoute(false); }
  if (bee.k < 2) { nextPatch(); return $('poGrid').children[bee.hive].focus({preventScroll:true}); }
  const all = bee.solved === 3;
  $('poGrid').hidden = $('poRow').hidden = $('poHow').hidden = $('poBar').hidden = true; $('poEnd').hidden = false;
  $('poEndT').textContent = all ? 'Busy bee' : 'Round done';
  $('poEndD').textContent = `You found ${bee.solved} of 3 routes. ` + (all ? record('bee', took()) : 'Find all 3 to set a time. ') + gameOver('bee', bee.solved * 6, all ? 1 : 0, 'Pollinator Path');
  $('poAgain').focus({preventScroll:true});
};
$('poAgain').onclick = startBee;
$('poGrid').insertAdjacentHTML('afterbegin', Array.from({length:25}, (_, c) => `<button type="button" class="plot" data-plot="${c}"></button>`).join(''));
$('poBee').innerHTML = beeArt;
const plotAt = (x, y) => { const r = $('poGrid').getBoundingClientRect(), at = (v, from, size) => Math.max(0, Math.min(4, Math.floor((v - from) / size * 5))); return at(y, r.top, r.height) * 5 + at(x, r.left, r.width); };
$('poGrid').addEventListener('pointerdown', e => {
  if (bee.state !== 'draw' || !e.isPrimary) return;
  $('poGrid').setPointerCapture(e.pointerId);
  bee.drag = [e.clientX, e.clientY]; reach(plotAt(e.clientX, e.clientY));
});
$('poGrid').addEventListener('pointermove', e => {
  if (!bee.drag || !e.isPrimary) return;
  const [x, y] = bee.drag, n = Math.ceil(Math.hypot(e.clientX - x, e.clientY - y) / 8);
  bee.drag = [e.clientX, e.clientY];
  for (let i = 1; i <= n && bee.drag; i++) { const c = plotAt(x + (e.clientX - x) * i / n, y + (e.clientY - y) * i / n); if (c !== bee.path[bee.path.length - 1]) reach(c); }
});
for (const type of ['pointerup', 'pointercancel']) $('poGrid').addEventListener(type, () => { bee.drag = null; });
$('poGrid').addEventListener('click', e => { const b = e.target.closest('[data-plot]'); if (b && !e.detail && bee.state === 'draw') reach(+b.dataset.plot); });
$('poGrid').addEventListener('keydown', e => {
  const by = {ArrowUp:-5, ArrowDown:5, ArrowLeft:-1, ArrowRight:1}[e.key], h = bee.path[bee.path.length - 1];
  if (!by || e.metaKey || e.ctrlKey || e.altKey) return;
  e.preventDefault();
  if (near(h).includes(h + by)) stepTo(h + by);
  if (bee.state === 'draw') $('poGrid').children[bee.path[bee.path.length - 1]].focus({preventScroll:true});
});

addEventListener('storage', e => { if (e.key === KEY && behind()) location.reload(); });
for (const back of ['visibilitychange', 'pageshow']) addEventListener(back, () => { if (!document.hidden && behind()) location.reload(); });
mendStreak(); levelUp(); checkBadges();
if (S.lifetime) save();
render(); askBackup();
if (mended) toast(mended, true);
document.body.dataset.on = 'today'; showPage(); firstTour();
if (example) $('exampleBar').hidden = false; else initCloud();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(e => console.warn('Offline mode unavailable', e));
}
