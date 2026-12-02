
//Start of const for 12 zodiac signs 

const zodiac_signs = [ 
    { 
        name: "Aries", 
        character: "Barret Wallace", 
        date_range: "March 21 - April 19", 
        start: { month: 3, day: 21 }, 
        end: { month: 4, day: 19 },  
        image: "images/barret_resize.jpg",
        audio: "audio/barret.mp3" 
    }, 
    {
        name: "Taurus", 
        character: "Tifa Lockhart", 
        date_range: "April 20 - May 20", 
        start: { month: 4, day: 20 },
        end: { month: 5, day: 20 },
        image: "images/tifa2.jpg",
        audio: "audio/tifa.mp3" ,
    }, 
    { 
        name: "Gemini", 
        character: "Zack Fair",
        date_range: "May 21 - June 20",
        start: { month: 5, day: 21 },
        end: { month: 6, day: 20 },
        image: "images/zack.jpg",
        audio: "audio/zack.mp3"
    }, 
    { 
        name: "Cancer", 
        character: "Yuffie Kisaragi",
        date_range: "June 21 - July 22",
        start: { month: 6, day: 21 },   
        end: { month: 7, day: 22 },
        image: "images/yuffie.jpg",
        audio: "audio/yuffie.mp3"
    }, 
    { 
        name: "Leo", 
        character: "Cloud Strife",
        date_range: "July 23 - August 22",
        start: { month: 7, day: 23 },
        end: { month: 8, day: 22 },
        image: "images/cloud_resize.jpg",
        audio: "audio/cloud.mp3.mp3"
    }, 
    { 
        name: "Virgo",
        character: "Aerith Gainsborough", 
        date_range: "August 23 - September 22", 
        start: { month: 8, day: 23 },
        end: { month: 9, day: 22 },
        image: "images/aerith_resize.jpg",
        audio: "audio/aerith.mp3"
    },
    { 
        name: "Libra",
        character: "Vincent Valentine",
        date_range: "September 23 - October 22",
        start: { month: 9, day: 23 },
        end: { month: 10, day: 22 },
        image: "images/vincent.jpg",
        audio: "audio/vincent.mp3"
    }, 
    {
        name: "Scorpio",
        character: "Sephiroth",
        date_range: "October 23 - November 21",
        start: { month: 10, day: 23 },
        end: { month: 11, day: 21 },
        image: "images/sephiroth_resize.jpg",
        audio: "audio/sephiroth.mp3"
    }, 
    { 
        name:"Sagittarius",
        character: "Reno", 
        date_range: "November 22 - December 21", 
        start: { month: 11, day: 22 },
        end: { month: 12, day: 21 },
        image: "images/reno_resize.jpg",
        audio: "audio/Reno.mp3"
    },
    {
        name: "Capricorn",
        character: "Rufus Shinra", 
        date_range: "December 22 - January 19",
        start: { month: 12, day: 22 },
        end: { month: 1, day: 19 },
        image: "images/rufus_resize.jpg",
        audio: "audio/Rufus.mp3"
    },
    {
        name:"Aquarius", 
        character: "Tseng",
        date_range: "January 20 - February 18", 
        start: { month: 1, day: 20 }, 
        end: { month: 2, day: 18 }, 
        image: "images/tseng_resize.jpg", 
        audio: "audio/Rude.mp3"
    },
    {
        name: "Pisces",
        character: "Genesis", 
        date_range: "February 19 - March 20", 
        start: { month: 2, day: 19 }, 
        end: { month: 3, day: 20 }, 
        image: "images/genesis_resize.jpg", 
        audio: "audio/Gensis.mp3"
    } 
] 

// Source: Course Lecture Notes (Date-value comparison pattern)
function get_date_value(month, day) { 
    return month * 100 + day; 
} 

// Source: Course Lecture Notes & AI-assisted logic — prompt "write a date range lookup function handling year-wrap"
// — Gemini, 2026-11-15. Modified to match sign data keys and snake_case.
function find_date(month, day) {
    const target_value = get_date_value(month, day);

    for (const sign of zodiac_signs) {
        const start_value = get_date_value(sign.start.month, sign.start.day);
        const end_value = get_date_value(sign.end.month, sign.end.day);
        const wraps = start_value > end_value; 

        if (!wraps && target_value >= start_value && target_value <= end_value) { 
            return sign;
        } 
        if (wraps && (target_value >= start_value || target_value <= end_value)) {
            return sign;
        } 
    } 
    return null; 
} 

// Birthday lookup button event listener
if (lookup_btn && date_input && output_area) {
    lookup_btn.addEventListener('click', () => {
        const text = date_input.value;

        if (!text) {
            output_area.textContent = 'Please enter a valid date.';
            return;
        }

        const parts = text.split('-');
        if (parts.length < 3) {
            output_area.textContent = 'Please select a complete date.';
            return;
        }

        const month = parseInt(parts[1], 10);
        const day = parseInt(parts[2], 10);

        const matched_sign = find_date(month, day);

        output_area.textContent = ''; 

        const result_div = document.createElement('div');
        result_div.classList.add('result-item');

        if (matched_sign) {
            const zodiac = document.createElement('h3');
            zodiac.textContent = `Zodiac Sign: ${matched_sign.name}`; 

            const char_text = document.createElement('p');
            char_text.textContent = `FF7 Character: ${matched_sign.character} | Date Range: ${matched_sign.date_range}`;

            const char_img = document.createElement('img'); 
            char_img.src = matched_sign.image;
            char_img.alt = matched_sign.character;
            char_img.classList.add('result-image');

            result_div.appendChild(zodiac); 
            result_div.appendChild(char_text); 
            result_div.appendChild(char_img);  
           
            play_character_audio(matched_sign.audio); 
        } else {
            result_div.textContent = 'No matching zodiac sign found.';
        }

        output_area.appendChild(result_div);
    });
}





