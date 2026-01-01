
const fs = require('fs');
const path = require('path');

const SOURCE_DIR = 'C:\\Users\\tyk\\Downloads\\Math';
const TARGET_IMG_DIR = 'C:\\Users\\tyk\\Downloads\\math-notes-app\\public\\images';
const CONTENT_DIR = 'C:\\Users\\tyk\\Downloads\\math-notes-app\\content';

function safeCopy(src, dest) {
    if (fs.existsSync(src)) {
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(src, dest);
        // console.log(`Copied ${path.basename(src)}`);
    } else {
        console.warn(`Missing: ${src}`);
    }
}

// Map of GD ID (partial) to Local Filename
const ID_MAP = {
    // Algebra
    '17QVaBJHZOMBAn6LUnttBsN_wEstaydn_': 'Alge/al_set_f_1.png',
    '1aCn6vOSRR1Z6sqL6r-8K0gxzHnNxEQ97': 'Alge/al_set_f_2.png',
    '1k5bl0jHjei6Hcx64mhWm5XthXZFv5Fu7': 'Alge/al_set_f_3.png',
    '19HLlvDeKvzjjIdUSxIWpg3Qclv3eUuqY': 'Alge/al_set_f_4.png',
    '1BEXEsbaixjlEJbcrRzwBWnpj7abRi5XZ': 'Alge/aa_1.png', // Structure
    '1e5ZD3BAh4VCCf074Iv2_i7dKXWYsMFqz': 'Alge/a_ma_1.jpg', // Relation
    '183GQHwBmwGW_Al3P2CiVEuUV9J_oGkeZ': 'Alge/al_t_1.png',
    '1S4o5Ws7f2EyWG0JoTm90FHiE8zSSzc64': 'Alge/al_t_2.png',
    '1Hxjt1N0hq6-QdGh94zs1Ead0QgNIeiEV': 'Alge/al_t_3.png',
    '1rhWufzCUzwzG2uYRqMnSAzBlRBio0BYQ': 'Alge/al_t_4.png',

    // Prob
    '1lXycKP_tqoGFp2mNzH-uU4DqCfo8ZOtf': 'Prob/rvec_joint_1.png',
    '1z3pKOC4tpRX1GZV2NhJHHUCxwyq90-VK': 'Prob/dist_geo_1.png',
    '1_reQ2s0wNgCwC1BV8C1-T6UixgcoqcBL': 'Prob/pd_d_b_1.png',
    '1DakyMOt9I6IfzR_DsIO9keA3JlLGGil0': 'Prob/pd_d_t_1.png', // Witness
    '1_FUwiWe-5dz-e2-9i54guo_LbfJAZwPY': 'Prob/clt_1.png',

    // MT
    '1bf4c64bb6c-Vck5KGtyGnqp-HjZAwjv5': 'Prob/m_over_1.png'
};

function processFile(mdxPath, category) {
    if (!fs.existsSync(mdxPath)) return;

    let content = fs.readFileSync(mdxPath, 'utf-8');
    let newContent = content;

    // 1. ID based replacement
    Object.keys(ID_MAP).forEach(id => {
        if (newContent.includes(id)) {
            const localPath = '/images/' + ID_MAP[id];
            // Regex to match the full tag containing this ID
            const regex = new RegExp(`<img[^>]+${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^>]*>`, 'g');
            newContent = newContent.replace(regex, (match) => {
                // Return new tag
                return `<img src="${localPath}" alt="image" className="max-w-full h-auto my-4 rounded-lg border border-gray-200 dark:border-gray-800" />`;
            });
            // Also clean up duplicates (view vs thumb)? 
            // The regex replaces ALL occurrences of that ID. 
            // If thumb and view have same ID, both get replaced. 
            // We might want to dedup adjacent identical images later?
            // For now, let's just replacing them is better than broken links.
        }
    });

    // 2. Sequential replacement for remaining Google Drive links
    // Identify links that are still GD
    const gdRegex = /<img\s+src=['"](https:\/\/drive\.google\.com\/[^'"]+)['"][^>]*>/g;
    let match;
    const remainingMatches = [];
    while ((match = gdRegex.exec(newContent)) !== null) {
        remainingMatches.push(match);
    }

    if (remainingMatches.length > 0) {
        console.log(`File ${path.basename(mdxPath)} has ${remainingMatches.length} unmapped GD links.`);

        // Define sequential list for leftovers based on category
        let leftovers = [];
        if (category === 'Analysis') {
            leftovers = [
                'a_basic_1.png', 'a_basic_2.png',
                'cal_mi_c_1.PNG', 'cal_mi_c_2.PNG', 'cal_mi_c_3.PNG', 'cal_mi_c_4.PNG',
                'a_f_1.PNG'
            ].map(f => `/images/Analysis/${f}`);
        } else if (category === 'LA') {
            leftovers = [
                'lm_geo_1.jpg', 'lm_ij_1.jpg', 'ip_1.png'
            ].map(f => `/images/LA/${f}`);
        } else if (category === 'FA') { // Analysis/FA
            leftovers = ['fa4_1.PNG', 'fa4_2.PNG', 'fa4_3.PNG'].map(f => `/images/Analysis/${f}`);
        }

        // Apply sequential
        let leftIdx = 0;
        newContent = newContent.replace(gdRegex, (matchStr) => {
            if (leftIdx < leftovers.length) {
                const lp = leftovers[leftIdx++];
                return `<img src="${lp}" alt="image" className="max-w-full h-auto my-4 rounded-lg border border-gray-200 dark:border-gray-800" />`;
            }
            return matchStr; // Leave if no more locals
        });
    }

    fs.writeFileSync(mdxPath, newContent);
}

// EXECUTION

// Copy Images
// Alge
const algeFiles = ['al_set_f_1.png', 'al_set_f_2.png', 'al_set_f_3.png', 'al_set_f_4.png', 'aa_1.png', 'a_ma_1.jpg', 'al_t_1.png', 'al_t_2.png', 'al_t_3.png', 'al_t_4.png'];
algeFiles.forEach(f => safeCopy(path.join(SOURCE_DIR, 'Alge', f), path.join(TARGET_IMG_DIR, 'Alge', f)));

// Prob (All)
const probFiles = fs.readdirSync(path.join(SOURCE_DIR, 'Prob')).filter(f => f.match(/\.(png|jpg|PNG)$/));
probFiles.forEach(f => safeCopy(path.join(SOURCE_DIR, 'Prob', f), path.join(TARGET_IMG_DIR, 'Prob', f)));
safeCopy(path.join(SOURCE_DIR, 'clt_1.png'), path.join(TARGET_IMG_DIR, 'Prob', 'clt_1.png'));

// Analysis
const analysisFiles = [
    { src: 'imgs/a_basic_1.png', name: 'a_basic_1.png' }, { src: 'imgs/a_basic_2.png', name: 'a_basic_2.png' },
    { src: 'imgs/cal_mi_c_1.PNG', name: 'cal_mi_c_1.PNG' }, { src: 'imgs/cal_mi_c_2.PNG', name: 'cal_mi_c_2.PNG' },
    { src: 'imgs/cal_mi_c_3.PNG', name: 'cal_mi_c_3.PNG' }, { src: 'imgs/cal_mi_c_4.PNG', name: 'cal_mi_c_4.PNG' },
    { src: 'fa_imgs/fa4_1.PNG', name: 'fa4_1.PNG' }, { src: 'fa_imgs/fa4_2.PNG', name: 'fa4_2.PNG' }, { src: 'fa_imgs/fa4_3.PNG', name: 'fa4_3.PNG' }
];
analysisFiles.forEach(f => safeCopy(path.join(SOURCE_DIR, 'Analysis', f.src), path.join(TARGET_IMG_DIR, 'Analysis', f.name)));
safeCopy(path.join(SOURCE_DIR, 'a_f_1.PNG'), path.join(TARGET_IMG_DIR, 'Analysis', 'a_f_1.PNG'));

// LA
const laFiles = ['lm_geo_1.jpg', 'lm_ij_1.jpg', 'ip_1.png'];
laFiles.forEach(f => safeCopy(path.join(SOURCE_DIR, 'LA', 'LA_img', f), path.join(TARGET_IMG_DIR, 'LA', f)));


// Process MDX
processFile(path.join(CONTENT_DIR, 'Alge', 'Algebra_Theory.mdx'), 'Alge');
processFile(path.join(CONTENT_DIR, 'Prob', 'Prob_Theory.mdx'), 'Prob');
processFile(path.join(CONTENT_DIR, 'Prob', 'MT.mdx'), 'Prob');
processFile(path.join(CONTENT_DIR, 'Analysis', 'Analysis.mdx'), 'Analysis');
processFile(path.join(CONTENT_DIR, 'Analysis', 'FA.mdx'), 'FA');
processFile(path.join(CONTENT_DIR, 'LA', 'Linear_Algebra.mdx'), 'LA');

console.log('Migration V2 Complete');
